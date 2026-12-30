import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { AdminAwareShell } from "@/components/AdminAwareShell";
import { getCurrentUser } from "@/lib/auth";
import { SITE_CONFIG } from "@/lib/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | Kanpur, Uttar Pradesh`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "ADGF FORCES SECURITY PVT.LTD",
    "Security Guard Services Kanpur",
    "Housekeeping Services Kanpur",
    "Factory Security Kanpur",
    "Office Cleaning Kanpur",
    "Facility Management Uttar Pradesh",
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-white text-slate-800">
        <Navbar initialUser={user} />
        <main className="flex-1">{children}</main>
        <AdminAwareShell>
          <Footer />
        </AdminAwareShell>
        <FloatingActions />
      </body>
    </html>
  );
}

