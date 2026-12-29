import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { updateCustomerSchema } from "@/lib/validation";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const { id } = await context.params;
  const customer = await prisma.user.findFirst({
    where: { id, role: "CUSTOMER" },
    select: {
      id: true,
      fullName: true,
      mobileNumber: true,
      email: true,
      city: true,
      companyName: true,
      isPhoneVerified: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
      enquiries: {
        orderBy: { createdAt: "desc" },
        include: {
          remarks: {
            orderBy: { createdAt: "desc" },
            include: { admin: { select: { id: true, fullName: true } } },
          },
        },
      },
    },
  });

  if (!customer) {
    return NextResponse.json({ error: "Customer not found." }, { status: 404 });
  }

  return NextResponse.json({ customer });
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
  const parsed = updateCustomerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid customer fields." },
      { status: 400 }
    );
  }

  const existing = await prisma.user.findFirst({
    where: { id, role: "CUSTOMER" },
  });
  if (!existing) {
    return NextResponse.json({ error: "Customer not found." }, { status: 404 });
  }

  const normalizedEmail =
    parsed.data.email !== undefined
      ? parsed.data.email
        ? parsed.data.email.toLowerCase()
        : null
      : undefined;

  if (normalizedEmail) {
    const conflict = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });
    if (conflict && conflict.id !== id) {
      return NextResponse.json(
        { error: "That email address is already registered to another user." },
        { status: 409 }
      );
    }
  }

  const updated = await prisma.user.update({
    where: { id },
    data: {
      fullName: parsed.data.fullName,
      email: normalizedEmail,
      city: parsed.data.city,
      companyName:
        parsed.data.companyName !== undefined
          ? parsed.data.companyName || null
          : undefined,
      isActive: parsed.data.isActive,
    },
    select: {
      id: true,
      fullName: true,
      mobileNumber: true,
      email: true,
      city: true,
      companyName: true,
      isPhoneVerified: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
      _count: { select: { enquiries: true } },
    },
  });

  // If admin deactivates a customer, revoke active sessions immediately
  if (parsed.data.isActive === false) {
    await prisma.session.deleteMany({ where: { userId: id } });
  }

  return NextResponse.json({ success: true, customer: updated });
}
