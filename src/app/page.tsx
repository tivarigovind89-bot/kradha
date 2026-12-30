import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Factory,
  GraduationCap,
  Home as HomeIcon,
  Hospital,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { OwnerProfileCard } from "@/components/OwnerProfileCard";
import { KanpurMapSection } from "@/components/KanpurMapSection";
import {
  HOUSEKEEPING_SERVICES,
  SECURITY_SERVICES,
  SITE_CONFIG,
  getWhatsAppUrl,
} from "@/lib/site-config";

const INDUSTRY_ICONS = [
  { label: "Factories & Industrial Plants", Icon: Factory },
  { label: "Corporate Offices & Workspaces", Icon: Building2 },
  { label: "Residential Societies & Apartments", Icon: HomeIcon },
  { label: "Malls & Retail Showrooms", Icon: ShoppingBag },
  { label: "Hospitals & Clinics", Icon: Hospital },
  { label: "Schools & Colleges", Icon: GraduationCap },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-security-team.jpg"
            alt="Trained uniformed security personnel of ADGF FORCES SECURITY PVT.LTD & Housekeeping Services"
            className="h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/80 to-navy-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-navy-950/40" />
        </div>

        <div className="container-page relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <span className="section-eyebrow-dark">
              <ShieldCheck className="h-3.5 w-3.5" />
              Kanpur, Uttar Pradesh Â· 24Ã—7 Manpower
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Disciplined Security &amp;{" "}
              <span className="text-gold-400">Spotless Housekeeping</span>{" "}
              Solutions
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {SITE_CONFIG.name} delivers trained, background-verified security
              guards and dependable cleaning staff for factories, offices,
              commercial buildings, and residential societies across Kanpur.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enquiry" className="btn-gold px-6 py-3 text-base">
                Submit Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="btn-outline-light px-6 py-3 text-base"
              >
                <Phone className="h-4 w-4 text-gold-300" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-400/50 bg-emerald-600/85 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-400" />
                Identity &amp; Background Verified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-400" />
                Rapid Relief Replacement
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-gold-400" />
                OTP-Verified Customer Portal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Executive Metrics Strip */}
      <section className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="container-page grid grid-cols-2 divide-x divide-y divide-white/10 lg:grid-cols-4 lg:divide-y-0">
          {[
            { value: "24Ã—7", label: "Active Operations & Dispatch" },
            { value: "2 Divisions", label: "Security & Housekeeping Manpower" },
            { value: "100%", label: "Uniformed & Verified Screening" },
            { value: "Kanpur & UP", label: "Industrial & Commercial Coverage" },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-6 text-center sm:px-6 sm:py-7">
              <p className="font-display text-2xl font-extrabold text-gold-400 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-300 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Core Services Dual Showcase */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Our Core Services</span>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
              Complete Protection &amp; Facility Care Under One Roof
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Whether you need gate security for a Panki factory, reception
              officers in Civil Lines, or spotless cleaning crews for an entire
              commercial complex, we deploy trained manpower to match your shift.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Security Guard Division */}
            <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:border-gold-400/70 hover:shadow-elevated">
              <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                <img
                  src="/images/industrial-security.jpg"
                  alt="Security Guard Services in Kanpur"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold text-gold-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Division A
                </span>
                <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white sm:text-[26px]">
                  Security Guard Services
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-slate-600">
                  Alert, disciplined, and verified security personnel safeguarding
                  industrial plants, corporate offices, apartments, and commercial
                  premises with round-the-clock supervision.
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {SECURITY_SERVICES.map((svc) => (
                    <li
                      key={svc.slug}
                      className="flex items-start gap-2 text-sm font-medium text-navy-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{svc.shortTitle}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/services/security-guards" className="btn-navy flex-1">
                    Explore Security Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/enquiry?type=SECURITY" className="btn-gold">
                    Enquire
                  </Link>
                </div>
              </div>
            </div>

            {/* Housekeeping Division */}
            <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:border-gold-400/70 hover:shadow-elevated">
              <div className="relative aspect-[16/9] overflow-hidden bg-navy-900">
                <img
                  src="/images/office-housekeeping.jpg"
                  alt="Housekeeping Services in Kanpur"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-semibold text-gold-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Division B
                </span>
                <h3 className="absolute bottom-4 left-5 right-5 font-display text-2xl font-bold text-white sm:text-[26px]">
                  Housekeeping Services
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-sm leading-relaxed text-slate-600">
                  Spotless workspaces, industrial floors, and well-maintained
                  common areas delivered by uniformed housekeeping boys and
                  dedicated cleaning crews across Kanpur.
                </p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {HOUSEKEEPING_SERVICES.map((svc) => (
                    <li
                      key={svc.slug}
                      className="flex items-start gap-2 text-sm font-medium text-navy-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{svc.shortTitle}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/services/housekeeping" className="btn-navy flex-1">
                    Explore Housekeeping
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="/enquiry?type=HOUSEKEEPING" className="btn-gold">
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Owner Profile Spotlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">Founder &amp; Owner</span>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Trusted Leadership, Accountable Service
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-700"
            >
              Meet ADGF FORCES SECURITY PVT.LTD
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <OwnerProfileCard compact />
        </div>
      </section>

      {/* 5. Why Choose Kradha + Industries */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="section-eyebrow">Why Choose Us</span>
              <h2 className="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
                Built for Reliability on Every Shift
              </h2>
              <p className="mt-3 text-base text-slate-600">
                We combine disciplined manpower screening, local Kanpur
                supervision, and transparent digital enquiry tracking so your
                premises stay protected and spotless without daily chasing.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {[
                  {
                    Icon: UserCheck,
                    title: "Verified Personnel",
                    text: "Aadhaar, address, and background screening before deployment on your site.",
                  },
                  {
                    Icon: Clock,
                    title: "Punctual Shift Relief",
                    text: "Stand-by pool of guards and cleaners ready to cover urgent absences.",
                  },
                  {
                    Icon: Users,
                    title: "Dedicated Supervision",
                    text: "Regular daytime and surprise night inspections by field supervisors.",
                  },
                  {
                    Icon: ClipboardCheck,
                    title: "Tracked Enquiry Portal",
                    text: "Register via OTP, submit staffing needs, and track status online anytime.",
                  },
                ].map(({ Icon, title, text }) => (
                  <div
                    key={title}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold text-navy-900">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-elevated">
                <img
                  src="/images/training-operations.jpg"
                  alt="ADGF FORCES SECURITY PVT.LTD staff training and briefing"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">
                    Industries We Serve in Kanpur
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {INDUSTRY_ICONS.map(({ label, Icon }) => (
                      <div
                        key={label}
                        className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-navy-900"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-gold-600" />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Simple 3-Step Hiring Flow */}
      <section className="bg-navy-900 py-16 text-white sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow-dark">Quick Onboarding</span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Hire Trained Staff in 3 Simple Steps
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Register & Verify via OTP",
                text: "Create your customer profile with basic contact details and verify your mobile number using SMS OTP.",
              },
              {
                step: "02",
                title: "Submit Staffing Requirement",
                text: "Select Security, Housekeeping, or Both, enter staff count, site address, and any special instructions.",
              },
              {
                step: "03",
                title: "Site Review & Deployment",
                text: "Our Kanpur team contacts you promptly, shares a clear quotation, and deploys verified personnel on schedule.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-navy-800/70 p-7"
              >
                <span className="font-display text-4xl font-extrabold text-gold-400/90">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/auth" className="btn-gold px-6 py-3">
              Register / Login with OTP
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline-light px-6 py-3">
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Kanpur Office Location Map */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <KanpurMapSection
            title="Located Near Bada Chauraha Metro Station, Kanpur"
            subtitle="Visit our Kanpur operations desk or click Get Directions to navigate directly via Google Maps."
            heightClass="h-[360px]"
          />
        </div>
      </section>
    </>
  );
}

