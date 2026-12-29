import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Centralized customer and enquiry management dashboard for Kradha Security & Housekeeping Services.",
};

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <AdminDashboardClient
        admin={{
          id: user.id,
          fullName: user.fullName,
          email: user.email,
        }}
      />
    </div>
  );
}
