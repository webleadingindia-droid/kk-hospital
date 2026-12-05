import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredDoctors as doctors } from "@/data/doctors";
import { DoctorCard } from "@/components/doctors/DoctorCard";

export function Doctors() {
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="isolate relative overflow-hidden bg-gradient-to-b from-white to-brand-50 py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />
      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-brand-200/50 blur-[100px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="doctors-title" className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Experienced doctors you can trust</h2>
          <Link href="/doctors" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-600 to-brand-700 px-6 py-3 font-semibold text-white shadow-[0_14px_30px_-10px_rgba(150,30,40,0.6)] transition duration-300 hover:-translate-y-0.5">
            Meet the full team <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">Our consultants and surgeons lead care across departments.</p>
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {doctors.map((d) => (<DoctorCard key={d.slug} doctor={d} />))}
        </div>
      </div>
    </section>
  );
}
