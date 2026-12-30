"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Edit3,
  ExternalLink,
  History,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquare,
  Phone,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { KradhaLogo } from "./KradhaLogo";
import { ServiceTypeBadge, StatusBadge } from "./StatusBadge";
import { formatPhoneDisplay } from "@/lib/security-client";
import {
  SERVICE_TYPE_LABELS,
  STATUS_LABELS,
  cn,
  formatDate,
  formatDateTime,
} from "@/lib/utils";
import { getWhatsAppUrl } from "@/lib/site-config";

type AdminTab = "overview" | "enquiries" | "customers" | "contacts" | "settings";

interface AdminUser {
  id: string;
  fullName: string;
  email: string | null;
}

interface Remark {
  id: string;
  note: string;
  createdAt: string;
  admin: { id: string; fullName: string };
}

interface CustomerLite {
  id: string;
  fullName: string;
  mobileNumber: string | null;
  email: string | null;
  city: string;
  companyName: string | null;
  isPhoneVerified: boolean;
  isActive?: boolean;
  createdAt: string;
  _count?: { enquiries: number };
}

interface EnquiryRecord {
  id: string;
  referenceCode: string;
  customerId: string;
  customerName: string;
  mobileNumber: string;
  enquiryType: "SECURITY" | "HOUSEKEEPING" | "BOTH";
  companyName: string;
  requiredStaffCount: number;
  address: string;
  description: string;
  customerRemark: string | null;
  status: "NEW" | "IN_PROGRESS" | "CONTACTED" | "COMPLETED";
  createdAt: string;
  updatedAt: string;
  customer?: CustomerLite;
  remarks: Remark[];
}

interface ContactMessageRecord {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  subject: string;
  message: string;
  status: "NEW" | "REVIEWED" | "ARCHIVED";
  createdAt: string;
}

interface OverviewData {
  stats: {
    totalCustomers: number;
    verifiedCustomers: number;
    totalEnquiries: number;
    newEnquiries: number;
    inProgressEnquiries: number;
    contactedEnquiries: number;
    completedEnquiries: number;
    newContactMessages: number;
    totalContactMessages: number;
  };
  byStatus: Record<string, number>;
  byType: Record<string, number>;
  recentEnquiries: Array<{
    id: string;
    referenceCode: string;
    customerName: string;
    companyName: string;
    enquiryType: string;
    requiredStaffCount: number;
    status: string;
    createdAt: string;
  }>;
  system: {
    smsProvider: string;
    sandboxOtpAllowed: boolean;
    mapsConfigured: boolean;
    databaseEngine: string;
    officeLocation: string;
  };
}

