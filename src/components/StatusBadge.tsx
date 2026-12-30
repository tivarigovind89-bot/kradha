import {
  SERVICE_BADGE_CLASSES,
  SERVICE_TYPE_LABELS,
  STATUS_BADGE_CLASSES,
  STATUS_LABELS,
  cn,
} from "@/lib/utils";

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        STATUS_BADGE_CLASSES[status] || "border-slate-200 bg-slate-100 text-slate-700"
      )}
    >
      {STATUS_LABELS[status] || status}
    </span>
  );
}

export function ServiceTypeBadge({ type }: { type: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        SERVICE_BADGE_CLASSES[type] || "border-slate-200 bg-slate-100 text-slate-700"
      )}
    >
      {SERVICE_TYPE_LABELS[type] || type}
    </span>
  );
}

