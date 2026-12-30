import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { OwnerProfileCard } from "@/components/OwnerProfileCard";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name}, led by Founder & Owner ${SITE_CONFIG.owner.name} in Kanpur, Uttar Pradesh.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Header Banner */}
      <section className="bg-navy-950 py-14 text-white sm:py-16">
        <div className="container-page">
          <span className="section-eyebrow-dark">About Our Company</span>
          <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold sm:text-5xl">
            Securing Workplaces &amp; Maintaining Cleanliness Across Kanpur
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            {SITE_CONFIG.name} is a Kanpur-based manpower and facility services
            provider dedicated to dependable security guard deployment and
            commercial &amp; industrial housekeeping solutions.
          </p>
        </div>
      </section>

      {/* Owner Profile â€” Prominent */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="section-eyebrow">Founder &amp; Owner</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Personal Accountability from Leadership
            </h2>
          </div>
          <OwnerProfileCard />
        </div>
      </section>

      {/* Mission, Vision, Standards */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-elevated">
                <img
                  src="/images/training-operations.jpg"
                  alt="Staff orientation and supervision briefing"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <span className="section-eyebrow">Our Commitment</span>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy-900">
                Discipline, Integrity &amp; Cleanliness on Every Duty Post
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Every client site â€” whether a high-output industrial plant in
                Panki, a multi-storey office near Civil Lines, or a gated
                residential society in Swaroop Nagar â€” deserves punctual staff
                who take pride in their uniform and duties.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    Icon: ShieldCheck,
                    title: "Our Mission",
                    text: "Provide dependable, thoroughly briefed security and housekeeping personnel with swift local supervision across Kanpur.",
                  },
                  {
                    Icon: Award,
                    title: "Our Standard",
                    text: "Structured onboarding, clear shift rosters, neat uniforms, and respectful conduct toward employees, guests, and residents.",
                  },
                  {
                    Icon: Users,
                    title: "Verified Staff",
                    text: "Identity documentation, reference screening, and police verification coordination before site deployment.",
                  },
                  {
                    Icon: Sparkles,
                    title: "Dual Expertise",
                    text: "Single-vendor convenience combining gate security and daily facility cleaning under one operations desk.",
                  },
                ].map(({ Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <Icon className="h-5 w-5 text-gold-600" />
                    <h3 className="mt-2.5 font-display text-base font-bold text-navy-900">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kanpur Service Coverage */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <span className="section-eyebrow">
                  <MapPin className="h-3.5 w-3.5" />
                  Service Coverage
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                  Serving Every Major Commercial &amp; Industrial Zone in Kanpur
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Headquartered near Bada Chauraha Metro Station, our field
                  supervisors cover sites rapidly across Kanpur Nagar and nearby
                  industrial belts.
                </p>
              </div>
              <Link href="/enquiry" className="btn-gold shrink-0">
                Request Staff at Your Site
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SITE_CONFIG.serviceAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-600" />
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Developer Credit Section â€” Intentionally tasteful & smaller than Owner Profile */}
      <section className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="container-page">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5 text-center sm:flex-row sm:text-left">
            <img
              src={SITE_CONFIG.developer.photo}
              alt={`${SITE_CONFIG.developer.name} â€” ${SITE_CONFIG.developer.designation}`}
              className="h-16 w-16 shrink-0 rounded-full border-2 border-slate-200 object-cover object-top"
            />
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                <Code2 className="h-3.5 w-3.5 text-gold-600" />
                Website Developer Credit
              </div>
              <h3 className="mt-0.5 font-display text-base font-bold text-navy-900">
                {SITE_CONFIG.developer.name}{" "}
                <span className="font-medium text-slate-500">
                  Â· {SITE_CONFIG.developer.designation}
                </span>
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {SITE_CONFIG.developer.note}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

