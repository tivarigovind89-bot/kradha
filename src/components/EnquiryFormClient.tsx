"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { formatPhoneDisplay } from "@/lib/security-client";
import { SERVICE_TYPE_LABELS } from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/site-config";

interface ProfileProps {
  fullName: string;
  mobileNumber: string | null;
  companyName: string | null;
  city: string;
}

export function EnquiryFormClient({
  user,
  initialType,
}: {
  user: ProfileProps;
  initialType: "SECURITY" | "HOUSEKEEPING" | "BOTH";
}) {
  const router = useRouter();
  const [form, setForm] = useState({
    enquiryType: initialType,
    companyName: user.companyName || "",
    requiredStaffCount: "2",
    address: "",
    description: "",
    customerRemark: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<{
    referenceCode: string;
    enquiryType: string;
    requiredStaffCount: number;
    companyName: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          requiredStaffCount: Number(form.requiredStaffCount),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your enquiry.");
        return;
      }
      setCreated(data.enquiry);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (created) {
    const waText = `Hello Kradha Security & Housekeeping Services, I just submitted Enquiry Ref: ${created.referenceCode} for ${SERVICE_TYPE_LABELS[created.enquiryType]} (${created.requiredStaffCount} staff) at ${created.companyName}.`;
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-elevated sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <span className="mt-4 inline-block rounded-full border border-gold-300 bg-gold-50 px-3.5 py-1 font-mono text-xs font-bold text-gold-700">
          Reference ID: {created.referenceCode}
        </span>
        <h2 className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
          Enquiry Submitted Successfully
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Thank you, <strong>{user.fullName}</strong>. Your request for{" "}
          <strong>{created.requiredStaffCount}</strong> staff (
          {SERVICE_TYPE_LABELS[created.enquiryType]}) has been saved to our
          Kanpur operations dashboard. Our team will contact you on{" "}
          <strong>{formatPhoneDisplay(user.mobileNumber)}</strong>.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard" className="btn-navy px-6 py-3">
            View My Enquiries
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={getWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            Share on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setCreated(null);
              setForm((prev) => ({
                ...prev,
                address: "",
                description: "",
                customerRemark: "",
              }));
            }}
            className="btn-outline-navy"
          >
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated sm:p-9"
    >
      {error && (
        <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Auto-fetched profile identity */}
      <div className="mb-6 rounded-xl border border-navy-100 bg-navy-50/70 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.12em] text-navy-800">
            Fetched From Your Verified Profile
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            OTP Verified
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Customer Name
            </label>
            <input
              type="text"
              readOnly
              value={user.fullName}
              className="input-field cursor-not-allowed bg-white/80 font-semibold text-navy-900"
            />
          </div>
          <div>
            <label className="mb-1 flex items-center gap-1 text-xs font-semibold text-slate-600">
              <Phone className="h-3 w-3" />
              Mobile Number
            </label>
            <input
              type="text"
              readOnly
              value={formatPhoneDisplay(user.mobileNumber)}
              className="input-field cursor-not-allowed bg-white/80 font-semibold text-navy-900"
            />
          </div>
        </div>
      </div>

      {/* Enquiry Type selector */}
      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-navy-900">
          Enquiry Type <span className="text-red-500">*</span>
        </label>
        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              { value: "SECURITY", label: "Security Services", desc: "Guards & gate officers" },
              { value: "HOUSEKEEPING", label: "Housekeeping Services", desc: "Cleaning & maintenance" },
              { value: "BOTH", label: "Both Services", desc: "Integrated facility team" },
            ] as const
          ).map((option) => {
            const active = form.enquiryType === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setForm({ ...form, enquiryType: option.value })}
                className={`rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-navy-900 bg-navy-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-navy-900 hover:border-gold-400"
                }`}
              >
                <p className="text-sm font-bold">{option.label}</p>
                <p
                  className={`mt-0.5 text-xs ${
                    active ? "text-gold-300" : "text-slate-500"
                  }`}
                >
                  {option.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enq-company"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy-900"
          >
            <Building2 className="h-4 w-4 text-gold-600" />
            Company / Organization Name <span className="text-red-500">*</span>
          </label>
          <input
            id="enq-company"
            type="text"
            required
            className="input-field"
            placeholder="e.g., ABC Industries Pvt. Ltd."
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
          />
        </div>

        <div>
          <label
            htmlFor="enq-staff"
            className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy-900"
          >
            <Users className="h-4 w-4 text-gold-600" />
            Required Number of Staff <span className="text-red-500">*</span>
          </label>
          <input
            id="enq-staff"
            type="number"
            min={1}
            max={5000}
            required
            className="input-field"
            value={form.requiredStaffCount}
            onChange={(e) =>
              setForm({ ...form, requiredStaffCount: e.target.value })
            }
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enq-address"
          className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy-900"
        >
          <MapPin className="h-4 w-4 text-gold-600" />
          Complete Address <span className="text-red-500">*</span>
        </label>
        <textarea
          id="enq-address"
          required
          rows={3}
          className="input-field resize-none"
          placeholder="Building/Plot number, area/industrial estate, landmark, Kanpur PIN code..."
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="enq-desc"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Enquiry Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="enq-desc"
          required
          rows={4}
          className="input-field resize-none"
          placeholder="Describe shift timings (8-hr/12-hr/24×7), site type (factory, office, society), start date, and duties..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="enq-remark"
          className="mb-1.5 block text-sm font-semibold text-navy-900"
        >
          Remark / Additional Requirements{" "}
          <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="enq-remark"
          rows={3}
          className="input-field resize-none"
          placeholder="Any specific uniform preference, police verification note, urgent deployment date, or best time to call..."
          value={form.customerRemark}
          onChange={(e) => setForm({ ...form, customerRemark: e.target.value })}
        />
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Your enquiry will be linked to your verified account for tracking.
        </p>
        <button type="submit" disabled={loading} className="btn-gold px-7 py-3">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Enquiry...
            </>
          ) : (
            <>
              Submit Staff Enquiry
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
