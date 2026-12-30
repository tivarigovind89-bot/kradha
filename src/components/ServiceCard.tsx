import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import type { ServiceOffering } from "@/lib/site-config";

export function ServiceCard({ service }: { service: ServiceOffering }) {
  const enquiryHref = `/enquiry?type=${service.category}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400/70 hover:shadow-elevated">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-900">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-gold-300/60 bg-navy-950/80 px-3 py-1 text-xs font-medium text-gold-300 backdrop-blur-sm">
          <Clock className="h-3.5 w-3.5" />
          {service.shifts}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700">
          {service.category === "SECURITY"
            ? "Security Guard Division"
            : "Housekeeping Division"}
        </span>
        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-navy-900">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {service.description}
        </p>

        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-3 pt-1">
          <Link href={enquiryHref} className="btn-navy flex-1">
            Enquire Now
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

