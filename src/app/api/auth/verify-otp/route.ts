import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyOtpSchema } from "@/lib/validation";
import { normalizeIndianPhone, verifyOtpHash } from "@/lib/security";
import { attachSessionCookie, createSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = verifyOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid OTP submission." },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeIndianPhone(parsed.data.mobileNumber);
    if (!normalizedPhone) {
      return NextResponse.json(
        { error: "Invalid mobile number." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { mobileNumber: normalizedPhone },
    });

    if (!user || user.role !== "CUSTOMER") {
      return NextResponse.json(
        { error: "Account not found. Please register first." },
        { status: 404 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        { error: "This account is deactivated. Please contact our office." },
        { status: 403 }
      );
    }

    const record = await prisma.otpVerification.findFirst({
      where: {
        phone: normalizedPhone,
        consumedAt: null,
      },
      orderBy: { createdAt: "desc" },
    });

    if (!record) {
      return NextResponse.json(
        { error: "No active OTP found. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (record.expiresAt < new Date()) {
      return NextResponse.json(
        { error: "This OTP has expired. Please request a fresh OTP." },
        { status: 400 }
      );
    }

    if (record.attempts >= record.maxAttempts) {
      return NextResponse.json(
        { error: "Too many incorrect attempts. Please request a new OTP." },
        { status: 429 }
      );
    }

    const matches = verifyOtpHash(
      normalizedPhone,
      parsed.data.otp,
      record.purpose,
      record.codeHash
    );

    if (!matches) {
      await prisma.otpVerification.update({
        where: { id: record.id },
        data: { attempts: { increment: 1 } },
      });
      const remaining = Math.max(0, record.maxAttempts - (record.attempts + 1));
      return NextResponse.json(
        {
          error:
            remaining > 0
              ? `Incorrect OTP. ${remaining} attempt(s) remaining.`
              : "Incorrect OTP. Maximum attempts reached â€” please request a new OTP.",
        },
        { status: 400 }
      );
    }

    // Mark OTP consumed & verify customer mobile number
    await prisma.$transaction([
      prisma.otpVerification.update({
        where: { id: record.id },
        data: { consumedAt: new Date() },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: { isPhoneVerified: true },
      }),
    ]);

    const { rawToken, expiresAt } = await createSession(user.id);

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        role: "CUSTOMER",
        fullName: user.fullName,
        mobileNumber: user.mobileNumber,
        email: user.email,
        city: user.city,
        companyName: user.companyName,
        isPhoneVerified: true,
      },
    });
    attachSessionCookie(response, rawToken, expiresAt, request);
    return response;
  } catch (err) {
    console.error("[POST /api/auth/verify-otp]", err);
    return NextResponse.json(
      { error: "OTP verification failed. Please try again." },
      { status: 500 }
    );
  }
}