export function AdminDashboardClient({ admin }: { admin: AdminUser }) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [customers, setCustomers] = useState<CustomerLite[]>([]);
  const [contacts, setContacts] = useState<ContactMessageRecord[]>([]);

  // Filters
  const [enqTypeFilter, setEnqTypeFilter] = useState("ALL");
  const [enqStatusFilter, setEnqStatusFilter] = useState("ALL");
  const [enqSearch, setEnqSearch] = useState("");
  const [custSearch, setCustSearch] = useState("");

  // Selected drawers / modals
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [remarkInput, setRemarkInput] = useState("");
  const [savingRemark, setSavingRemark] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const [selectedCustomerHistory, setSelectedCustomerHistory] = useState<{
    customer: CustomerLite;
    enquiries: EnquiryRecord[];
  } | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<CustomerLite | null>(null);
  const [editForm, setEditForm] = useState({
    fullName: "",
    email: "",
    city: "",
    companyName: "",
    isActive: true,
  });
  const [savingCustomer, setSavingCustomer] = useState(false);

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  function showToast(text: string, type: "success" | "error" = "success") {
    setToast({ text, type });
    setTimeout(() => setToast(null), 3500);
  }

  const fetchOverview = useCallback(async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) setOverview(await res.json());
  }, []);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (enqTypeFilter !== "ALL") qs.set("type", enqTypeFilter);
      if (enqStatusFilter !== "ALL") qs.set("status", enqStatusFilter);
      if (enqSearch.trim()) qs.set("q", enqSearch.trim());
      const res = await fetch(`/api/admin/enquiries?${qs.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries);
      }
    } finally {
      setLoading(false);
    }
  }, [enqTypeFilter, enqStatusFilter, enqSearch]);

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (custSearch.trim()) qs.set("q", custSearch.trim());
      const res = await fetch(`/api/admin/customers?${qs.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setCustomers(data.customers);
      }
    } finally {
      setLoading(false);
    }
  }, [custSearch]);

  const fetchContacts = useCallback(async () => {
    const res = await fetch("/api/admin/contacts");
    if (res.ok) {
      const data = await res.json();
      setContacts(data.messages);
    }
  }, []);

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  useEffect(() => {
    if (tab === "enquiries") fetchEnquiries();
    if (tab === "customers") fetchCustomers();
    if (tab === "contacts") fetchContacts();
    if (tab === "overview" || tab === "settings") fetchOverview();
  }, [tab, fetchEnquiries, fetchCustomers, fetchContacts, fetchOverview]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleUpdateStatus(enquiryId: string, status: string) {
    setUpdatingStatus(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${enquiryId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Failed to update status.", "error");
        return;
      }
      setSelectedEnquiry(data.enquiry);
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiryId ? data.enquiry : e))
      );
      fetchOverview();
      showToast(`Status updated to ${STATUS_LABELS[status]}.`);
    } finally {
      setUpdatingStatus(false);
    }
  }

  async function handleAddRemark(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedEnquiry || !remarkInput.trim()) return;
    setSavingRemark(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selectedEnquiry.id}/remarks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: remarkInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Failed to save remark.", "error");
        return;
      }
      const updated = {
        ...selectedEnquiry,
        remarks: [data.remark, ...selectedEnquiry.remarks],
      };
      setSelectedEnquiry(updated);
      setEnquiries((prev) =>
        prev.map((enq) => (enq.id === selectedEnquiry.id ? updated : enq))
      );
      setRemarkInput("");
      showToast("Internal remark added.");
    } finally {
      setSavingRemark(false);
    }
  }

  async function openCustomerHistory(customerId: string) {
    const res = await fetch(`/api/admin/customers/${customerId}`);
    if (res.ok) {
      const data = await res.json();
      setSelectedCustomerHistory({
        customer: data.customer,
        enquiries: data.customer.enquiries || [],
      });
    }
  }

  function startEditCustomer(c: CustomerLite) {
    setEditingCustomer(c);
    setEditForm({
      fullName: c.fullName,
      email: c.email || "",
      city: c.city,
      companyName: c.companyName || "",
      isActive: c.isActive !== false,
    });
  }

  async function handleSaveCustomer(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCustomer) return;
    setSavingCustomer(true);
    try {
      const res = await fetch(`/api/admin/customers/${editingCustomer.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Failed to update customer.", "error");
        return;
      }
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingCustomer.id ? data.customer : c))
      );
      setEditingCustomer(null);
      showToast("Customer information updated.");
    } finally {
      setSavingCustomer(false);
    }
  }

  async function handleUpdateContactStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const data = await res.json();
      setContacts((prev) => prev.map((m) => (m.id === id ? data.message : m)));
      fetchOverview();
      showToast(`Message marked as ${status}.`);
    }
  }

  const navItems: Array<{ id: AdminTab; label: string; Icon: React.ElementType; badge?: number }> = [
    { id: "overview", label: "Overview", Icon: LayoutDashboard },
    {
      id: "enquiries",
      label: "Enquiries",
      Icon: ClipboardList,
      badge: overview?.stats.newEnquiries || undefined,
    },
    { id: "customers", label: "Customers", Icon: Users },
    {
      id: "contacts",
      label: "Contact Messages",
      Icon: MessageSquare,
      badge: overview?.stats.newContactMessages || undefined,
    },
    { id: "settings", label: "System Status", Icon: Settings },
  ];

  const totalEnq = Math.max(1, overview?.stats.totalEnquiries || 0);

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Toast Notification */}
      {toast && (
        <div
          className={cn(
            "fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-elevated",
            toast.type === "success" ? "bg-emerald-700" : "bg-red-700"
          )}
        >
          <CheckCircle2 className="h-4 w-4" />
          {toast.text}
        </div>
      )}

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Dark Navy Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy-950 text-slate-300 transition-transform duration-200 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/" title="View Public Website">
            <KradhaLogo variant="dark" compact />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-3">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-400/80">
            Admin Workspace
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {navItems.map(({ id, label, Icon, badge }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setSidebarOpen(false);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition",
                tab === id
                  ? "bg-navy-800 text-white shadow-sm ring-1 ring-gold-400/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <span className="flex items-center gap-2.5">
                <Icon
                  className={cn(
                    "h-4 w-4",
                    tab === id ? "text-gold-400" : "text-slate-400"
                  )}
                />
                {label}
              </span>
              {badge !== undefined && badge > 0 && (
                <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[11px] font-bold text-navy-950">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <div className="mb-3 rounded-lg bg-navy-900 p-3">
            <p className="text-xs font-semibold text-white">{admin.fullName}</p>
            <p className="truncate text-[11px] text-slate-400">{admin.email}</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/5"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center justify-center gap-1.5 rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-300 transition hover:bg-red-500/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex flex-1 flex-col overflow-x-hidden">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-navy-900 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-navy-900 sm:text-xl">
                {navItems.find((i) => i.id === tab)?.label}
              </h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                ADGF FORCES &amp; Housekeeping Services Â· Kanpur Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-semibold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin Verified
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* ================= OVERVIEW TAB ================= */}
          {tab === "overview" && overview && (
            <div className="space-y-6">
              {/* KPI Grid */}
              <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                {[
                  {
                    label: "Registered Customers",
                    value: overview.stats.totalCustomers,
                    sub: `${overview.stats.verifiedCustomers} OTP-verified`,
                    accent: "border-t-navy-800",
                  },
                  {
                    label: "Total Enquiries",
                    value: overview.stats.totalEnquiries,
                    sub: `${overview.stats.newEnquiries} new awaiting action`,
                    accent: "border-t-gold-500",
                  },
                  {
                    label: "Active Pipeline",
                    value:
                      overview.stats.inProgressEnquiries +
                      overview.stats.contactedEnquiries,
                    sub: `${overview.stats.inProgressEnquiries} in progress Â· ${overview.stats.contactedEnquiries} contacted`,
                    accent: "border-t-amber-500",
                  },
                  {
                    label: "Completed",
                    value: overview.stats.completedEnquiries,
                    sub: `${overview.stats.newContactMessages} new contact messages`,
                    accent: "border-t-emerald-600",
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className={cn(
                      "rounded-xl border border-slate-200 border-t-4 bg-white p-5 shadow-sm",
                      kpi.accent
                    )}
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {kpi.label}
                    </p>
                    <p className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                      {kpi.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* Breakdowns */}
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-base font-bold text-navy-900">
                    Enquiries by Status
                  </h2>
                  <div className="mt-5 space-y-4">
                    {[
                      { key: "NEW", label: "New", color: "bg-blue-600" },
                      { key: "IN_PROGRESS", label: "In Progress", color: "bg-amber-500" },
                      { key: "CONTACTED", label: "Contacted", color: "bg-indigo-600" },
                      { key: "COMPLETED", label: "Completed", color: "bg-emerald-600" },
                    ].map(({ key, label, color }) => {
                      const val = overview.byStatus[key] || 0;
                      const pct = Math.round((val / totalEnq) * 100);
                      return (
                        <div key={key}>
                          <div className="mb-1.5 flex justify-between text-xs font-semibold">
                            <span className="text-slate-700">{label}</span>
                            <span className="text-navy-900">
                              {val} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={cn("h-full rounded-full transition-all", color)}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-base font-bold text-navy-900">
                    Enquiries by Service Type
                  </h2>
                  <div className="mt-5 space-y-4">
                    {[
                      { key: "SECURITY", label: "Security Guard Services", color: "bg-navy-800" },
                      { key: "HOUSEKEEPING", label: "Housekeeping Services", color: "bg-gold-500" },
                      { key: "BOTH", label: "Combined (Both)", color: "bg-slate-600" },
                    ].map(({ key, label, color }) => {
                      const val = overview.byType[key] || 0;
                      const pct = Math.round((val / totalEnq) * 100);
                      return (
                        <div key={key}>
                          <div className="mb-1.5 flex justify-between text-xs font-semibold">
                            <span className="text-slate-700">{label}</span>
                            <span className="text-navy-900">
                              {val} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                            <div
                              className={cn("h-full rounded-full transition-all", color)}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Recent Enquiries */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                  <h2 className="font-display text-base font-bold text-navy-900">
                    Recent Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab("enquiries")}
                    className="text-xs font-semibold text-gold-700 hover:text-gold-600"
                  >
                    Manage All Enquiries â†’
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-6 py-3">Ref ID</th>
                        <th className="px-4 py-3">Customer / Company</th>
                        <th className="px-4 py-3">Service</th>
                        <th className="px-4 py-3">Staff</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-6 py-3 text-right">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {overview.recentEnquiries.map((e) => (
                        <tr
                          key={e.id}
                          onClick={() => setTab("enquiries")}
                          className="cursor-pointer transition hover:bg-slate-50"
                        >
                          <td className="px-6 py-3 font-mono text-xs font-bold text-navy-800">
                            {e.referenceCode}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-semibold text-navy-900">{e.customerName}</p>
                            <p className="text-xs text-slate-500">{e.companyName}</p>
                          </td>
                          <td className="px-4 py-3">
                            <ServiceTypeBadge type={e.enquiryType} />
                          </td>
                          <td className="px-4 py-3 font-semibold text-navy-900">
                            {e.requiredStaffCount}
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={e.status} />
                          </td>
                          <td className="px-6 py-3 text-right text-xs text-slate-500">
                            {formatDate(e.createdAt)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= ENQUIRIES TAB ================= */}
          {tab === "enquiries" && (
            <div className="space-y-5">
              {/* Filter Bar */}
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    className="input-field pl-9"
                    placeholder="Search customer name, mobile, company, or Ref ID..."
                    value={enqSearch}
                    onChange={(e) => setEnqSearch(e.target.value)}
                  />
                </div>
                <select
                  aria-label="Filter by service type"
                  className="input-field lg:w-52"
                  value={enqTypeFilter}
                  onChange={(e) => setEnqTypeFilter(e.target.value)}
                >
                  <option value="ALL">All Service Types</option>
                  <option value="SECURITY">Security Services</option>
                  <option value="HOUSEKEEPING">Housekeeping Services</option>
                  <option value="BOTH">Both Services</option>
                </select>
                <select
                  aria-label="Filter by status"
                  className="input-field lg:w-44"
                  value={enqStatusFilter}
                  onChange={(e) => setEnqStatusFilter(e.target.value)}
                >
                  <option value="ALL">All Statuses</option>
                  <option value="NEW">New</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="COMPLETED">Completed</option>
                </select>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[820px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-5 py-3.5">Ref ID</th>
                        <th className="px-4 py-3.5">Customer &amp; Contact</th>
                        <th className="px-4 py-3.5">Company</th>
                        <th className="px-4 py-3.5">Service Type</th>
                        <th className="px-4 py-3.5">Staff</th>
                        <th className="px-4 py-3.5">Status</th>
                        <th className="px-4 py-3.5">Remarks</th>
                        <th className="px-5 py-3.5 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {loading && enquiries.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-6 py-12 text-center text-slate-500">
                            <Loader2 className="mx-auto h-5 w-5 animate-spin text-gold-600" />
                          </td>
                        </tr>
                      ) : enquiries.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-6 py-12 text-center text-slate-500">
                            No enquiries match your current filter.
                          </td>
                        </tr>
                      ) : (
                        enquiries.map((enq) => (
                          <tr key={enq.id} className="transition hover:bg-slate-50">
                            <td className="px-5 py-3.5">
                              <span className="font-mono text-xs font-bold text-navy-800">
                                {enq.referenceCode}
                              </span>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {formatDate(enq.createdAt)}
                              </p>
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-semibold text-navy-900">{enq.customerName}</p>
                              <p className="text-xs text-slate-600">
                                {formatPhoneDisplay(enq.mobileNumber)}
                              </p>
                            </td>
                            <td className="px-4 py-3.5 text-slate-700">
                              <p className="max-w-[180px] truncate font-medium">
                                {enq.companyName}
                              </p>
                            </td>
                            <td className="px-4 py-3.5">
                              <ServiceTypeBadge type={enq.enquiryType} />
                            </td>
                            <td className="px-4 py-3.5 font-bold text-navy-900">
                              {enq.requiredStaffCount}
                            </td>
                            <td className="px-4 py-3.5">
                              <StatusBadge status={enq.status} />
                            </td>
                            <td className="px-4 py-3.5 text-xs text-slate-500">
                              {enq.remarks.length} internal
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedEnquiry(enq)}
                                className="rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-navy-700"
                              >
                                Manage
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= CUSTOMERS TAB ================= */}
          {tab === "customers" && (
            <div className="space-y-5">
              <div className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  className="input-field bg-white pl-9"
                  placeholder="Search customers by name, mobile, city, or company..."
                  value={custSearch}
                  onChange={(e) => setCustSearch(e.target.value)}
                />
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-5 py-3.5">Customer</th>
                        <th className="px-4 py-3.5">Mobile &amp; Email</th>
                        <th className="px-4 py-3.5">City / Company</th>
                        <th className="px-4 py-3.5">Verification</th>
                        <th className="px-4 py-3.5">Enquiries</th>
                        <th className="px-4 py-3.5">Registered</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {customers.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                            No customers found.
                          </td>
                        </tr>
                      ) : (
                        customers.map((c) => (
                          <tr key={c.id} className="transition hover:bg-slate-50">
                            <td className="px-5 py-3.5">
                              <p className="font-semibold text-navy-900">{c.fullName}</p>
                              {c.isActive === false && (
                                <span className="text-[11px] font-semibold text-red-600">
                                  Deactivated
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="font-medium text-slate-800">
                                {formatPhoneDisplay(c.mobileNumber)}
                              </p>
                              <p className="text-xs text-slate-500">{c.email || "â€”"}</p>
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="text-slate-800">{c.city}</p>
                              <p className="text-xs text-slate-500">
                                {c.companyName || "â€”"}
                              </p>
                            </td>
                            <td className="px-4 py-3.5">
                              {c.isPhoneVerified ? (
                                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                  Verified
                                </span>
                              ) : (
                                <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                                  Pending OTP
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3.5 font-bold text-navy-900">
                              {c._count?.enquiries ?? 0}
                            </td>
                            <td className="px-4 py-3.5 text-xs text-slate-500">
                              {formatDate(c.createdAt)}
                            </td>
                            <td className="px-5 py-3.5 text-right">
                              <div className="inline-flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openCustomerHistory(c.id)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-navy-50"
                                  title="View enquiry history"
                                >
                                  <History className="h-3.5 w-3.5" />
                                  History
                                </button>
                                <button
                                  type="button"
                                  onClick={() => startEditCustomer(c)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-navy-700"
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                  Edit
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= CONTACTS TAB ================= */}
          {tab === "contacts" && (
            <div className="space-y-4">
              {contacts.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-500">
                  No public contact messages yet.
                </div>
              ) : (
                contacts.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-base font-bold text-navy-900">
                            {msg.subject}
                          </h3>
                          <span
                            className={cn(
                              "rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                              msg.status === "NEW"
                                ? "border-blue-200 bg-blue-50 text-blue-700"
                                : msg.status === "REVIEWED"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                                : "border-slate-200 bg-slate-100 text-slate-600"
                            )}
                          >
                            {msg.status}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          From <strong className="text-slate-800">{msg.fullName}</strong> Â·{" "}
                          {msg.phone}
                          {msg.email ? ` Â· ${msg.email}` : ""} Â·{" "}
                          {formatDateTime(msg.createdAt)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={`tel:${msg.phone.replace(/[^\d+]/g, "")}`}
                          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-navy-800 hover:bg-slate-50"
                        >
                          Call
                        </a>
                        {msg.status !== "REVIEWED" && (
                          <button
                            type="button"
                            onClick={() => handleUpdateContactStatus(msg.id, "REVIEWED")}
                            className="rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600"
                          >
                            Mark Reviewed
                          </button>
                        )}
                        {msg.status !== "ARCHIVED" && (
                          <button
                            type="button"
                            onClick={() => handleUpdateContactStatus(msg.id, "ARCHIVED")}
                            className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                          >
                            Archive
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {msg.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================= SETTINGS / STATUS TAB ================= */}
          {tab === "settings" && overview && (
            <div className="grid max-w-4xl gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-display text-base font-bold text-navy-900">
                  Live Integrations Status
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                    <dt className="text-slate-500">Database Engine</dt>
                    <dd className="font-semibold text-navy-900">
                      {overview.system.databaseEngine}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                    <dt className="text-slate-500">SMS OTP Gateway</dt>
                    <dd className="font-semibold uppercase text-navy-900">
                      {overview.system.smsProvider}
                      {overview.system.sandboxOtpAllowed &&
                        overview.system.smsProvider === "sandbox" && (
                          <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                            TEST MODE
                          </span>
                        )}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-slate-100 pb-2.5">
                    <dt className="text-slate-500">Google Maps Mode</dt>
                    <dd className="font-semibold text-navy-900">
                      {overview.system.mapsConfigured
                        ? "Maps Embed API v1 (Key)"
                        : "Keyless Interactive Embed"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-slate-500">Office Map Pin</dt>
                    <dd className="text-right font-semibold text-navy-900">
                      {overview.system.officeLocation}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-xl border border-gold-300 bg-gold-50/70 p-6">
                <h2 className="font-display text-base font-bold text-navy-900">
                  Production Go-Live Checklist
                </h2>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <li>â€¢ Update <code>NEXT_PUBLIC_COMPANY_PHONE</code>, WhatsApp &amp; email in <code>.env</code>.</li>
                  <li>â€¢ Change <code>ADMIN_PASSWORD</code>, <code>SESSION_SECRET</code> &amp; <code>OTP_SECRET</code>.</li>
                  <li>â€¢ Set <code>SMS_PROVIDER</code> to <code>msg91</code>, <code>fast2sms</code>, or <code>twilio</code> with API keys and set <code>ALLOW_SANDBOX_OTP=&quot;false&quot;</code>.</li>
                  <li>â€¢ Switch <code>prisma/schema.prisma</code> to <code>schema.postgresql.prisma</code> when deploying with PostgreSQL.</li>
                </ul>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ================= ENQUIRY DETAIL SLIDE-OVER ================= */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy-950/60 backdrop-blur-[1px]">
          <div className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-navy-900 px-6 py-4 text-white">
              <div>
                <p className="font-mono text-xs font-semibold text-gold-300">
                  {selectedEnquiry.referenceCode}
                </p>
                <h2 className="font-display text-lg font-bold">
                  {selectedEnquiry.companyName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {/* Status Update */}
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Enquiry Status
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(["NEW", "IN_PROGRESS", "CONTACTED", "COMPLETED"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      disabled={updatingStatus}
                      onClick={() => handleUpdateStatus(selectedEnquiry.id, s)}
                      className={cn(
                        "rounded-lg border px-2.5 py-2 text-xs font-semibold transition",
                        selectedEnquiry.status === s
                          ? "border-navy-900 bg-navy-900 text-gold-300 shadow-sm"
                          : "border-slate-200 bg-white text-slate-700 hover:border-navy-700"
                      )}
                    >
                      {STATUS_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Customer Contact Box */}
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Customer Details
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-navy-900">
                      {selectedEnquiry.customerName}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-700">
                      {formatPhoneDisplay(selectedEnquiry.mobileNumber)}
                    </p>
                    {selectedEnquiry.customer?.email && (
                      <p className="text-xs text-slate-500">
                        <Mail className="mr-1 inline h-3 w-3" />
                        {selectedEnquiry.customer.email}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${selectedEnquiry.mobileNumber}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-700"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hello ${selectedEnquiry.customerName}, regarding your enquiry ${selectedEnquiry.referenceCode} with ADGF FORCES SECURITY PVT.LTD.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Requirement Details */}
              <div className="space-y-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <ServiceTypeBadge type={selectedEnquiry.enquiryType} />
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-navy-900">
                    <Users className="h-3.5 w-3.5 text-gold-600" />
                    {selectedEnquiry.requiredStaffCount} staff required
                  </span>
                </div>

                <div className="rounded-lg bg-slate-50 p-3.5 text-xs text-slate-700">
                  <p className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
                    <span>
                      <strong>Deployment Address:</strong> {selectedEnquiry.address}
                    </span>
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    Submitted {formatDateTime(selectedEnquiry.createdAt)}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Enquiry Description
                  </h3>
                  <p className="mt-1 whitespace-pre-line text-slate-800">
                    {selectedEnquiry.description}
                  </p>
                </div>

                {selectedEnquiry.customerRemark && (
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Customer Remark
                    </h3>
                    <p className="mt-1 rounded-lg border border-gold-200 bg-gold-50/70 p-3 text-slate-800">
                      {selectedEnquiry.customerRemark}
                    </p>
                  </div>
                )}
              </div>

              {/* Internal Admin Remarks */}
              <div className="border-t border-slate-200 pt-5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                  Internal Admin Remarks (Private â€” Not Shown to Customer)
                </h3>

                <form onSubmit={handleAddRemark} className="mt-3 flex gap-2">
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Add call notes, site visit date, quote amount..."
                    value={remarkInput}
                    onChange={(e) => setRemarkInput(e.target.value)}
                  />
                  <button
                    type="submit"
                    disabled={savingRemark || !remarkInput.trim()}
                    className="btn-gold shrink-0 px-4"
                  >
                    {savingRemark ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    Add
                  </button>
                </form>

                <div className="mt-4 space-y-2.5">
                  {selectedEnquiry.remarks.length === 0 ? (
                    <p className="text-xs italic text-slate-400">
                      No internal remarks recorded yet.
                    </p>
                  ) : (
                    selectedEnquiry.remarks.map((r) => (
                      <div
                        key={r.id}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                      >
                        <p className="text-sm text-slate-800">{r.note}</p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {r.admin.fullName} Â· {formatDateTime(r.createdAt)}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= CUSTOMER HISTORY DRAWER ================= */}
      {selectedCustomerHistory && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy-950/60">
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-navy-900 px-6 py-4 text-white">
              <div>
                <p className="text-xs text-gold-300">Customer Enquiry History</p>
                <h2 className="font-display text-lg font-bold">
                  {selectedCustomerHistory.customer.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomerHistory(null)}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto p-6">
              <div className="rounded-xl bg-slate-50 p-4 text-xs text-slate-700">
                <p>
                  <strong>Mobile:</strong>{" "}
                  {formatPhoneDisplay(selectedCustomerHistory.customer.mobileNumber)}
                </p>
                <p className="mt-1">
                  <strong>City:</strong> {selectedCustomerHistory.customer.city} Â·{" "}
                  <strong>Registered:</strong>{" "}
                  {formatDate(selectedCustomerHistory.customer.createdAt)}
                </p>
                {selectedCustomerHistory.customer.companyName && (
                  <p className="mt-1 flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5 text-gold-600" />
                    {selectedCustomerHistory.customer.companyName}
                  </p>
                )}
              </div>

              {selectedCustomerHistory.enquiries.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  This customer has not submitted any enquiries yet.
                </p>
              ) : (
                selectedCustomerHistory.enquiries.map((e) => (
                  <div key={e.id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-navy-900">
                        {e.referenceCode}
                      </span>
                      <StatusBadge status={e.status} />
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-gold-700">
                      {SERVICE_TYPE_LABELS[e.enquiryType]} Â· {e.requiredStaffCount} staff
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">
                      {e.description}
                    </p>
                    <p className="mt-2 text-[11px] text-slate-400">
                      {formatDateTime(e.createdAt)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= EDIT CUSTOMER MODAL ================= */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4">
          <form
            onSubmit={handleSaveCustomer}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-navy-900">
                Manage Customer
              </h2>
              <button
                type="button"
                onClick={() => setEditingCustomer(null)}
                className="text-slate-400 hover:text-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={editForm.fullName}
                  onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  className="input-field"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  City
                </label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={editForm.city}
                  onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Company / Organization
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={editForm.companyName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, companyName: e.target.value })
                  }
                />
              </div>
              <label className="flex items-center gap-2 pt-1 text-sm text-navy-900">
                <input
                  type="checkbox"
                  checked={editForm.isActive}
                  onChange={(e) =>
                    setEditForm({ ...editForm, isActive: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-navy-900"
                />
                Account Active (unchecking logs customer out immediately)
              </label>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingCustomer(null)}
                className="btn-outline-navy"
              >
                Cancel
              </button>
              <button type="submit" disabled={savingCustomer} className="btn-gold">
                {savingCustomer ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

