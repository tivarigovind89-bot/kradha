import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validation";
import { generateOtpCode, hashOtp, normalizeIndianPhone } from "@/lib/security";
import { sendOtpSms } from "@/lib/sms";

const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_COOLDOWN_MS = 30 * 1000;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details." },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeIndianPhone(parsed.data.mobileNumber);
    if (!normalizedPhone) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number (starting with 6â€“9)." },
        { status: 400 }
      );
    }

    const normalizedEmail = parsed.data.email ? parsed.data.email.toLowerCase() : null;

    const existingByPhone = await prisma.user.findUnique({
      where: { mobileNumber: normalizedPhone },
    });

    if (existingByPhone && existingByPhone.role === "ADMIN") {
      return NextResponse.json(
        { error: "This mobile number cannot be registered as a customer." },
        { status: 409 }
      );
    }

    if (existingByPhone && existingByPhone.isPhoneVerified) {
      return NextResponse.json(
        {
          error:
            "This mobile number is already registered and verified. Please switch to the Login with OTP tab.",
          alreadyRegistered: true,
        },
        { status: 409 }
      );
    }

    if (normalizedEmail) {
      const existingByEmail = await prisma.user.findUnique({
        where: { email: normalizedEmail },
      });
      if (existingByEmail && existingByEmail.id !== existingByPhone?.id) {
        return NextResponse.json(
          { error: "This email address is already linked to another account." },
          { status: 409 }
        );
      }
    }

    // Rate-limit OTP generation per phone
    const latestOtp = await prisma.otpVerification.findFirst({
      where: { phone: normalizedPhone, createdAt: { gte: new Date(Date.now() - OTP_COOLDOWN_MS) } },
      orderBy: { createdAt: "desc" },
    });
    if (latestOtp) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((latestOtp.createdAt.getTime() + OTP_COOLDOWN_MS - Date.now()) / 1000)
      );
      return NextResponse.json(
        {
          error: `Please wait ${retryAfterSec} seconds before requesting another OTP.`,
          retryAfterSec,
        },
        { status: 429 }
      );
    }

    if (existingByPhone) {
      await prisma.user.update({
        where: { id: existingByPhone.id },
        data: {
          fullName: parsed.data.fullName,
          email: normalizedEmail,
          city: parsed.data.city,
          companyName: parsed.data.companyName || null,
        },
      });
    } else {
      await prisma.user.create({
        data: {
          role: "CUSTOMER",
          fullName: parsed.data.fullName,
          mobileNumber: normalizedPhone,
          email: normalizedEmail,
          city: parsed.data.city,
          companyName: parsed.data.companyName || null,
          isPhoneVerified: false,
          isActive: true,
        },
      });
    }

    const otpCode = generateOtpCode();
    const codeHash = hashOtp(normalizedPhone, otpCode, "REGISTER");

    await prisma.otpVerification.create({
      data: {
        phone: normalizedPhone,
        purpose: "REGISTER",
        codeHash,
        expiresAt: new Date(Date.now() + OTP_TTL_MS),
      },
    });

    const smsResult = await sendOtpSms(normalizedPhone, otpCode, "REGISTER");

    return NextResponse.json({
      success: true,
      phone: normalizedPhone,
      purpose: "REGISTER",
      expiresInSeconds: OTP_TTL_MS / 1000,
      cooldownSeconds: OTP_COOLDOWN_MS / 1000,
      provider: smsResult.provider,
      sandboxMode: smsResult.sandboxMode,
      devOtp: smsResult.sandboxMode ? smsResult.devOtp : undefined,
      message: smsResult.message,
    });
  } catch (err) {
    console.error("[POST /api/auth/register]", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to process registration right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

