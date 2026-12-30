import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SERVICE_TYPE_LABELS: Record<string, string> = {
  SECURITY: "Security Services",
  HOUSEKEEPING: "Housekeeping Services",
  BOTH: "Both (Security & Housekeeping)",
};

export const STATUS_LABELS: Record<string, string> = {
  NEW: "New",
  IN_PROGRESS: "In Progress",
  CONTACTED: "Contacted",
  COMPLETED: "Completed",
};

export const STATUS_BADGE_CLASSES: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700 border-blue-200",
  IN_PROGRESS: "bg-amber-50 text-amber-800 border-amber-200",
  CONTACTED: "bg-indigo-50 text-indigo-700 border-indigo-200",
  COMPLETED: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export const SERVICE_BADGE_CLASSES: Record<string, string> = {
  SECURITY: "bg-navy-50 text-navy-800 border-navy-200",
  HOUSEKEEPING: "bg-gold-50 text-gold-700 border-gold-300",
  BOTH: "bg-slate-100 text-slate-800 border-slate-300",
};

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

export function formatEnquiryReference(sequenceNumber: number, year = new Date().getFullYear()): string {
  return `KRD-${year}-${String(sequenceNumber).padStart(4, "0")}`;
}

