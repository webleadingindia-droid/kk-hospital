import Link from "next/link";
import { CalendarCheck, HeartPulse, Phone, ShieldPlus } from "lucide-react";
import { hospital } from "@/data/hospital";
import { appointmentLink, resolveHref } from "@/data/navigation";
import { SafeImage } from "@/components/shared/SafeImage";

const HERO_IMAGE_URL =
  "https://plain-apac-prod-public.komododecks.com/202612/04/xCPqHewDOPCdDYItlbYs/image.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-teal-500/20 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-24">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-100">
            <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden /> Open 24 hours · Peera Garhi, West Delhi
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[3.6rem]">
            Complete multi-speciality care,
            <span className="block text-teal-500">close to home in West Delhi.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100">
            From ENT and laparoscopic surgery to gynaecology, orthopaedics and cancer surgery, KK Hospital brings experienced
            consultants, a dedicated operation theatre and round-the-clock care together under one roof.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={resolveHref(appointmentLink)}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-7 py-3.5 font-semibold text-brand-900 shadow-lift transition hover:-translate-y-0.5 hover:bg-white"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden /> Book an Appointment
            </Link>
            <a
              href={`tel:${hospital.phones[0].tel}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-3.5 font-semibold transition hover:bg-white/10"
            >
              <Phone className="h-5 w-5" aria-hidden /> {hospital.phones[0].display}
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {[
              ["24×7", "Hospital open"],
              ["13", "Specialities"],
              ["25+ yrs", "ENT surgical experience"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-bold text-white">{v}</dt>
                <dd className="mt-1 text-sm text-brand-200">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 bg-brand-700 shadow-lift">
            <SafeImage
              src={HERO_IMAGE_URL}
              alt="KK Hospital building and care team"
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
              className="bg-gradient-to-br from-brand-600 to-brand-900"
              fallback={<HeroArt />}
            />
          </div>
          <div className="float-slow absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 text-ink shadow-lift sm:-left-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-500/15 text-teal-700"><ShieldPlus className="h-6 w-6" aria-hidden /></span>
            <div>
              <p className="text-sm font-bold text-brand-900">Hi-tech operation theatre</p>
              <p className="text-xs text-ink-soft">Private, semi-private &amp; general wards</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroArt() {
  return (
    <div className="relative grid h-full w-full place-items-center bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900">
      <div className="absolute inset-6 rounded-[1.5rem] border border-white/15" aria-hidden />
      <div className="text-center text-white">
        <HeartPulse className="mx-auto h-20 w-20 text-teal-500" aria-hidden />
        <p className="mt-4 font-display text-3xl font-bold">KK Hospital</p>
        <p className="mt-1 text-sm uppercase tracking-[0.2em] text-brand-200">Total health care</p>
      </div>
    </div>
  );
}