
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactMessageSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const parsed = contactMessageSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Invalid contact message.",
        },
        { status: 400 }
      );
    }

    const record = await prisma.contactMessage.create({
      data: {
        fullName: parsed.data.fullName.trim(),
        phone: parsed.data.phone.trim(),
        email: parsed.data.email?.trim() || null,
        subject: parsed.data.subject.trim(),
        message: parsed.data.message.trim(),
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
        message:
          "Thank you for contacting ADGF FORCES SECURITY PVT.LTD. Our Kanpur team will reach out shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/contact]", error);

    return NextResponse.json(
      {
        error:
          "Unable to send message right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

