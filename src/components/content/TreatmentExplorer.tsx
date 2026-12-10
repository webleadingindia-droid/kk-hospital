"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";
import { cn } from "@/lib/utils";

export interface TreatmentItem {
  slug: string;
  name: string;
  tagline: string;
  symptoms: string[];
  specialitySlug: string;
  specialityName: string;
  icon: string;
}

export function TreatmentExplorer({ items, groups }: { items: TreatmentItem[]; groups: { slug: string; name: string; count: number }[] }) {
  const [q, setQ] = useState("");
  const [sp, setSp] = useState("all");

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter((i) => (sp === "all" || i.specialitySlug === sp) && (!t || [i.name, i.tagline, i.specialityName, ...i.symptoms].join(" ").toLowerCase().includes(t)));
  }, [q, sp, items]);

  return (
    <div>
      <div className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" aria-hidden />
        <label htmlFor="tr-search" className="sr-only">Search treatments or symptoms</label>
        <input
          id="tr-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a condition or symptom, e.g. hernia, migraine, acne"
          className="w-full rounded-2xl border border-line bg-white py-3.5 pl-12 pr-4 text-ink shadow-card outline-none placeholder:text-ink-soft/70 focus:border-brand-600"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by speciality">
        {[{ slug: "all", name: "All", count: items.length }, ...groups].map((g) => (
          <button
            key={g.slug}
            type="button"
            onClick={() => setSp(g.slug)}
            aria-pressed={sp === g.slug}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-medium transition", sp === g.slug ? "border-brand-600 bg-brand-600 text-white" : "border-line bg-white text-ink-soft hover:border-brand-600 hover:text-brand-700")}
          >
            {g.name} <span className={sp === g.slug ? "text-brand-100" : "text-ink-soft/70"}>{g.count}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-soft" aria-live="polite">Showing {list.length} of {items.length} guides</p>

      {list.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-sand p-8 text-ink-soft">No guide matches your search. Clear the filters or call the hospital for help finding the right department.</p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <Link key={t.slug} href={`/treatments/${t.slug}`} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-50 py-1 pl-1 pr-3 text-xs font-semibold text-brand-700">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white"><SpecialityIcon name={t.icon} className="h-3.5 w-3.5" /></span>
                {t.specialityName.length > 30 ? t.specialityName.slice(0, 28) + "…" : t.specialityName}
              </span>
              <h3 className="mt-4 text-xl font-bold leading-snug text-brand-900 group-hover:text-brand-700">{t.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{t.tagline}</p>
              <p className="mt-4 text-sm text-ink-soft"><span className="font-semibold text-ink">Common signs:</span> {t.symptoms.slice(0, 2).map((s) => s.replace(/\.$/, "")).join("; ")}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Read full guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
