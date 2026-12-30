import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getActiveSmsProvider, isSandboxOtpAllowed } from "@/lib/sms";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const [
    totalCustomers,
    verifiedCustomers,
    totalEnquiries,
    statusGroups,
    typeGroups,
    newContactMessages,
    totalContactMessages,
    recentEnquiries,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.user.count({ where: { role: "CUSTOMER", isPhoneVerified: true } }),
    prisma.enquiry.count(),
    prisma.enquiry.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
    prisma.enquiry.groupBy({
      by: ["enquiryType"],
      _count: { enquiryType: true },
    }),
    prisma.contactMessage.count({ where: { status: "NEW" } }),
    prisma.contactMessage.count(),
    prisma.enquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        referenceCode: true,
        customerName: true,
        companyName: true,
        enquiryType: true,
        requiredStaffCount: true,
        status: true,
        createdAt: true,
      },
    }),
  ]);

  const byStatus: Record<string, number> = {
    NEW: 0,
    IN_PROGRESS: 0,
    CONTACTED: 0,
    COMPLETED: 0,
  };
  for (const g of statusGroups) {
    byStatus[g.status] = g._count.status;
  }

  const byType: Record<string, number> = {
    SECURITY: 0,
    HOUSEKEEPING: 0,
    BOTH: 0,
  };
  for (const g of typeGroups) {
    byType[g.enquiryType] = g._count.enquiryType;
  }

  return NextResponse.json({
    stats: {
      totalCustomers,
      verifiedCustomers,
      totalEnquiries,
      newEnquiries: byStatus.NEW,
      inProgressEnquiries: byStatus.IN_PROGRESS,
      contactedEnquiries: byStatus.CONTACTED,
      completedEnquiries: byStatus.COMPLETED,
      newContactMessages,
      totalContactMessages,
    },
    byStatus,
    byType,
    recentEnquiries,
    system: {
      smsProvider: getActiveSmsProvider(),
      sandboxOtpAllowed: isSandboxOtpAllowed(),
      mapsConfigured: Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY),
      databaseEngine: (process.env.DATABASE_URL || "").startsWith("postgres")
        ? "PostgreSQL"
        : "SQLite (Local Dev)",
      officeLocation: "Bada Chauraha Metro Station, Kanpur, UP 208001",
    },
  });
}

