
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Admin access required." },
        { status: 403 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const q = searchParams.get("q")?.trim() || "";
    const status = searchParams.get("status");
    const type = searchParams.get("type");

    const enquiries = await prisma.enquiry.findMany({
      where: {
        ...(q
          ? {
              OR: [
                { customerName: { contains: q } },
                { mobileNumber: { contains: q } },
                { companyName: { contains: q } },
                { referenceCode: { contains: q } },
                { address: { contains: q } },
              ],
            }
          : {}),
        ...(status ? { status: status as never } : {}),
        ...(type ? { enquiryType: type as never } : {}),
      },
      orderBy: { createdAt: "desc" },
      include: {
        customer: {
          select: {
            id: true,
            fullName: true,
            mobileNumber: true,
            email: true,
          },
        },
        remarks: {
          orderBy: { createdAt: "desc" },
          include: {
            admin: {
              select: {
                id: true,
                fullName: true,
              },
            },
          },
        },
      },
    });

    return NextResponse.json({
      success: true,
      total: enquiries.length,
      enquiries,
    });
  } catch (error) {
    console.error("[GET /api/admin/enquiries]", error);

    return NextResponse.json(
      { error: "Unable to fetch enquiries." },
      { status: 500 }
    );
  }
}

