import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { specialities } from "@/data/specialities";
import { resolveHref, specialitiesLink, specialityMenu } from "@/data/navigation";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";
import { Reveal } from "@/components/shared/Reveal";

const FLAGSHIP_IMAGE_URL =
  "https://plain-apac-prod-public.komododecks.com/202612/05/IUNKMgwsFKhd4nkbayMD/image.webp"; // <-- Replace with your actual image URL for the red box

export function Specialities() {
  const [lead, ...others] = specialities;
  return (
    <section id="specialities" aria-labelledby="spec-title" className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="spec-title"
            eyebrow="Departments & Specialities"
            title="Thirteen specialities, one hospital"
            intro="Find the right department for you. Each speciality is staffed by experienced consultants and supported by in-house diagnostics."
          />
          <Link href={resolveHref(specialitiesLink)} className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900">
            View all specialities <ArrowUpRight className="h-4.5 w-4.5" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Lead card: larger, distinct treatment */}
          <Reveal className="sm:col-span-2 lg:row-span-2">
            <Link
              href={resolveHref(specialityMenu[0])}
              className="group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl bg-brand-700 p-8 text-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              {/* Background Image */}
              <Image
                src={FLAGSHIP_IMAGE_URL}
                alt="Flagship Centre Background"
                fill
                className="object-cover"
                priority // Remove priority if you don't want it to load immediately on page load
              />

              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/70 to-brand-900/30" aria-hidden />

              {/* Background Grid (kept underneath the gradient) */}
              <div className="bg-grid absolute inset-0 opacity-30 mix-blend-overlay" aria-hidden />

              <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <SpecialityIcon name={lead.icon} className="h-7 w-7" />
              </span>
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-500">Flagship centre</p>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{lead.name}</h3>
                <p className="mt-3 max-w-md text-white/90">{lead.short}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">Explore <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
              </div>
            </Link>
          </Reveal>

          {others.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 60}>
              <Link
                href={resolveHref(specialityMenu[i + 1])}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <SpecialityIcon name={s.icon} className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-4 text-lg font-bold leading-snug text-brand-900">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.short}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}