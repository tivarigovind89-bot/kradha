import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone, ShieldCheck } from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { SECURITY_SERVICES, SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Security Guard Services",
  description:
    "Trained and verified security guards for factories, offices, commercial buildings, and residential societies in Kanpur, Uttar Pradesh.",
};

export default function SecurityGuardsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white sm:py-20">
        <img
          src="/images/industrial-security.jpg"
          alt="Kradha Security guards on duty"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        <div className="container-page relative z-10">
          <span className="section-eyebrow-dark">
            <ShieldCheck className="h-3.5 w-3.5" />
            Security Guard Division
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold sm:text-5xl">
            Trained Security Guard Services in Kanpur
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">
            Vigilant, uniformed, and background-verified security guards ready
            to safeguard companies, factories, offices, commercial complexes,
            and residential societies 24 hours a day.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/enquiry?type=SECURITY" className="btn-gold px-6 py-3">
              Enquire for Security Guards
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={SITE_CONFIG.phoneHref} className="btn-outline-light px-6 py-3">
              <Phone className="h-4 w-4 text-gold-300" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container-page">
          <div className="mb-10 max-w-2xl">
            <span className="section-eyebrow">Specialized Deployment</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-900">
              Security Solutions Tailored to Your Premises
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {SECURITY_SERVICES.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="grid gap-8 rounded-2xl border border-slate-200 bg-navy-50/60 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Our Guard Screening &amp; Shift Standards
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Government ID & address verification",
                  "Sharp navy uniform & grooming standards",
                  "Visitor & material register discipline",
                  "Night patrol alertness monitoring",
                  "Dedicated Kanpur field supervisor",
                  "Backup replacement on absent shifts",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm font-medium text-navy-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Link
                href="/enquiry?type=SECURITY"
                className="btn-navy w-full py-3.5 text-base lg:w-auto lg:px-8"
              >
                Request Security Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/housekeeping"
                className="text-sm font-semibold text-navy-700 hover:text-gold-700"
              >
                Also need Housekeeping Staff? View Division →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
