
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { createEnquirySchema } from "@/lib/validation";
import { formatEnquiryReference } from "@/lib/utils";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please login first." },
        { status: 401 }
      );
    }

    if (user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Customer access only." },
        { status: 403 }
      );
    }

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
  } catch (error) {
    console.error("[GET /api/enquiries]", error);

    return NextResponse.json(
      { error: "Unable to fetch enquiries." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please login with your verified mobile number." },
        { status: 401 }
      );
    }

    if (user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Only customers can submit enquiries." },
        { status: 403 }
      );
    }

    if (!user.mobileNumber) {
      return NextResponse.json(
        { error: "Verified mobile number is required." },
        { status: 400 }
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const parsed = createEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Invalid enquiry details.",
        },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();
    let enquiry = null;

    // Retry if another request generates the same reference number.
    for (let attempt = 0; attempt < 5; attempt++) {
      const count = await prisma.enquiry.count();
      const referenceCode = formatEnquiryReference(
        count + attempt + 1,
        year
      );

      const existing = await prisma.enquiry.findUnique({
        where: { referenceCode },
        select: { id: true },
      });

      if (existing) continue;

      try {
        enquiry = await prisma.enquiry.create({
          data: {
            referenceCode,
            customerId: user.id,
            customerName: user.fullName,
            mobileNumber: user.mobileNumber,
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

        break;
      } catch (error) {
        const isUniqueConflict =
          typeof error === "object" &&
          error !== null &&
          "code" in error &&
          error.code === "P2002";

        if (!isUniqueConflict) throw error;
      }
    }

    if (!enquiry) {
      return NextResponse.json(
        { error: "Could not generate an enquiry reference. Please try again." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry submitted successfully.",
        enquiry,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/enquiries]", error);

    return NextResponse.json(
      { error: "Unable to submit enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}


