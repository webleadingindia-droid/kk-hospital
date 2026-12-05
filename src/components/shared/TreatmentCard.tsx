import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Treatment } from "@/types";
import { getSpeciality } from "@/data/specialities";

export function TreatmentCard({ t, showSpeciality = false }: { t: Treatment; showSpeciality?: boolean }) {
  const sp = getSpeciality(t.speciality);
  return (
    <Link href={`/treatments/${t.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition hover:border-teal-500/50 hover:shadow-card">
      {showSpeciality && sp && <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-600">{sp.name}</p>}
      <h3 className="mt-1 text-lg font-bold leading-snug text-brand-900 group-hover:text-brand-700">{t.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{t.tagline}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Read guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
    </Link>
  );
}
