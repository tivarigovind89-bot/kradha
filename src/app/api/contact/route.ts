import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid contact message." },
        { status: 400 }
      );
    }

    const record = await prisma.contactMessage.create({
      data: {
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: "NEW",
      },
      select: {
        id: true,
        fullName: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        contact: record,
        message: "Thank you for contacting Kradha Security & Housekeeping Services. Our Kanpur team will reach out shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/contact]", err);
    return NextResponse.json(
      { error: "Unable to send message right now. Please try again." },
      { status: 500 }
    );
  }
}
