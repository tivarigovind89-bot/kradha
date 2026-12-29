import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { updateEnquiryStatusSchema } from "@/lib/validation";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const { id } = await context.params;
  const enquiry = await prisma.enquiry.findUnique({
    where: { id },
    include: {
      customer: {
        select: {
          id: true,
          fullName: true,
          mobileNumber: true,
          email: true,
          city: true,
          companyName: true,
          isPhoneVerified: true,
          createdAt: true,
        },
      },
      remarks: {
        orderBy: { createdAt: "desc" },
        include: { admin: { select: { id: true, fullName: true } } },
      },
    },
  });

  if (!enquiry) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }
  return NextResponse.json({ enquiry });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const { id } = await context.params;
  const body = await request.json();
  const parsed = updateEnquiryStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid status value." },
      { status: 400 }
    );
  }

  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  const updated = await prisma.enquiry.update({
    where: { id },
    data: { status: parsed.data.status },
    include: {
      customer: {
        select: {
          id: true,
          fullName: true,
          mobileNumber: true,
          email: true,
          city: true,
          companyName: true,
          isPhoneVerified: true,
          createdAt: true,
        },
      },
      remarks: {
        orderBy: { createdAt: "desc" },
        include: { admin: { select: { id: true, fullName: true } } },
      },
    },
  });

  return NextResponse.json({ success: true, enquiry: updated });
}
