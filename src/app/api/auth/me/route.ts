
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(80).optional(),
  email: z.union([
    z.string().trim().email("Enter a valid email address."),
    z.literal(""),
  ]).optional(),
  city: z.string().trim().min(2).max(80).optional(),
  companyName: z.string().trim().max(120).optional(),
}).refine(
  (data) => Object.values(data).some((value) => value !== undefined),
  { message: "Please provide at least one field to update." }
);

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { authenticated: false, user: null },
        { status: 401 }
      );
    }

    // Never expose passwordHash or internal database fields.
    const safeUser = {
      id: user.id,
      role: user.role,
      fullName: user.fullName,
      mobileNumber: user.mobileNumber,
      email: user.email,
      city: user.city,
      companyName: user.companyName,
      isPhoneVerified: user.isPhoneVerified,
      isActive: user.isActive,
      createdAt: user.createdAt,
    };

    return NextResponse.json({
      authenticated: true,
      user: safeUser,
    });
  } catch (error) {
    console.error("[GET /api/auth/me]", error);

    return NextResponse.json(
      { error: "Unable to fetch profile." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please login first." },
        { status: 401 }
      );
    }

    if (user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Only customers can update their profile." },
        { status: 403 }
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const parsed = updateProfileSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile details." },
        { status: 400 }
      );
    }

    const data: {
      fullName?: string;
      email?: string | null;
      city?: string;
      companyName?: string | null;
    } = {};

    if (parsed.data.fullName !== undefined) {
      data.fullName = parsed.data.fullName;
    }

    if (parsed.data.email !== undefined) {
      data.email = parsed.data.email.toLowerCase() || null;
    }

    if (parsed.data.city !== undefined) {
      data.city = parsed.data.city;
    }

    if (parsed.data.companyName !== undefined) {
      data.companyName = parsed.data.companyName || null;
    }

    if (data.email) {
      const existingUser = await prisma.user.findFirst({
        where: {
          email: data.email,
          NOT: { id: user.id },
        },
        select: { id: true },
      });

      if (existingUser) {
        return NextResponse.json(
          { error: "This email address is already in use." },
          { status: 409 }
        );
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data,
      select: {
        id: true,
        role: true,
        fullName: true,
        mobileNumber: true,
        email: true,
        city: true,
        companyName: true,
        isPhoneVerified: true,
        isActive: true,
        createdAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profile updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("[PATCH /api/auth/me]", error);

    return NextResponse.json(
      { error: "Unable to update profile right now." },
      { status: 500 }
    );
  }
}


