import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();

  const where: Record<string, unknown> = { role: "CUSTOMER" };
  if (q) {
    where.OR = [
      { fullName: { contains: q } },
      { mobileNumber: { contains: q } },
      { email: { contains: q } },
      { companyName: { contains: q } },
      { city: { contains: q } },
    ];
  }

  const customers = await prisma.user.findMany({
    where,
    orderBy: { createdAt: "desc" },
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
      _count: {
        select: { enquiries: true },
      },
    },
  });

  return NextResponse.json({ customers });
}

