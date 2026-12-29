import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { createEnquirySchema } from "@/lib/validation";
import { formatEnquiryReference } from "@/lib/utils";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  // Note: Internal admin remarks are intentionally excluded here so they stay private to admin.
  const enquiries = await prisma.enquiry.findMany({
    where: { customerId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      referenceCode: true,
      customerName: true,
      mobileNumber: true,
      enquiryType: true,
      companyName: true,
      requiredStaffCount: true,
      address: true,
      description: true,
      customerRemark: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return NextResponse.json({ enquiries });
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please log in with your verified mobile number to submit an enquiry." },
        { status: 401 }
      );
    }

    if (user.role !== "CUSTOMER" && user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
    }

    const body = await request.json();
    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry details." },
        { status: 400 }
      );
    }

    // Generate unique sequential reference code (e.g. KRD-2026-0007)
    const year = new Date().getFullYear();
    const count = await prisma.enquiry.count();
    let sequence = count + 1;
    let referenceCode = formatEnquiryReference(sequence, year);
    while (await prisma.enquiry.findUnique({ where: { referenceCode } })) {
      sequence += 1;
      referenceCode = formatEnquiryReference(sequence, year);
    }

    // Customer name & mobile number are ALWAYS fetched server-side from the authenticated profile
    const enquiry = await prisma.enquiry.create({
      data: {
        referenceCode,
        customerId: user.id,
        customerName: user.fullName,
        mobileNumber: user.mobileNumber || "Admin-Created",
        enquiryType: parsed.data.enquiryType,
        companyName: parsed.data.companyName,
        requiredStaffCount: parsed.data.requiredStaffCount,
        address: parsed.data.address,
        description: parsed.data.description,
        customerRemark: parsed.data.customerRemark || null,
        status: "NEW",
      },
      select: {
        id: true,
        referenceCode: true,
        customerName: true,
        mobileNumber: true,
        enquiryType: true,
        companyName: true,
        requiredStaffCount: true,
        address: true,
        description: true,
        customerRemark: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ success: true, enquiry }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/enquiries]", err);
    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
