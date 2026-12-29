import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { CustomerAuthPortal } from "@/components/CustomerAuthPortal";
import { getCurrentUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Customer Registration & OTP Login",
  description:
    "Register or log in using SMS OTP verification to submit and track security and housekeeping staff enquiries with Kradha Security.",
};

export default async function AuthPage() {
  const user = await getCurrentUser();
  if (user) {
    redirect(user.role === "ADMIN" ? "/admin" : "/dashboard");
  }

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="section-eyebrow">
              <ShieldCheck className="h-3.5 w-3.5" />
              Customer Portal
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Secure Registration &amp; OTP Verification
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Create your Kradha Security &amp; Housekeeping Services account
              once using mobile OTP verification to submit staffing enquiries
              and monitor updates directly from your customer dashboard.
            </p>

            <ul className="mt-7 space-y-3.5">
              {[
                {
                  title: "Verified Mobile Authentication",
                  text: "Every account is protected with a one-time SMS OTP before login is allowed.",
                },
                {
                  title: "Faster Repeat Enquiries",
                  text: "Your name and verified mobile number auto-fill on every staffing request.",
                },
                {
                  title: "Live Status Tracking",
                  text: "Check whether your enquiry is New, In Progress, Contacted, or Completed.",
                },
              ].map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <div>
                    <p className="text-sm font-bold text-navy-900">{item.title}</p>
                    <p className="mt-0.5 text-xs text-slate-600">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-6 inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Lock className="h-3.5 w-3.5 text-gold-600" />
              Your contact details are used solely to process your service enquiry.
            </p>
          </div>

          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <Suspense
              fallback={
                <div className="h-96 w-full max-w-lg animate-pulse rounded-2xl bg-slate-200" />
              }
            >
              <CustomerAuthPortal />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
