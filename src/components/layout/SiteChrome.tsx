"use client";
import { usePathname } from "next/navigation";

/** Public header, footer and floating buttons are not shown in the admin panel. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : <>{children}</>;
}
