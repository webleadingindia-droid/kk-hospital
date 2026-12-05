import { BedDouble, Building2, FlaskConical, Pill, Siren, Syringe, Waves } from "lucide-react";
import { images } from "@/data/images";
import { SafeImage } from "@/components/shared/SafeImage";

// Facilities named on the original KK Hospital website.
const facilities = [
  { icon: Syringe, label: "Hi-tech operation theatre" },
  { icon: BedDouble, label: "Deluxe, private, semi-private & general wards" },
  { icon: Siren, label: "Emergency facility, open 24 hours" },
  { icon: FlaskConical, label: "Digital laboratory" },
  { icon: Waves, label: "Ultrasound imaging" },
  { icon: Pill, label: "Pharmacy" },
];

export function Infrastructure() {
  return (
    <section id="infrastructure" aria-labelledby="infra-title" className="relative isolate overflow-hidden bg-white py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="infra-title" className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Facilities designed for safe, comfortable care</h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">From operation theatre to recovery room, every space supports faster, more comfortable healing.</p>
        <div className="relative mt-9 overflow-hidden rounded-[2.5rem] border-4 border-white bg-brand-50 shadow-[0_44px_100px_-36px_rgba(80,20,30,0.5)]">
          <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/8]">
            <SafeImage src={images.infrastructure} alt="KK Hospital facilities" sizes="(min-width: 1280px) 1200px, 100vw" fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />} />
            <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent" aria-hidden />
          </div>
          <ul className="grid gap-2 bg-gradient-to-b from-white to-brand-50 p-3 sm:absolute sm:inset-x-6 sm:bottom-6 sm:grid-cols-2 sm:gap-3 sm:bg-none sm:p-0 lg:grid-cols-3">
            {facilities.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-2xl border border-brand-100 bg-white/90 p-3 shadow-[0_16px_40px_-18px_rgba(80,20,30,0.4)] backdrop-blur-xl transition duration-500 hover:bg-white sm:p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-teal-600 text-white shadow-md"><Icon className="h-5 w-5" aria-hidden /></span>
                <span className="text-sm font-semibold text-brand-900">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
