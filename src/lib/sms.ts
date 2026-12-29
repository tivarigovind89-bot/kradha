export type SmsProviderName = "sandbox" | "msg91" | "fast2sms" | "twilio";

export interface SendOtpResult {
  provider: SmsProviderName;
  delivered: boolean;
  sandboxMode: boolean;
  devOtp?: string;
  message: string;
}

export function getActiveSmsProvider(): SmsProviderName {
  const raw = (process.env.SMS_PROVIDER || "sandbox").toLowerCase().trim();
  if (raw === "msg91" || raw === "fast2sms" || raw === "twilio") {
    return raw;
  }
  return "sandbox";
}

export function isSandboxOtpAllowed(): boolean {
  if (process.env.ALLOW_SANDBOX_OTP === "true") return true;
  if (process.env.ALLOW_SANDBOX_OTP === "false") return false;
  return process.env.NODE_ENV !== "production";
}

export async function sendOtpSms(
  normalizedPhone: string,
  otpCode: string,
  purpose: "REGISTER" | "LOGIN"
): Promise<SendOtpResult> {
  const provider = getActiveSmsProvider();
  const digitsNoPlus = normalizedPhone.replace(/\D/g, "");
  const tenDigit = digitsNoPlus.slice(-10);

  if (provider === "msg91") {
    const authKey = process.env.MSG91_AUTH_KEY;
    const templateId = process.env.MSG91_TEMPLATE_ID;
    if (!authKey || !templateId) {
      throw new Error(
        "MSG91 gateway is selected, but MSG91_AUTH_KEY or MSG91_TEMPLATE_ID is missing."
      );
    }
    const res = await fetch("https://control.msg91.com/api/v5/otp", {
      method: "POST",
      headers: {
        authkey: authKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        template_id: templateId,
        mobile: digitsNoPlus,
        otp: otpCode,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`MSG91 SMS delivery failed (${res.status}): ${detail}`);
    }
    return {
      provider: "msg91",
      delivered: true,
      sandboxMode: false,
      message: "OTP sent to your mobile number via SMS.",
    };
  }

  if (provider === "fast2sms") {
    const apiKey = process.env.FAST2SMS_API_KEY;
    if (!apiKey) {
      throw new Error(
        "Fast2SMS gateway is selected, but FAST2SMS_API_KEY is missing."
      );
    }
    const res = await fetch("https://www.fast2sms.com/dev/bulkV2", {
      method: "POST",
      headers: {
        authorization: apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        route: "otp",
        variables_values: otpCode,
        numbers: tenDigit,
      }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Fast2SMS delivery failed (${res.status}): ${detail}`);
    }
    return {
      provider: "fast2sms",
      delivered: true,
      sandboxMode: false,
      message: "OTP sent to your mobile number via SMS.",
    };
  }

  if (provider === "twilio") {
    const sid = process.env.TWILIO_ACCOUNT_SID;
    const token = process.env.TWILIO_AUTH_TOKEN;
    const from = process.env.TWILIO_FROM_NUMBER;
    if (!sid || !token || !from) {
      throw new Error(
        "Twilio gateway is selected, but TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, or TWILIO_FROM_NUMBER is missing."
      );
    }
    const body = new URLSearchParams({
      To: normalizedPhone,
      From: from,
      Body: `Your Kradha Security & Housekeeping Services verification OTP is ${otpCode}. It expires in 5 minutes. Do not share this code.`,
    });
    const auth = Buffer.from(`${sid}:${token}`).toString("base64");
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      }
    );
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Twilio SMS delivery failed (${res.status}): ${detail}`);
    }
    return {
      provider: "twilio",
      delivered: true,
      sandboxMode: false,
      message: "OTP sent to your mobile number via SMS.",
    };
  }

  // Sandbox mode (no live SMS gateway configured yet)
  if (!isSandboxOtpAllowed()) {
    throw new Error(
      "SMS OTP gateway is not configured for production. Set SMS_PROVIDER and gateway credentials."
    );
  }
  console.info(
    `[KRADHA SANDBOX OTP] purpose=${purpose} phone=${normalizedPhone} otp=${otpCode}`
  );
  return {
    provider: "sandbox",
    delivered: true,
    sandboxMode: true,
    devOtp: otpCode,
    message:
      "Sandbox SMS mode active: OTP generated locally for testing (configure MSG91/Fast2SMS/Twilio for live SMS).",
  };
}
