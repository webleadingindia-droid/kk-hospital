"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { PhotoImage } from "@/components/shared/PhotoImage";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";

export interface SpecialityItem {
  slug: string;
  name: string;
  short: string;
  icon: string;
  image: string;
  count: number;
  conditions: string[];
}

export function SpecialityExplorer({ items }: { items: SpecialityItem[] }) {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return items;
    return items.filter((s) => [s.name, s.short, ...s.conditions].join(" ").toLowerCase().includes(t));
  }, [q, items]);

  return (
    <div>
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden />
        <label htmlFor="sp-search" className="sr-only">Search specialities or conditions</label>
        <input
          id="sp-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a speciality or condition, e.g. knee, sinus, migraine"
          className="w-full rounded-2xl border border-line bg-white py-3.5 pl-12 pr-4 text-ink shadow-card outline-none placeholder:text-ink-soft/70 focus:border-brand-600"
        />
      </div>
      <p className="mt-3 text-sm text-ink-soft" aria-live="polite">{list.length} of {items.length} specialities</p>

      {list.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-sand p-8 text-ink-soft">No speciality matches &ldquo;{q}&rdquo;. Try a different word or call the hospital and we will guide you to the right department.</p>
      ) : (
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => (
            <Link key={s.slug} href={`/specialities/${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
                <PhotoImage src={s.image} alt={`${s.name} at KK Hospital`} sizes="(min-width: 1024px) 28rem, (min-width: 640px) 50vw, 100vw" className="transition duration-500 group-hover:scale-105" fallback={<SpecialityIcon name={s.icon} className="h-16 w-16" />} />
                <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-600 shadow-card"><SpecialityIcon name={s.icon} className="h-5 w-5" /></span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug text-brand-900">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.short}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.conditions.slice(0, 3).map((c) => <li key={c} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">{c.length > 34 ? c.slice(0, 32) + "…" : c}</li>)}
                </ul>
                <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold text-brand-700">
                  <span>{s.count ? `${s.count} treatment guides` : "View department"}</span>
                  <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
