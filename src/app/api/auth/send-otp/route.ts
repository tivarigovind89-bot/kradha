import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendOtpSchema } from "@/lib/validation";
import { generateOtpCode, hashOtp, normalizeIndianPhone } from "@/lib/security";
import { sendOtpSms } from "@/lib/sms";

const OTP_TTL_MS = 5 * 60 * 1000;
const OTP_COOLDOWN_MS = 30 * 1000;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = sendOtpSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid mobile number." },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeIndianPhone(parsed.data.mobileNumber);
    if (!normalizedPhone) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { mobileNumber: normalizedPhone },
    });

    if (!user || user.role !== "CUSTOMER") {
      return NextResponse.json(
        {
          error:
            "No customer account found with this mobile number. Please register first.",
          needsRegistration: true,
        },
        { status: 404 }
      );
    }

    if (!user.isActive) {
      return NextResponse.json(
        {
          error:
            "Your account has been temporarily deactivated. Please contact our Kanpur office.",
        },
        { status: 403 }
      );
    }

    const purpose = user.isPhoneVerified ? "LOGIN" : "REGISTER";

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

    const otpCode = generateOtpCode();
    const codeHash = hashOtp(normalizedPhone, otpCode, purpose);

    await prisma.otpVerification.create({
      data: {
        phone: normalizedPhone,
        purpose,
        codeHash,
        expiresAt: new Date(Date.now() + OTP_TTL_MS),
      },
    });

    const smsResult = await sendOtpSms(normalizedPhone, otpCode, purpose);

    return NextResponse.json({
      success: true,
      phone: normalizedPhone,
      purpose,
      expiresInSeconds: OTP_TTL_MS / 1000,
      cooldownSeconds: OTP_COOLDOWN_MS / 1000,
      provider: smsResult.provider,
      sandboxMode: smsResult.sandboxMode,
      devOtp: smsResult.sandboxMode ? smsResult.devOtp : undefined,
      message: smsResult.message,
    });
  } catch (err) {
    console.error("[POST /api/auth/send-otp]", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to send OTP right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

