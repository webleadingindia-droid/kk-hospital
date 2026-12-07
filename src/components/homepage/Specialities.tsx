import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { specialities } from "@/data/specialities";
import { images } from "@/data/images";
import { resolveHref, specialitiesLink, specialityMenu } from "@/data/navigation";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";

// Home page par kitni specialities dikhani hain (lead ke alawa)
const HOME_LIMIT = 7;

export function Specialities() {
  const [lead, ...others] = specialities;
  const visible = others.slice(0, HOME_LIMIT);
  const remaining = specialities.length - 1 - visible.length;

  return (
    <section id="specialities" aria-labelledby="spec-title" className="relative isolate overflow-hidden bg-white py-12 lg:py-20">
      {/* background decorations: same as before */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="spec-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Thirteen specialities,<br className="hidden sm:block" /> one hospital</h2>
          <Link href={resolveHref(specialitiesLink)} className="hidden items-center gap-2 rounded-full bg-gradient-to-b from-brand-600 to-brand-700 px-6 py-3 font-semibold text-white shadow-[0_14px_30px_-10px_rgba(150,30,40,0.6)] transition duration-300 hover:-translate-y-0.5 sm:inline-flex">
            View all specialities <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {/* Lead card */}
          <Link href={resolveHref(specialityMenu[0])} className="group relative col-span-2 flex min-h-[16rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-700 p-6 text-white shadow-[0_34px_70px_-28px_rgba(150,30,40,0.7)] sm:min-h-[20rem] sm:p-8 lg:row-span-2">
            {images.flagship && <Image src={images.flagship} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-700/40 to-transparent" aria-hidden />
            <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl border border-white/40 bg-white/25 backdrop-blur-md sm:h-16 sm:w-16"><SpecialityIcon name={lead.icon} className="h-7 w-7 sm:h-8 sm:w-8" /></span>
            <div className="relative z-10">
              <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-700 shadow">Flagship centre</span>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">{lead.name}</h3>
              <p className="mt-3 line-clamp-2 max-w-md text-brand-50">{lead.short}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold">Explore <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden /></span>
            </div>
          </Link>

          {/* Sirf limited specialities */}
          {visible.map((s, i) => (
            <Link key={s.slug} href={resolveHref(specialityMenu[i + 1])} className="group flex min-h-[9.5rem] flex-col justify-between rounded-3xl border border-brand-100 bg-gradient-to-br from-white to-brand-50 p-4 shadow-[0_14px_36px_-22px_rgba(80,20,30,0.3)] transition duration-500 ease-out hover:border-brand-200 hover:shadow-[0_28px_56px_-22px_rgba(80,20,30,0.4)] motion-safe:hover:-translate-y-1.5 sm:min-h-[11rem] sm:p-5">
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-brand-600 shadow-md transition duration-500 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-teal-600 group-hover:text-white sm:h-12 sm:w-12"><SpecialityIcon name={s.icon} className="h-5 w-5 sm:h-6 sm:w-6" /></span>
                <ArrowUpRight className="h-5 w-5 text-brand-200 transition duration-500 group-hover:text-brand-600" aria-hidden />
              </div>
              <div className="mt-4">
                <h3 className="font-display text-base font-bold leading-snug text-brand-900 sm:text-lg">{s.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft sm:text-sm">{s.short}</p>
              </div>
            </Link>
          ))}

          {/* "View all" card: baaki specialities ki jagah */}
          <Link href={resolveHref(specialitiesLink)} className="group flex min-h-[9.5rem] flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-brand-200 bg-brand-50/60 p-4 text-center transition duration-300 hover:border-brand-500 hover:bg-brand-50 sm:min-h-[11rem]">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white transition group-hover:scale-110">
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-display text-base font-bold text-brand-900 sm:text-lg">+{remaining} more</span>
            <span className="text-xs text-ink-soft sm:text-sm">View all specialities</span>
          </Link>
        </div>

        {/* Mobile par bottom button (header wala button mobile par hidden hai) */}
        <div className="mt-6 flex justify-center sm:hidden">
          <Link href={resolveHref(specialitiesLink)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-600 to-brand-700 px-6 py-3 font-semibold text-white shadow-[0_14px_30px_-10px_rgba(150,30,40,0.6)]">
            View all specialities <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}