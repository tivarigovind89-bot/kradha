import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Building2,
  Calendar,
  ClipboardList,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ServiceTypeBadge, StatusBadge } from "@/components/StatusBadge";
import { formatPhoneDisplay } from "@/lib/security";
import { formatDate, formatDateTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Customer Dashboard",
  description:
    "View your registered profile and track your submitted security and housekeeping enquiries.",
};

export default async function CustomerDashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/auth?next=/dashboard");
  }
  if (user.role === "ADMIN") {
    redirect("/admin");
  }

  // Strictly omit internal admin remarks
  const enquiries = await prisma.enquiry.findMany({
    where: { customerId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      referenceCode: true,
      enquiryType: true,
      companyName: true,
      requiredStaffCount: true,
      address: true,
      description: true,
      customerRemark: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  const activeCount = enquiries.filter((e) => e.status !== "COMPLETED").length;
  const completedCount = enquiries.filter((e) => e.status === "COMPLETED").length;
  const totalStaffRequested = enquiries.reduce(
    (sum, e) => sum + e.requiredStaffCount,
    0
  );

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <div className="container-page">
        {/* Top Greeting Header */}
        <div className="rounded-2xl bg-navy-900 p-6 text-white shadow-elevated sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-0.5 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                OTP-Verified Customer Account
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                Welcome, {user.fullName}
              </h1>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-300 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-gold-400" />
                  {formatPhoneDisplay(user.mobileNumber)}
                </span>
                {user.email && (
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-gold-400" />
                    {user.email}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold-400" />
                  {user.city}
                </span>
                {user.companyName && (
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-gold-400" />
                    {user.companyName}
                  </span>
                )}
              </div>
            </div>
            <Link href="/enquiry" className="btn-gold shrink-0 px-5 py-3">
              <Plus className="h-4 w-4" />
              Submit New Enquiry
            </Link>
          </div>
        </div>

        {/* Summary KPI Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Total Enquiries", value: enquiries.length, color: "text-navy-900" },
            { label: "Active / In Progress", value: activeCount, color: "text-amber-700" },
            { label: "Completed", value: completedCount, color: "text-emerald-700" },
            { label: "Total Staff Requested", value: totalStaffRequested, color: "text-gold-700" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-card"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
              <p className={`mt-1.5 font-display text-3xl font-extrabold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Enquiries History */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-card">
          <div className="flex flex-col justify-between gap-2 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-gold-600" />
              <h2 className="font-display text-lg font-bold text-navy-900">
                My Submitted Enquiries
              </h2>
            </div>
            <span className="text-xs text-slate-500">
              Member since {formatDate(user.createdAt)}
            </span>
          </div>

          {enquiries.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <ClipboardList className="mx-auto h-10 w-10 text-slate-300" />
              <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                No enquiries submitted yet
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Submit your first security guard or housekeeping requirement to
                get a quote from our Kanpur team.
              </p>
              <Link href="/enquiry" className="btn-gold mt-5">
                <Plus className="h-4 w-4" />
                Submit First Enquiry
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {enquiries.map((enq) => (
                <article key={enq.id} className="p-6 transition hover:bg-slate-50/70">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-navy-700">
                          {enq.referenceCode}
                        </span>
                        <ServiceTypeBadge type={enq.enquiryType} />
                        <StatusBadge status={enq.status} />
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-navy-900">
                        {enq.companyName}
                      </h3>
                    </div>
                    <div className="text-right text-xs text-slate-500">
                      <p className="inline-flex items-center gap-1 font-medium text-slate-600">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDateTime(enq.createdAt)}
                      </p>
                      <p className="mt-0.5 inline-flex items-center gap-1 pl-3 font-semibold text-navy-800">
                        <Users className="h-3.5 w-3.5 text-gold-600" />
                        {enq.requiredStaffCount} staff
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {enq.description}
                  </p>

                  <div className="mt-3 grid gap-2 text-xs text-slate-600 sm:grid-cols-2">
                    <p className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                      <span>
                        <strong className="text-slate-700">Site Address:</strong>{" "}
                        {enq.address}
                      </span>
                    </p>
                    {enq.customerRemark && (
                      <p>
                        <strong className="text-slate-700">Your Remark:</strong>{" "}
                        {enq.customerRemark}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

