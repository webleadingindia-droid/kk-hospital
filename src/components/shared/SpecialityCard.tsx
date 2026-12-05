import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Speciality } from "@/types";
import { SpecialityIcon } from "./SpecialityIcon";

export function SpecialityCard({ s, count }: { s: Speciality; count?: number }) {
  return (
    <Link href={`/specialities/${s.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
        <SpecialityIcon name={s.icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-xl font-bold leading-snug text-brand-900">{s.name}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{s.short}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
        {count ? `${count} treatment guides` : "Explore"} <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
      </span>
    </Link>
  );
}
