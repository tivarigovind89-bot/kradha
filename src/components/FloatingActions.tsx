"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";

export function FloatingActions() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      {/* Desktop floating WhatsApp button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-elevated transition hover:scale-105 hover:bg-emerald-500 md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>

      {/* Mobile sticky bottom conversion bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold text-navy-900 active:bg-slate-100"
        >
          <Phone className="h-4 w-4 text-gold-600" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 border-x border-slate-200 py-2.5 text-[11px] font-semibold text-emerald-700 active:bg-emerald-50"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/enquiry"
          className="flex flex-col items-center justify-center gap-0.5 bg-gold-500 py-2.5 text-[11px] font-bold text-navy-950 active:bg-gold-400"
        >
          <ClipboardList className="h-4 w-4" />
          <span>Enquire</span>
        </Link>
      </div>
    </>
  );
}

