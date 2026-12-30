"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { KradhaLogo } from "./KradhaLogo";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface NavUser {
  id: string;
  role: "CUSTOMER" | "ADMIN";
  fullName: string;
  mobileNumber?: string | null;
  email?: string | null;
}

export function Navbar({ initialUser }: { initialUser: NavUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const isAdminRoute = pathname.startsWith("/admin");

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setMobileOpen(false);
    router.push("/");
    router.refresh();
  }

  if (isAdminRoute && pathname !== "/admin/login") {
    return null;
  }

  const navLinkClass = (href: string) =>
    cn(
      "text-sm font-medium transition-colors hover:text-gold-600",
      pathname === href ? "text-navy-900 font-semibold" : "text-slate-600"
    );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="hidden bg-navy-900 text-xs text-slate-200 md:block">
        <div className="container-page flex h-9 items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              Bada Chauraha Metro Station, Kanpur, UP
            </span>
            <span className="hidden items-center gap-1.5 text-slate-300 lg:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
              24Ã—7 Dispatch &amp; Site Supervision
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-gold-300"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              {SITE_CONFIG.phone}
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-emerald-300 transition hover:text-emerald-200"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Enquiry
            </a>
            <Link
              href={initialUser?.role === "ADMIN" ? "/admin" : "/admin/login"}
              className="border-l border-white/15 pl-4 text-slate-300 transition hover:text-gold-300"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[70px]">
        <Link href="/" className="shrink-0" onClick={() => setMobileOpen(false)}>
          <KradhaLogo variant="light" />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>
          <Link href="/about" className={navLinkClass("/about")}>
            About Us
          </Link>

          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={cn(
                "inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-gold-600",
                pathname.startsWith("/services")
                  ? "font-semibold text-navy-900"
                  : "text-slate-600"
              )}
              aria-expanded={servicesOpen}
            >
              Our Services
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  servicesOpen && "rotate-180"
                )}
              />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full w-64 pt-2">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-elevated">
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm transition hover:bg-navy-50"
                  >
                    <p className="font-semibold text-navy-900">All Services Overview</p>
                    <p className="text-xs text-slate-500">Complete facility manpower</p>
                  </Link>
                  <Link
                    href="/services/security-guards"
                    onClick={() => setServicesOpen(false)}
                    className="mt-0.5 block rounded-lg px-3 py-2.5 text-sm transition hover:bg-navy-50"
                  >
                    <p className="font-semibold text-navy-900">Security Guard Services</p>
                    <p className="text-xs text-slate-500">Factories, offices &amp; societies</p>
                  </Link>
                  <Link
                    href="/services/housekeeping"
                    onClick={() => setServicesOpen(false)}
                    className="mt-0.5 block rounded-lg px-3 py-2.5 text-sm transition hover:bg-navy-50"
                  >
                    <p className="font-semibold text-navy-900">Housekeeping Services</p>
                    <p className="text-xs text-slate-500">Cleaning &amp; maintenance staff</p>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/enquiry" className={navLinkClass("/enquiry")}>
            Submit Enquiry
          </Link>
          <Link href="/contact" className={navLinkClass("/contact")}>
            Contact Us
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {initialUser ? (
            <>
              <Link
                href={initialUser.role === "ADMIN" ? "/admin" : "/dashboard"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-navy-900 transition hover:bg-navy-50"
              >
                <LayoutDashboard className="h-4 w-4 text-gold-600" />
                {initialUser.role === "ADMIN" ? "Admin Dashboard" : "My Dashboard"}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-navy-900"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Logout</span>
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              className="inline-flex items-center gap-1.5 rounded-lg border border-navy-800/15 px-3.5 py-2 text-sm font-semibold text-navy-800 transition hover:bg-navy-50"
            >
              <UserCheck className="h-4 w-4 text-gold-600" />
              Login / Register
            </Link>
          )}
          <Link href="/enquiry" className="btn-gold">
            Request Staff
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 transition hover:bg-slate-50 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Us" },
              { href: "/services", label: "Our Services" },
              { href: "/services/security-guards", label: "Security Guard Services" },
              { href: "/services/housekeeping", label: "Housekeeping Services" },
              { href: "/enquiry", label: "Submit Enquiry" },
              { href: "/contact", label: "Contact Us" },
              {
                href: initialUser?.role === "ADMIN" ? "/admin" : "/admin/login",
                label: "Admin Dashboard",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition",
                  pathname === item.href
                    ? "bg-navy-50 font-semibold text-navy-900"
                    : "text-slate-700 hover:bg-slate-50"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3">
              {initialUser ? (
                <>
                  <Link
                    href={initialUser.role === "ADMIN" ? "/admin" : "/dashboard"}
                    onClick={() => setMobileOpen(false)}
                    className="btn-navy w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    {initialUser.role === "ADMIN" ? "Open Admin Dashboard" : "My Dashboard"}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-outline-navy w-full"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout ({initialUser.fullName})
                  </button>
                </>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold w-full"
                >
                  Customer Register / OTP Login
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

