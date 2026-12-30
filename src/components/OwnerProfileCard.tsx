import Link from "next/link";
import { ArrowRight, Clock, MapPin, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function OwnerProfileCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gold-300/60 bg-navy-900 text-white shadow-elevated">
      <div className="grid items-stretch lg:grid-cols-12">
        {/* Owner Portrait */}
        <div className="relative bg-navy-950 lg:col-span-5">
          <div className="relative h-full min-h-[340px] w-full overflow-hidden lg:min-h-[420px]">
            <img
              src={SITE_CONFIG.owner.photo}
              alt={`${SITE_CONFIG.owner.name} â€” ${SITE_CONFIG.owner.designation}`}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-navy-900/50" />
            <div className="absolute bottom-4 left-4 right-4 lg:hidden">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                {SITE_CONFIG.owner.designation}
              </p>
              <p className="mt-0.5 font-display text-2xl font-bold text-white">
                {SITE_CONFIG.owner.name}
              </p>
            </div>
          </div>
        </div>

        {/* Owner Details */}
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="hidden lg:block">
            <span className="section-eyebrow-dark">
              <ShieldCheck className="h-3.5 w-3.5" />
              Leadership Profile
            </span>
            <h3 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
              {SITE_CONFIG.owner.name}
            </h3>
            <p className="mt-1 text-base font-semibold text-gold-400">
              {SITE_CONFIG.owner.designation} Â· {SITE_CONFIG.owner.company}
            </p>
          </div>

          <div className="lg:hidden">
            <span className="section-eyebrow-dark">Leadership Profile</span>
            <p className="mt-3 text-sm font-semibold text-gold-300">
              {SITE_CONFIG.owner.company}
            </p>
          </div>

          <blockquote className="mt-6 border-l-2 border-gold-500 pl-4 text-base italic leading-relaxed text-slate-200 sm:text-lg">
            &ldquo;{SITE_CONFIG.owner.quote}&rdquo;
          </blockquote>

          <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {SITE_CONFIG.owner.bio}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-400" />
              {SITE_CONFIG.owner.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gold-400" />
              Direct Owner Oversight Â· 24Ã—7 Support
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/enquiry" className="btn-gold">
              Request Staff Consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            {compact && (
              <Link href="/about" className="btn-outline-light">
                Read About Our Company
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

