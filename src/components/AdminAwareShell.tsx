"use client";

import { usePathname } from "next/navigation";

export function AdminAwareShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    return null;
  }
  return <>{children}</>;
}

