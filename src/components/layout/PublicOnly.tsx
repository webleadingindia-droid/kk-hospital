"use client";
import { usePathname } from "next/navigation";

/** Website header, footer and floating buttons are not shown inside the admin panel */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
