import { buildMetadata } from "@/lib/seo";
import { specialities } from "@/data/specialities";
import { treatments, treatmentsFor } from "@/data/treatments";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Treatments & Condition Guides | KK Hospital, Peera Garhi, Delhi",
  description: "Educational guides to common conditions and treatments by speciality: ENT, laparoscopy, neurology, gynaecology, orthopaedics, medicine, skin, dental and more.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageHero eyebrow="Treatments" title="Condition and treatment guides" intro={`${treatments.length} plain-language guides, organised by speciality. They are general information, not personal medical advice.`} crumbs={[{ label: "Home", href: "/" }, { label: "Treatments" }]} />
      <Container className="space-y-14 py-16 lg:py-24">
        {specialities.map((s) => {
          const list = treatmentsFor(s.slug);
          if (!list.length) return null;
          return (
            <section key={s.slug} aria-labelledby={`h-${s.slug}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id={`h-${s.slug}`} className="text-2xl font-bold text-brand-900">{s.name}</h2>
                <Link href={`/specialities/${s.slug}`} className="text-sm font-semibold text-brand-700 hover:text-brand-900">View speciality &rarr;</Link>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((t) => <TreatmentCard key={t.slug} t={t} />)}</div>
            </section>
          );
        })}
        <p className="rounded-2xl bg-sand p-6 text-sm text-ink-soft">These guides describe conditions in general terms. A guide does not mean a particular procedure is available at all times. Please call the hospital to confirm services and doctor availability.</p>
        <AppointmentCTA />
      </Container>
    </>
  );
}
