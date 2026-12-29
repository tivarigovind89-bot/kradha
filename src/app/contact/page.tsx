import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { KanpurMapSection } from "@/components/KanpurMapSection";
import {
  SITE_CONFIG,
  getGoogleMapsDirectionsUrl,
  getWhatsAppUrl,
} from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Kradha Security & Housekeeping Services near Bada Chauraha Metro Station, Kanpur, Uttar Pradesh. Call, WhatsApp, or get Google Maps directions.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-14 text-white sm:py-16">
        <div className="container-page">
          <span className="section-eyebrow-dark">Contact Us</span>
          <h1 className="mt-4 max-w-2xl font-display text-3xl font-extrabold sm:text-5xl">
            Get in Touch With Our Kanpur Office
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Reach us by phone, WhatsApp, email, or visit our office near Bada
            Chauraha Metro Station in Kanpur, Uttar Pradesh.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-14 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-navy-900">
                      Office Address (Kanpur)
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {SITE_CONFIG.addressLine1}
                      <br />
                      {SITE_CONFIG.addressLine2}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                      {SITE_CONFIG.landmark}
                    </p>
                    <a
                      href={getGoogleMapsDirectionsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:text-gold-600"
                    >
                      <Navigation className="h-4 w-4" />
                      Get Directions on Google Maps
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:border-gold-400"
                >
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Call Now
                    </p>
                    <p className="text-base font-bold text-navy-900">
                      {SITE_CONFIG.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-sm transition hover:border-emerald-400"
                >
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                      WhatsApp Enquiry
                    </p>
                    <p className="text-base font-bold text-emerald-950">
                      Chat on WhatsApp →
                    </p>
                  </div>
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
                <div className="flex items-center gap-3 text-sm text-slate-700">
                  <Mail className="h-4 w-4 shrink-0 text-gold-600" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-medium hover:text-navy-900"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <div className="mt-3 flex items-start gap-3 border-t border-slate-100 pt-3 text-sm text-slate-600">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{SITE_CONFIG.officeHours}</span>
                </div>
              </div>

              <div className="rounded-2xl bg-navy-900 p-6 text-white">
                <h3 className="font-display text-lg font-bold">
                  Want to Track a Formal Staff Enquiry?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  Register with your mobile number via SMS OTP to submit
                  detailed requirements and track status inside your dashboard.
                </p>
                <Link href="/enquiry" className="btn-gold mt-4 w-full">
                  Open Customer Enquiry Form
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* General Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
                <span className="section-eyebrow">Quick Message</span>
                <h2 className="mt-3 font-display text-2xl font-bold text-navy-900">
                  Send Us a Message
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Questions about contracts, availability in your area of
                  Kanpur, or custom staffing? Fill out the form below.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Google Maps Embed */}
          <div className="mt-12">
            <KanpurMapSection
              title="Bada Chauraha Metro Station, Kanpur"
              subtitle="Use the interactive map below to locate our Kanpur office reference point and get turn-by-turn driving directions."
              heightClass="h-[420px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
