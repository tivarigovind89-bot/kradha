"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Loader2,
  Phone,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { formatPhoneDisplay } from "@/lib/security-client";

type AuthTab = "register" | "login";

interface OtpChallenge {
  phone: string;
  purpose: "REGISTER" | "LOGIN";
  message: string;
  sandboxMode: boolean;
  devOtp?: string;
}

export function CustomerAuthPortal({ defaultTab = "register" }: { defaultTab?: AuthTab }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/dashboard";
  const safeNext = nextUrl.startsWith("/") && !nextUrl.startsWith("//") ? nextUrl : "/dashboard";

  const [tab, setTab] = useState<AuthTab>(
    searchParams.get("tab") === "login" ? "login" : defaultTab
  );
  const [step, setStep] = useState<"form" | "otp">("form");

  // Registration fields
  const [regForm, setRegForm] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    city: "Kanpur",
    companyName: "",
  });

  // Login field
  const [loginPhone, setLoginPhone] = useState("");

  // OTP state
  const [otpChallenge, setOtpChallenge] = useState<OtpChallenge | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  function switchTab(next: AuthTab) {
    setTab(next);
    setStep("form");
    setOtpChallenge(null);
    setOtpCode("");
    setError("");
    setInfo("");
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(regForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        if (data.alreadyRegistered) {
          setLoginPhone(regForm.mobileNumber);
          setTab("login");
        }
        return;
      }
      setOtpChallenge({
        phone: data.phone,
        purpose: data.purpose,
        message: data.message,
        sandboxMode: Boolean(data.sandboxMode),
        devOtp: data.devOtp,
      });
      setCooldown(data.cooldownSeconds || 30);
      setStep("otp");
      setInfo(`A 6-digit OTP has been sent to ${formatPhoneDisplay(data.phone)}.`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLoginSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobileNumber: loginPhone, purpose: "LOGIN" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send OTP.");
        if (data.needsRegistration) {
          setRegForm((prev) => ({ ...prev, mobileNumber: loginPhone }));
        }
        return;
      }
      setOtpChallenge({
        phone: data.phone,
        purpose: data.purpose,
        message: data.message,
        sandboxMode: Boolean(data.sandboxMode),
        devOtp: data.devOtp,
      });
      setCooldown(data.cooldownSeconds || 30);
      setStep("otp");
      setInfo(`A 6-digit OTP has been sent to ${formatPhoneDisplay(data.phone)}.`);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    if (!otpChallenge || cooldown > 0) return;
    setError("");
    setInfo("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobileNumber: otpChallenge.phone,
          purpose: otpChallenge.purpose,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to resend OTP.");
        if (data.retryAfterSec) setCooldown(data.retryAfterSec);
        return;
      }
      setOtpChallenge({
        phone: data.phone,
        purpose: data.purpose,
        message: data.message,
        sandboxMode: Boolean(data.sandboxMode),
        devOtp: data.devOtp,
      });
      setOtpCode("");
      setCooldown(data.cooldownSeconds || 30);
      setInfo("A fresh 6-digit OTP has been sent.");
    } catch {
      setError("Network error while resending OTP.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!otpChallenge) return;
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobileNumber: otpChallenge.phone,
          otp: otpCode.trim(),
          purpose: otpChallenge.purpose,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "OTP verification failed.");
        return;
      }
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Network error during verification. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated sm:p-8">
      {/* Header Tabs */}
      {step === "form" && (
        <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => switchTab("register")}
            className={`inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
              tab === "register"
                ? "bg-navy-900 text-white shadow-sm"
                : "text-slate-600 hover:text-navy-900"
            }`}
          >
            <UserPlus className="h-4 w-4" />
            New Registration
          </button>
          <button
            type="button"
            onClick={() => switchTab("login")}
            className={`inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
              tab === "login"
                ? "bg-navy-900 text-white shadow-sm"
                : "text-slate-600 hover:text-navy-900"
            }`}
          >
            <KeyRound className="h-4 w-4" />
            Login with OTP
          </button>
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {info && !error && (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{info}</span>
        </div>
      )}

      {/* Step 1: Registration Form */}
      {step === "form" && tab === "register" && (
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Customer Registration
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter your details and verify your mobile number via SMS OTP to
              submit and track staffing enquiries.
            </p>
          </div>

          <div>
            <label htmlFor="reg-name" className="mb-1.5 block text-sm font-semibold text-navy-900">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="reg-name"
              type="text"
              required
              className="input-field"
              placeholder="e.g., Rajesh Verma"
              value={regForm.fullName}
              onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="reg-phone" className="mb-1.5 block text-sm font-semibold text-navy-900">
              Mobile Number (OTP Verification) <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                +91
              </span>
              <input
                id="reg-phone"
                type="tel"
                inputMode="numeric"
                required
                className="input-field rounded-l-none"
                placeholder="10-digit mobile number"
                value={regForm.mobileNumber}
                onChange={(e) =>
                  setRegForm({ ...regForm, mobileNumber: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-city" className="mb-1.5 block text-sm font-semibold text-navy-900">
                City <span className="text-red-500">*</span>
              </label>
              <input
                id="reg-city"
                type="text"
                required
                className="input-field"
                placeholder="Kanpur"
                value={regForm.city}
                onChange={(e) => setRegForm({ ...regForm, city: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-sm font-semibold text-navy-900">
                Email <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="reg-email"
                type="email"
                className="input-field"
                placeholder="you@company.com"
                value={regForm.email}
                onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-company" className="mb-1.5 block text-sm font-semibold text-navy-900">
              Company / Organization Name{" "}
              <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <input
              id="reg-company"
              type="text"
              className="input-field"
              placeholder="Factory, office, or society name"
              value={regForm.companyName}
              onChange={(e) =>
                setRegForm({ ...regForm, companyName: e.target.value })
              }
            />
          </div>

          <button type="submit" disabled={loading} className="btn-gold w-full py-3">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Verification OTP...
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                Register &amp; Send OTP
              </>
            )}
          </button>
        </form>
      )}

      {/* Step 1: Login Form */}
      {step === "form" && tab === "login" && (
        <form onSubmit={handleLoginSendOtp} className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Customer OTP Login
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter your registered mobile number to receive a one-time password
              (OTP) via SMS.
            </p>
          </div>

          <div>
            <label htmlFor="login-phone" className="mb-1.5 block text-sm font-semibold text-navy-900">
              Registered Mobile Number <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <span className="inline-flex items-center rounded-l-lg border border-r-0 border-slate-300 bg-slate-50 px-3 text-sm font-semibold text-slate-700">
                +91
              </span>
              <input
                id="login-phone"
                type="tel"
                inputMode="numeric"
                required
                className="input-field rounded-l-none"
                placeholder="Enter 10-digit mobile number"
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-gold w-full py-3">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending OTP...
              </>
            ) : (
              <>
                <Phone className="h-4 w-4" />
                Send Login OTP
              </>
            )}
          </button>

          <p className="text-center text-xs text-slate-500">
            New customer?{" "}
            <button
              type="button"
              onClick={() => switchTab("register")}
              className="font-semibold text-navy-800 underline underline-offset-2 hover:text-gold-700"
            >
              Register here first
            </button>
          </p>
        </form>
      )}

      {/* Step 2: Verify OTP */}
      {step === "otp" && otpChallenge && (
        <form onSubmit={handleVerifyOtp} className="space-y-5">
          <button
            type="button"
            onClick={() => {
              setStep("form");
              setError("");
              setInfo("");
              setOtpCode("");
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-navy-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Change mobile number
          </button>

          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Verify Your Mobile Number
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter the 6-digit OTP sent to{" "}
              <strong className="font-semibold text-navy-900">
                {formatPhoneDisplay(otpChallenge.phone)}
              </strong>
              . Valid for 5 minutes.
            </p>
          </div>

          {/* Transparent Sandbox Mode Banner when live SMS gateway is not yet configured */}
          {otpChallenge.sandboxMode && otpChallenge.devOtp && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
              <p className="font-bold text-amber-900">
                Test / Sandbox SMS Mode Active
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-800">
                Live SMS gateway credentials (MSG91 / Fast2SMS / Twilio) are not
                configured in <code>.env</code> yet. Use this test OTP to verify
                your mobile number:
              </p>
              <div className="mt-2.5 flex items-center justify-between rounded-lg border border-amber-200 bg-white px-4 py-2">
                <span className="font-mono text-2xl font-bold tracking-[0.35em] text-navy-900">
                  {otpChallenge.devOtp}
                </span>
                <button
                  type="button"
                  onClick={() => setOtpCode(otpChallenge.devOtp || "")}
                  className="rounded-md bg-navy-900 px-3 py-1 text-xs font-semibold text-gold-300 hover:bg-navy-800"
                >
                  Auto-fill
                </button>
              </div>
            </div>
          )}

          <div>
            <label htmlFor="otp-code" className="mb-1.5 block text-sm font-semibold text-navy-900">
              6-Digit OTP Code
            </label>
            <input
              id="otp-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              required
              className="input-field text-center font-mono text-2xl font-bold tracking-[0.4em]"
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢"
              value={otpCode}
              onChange={(e) =>
                setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
            />
          </div>

          <button
            type="submit"
            disabled={loading || otpCode.length !== 6}
            className="btn-gold w-full py-3"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying OTP...
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" />
                Verify OTP &amp; Continue
              </>
            )}
          </button>

          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>Didn&apos;t receive the code?</span>
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={cooldown > 0 || loading}
              className="font-semibold text-navy-800 underline underline-offset-2 disabled:cursor-not-allowed disabled:text-slate-400"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6 border-t border-slate-100 pt-4 text-center text-xs text-slate-500">
        Company owner or administrator?{" "}
        <Link
          href="/admin/login"
          className="font-semibold text-navy-800 hover:text-gold-700"
        >
          Admin Portal Login â†’
        </Link>
      </div>
    </div>
  );
}

