import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { specialities } from "@/data/specialities";
import { specialitiesLink, specialityMenu, treatmentMenuGroups, treatmentsLink } from "@/data/navigation";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";

export function MegaMenu({ kind, onNavigate }: { kind: "specialities" | "treatments"; onNavigate: () => void }) {
  return (
    <div role="menu" aria-label={kind === "specialities" ? "Specialities" : "Treatments"} className="absolute left-1/2 top-full z-50 w-[min(64rem,94vw)] -translate-x-1/2 pt-3">
      <div className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-lift">
        {kind === "specialities" ? (
          <div className="grid grid-cols-3 gap-x-6 gap-y-1">
            {specialityMenu.map((item, i) => (
              <Link key={item.href} role="menuitem" href={item.href} onClick={onNavigate} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-brand-50 hover:text-brand-700">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <SpecialityIcon name={specialities[i].icon} className="h-4.5 w-4.5" />
                </span>
                {item.label}
              </Link>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-x-6 gap-y-4">
            {treatmentMenuGroups.map((g) => (
              <div key={g.speciality.slug}>
                <Link role="menuitem" href={`/specialities/${g.speciality.slug}`} onClick={onNavigate} className="text-xs font-bold uppercase tracking-[0.12em] text-teal-600 hover:text-brand-700">
                  {g.speciality.name}
                </Link>
                <ul className="mt-2 space-y-0.5">
                  {g.items.map((t) => (
                    <li key={t.href}>
                      <Link role="menuitem" href={t.href} onClick={onNavigate} className="block rounded-md py-1 text-sm text-ink-soft transition hover:text-brand-700">{t.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        <div className="mt-5 flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm">
          <span className="text-ink-soft">{kind === "specialities" ? "13 specialities under one roof, open 24 hours." : "Educational guides to common conditions and procedures."}</span>
          <Link href={(kind === "specialities" ? specialitiesLink : treatmentsLink).href} onClick={onNavigate} className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900">
            {kind === "specialities" ? "View all specialities" : "View all treatments"} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
