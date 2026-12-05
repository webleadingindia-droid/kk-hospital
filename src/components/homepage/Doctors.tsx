import { doctors } from "@/data/doctors";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function Doctors() {
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="doctors-title" align="center" eyebrow="Meet Our Team" title="Experienced doctors you can trust" intro="Our consultants and surgeons lead care across departments." />
        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {doctors.map((d, i) => (
            <Reveal key={d.slug} delay={i * 80}><DoctorCard doctor={d} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
