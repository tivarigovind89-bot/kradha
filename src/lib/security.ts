import crypto from "crypto";

const SCRYPT_KEYLEN = 64;

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(password, salt, SCRYPT_KEYLEN, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const expected = Buffer.from(expectedHex, "hex");
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(password, salt, expected.length, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function generateOtpCode(): string {
  return String(crypto.randomInt(100000, 1000000));
}

function getOtpSecret(): string {
  return (
    process.env.OTP_SECRET ||
    process.env.SESSION_SECRET ||
    "kradha-local-dev-otp-secret-change-in-production"
  );
}

export function hashOtp(phone: string, code: string, purpose: string): string {
  return crypto
    .createHmac("sha256", getOtpSecret())
    .update(`${purpose}:${phone}:${code}`)
    .digest("hex");
}

export function verifyOtpHash(
  phone: string,
  code: string,
  purpose: string,
  storedHash: string
): boolean {
  const actual = Buffer.from(hashOtp(phone, code, purpose), "hex");
  const expected = Buffer.from(storedHash, "hex");
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString("base64url");
}

export function hashSessionToken(rawToken: string): string {
  const secret =
    process.env.SESSION_SECRET ||
    "kradha-local-dev-session-secret-change-in-production";
  return crypto
    .createHmac("sha256", secret)
    .update(rawToken)
    .digest("hex");
}

/**
 * Normalizes an Indian mobile number into E.164 format (+91XXXXXXXXXX).
 * Returns null if the input does not resolve to a valid 10-digit Indian mobile number.
 */
export function normalizeIndianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  let national = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    national = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    national = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(national)) {
    return null;
  }
  return `+91${national}`;
}

export function formatPhoneDisplay(phone: string | null | undefined): string {
  if (!phone) return "â€”";
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return phone;
}

