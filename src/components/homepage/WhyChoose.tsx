import { BedDouble, Clock, FlaskConical, Stethoscope, Users, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

// Drawn from the original site's feature list and ENT page. No unverifiable claims.
const reasons = [
  { icon: Stethoscope, title: "Experienced consultants", text: "Specialists across medicine and surgery under one roof." },
  { icon: Clock, title: "Open 24 hours", text: "Emergency facility and care available every day of the week." },
  { icon: FlaskConical, title: "In-house diagnostics", text: "Digital laboratory and ultrasound support faster answers." },
  { icon: BedDouble, title: "Comfortable stays", text: "Deluxe, private, semi-private and general ward options." },
  { icon: Users, title: "Courteous staff", text: "A patient-first team focused on clear, respectful communication." },
  { icon: Wallet, title: "Easy to reach", text: "On Main Rohtak Road, opposite Pillar No. 316, near Udyog Nagar Metro." },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-brand-900 py-20 text-white lg:py-28">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="why-title" light eyebrow="Why Choose KK Hospital" title="Care built around the patient" intro="Everything you need for diagnosis, treatment and recovery, close to home." />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={(i % 3) * 70} className="bg-brand-900 p-8 transition hover:bg-brand-700/60">
              <Icon className="h-8 w-8 text-teal-500" aria-hidden />
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-brand-100">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
