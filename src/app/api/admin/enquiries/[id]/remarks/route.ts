
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { addEnquiryRemarkSchema } from "@/lib/validation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    if (user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Forbidden." },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    if (!id?.trim()) {
      return NextResponse.json(
        { error: "Enquiry ID is required." },
        { status: 400 }
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON body." },
        { status: 400 }
      );
    }

    const parsed = addEnquiryRemarkSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message || "Invalid remark.",
        },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const existing = await tx.enquiry.findUnique({
        where: { id },
        select: { id: true },
      });

      if (!existing) {
        return null;
      }

      const remark = await tx.enquiryRemark.create({
        data: {
          enquiryId: id,
          adminId: user.id,
          note: parsed.data.note,
        },
        include: {
          admin: {
            select: {
              id: true,
              fullName: true,
            },
          },
        },
      });

      await tx.enquiry.update({
        where: { id },
        data: { updatedAt: new Date() },
      });

      return remark;
    });

    if (!result) {
      return NextResponse.json(
        { error: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        remark: result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin enquiry remark error:", error);

    return NextResponse.json(
      { error: "Unable to add enquiry remark." },
      { status: 500 }
    );
  }
}
