"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { mainNav, resolveHref } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";
import { cn } from "@/lib/utils";

const linkClass =
  "rounded-lg px-3 py-2 text-[0.95rem] font-medium text-ink transition hover:bg-brand-50 hover:text-brand-700";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const hoverOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  const [home, about, ...rest] = mainNav;

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {[home, about].map((l) => (
          <li key={l.label}>
            <Link href={resolveHref(l)} className={linkClass}>{l.label}</Link>
          </li>
        ))}
        <li ref={wrapRef} className="relative" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className={cn(linkClass, "inline-flex items-center gap-1", open && "bg-brand-50 text-brand-700")}
          >
            Specialities
            <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
          </button>
          {open && <MegaMenu onNavigate={() => setOpen(false)} />}
        </li>
        {rest.map((l) => (
          <li key={l.label}>
            <Link href={resolveHref(l)} className={linkClass}>{l.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
