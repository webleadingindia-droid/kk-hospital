import { Building2, CheckCircle2, Clock, MapPin } from "lucide-react";
import { hospital } from "@/data/hospital";
import { SafeImage } from "@/components/shared/SafeImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

const ABOUT_IMAGE_URL =
  "https://plain-apac-prod-public.komododecks.com/202612/04/HbVZimYCx8urHKoeHT0d/image.webp";

const points = [
  "Medical, surgical and diagnostic care across 13 specialities",
  "Experienced consultants in ENT, surgery, gynaecology and more",
  "Open 24 hours, every day of the week",
  "Serving Peera Garhi and nearby West Delhi neighbourhoods",
];

export function AboutIntro() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-lift">
            <SafeImage
              src={ABOUT_IMAGE_URL}
              alt="Inside KK Hospital"
              sizes="(min-width: 1024px) 50vw, 100vw"
              fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />}
            />
          </div>
          <div className="absolute -bottom-6 right-4 rounded-2xl bg-brand-700 px-6 py-5 text-white shadow-lift sm:right-8">
            <p className="font-display text-4xl font-bold">24×7</p>
            <p className="text-sm text-brand-100">Care, every day</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <SectionHeading
            id="about-title"
            eyebrow="About KK Hospital"
            title="A trusted hospital for West Delhi families"
            intro="KK Hospital delivers clinical excellence for total health care. Our team of consultants and specialists provides medical, surgical and diagnostic services in a calm, patient-first environment."
          />
          <ul className="mt-8 space-y-3.5">
            {points.map((p) => (
              <li key={p} className="flex gap-3 text-ink">
                <CheckCircle2 className="mt-0.5 h-5.5 w-5.5 shrink-0 text-teal-600" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-soft">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" aria-hidden /> {hospital.address.locality}, {hospital.address.city}</span>
            <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-600" aria-hidden /> {hospital.hours}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}