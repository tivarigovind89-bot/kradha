import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { HOUSEKEEPING_SERVICES, SECURITY_SERVICES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Security guard services and housekeeping manpower services in Kanpur for factories, offices, residential societies, and commercial buildings.",
};

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white sm:py-16">
        <div className="container-page">
          <span className="section-eyebrow-dark">Our Services</span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold sm:text-5xl">
            Professional Security &amp; Housekeeping Manpower in Kanpur
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Choose a dedicated security team, housekeeping crew, or an
            integrated combo package tailored to your building size, shift
            schedule, and operational standards.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/services/security-guards" className="btn-gold">
              <ShieldCheck className="h-4 w-4" />
              Security Guard Services
            </Link>
            <Link href="/services/housekeeping" className="btn-outline-light">
              <Sparkles className="h-4 w-4 text-gold-300" />
              Housekeeping Services
            </Link>
          </div>
        </div>
      </section>

      {/* Security Division */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">Division A Â· Protection</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Security Guard Services
              </h2>
            </div>
            <Link
              href="/services/security-guards"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-700"
            >
              View Security Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {SECURITY_SERVICES.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} />
            ))}
          </div>
        </div>
      </section>

      {/* Housekeeping Division */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">Division B Â· Facility Care</span>
              <h2 className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Housekeeping Services
              </h2>
            </div>
            <Link
              href="/services/housekeeping"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-700"
            >
              View Housekeeping Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {HOUSEKEEPING_SERVICES.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} />
            ))}
          </div>
        </div>
      </section>

      {/* Combined Contract Banner */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="overflow-hidden rounded-2xl bg-navy-900 p-8 text-white shadow-elevated sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="section-eyebrow-dark">
                  <Layers className="h-3.5 w-3.5" />
                  Integrated Facility Package
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  Need Both Security Guards &amp; Housekeeping Staff?
                </h2>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Streamline vendor management with one accountable Kanpur
                  partner. One supervisor, unified attendance reporting, and
                  consistent standards across gates, lobbies, floors, and
                  washrooms.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold-400" />
                    Consolidated Monthly Billing
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold-400" />
                    Single Operations Point of Contact
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <Link href="/enquiry?type=BOTH" className="btn-gold py-3 text-center">
                  Request Combined Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/contact" className="btn-outline-light py-3 text-center">
                  Speak With Owner
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

