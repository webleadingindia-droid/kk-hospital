import Link from "next/link";
import { BadgeCheck, CalendarCheck, Clock, HeartPulse, Phone, ShieldPlus, Siren, Stethoscope } from "lucide-react";
import { hospital } from "@/data/hospital";
import { images } from "@/data/images";
import { appointmentLink, resolveHref } from "@/data/navigation";
import { SafeImage } from "@/components/shared/SafeImage";

const stats = [
  { icon: Clock, v: "24×7", l: "Hospital open" },
  { icon: Stethoscope, v: "13", l: "Specialities" },
  { icon: BadgeCheck, v: "30+ yrs", l: "ENT surgical experience" },
];
const strip = ["ENT & Head–Neck Surgery", "Laparoscopic Surgery", "Gynaecology", "Orthopaedics", "Cancer Surgery", "Urology", "Digital Laboratory", "Ultrasound", "Emergency 24×7"];

// FIX 4: mobile par max-w-[78%] taaki floating cards screen se bahar na jaayein
const glass =
  "flex max-w-[78%] items-center gap-3 rounded-2xl border border-white/80 bg-white/85 p-3 pr-4 shadow-[0_20px_50px_-15px_rgba(80,20,30,0.3)] backdrop-blur-xl sm:max-w-none sm:p-3.5 sm:pr-5";

