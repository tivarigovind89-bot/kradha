import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AdminLoginClient } from "@/components/AdminLoginClient";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Authorized administrator login portal for Kradha Security.",
};

export default async function AdminLoginPage() {
  const user = await getCurrentUser();
  if (user?.role === "ADMIN") {
    redirect("/admin");
  }

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-slate-50 px-4 py-16">
      <AdminLoginClient />
    </section>
  );
}
