import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, destroyCurrentSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    await destroyCurrentSession();
    const response = NextResponse.json({ success: true });
    clearSessionCookie(response, request);
    return response;
  } catch (err) {
    console.error("[POST /api/auth/logout]", err);
    const response = NextResponse.json({ success: true });
    clearSessionCookie(response, request);
    return response;
  }
}

