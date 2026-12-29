import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { addEnquiryRemarkSchema } from "@/lib/validation";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (user.role !== "ADMIN") return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  const { id } = await context.params;
  const body = await request.json();
  const parsed = addEnquiryRemarkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid remark." },
      { status: 400 }
    );
  }

  const existing = await prisma.enquiry.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  const remark = await prisma.enquiryRemark.create({
    data: {
      enquiryId: id,
      adminId: user.id,
      note: parsed.data.note,
    },
    include: {
      admin: { select: { id: true, fullName: true } },
    },
  });

  // Bump enquiry updatedAt timestamp
  await prisma.enquiry.update({
    where: { id },
    data: { updatedAt: new Date() },
  });

  return NextResponse.json({ success: true, remark }, { status: 201 });
}
