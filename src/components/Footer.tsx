import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { KradhaLogo } from "./KradhaLogo";
import {
  SITE_CONFIG,
  getGoogleMapsDirectionsUrl,
  getWhatsAppUrl,
} from "@/lib/site-config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-page pb-24 pt-14 md:pb-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <KradhaLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Trusted security guard and housekeeping manpower services serving
              factories, corporate offices, residential societies, and commercial
              buildings across Kanpur, Uttar Pradesh.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gold-500 px-3.5 py-2 text-xs font-semibold text-navy-950 transition hover:bg-gold-400"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Our Services" },
                { href: "/auth", label: "Customer Login" },
                { href: "/dashboard", label: "Customer Dashboard" },
                { href: "/enquiry", label: "Submit Enquiry" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/security-guards"
                  className="text-slate-400 transition hover:text-white"
                >
                  Industrial &amp; Factory Security Guards
                </Link>
              </li>
              <li>
                <Link
                  href="/services/security-guards"
                  className="text-slate-400 transition hover:text-white"
                >
                  Office &amp; Commercial Security
                </Link>
              </li>
              <li>
                <Link
                  href="/services/security-guards"
                  className="text-slate-400 transition hover:text-white"
                >
                  Residential Society Security
                </Link>
              </li>
              <li>
                <Link
                  href="/services/housekeeping"
                  className="text-slate-400 transition hover:text-white"
                >
                  Housekeeping Boys &amp; Cleaning Staff
                </Link>
              </li>
              <li>
                <Link
                  href="/services/housekeeping"
                  className="text-slate-400 transition hover:text-white"
                >
                  Factory &amp; Commercial Housekeeping
                </Link>
              </li>
              <li>
                <Link
                  href="/admin/login"
                  className="text-slate-500 transition hover:text-gold-300"
                >
                  Owner Admin Portal â†’
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">
              Kanpur Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div>
                  <p className="text-slate-200">{SITE_CONFIG.addressLine1}</p>
                  <p>{SITE_CONFIG.addressLine2}</p>
                  <a
                    href={getGoogleMapsDirectionsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-gold-300 transition hover:text-gold-200"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={SITE_CONFIG.phoneHref} className="hover:text-white">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{SITE_CONFIG.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar + compact, tasteful Developer Credit */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-6 md:flex-row md:items-center md:pr-44">
          <div className="text-xs text-slate-400">
            <p>
              Â© {year}{" "}
              <span className="font-medium text-slate-200">
                {SITE_CONFIG.name}
              </span>
              . All rights reserved.
            </p>
            <p className="mt-1 text-slate-500">
              Kanpur, Uttar Pradesh, India Â· Owner: {SITE_CONFIG.owner.name}
            </p>
          </div>

          {/* Subtle Developer Credit â€” intentionally secondary in scale */}
          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-navy-900/70 px-3.5 py-2">
            <img
              src={SITE_CONFIG.developer.photo}
              alt={`${SITE_CONFIG.developer.name} - ${SITE_CONFIG.developer.designation}`}
              className="h-9 w-9 shrink-0 rounded-full border border-gold-400/50 object-cover object-top"
            />
            <div className="leading-tight">
              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
                Developed by
              </p>
              <p className="text-xs font-semibold text-white">
                {SITE_CONFIG.developer.name}
              </p>
              <p className="text-[11px] text-gold-300/90">
                {SITE_CONFIG.developer.designation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

