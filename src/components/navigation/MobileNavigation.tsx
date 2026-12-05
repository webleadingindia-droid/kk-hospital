"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom"; // <-- YEH ADD KARNA HAI
import Link from "next/link";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { appointmentLink, mainNav, specialityMenu, resolveHref } from "@/data/navigation";
import { hospital } from "@/data/hospital";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [specOpen, setSpecOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // <-- Portal ke liye state

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const [home, about, ...rest] = mainNav;
  const row = "block rounded-xl px-4 py-3.5 text-base font-medium text-ink cursor-default";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center rounded-xl border border-line text-brand-900 hover:bg-brand-50 relative z-50"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
      </button>

      {/* React Portal ka use karke menu ko body ke end mein render kar rahe hain */}
      {mounted && open && createPortal(
        <div
          id="mobile-menu"
          className="fixed pt-6 inset-0 top-[4.5rem] z-40 overflow-y-auto bg-white px-4 pb-10 pt-3 animate-in fade-in slide-in-from-top-4 duration-200"
        >
          <ul className="space-y-1">
            {[home, about].map((l) => (
              <li key={l.label}>
                <span className={row}>{l.label}</span>
              </li>
            ))}
            <li>
              <button
                type="button"
                aria-expanded={specOpen}
                aria-controls="mobile-specialities"
                onClick={() => setSpecOpen((o) => !o)}
                className={cn(row, "flex w-full items-center justify-between text-left hover:bg-brand-50")}
              >
                Specialities
                <ChevronDown className={cn("h-5 w-5 transition-transform", specOpen && "rotate-180")} aria-hidden />
              </button>
              {specOpen && (
                <ul id="mobile-specialities" className="ml-3 mt-1 space-y-0.5 border-l-2 border-brand-100 pl-3">
                  {specialityMenu.map((s) => (
                    <li key={s.label}>
                      <span className="block cursor-default rounded-lg px-3 py-2.5 text-[0.95rem] text-ink-soft">
                        {s.label}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            {rest.map((l) => (
              <li key={l.label}>
                <span className={row}>{l.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-3">
            <Link
              href={resolveHref(appointmentLink)}
              onClick={close}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3.5 font-semibold text-white hover:bg-teal-700"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden /> Book Appointment
            </Link>
            <a
              href={`tel:${hospital.phones[0].tel}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-200 px-5 py-3.5 font-semibold text-brand-700"
            >
              <Phone className="h-5 w-5" aria-hidden /> {hospital.phones[0].display}
            </a>
          </div>
        </div>,
        document.body // <-- Menu yahan render hoga
      )}
    </div>
  );
}