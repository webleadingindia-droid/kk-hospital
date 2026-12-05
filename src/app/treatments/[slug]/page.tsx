import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getTreatment, treatments } from "@/data/treatments";
import { getSpeciality } from "@/data/specialities";
import { hospital } from "@/data/hospital";
import { PageHero } from "@/components/shared/PageHero";
import { BulletList, Container, Section } from "@/components/shared/Prose";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export const dynamicParams = false;
export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTreatment((await params).slug);
  if (!t) return {};
  return buildMetadata({
    title: `${t.name}: Symptoms, Causes & Care | KK Hospital`,
    description: `${t.tagline} Learn about symptoms, causes, diagnosis and treatment options, and when to consult a doctor.`.slice(0, 160),
    path: `/treatments/${t.slug}`,
  });
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">{items.map((i) => <li key={i} className="flex gap-3 leading-relaxed text-ink"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal-500" aria-hidden /><span>{i}</span></li>)}</ul>
);

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTreatment((await params).slug);
  if (!t) notFound();
  const sp = getSpeciality(t.speciality)!;
  const related = t.related.map((r) => getTreatment(r)).filter((x) => !!x);

  return (
    <>
      <PageHero eyebrow={sp.name} title={t.name} intro={t.tagline} crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: sp.name, href: `/specialities/${sp.slug}` }, { label: t.name }]} />
      <Container className="py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-3">
          <article className="space-y-14 lg:col-span-2">
            <p className="text-lg leading-relaxed text-ink-soft">{t.intro}</p>
            <Section id="what" title={`What is ${t.name.toLowerCase().replace(/ treatment$/, "")}?`}><p className="text-lg leading-relaxed text-ink-soft">{t.whatIs}</p></Section>
            <Section id="symptoms" title="Symptoms"><BulletList items={t.symptoms} /></Section>
            <Section id="causes" title="Causes and risk factors"><List items={t.causes} /></Section>
            <Section id="diagnosis" title="Diagnosis"><List items={t.diagnosis} /></Section>
            <Section id="options" title="Available treatment options">
              <List items={t.options} />
              <p className="mt-4 text-sm text-ink-soft">The right option depends on your examination and test results. Your doctor will advise what suits you.</p>
            </Section>
            <section aria-labelledby="consult-h" className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
              <h2 id="consult-h" className="flex items-center gap-2 text-2xl font-bold text-brand-900"><AlertTriangle className="h-6 w-6 text-teal-600" aria-hidden /> When to consult a doctor</h2>
              <div className="mt-4"><List items={t.whenToConsult} /></div>
            </section>
            <Section id="recovery" title="Recovery and aftercare"><List items={t.recovery} /></Section>
            <Section id="faqs" title="Frequently asked questions"><FAQAccordion faqs={t.faqs} /></Section>
            <p className="rounded-2xl bg-sand p-5 text-sm text-ink-soft">This page is general educational information, not a diagnosis or personal medical advice. Results and recovery vary between people. Please call {hospital.phones[0].display} to confirm that this service is available and to arrange a consultation.</p>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-brand-700 p-6 text-white shadow-card">
              <h2 className="text-xl font-bold">Book a consultation</h2>
              <p className="mt-2 text-brand-100">Speak to our {sp.name} team. Open 24 hours.</p>
              <Link href="/appointment" className="mt-5 block rounded-xl bg-teal-500 px-5 py-3 text-center font-semibold text-brand-900 hover:bg-white">Book Appointment</Link>
              <a href={`tel:${hospital.phones[0].tel}`} className="mt-3 block text-center font-semibold hover:underline">{hospital.phones[0].display}</a>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="font-bold text-brand-900">Speciality</h2>
              <Link href={`/specialities/${sp.slug}`} className="mt-2 block font-semibold text-brand-700 hover:text-brand-900">{sp.name} &rarr;</Link>
            </div>
          </aside>
        </div>

        <div className="mt-20"><Section title="Related treatments"><div className="grid gap-5 md:grid-cols-3">{related.map((r) => <TreatmentCard key={r!.slug} t={r!} showSpeciality />)}</div></Section></div>
        <div className="mt-16"><AppointmentCTA /></div>
      </Container>
    </>
  );
}
