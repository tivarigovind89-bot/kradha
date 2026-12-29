import { cn } from "@/lib/utils";

interface KradhaLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

export function KradhaLogo({
  variant = "light",
  compact = false,
  className,
}: KradhaLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="38"
        height="42"
        viewBox="0 0 40 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <path
          d="M20 2L4 8.5V21.5C4 31.8 10.9 39.8 20 42.5C29.1 39.8 36 31.8 36 21.5V8.5L20 2Z"
          fill={isLight ? "#0B1B3A" : "#0F244A"}
          stroke="#C9A227"
          strokeWidth="2.4"
        />
        <path
          d="M20 6L8 10.8V21.3C8 29.2 13.1 35.5 20 37.9C26.9 35.5 32 29.2 32 21.3V10.8L20 6Z"
          stroke="#EBD072"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M15 14V30M15 22.2L25.5 14M18.8 19.3L26 30"
          stroke="#DFB83E"
          strokeWidth="2.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-extrabold tracking-[0.06em]",
            isLight ? "text-navy-900" : "text-white"
          )}
        >
          KRADHA
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em]",
              isLight ? "text-gold-700" : "text-gold-300"
            )}
          >
            Security &amp; Housekeeping
          </span>
        )}
      </div>
    </div>
  );
}
