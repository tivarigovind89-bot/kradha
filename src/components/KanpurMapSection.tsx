import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import {
  SITE_CONFIG,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  getGoogleMapsSearchUrl,
} from "@/lib/site-config";

export function KanpurMapSection({
  title = "Visit Our Kanpur Office",
  subtitle = "Conveniently located at Bada Chauraha Metro Station (Orange Line), Kanpur Nagar, Uttar Pradesh.",
  heightClass = "h-[380px] sm:h-[420px]",
}: {
  title?: string;
  subtitle?: string;
  heightClass?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-navy-900 px-6 py-5 text-white sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
            <MapPin className="h-3.5 w-3.5" />
            Verified Kanpur Reference Location
          </div>
          <h3 className="mt-1 font-display text-xl font-bold">{title}</h3>
          <p className="mt-1 text-sm text-slate-300">{subtitle}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <a
            href={getGoogleMapsDirectionsUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
          <a
            href={getGoogleMapsSearchUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-light"
          >
            Open Map
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className={`relative w-full bg-slate-100 ${heightClass}`}>
        <iframe
          title="Kradha Security & Housekeeping Services — Bada Chauraha Metro Station, Kanpur"
          src={getGoogleMapsEmbedUrl()}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="flex flex-col gap-1 bg-slate-50 px-6 py-3.5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <span>
          <strong className="font-semibold text-navy-900">Office Point:</strong>{" "}
          {SITE_CONFIG.fullAddress}
        </span>
        <span className="font-mono text-[11px] text-slate-500">
          GPS: {SITE_CONFIG.coordinates.lat}° N, {SITE_CONFIG.coordinates.lng}° E
        </span>
      </div>
    </div>
  );
}
