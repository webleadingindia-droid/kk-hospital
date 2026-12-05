"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { navEntries } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";
import { cn } from "@/lib/utils";

const linkClass = "rounded-lg px-2.5 py-2 whitespace-nowrap text-[0.92rem] font-medium text-ink transition hover:bg-brand-50 hover:text-brand-700 2xl:px-3.5";

export function Navigation() {
  const [open, setOpen] = useState<"specialities" | "treatments" | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const enter = (m: "specialities" | "treatments") => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(m);
  };
  const leave = () => {
    timer.current = setTimeout(() => setOpen(null), 140);
  };

  return (
    <nav ref={navRef} aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {navEntries.map((e) => {
          const menu = e.menu;
          if (!menu) {
            return (
              <li key={e.label}>
                <Link href={e.href} aria-current={isActive(e.href) ? "page" : undefined} className={cn(linkClass, isActive(e.href) && "text-brand-700")}>{e.label}</Link>
              </li>
            );
          }
          return (
            <li key={e.label} className="relative" onMouseEnter={() => enter(menu)} onMouseLeave={leave}>
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={open === menu}
                onClick={() => setOpen(open === menu ? null : menu)}
                className={cn(linkClass, "inline-flex items-center gap-1", (open === menu || isActive(e.href)) && "bg-brand-50 text-brand-700")}
              >
                {e.label}
                <ChevronDown className={cn("h-4 w-4 transition-transform", open === menu && "rotate-180")} aria-hidden />
              </button>
              {open === menu && <MegaMenu kind={menu} onNavigate={() => setOpen(null)} />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
