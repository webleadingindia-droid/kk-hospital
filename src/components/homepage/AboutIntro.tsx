import { Building2, Clock, HeartHandshake, MapPin, Microscope, Stethoscope } from "lucide-react";
import { images } from "@/data/images";
import { hospital } from "@/data/hospital";
import { SafeImage } from "@/components/shared/SafeImage";

const points = [
  { icon: Microscope, text: "Medical, surgical and diagnostic care across 13 specialities" },
  { icon: Stethoscope, text: "Experienced consultants in ENT, surgery, gynaecology and more" },
  { icon: Clock, text: "Open 24 hours, every day of the week" },
  { icon: HeartHandshake, text: "Serving Peera Garhi and nearby West Delhi neighbourhoods" },
];

export function AboutIntro() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden bg-white py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -right-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="about-title" className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.6rem]">
          A trusted hospital for <span className="bg-gradient-to-r from-brand-600 to-teal-600 bg-clip-text text-transparent">West Delhi families,</span> built around calm, patient-first care.
        </h2>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="relative min-h-[24rem] overflow-hidden rounded-[2.5rem] border-4 border-white bg-brand-50 shadow-[0_40px_90px_-35px_rgba(80,20,30,0.45)] lg:col-span-7">
            <SafeImage src={images.about} alt="Inside KK Hospital" sizes="(min-width: 1024px) 60vw, 100vw" fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />} />
            <div className="absolute right-3 top-3 grid h-20 w-20 sm:right-5 sm:top-5 sm:h-24 sm:w-24 place-items-center rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-center font-display text-xl font-extrabold leading-tight text-white shadow-[0_16px_36px_-10px_rgba(220,100,30,0.7)]">
              <span>24×7<span className="block text-xs font-semibold">care</span></span>
            </div>
            <div className="absolute inset-x-3 bottom-3 flex flex-col flex-wrap sm:inset-x-5 sm:bottom-5 sm:flex-row gap-x-6 gap-y-2 rounded-2xl border border-white/80 bg-white/85 px-5 py-3 text-sm font-medium text-brand-900 shadow-lg backdrop-blur-xl">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-teal-600" aria-hidden />{hospital.address.locality}, {hospital.address.city}</span>
              <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-teal-600" aria-hidden />{hospital.hours}</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <p className="rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-700 p-7 text-lg leading-relaxed text-white shadow-[0_26px_60px_-24px_rgba(150,30,40,0.7)] sm:col-span-2 lg:col-span-1">
              KK Hospital delivers clinical excellence for total health care. Our consultants and specialists provide medical, surgical and diagnostic services in a calm, patient-first environment.
            </p>
            {points.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-4 rounded-2xl border border-brand-100 bg-gradient-to-br from-white to-brand-50 p-4 shadow-[0_14px_36px_-20px_rgba(80,20,30,0.3)] transition duration-500 ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(80,20,30,0.4)]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-md"><Icon className="h-5 w-5" aria-hidden /></span>
                <span className="text-sm font-medium text-brand-900">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
