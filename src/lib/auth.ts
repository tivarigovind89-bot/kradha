import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "./prisma";
import { generateSessionToken, hashSessionToken } from "./security";

export const SESSION_COOKIE_NAME = "kradha_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function shouldUseSecureCookie(request?: NextRequest): boolean {
  if (process.env.FORCE_SECURE_COOKIES === "true") return true;
  if (process.env.FORCE_SECURE_COOKIES === "false") return false;
  if (request) {
    const forwardedProto = request.headers.get("x-forwarded-proto");
    if (forwardedProto) {
      return forwardedProto.split(",")[0].trim() === "https";
    }
    return request.nextUrl.protocol === "https:";
  }
  return process.env.NODE_ENV === "production";
}

export interface SessionUser {
  id: string;
  role: "CUSTOMER" | "ADMIN";
  fullName: string;
  mobileNumber: string | null;
  email: string | null;
  city: string;
  companyName: string | null;
  isPhoneVerified: boolean;
  isActive: boolean;
  createdAt: Date;
}

export async function createSession(userId: string): Promise<{
  rawToken: string;
  expiresAt: Date;
}> {
  const rawToken = generateSessionToken();
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  await prisma.session.create({
    data: {
      tokenHash,
      userId,
      expiresAt,
    },
  });

  return { rawToken, expiresAt };
}

export function attachSessionCookie(
  response: NextResponse,
  rawToken: string,
  expiresAt: Date,
  request?: NextRequest
): void {
  response.cookies.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(request),
    path: "/",
    expires: expiresAt,
  });
}

export function clearSessionCookie(
  response: NextResponse,
  request?: NextRequest
): void {
  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(request),
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!rawToken) return null;

    const tokenHash = hashSessionToken(rawToken);
    const session = await prisma.session.findUnique({
      where: { tokenHash },
      include: {
        user: {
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
        },
      },
    });

    if (!session) return null;
    if (session.expiresAt < new Date()) {
      await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
      return null;
    }
    if (!session.user.isActive) return null;
    if (session.user.role === "CUSTOMER" && !session.user.isPhoneVerified) {
      return null;
    }

    return {
      ...session.user,
      role: session.user.role === "ADMIN" ? "ADMIN" : "CUSTOMER",
    };
  } catch {
    return null;
  }
}

export async function destroyCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return;
  const tokenHash = hashSessionToken(rawToken);
  await prisma.session.deleteMany({ where: { tokenHash } });
}

