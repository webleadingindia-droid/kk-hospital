import Link from "next/link";
import { ArrowRight, Ear, ScanLine, Scissors, Ribbon } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

// Only services named on the original KK Hospital website. Individual treatment pages arrive in Phase 4.
const services = [
  { icon: Ribbon, title: "Head & Neck Cancer Surgery", text: "Tumour resections and reconstructive surgery within the Center for Cancer Surgery & Treatment." },
  { icon: Ear, title: "ENT Surgeries", text: "Ear, nose and throat surgery, including head and neck procedures, in a hi-tech operation theatre." },
  { icon: ScanLine, title: "Laparoscopic Stone Surgery", text: "Minimally invasive stone surgery and urology care by the laparoscopy team." },
  { icon: Scissors, title: "General & Surgical Care", text: "Consultations and surgery across medicine, gynaecology, orthopaedics and more." },
];

export function KeyServices() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="services-title" align="center" eyebrow="Popular Treatments" title="Care we are known for" intro="Procedures and services highlighted by our surgical teams." />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 70}>
              <Link href="/#specialities" className="group flex h-full gap-5 rounded-2xl border border-line p-6 transition hover:border-teal-500/50 hover:bg-brand-50/60 hover:shadow-card">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-500/10 text-teal-700"><Icon className="h-7 w-7" aria-hidden /></span>
                <span>
                  <span className="block text-xl font-bold text-brand-900">{title}</span>
                  <span className="mt-1.5 block leading-relaxed text-ink-soft">{text}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Find the department <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden /></span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
