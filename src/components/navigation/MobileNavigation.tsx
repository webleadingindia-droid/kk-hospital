"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { appointmentLink, navEntries, specialityMenu, treatmentMenuGroups } from "@/data/navigation";
import { hospital } from "@/data/hospital";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) window.scrollTo(0, 0);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const row = "block rounded-xl px-4 py-3.5 text-base font-medium text-ink hover:bg-brand-50";

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="grid h-11 w-11 place-items-center rounded-xl border border-line text-brand-900 hover:bg-brand-50"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-[6.8rem] z-40 overflow-y-auto bg-white px-4 pb-10 pt-3"
        >
          <ul className="space-y-1">
            {navEntries.map((e) => (
              <li key={e.label}>
                {e.menu ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={sub === e.menu}
                      aria-controls={`mobile-${e.menu}`}
                      onClick={() => setSub(sub === e.menu ? null : e.menu!)}
                      className={cn(row, "flex w-full items-center justify-between text-left")}
                    >
                      {e.label}
                      <ChevronDown className={cn("h-5 w-5 transition-transform", sub === e.menu && "rotate-180")} aria-hidden />
                    </button>
                    {sub === e.menu && (
                      <div id={`mobile-${e.menu}`} className="ml-3 mt-1 space-y-0.5 border-l-2 border-brand-100 pl-3">
                        <Link href={e.href} onClick={close} className="block rounded-lg px-3 py-2.5 text-[0.95rem] font-semibold text-brand-700 hover:bg-brand-50">View all {e.label.toLowerCase()}</Link>
                        {e.menu === "specialities"
                          ? specialityMenu.map((s) => (
                              <Link key={s.href} href={s.href} onClick={close} className="block rounded-lg px-3 py-2.5 text-[0.95rem] text-ink-soft hover:bg-brand-50 hover:text-brand-700">{s.label}</Link>
                            ))
                          : treatmentMenuGroups.map((g) => (
                              <div key={g.speciality.slug} className="pb-2">
                                <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-[0.12em] text-teal-600">{g.speciality.name}</p>
                                {g.items.map((t) => (
                                  <Link key={t.href} href={t.href} onClick={close} className="block rounded-lg px-3 py-2 text-[0.95rem] text-ink-soft hover:bg-brand-50 hover:text-brand-700">{t.label}</Link>
                                ))}
                              </div>
                            ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={e.href} onClick={close} className={row}>{e.label}</Link>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6 grid gap-3">
            <Link
              href={appointmentLink.href}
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
        </div>
      )}
    </div>
  );
}
