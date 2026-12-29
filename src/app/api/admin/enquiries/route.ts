import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type")?.toUpperCase();
  const status = searchParams.get("status")?.toUpperCase();
  const q = searchParams.get("q")?.trim();

  const where: Record<string, unknown> = {};
  if (type && ["SECURITY", "HOUSEKEEPING", "BOTH"].includes(type)) {
    where.enquiryType = type;
  }
  if (status && ["NEW", "IN_PROGRESS", "CONTACTED", "COMPLETED"].includes(status)) {
    where.status = status;
  }
  if (q) {
    where.OR = [
      { customerName: { contains: q } },
      { mobileNumber: { contains: q } },
      { companyName: { contains: q } },
      { referenceCode: { contains: q } },
      { address: { contains: q } },
    ];
  }

  const enquiries = await prisma.enquiry.findMany({
    where,
    orderBy: { createdAt: "desc" },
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
        include: {
          admin: {
            select: { id: true, fullName: true },
          },
        },
      },
    },
  });

  return NextResponse.json({ enquiries });
}
