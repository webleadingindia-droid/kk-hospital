import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { specialities } from "@/data/specialities";
import { resolveHref, specialitiesLink, specialityMenu } from "@/data/navigation";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div
      role="menu"
      aria-label="Specialities"
      className="absolute left-1/2 top-full z-50 w-[min(60rem,92vw)] -translate-x-1/2 pt-3"
    >
      <div className="rounded-2xl border border-line bg-white p-6 shadow-lift">
        <div className="grid grid-cols-3 gap-x-6 gap-y-1">
          {specialityMenu.map((item, i) => (
            <Link
              key={item.label}
              role="menuitem"
              href={resolveHref(item)}
              onClick={onNavigate}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink transition hover:bg-brand-50 hover:text-brand-700"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <SpecialityIcon name={specialities[i].icon} className="h-4.5 w-4.5" />
              </span>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm">
          <span className="text-ink-soft">13 specialities under one roof, open 24 hours.</span>
          <Link
            href={resolveHref(specialitiesLink)}
            onClick={onNavigate}
            className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900"
          >
            View all specialities <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