export function Hero() {
  const phone = hospital.phones[0];
  return (
    // FIX 5: overflow-hidden ki jagah overflow-x-clip
    <section className="relative isolate overflow-x-clip bg-gradient-to-b from-brand-50 via-white to-white">
      <div className="absolute -left-32 -top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-teal-500/20 blur-[110px]" aria-hidden />
      <div className="absolute -right-32 top-20 -z-10 h-[32rem] w-[32rem] rounded-full bg-brand-200/70 blur-[120px]" aria-hidden />
      <svg
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-brand-600 opacity-40 lg:opacity-100 lg:[mask-image:radial-gradient(ellipse_30%_36%_at_29%_48%,transparent_55%,black_100%)]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="kk-fade-x" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="currentColor" stopOpacity="0" />
            <stop offset="0.5" stopColor="currentColor" stopOpacity="0.5" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="kk-fade-a" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#d9631e" stopOpacity="0" />
            <stop offset="0.5" stopColor="#d9631e" stopOpacity="0.55" />
            <stop offset="1" stopColor="#d9631e" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g strokeWidth="1">
          <path vectorEffect="non-scaling-stroke" stroke="url(#kk-fade-x)" d="M-80 760 C 200 700, 380 860, 700 780 S 1180 560, 1520 640" />
          <path vectorEffect="non-scaling-stroke" stroke="url(#kk-fade-x)" d="M-80 120 C 260 200, 420 40, 760 110 S 1200 260, 1520 80" />
          <path vectorEffect="non-scaling-stroke" stroke="url(#kk-fade-x)" d="M1520 380 C 1260 300, 1180 480, 900 520 S 560 420, 360 -80" />
          <path vectorEffect="non-scaling-stroke" stroke="url(#kk-fade-x)" d="M1000 -80 C 1060 180, 1240 240, 1520 220" />
          <path vectorEffect="non-scaling-stroke" stroke="url(#kk-fade-a)" d="M-80 470 C 160 420, 260 560, 520 620 S 980 960, 1300 980" />
          <path vectorEffect="non-scaling-stroke" stroke="url(#kk-fade-a)" d="M1520 840 C 1240 760, 1100 900, 860 960" />
        </g>
        <g strokeWidth="1.6" strokeLinecap="round">
          <path vectorEffect="non-scaling-stroke" pathLength="1" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="0.07 0.93" className="animate-[kk-flow_20s_linear_infinite] motion-reduce:hidden" d="M-80 760 C 200 700, 380 860, 700 780 S 1180 560, 1520 640" />
          <path vectorEffect="non-scaling-stroke" pathLength="1" stroke="#d9631e" strokeOpacity="0.55" strokeDasharray="0.06 0.94" className="animate-[kk-flow_26s_linear_infinite] motion-reduce:hidden" d="M-80 120 C 260 200, 420 40, 760 110 S 1200 260, 1520 80" />
          <path vectorEffect="non-scaling-stroke" pathLength="1" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="0.06 0.94" className="animate-[kk-flow_32s_linear_infinite] motion-reduce:hidden" d="M1520 380 C 1260 300, 1180 480, 900 520 S 560 420, 360 -80" />
        </g>
      </svg>

      {/* FIX 1: grid-cols-1 (mobile par proper single column) */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pb-6 pt-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-10 lg:pt-12">
        {/* FIX 2: min-w-0 */}
        <div className="min-w-0 lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white bg-white/85 px-4 py-2 text-sm font-medium text-[#820514] shadow-[0_8px_24px_-10px_rgba(80,20,30,0.25)] backdrop-blur">
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute h-full w-full rounded-full bg-teal-500 opacity-60 motion-safe:animate-ping" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-teal-600" />
            </span>
            Peera Garhi, Delhi NCR
          </p>

          {/* FIX 3: fluid font size + break-words + spaces so it can wrap */}
          <h1 className="mt-6 break-words font-display text-[clamp(1.9rem,9.5vw,2.6rem)] italic font-extrabold leading-[1.04] tracking-tight text-[#820514] sm:text-6xl lg:text-[4.4rem]">
            #care{" "}
            <span className="bg-gradient-to-r from-[#C27C0A] to-[#C27C0A] bg-clip-text text-transparent">beyond</span>{" "}
            cure
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Gynaecology, IVF, Aesthetics & Wellness, Orthopaedics, Knee Replacement, Stone Clinic, ENT, Laparoscopic & Cancer Surgery, and more. Expert consultants, advanced medical facilities and round-the-clock care under one roof in Delhi NCR.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={resolveHref(appointmentLink)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-brand-600 to-brand-700 px-8 py-4 font-semibold text-white shadow-[0_14px_34px_-10px_rgba(150,30,40,0.6)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-10px_rgba(150,30,40,0.7)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden /> Book an appointment
            </Link>
            <a
              href={`tel:${phone.tel}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white bg-white/90 px-8 py-4 font-semibold text-brand-900 shadow-[0_14px_34px_-14px_rgba(80,20,30,0.3)] backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
            >
              <Phone className="h-5 w-5 text-teal-600" aria-hidden /> {phone.display}
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-2.5 sm:gap-4">
            {stats.map(({ icon: Icon, v, l }) => (
              <div key={l} className="min-w-0 rounded-2xl border border-brand-100 bg-white p-3 shadow-[0_24px_50px_-22px_rgba(80,20,30,0.5)] sm:p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-brand-600 text-white shadow-md">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <dt className="mt-3 bg-gradient-to-b from-brand-700 to-brand-500 bg-clip-text font-display text-xl font-extrabold tracking-tight text-transparent sm:text-3xl">{v}</dt>
                <dd className="mt-0.5 text-[11px] leading-tight text-ink-soft sm:text-sm">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* FIX 2: min-w-0 */}
        <div className="relative mx-auto w-full min-w-0 max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none">
          <div className="absolute inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-200 to-teal-500/30 blur-2xl" aria-hidden />
          <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] border-4 border-white bg-brand-50 shadow-[0_40px_90px_-30px_rgba(80,20,30,0.5)] sm:rounded-[2.5rem] lg:aspect-[5/6]">
            <SafeImage
              src={images.hero}
              alt="KK Hospital building and care team"
              sizes="(min-width: 1024px) 40vw, 100vw"
              priority
              className="bg-gradient-to-br from-brand-100 to-brand-200"
              fallback={<HeroArt />}
            />
          </div>
          <div className={`${glass} absolute left-3 top-4 sm:-left-8 sm:top-10`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-red-400 to-red-600 text-white shadow-md sm:h-10 sm:w-10">
              <Siren className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-brand-900">Emergency care</p>
              <p className="text-xs text-ink-soft">Always open</p>
            </div>
          </div>
          <div className={`${glass} absolute bottom-3 right-3 sm:-bottom-5 sm:-right-6`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-md sm:h-10 sm:w-10">
              <ShieldPlus className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-brand-900">Hi-tech operation theatre</p>
              <p className="text-xs text-ink-soft">Private &amp; general wards</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-8 overflow-hidden pb-6" aria-hidden>
        <style>{`@keyframes kk-marquee{to{transform:translateX(-50%)}}@keyframes kk-flow{from{stroke-dashoffset:0}to{stroke-dashoffset:-1}}`}</style>
        <div className="flex w-max animate-[kk-marquee_45s_linear_infinite] gap-3 motion-reduce:animate-none">
          {[...strip, ...strip].map((s, i) => (
            <span key={i} className="rounded-full border border-white bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 shadow-[0_8px_22px_-10px_rgba(80,20,30,0.25)]">
              {s}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent sm:w-24" />
      </div>
    </section>
  );
}

function HeroArt() {
  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-100 via-white to-teal-500/20">
      <div className="text-center">
        <HeartPulse className="mx-auto h-20 w-20 text-teal-600" aria-hidden />
        <p className="mt-4 font-display text-3xl font-bold text-brand-900">KK Hospital</p>
      </div>
    </div>
  );
}