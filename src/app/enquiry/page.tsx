import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { EnquiryFormClient } from "@/components/EnquiryFormClient";

export const metadata: Metadata = {
  title: "Submit Enquiry",
  description:
    "Submit a security guard or housekeeping manpower enquiry to Kradha Security & Housekeeping Services, Kanpur.",
};

export default async function SubmitEnquiryPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const user = await getCurrentUser();
  const params = await searchParams;
  const rawType = (params.type || "").toUpperCase();
  const initialType: "SECURITY" | "HOUSEKEEPING" | "BOTH" =
    rawType === "HOUSEKEEPING" || rawType === "BOTH" ? rawType : "SECURITY";

  if (!user) {
    const nextPath =
      rawType ? `/enquiry?type=${encodeURIComponent(rawType)}` : "/enquiry";
    redirect(`/auth?next=${encodeURIComponent(nextPath)}`);
  }

  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <div className="container-page">
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <span className="section-eyebrow">Staffing Request Form</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Submit Your Service Enquiry
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Provide your staffing count, site address in Kanpur, and duty
            requirements. Our team will review and reach out promptly.
          </p>
        </div>

        <EnquiryFormClient
          user={{
            fullName: user.fullName,
            mobileNumber: user.mobileNumber,
            companyName: user.companyName,
            city: user.city,
          }}
          initialType={initialType}
        />
      </div>
    </section>
  );
}
