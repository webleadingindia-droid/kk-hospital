import { BedDouble, FlaskConical, Pill, Siren, Syringe, Waves } from "lucide-react";
import { SafeImage } from "@/components/shared/SafeImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Building2 } from "lucide-react";

const INFRASTRUCTURE_IMAGE_URL =
  "https://plain-apac-prod-public.komododecks.com/202612/05/akLEu5qNmplf9STbufT7/image.webp";

// Facilities named on the original KK Hospital website.
const facilities = [
  { icon: Syringe, label: "Hi-tech operation theatre" },
  { icon: BedDouble, label: "Deluxe, private, semi-private & general wards" },
  { icon: Siren, label: "24×7 emergency facility" },
  { icon: FlaskConical, label: "Digital laboratory" },
  { icon: Waves, label: "Ultrasound imaging" },
  { icon: Pill, label: "Pharmacy" },
];

export function Infrastructure() {
  return (
    <section id="infrastructure" aria-labelledby="infra-title" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <SectionHeading id="infra-title" eyebrow="Hospital Infrastructure" title="Facilities designed for safe, comfortable care" intro="From operation theatre to recovery room, every space supports faster, more comfortable healing." />
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {facilities.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3.5 rounded-xl border border-line bg-white p-4 transition hover:border-teal-500/50 hover:shadow-card">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><Icon className="h-5 w-5" aria-hidden /></span>
                <span className="text-[0.95rem] font-medium text-ink">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
          <SafeImage 
            src={INFRASTRUCTURE_IMAGE_URL} 
            alt="KK Hospital facilities" 
            sizes="(min-width: 1024px) 50vw, 100vw" 
            fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />} 
          />
        </Reveal>
      </div>
    </section>
  );
}