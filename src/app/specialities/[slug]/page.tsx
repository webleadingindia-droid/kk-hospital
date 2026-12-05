import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getSpeciality, specialities } from "@/data/specialities";
import { treatmentsFor } from "@/data/treatments";
import { doctors } from "@/data/doctors";
import { hospital } from "@/data/hospital";
import { PageHero } from "@/components/shared/PageHero";
import { BulletList, Container, Section } from "@/components/shared/Prose";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { SpecialityCard } from "@/components/shared/SpecialityCard";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";

export const dynamicParams = false;
export function generateStaticParams() {
  return specialities.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSpeciality((await params).slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.name} | KK Hospital, Peera Garhi, Delhi`,
    description: `${s.headline}. ${s.short} Consult at KK Hospital, Peera Garhi, West Delhi. Open 24 hours.`.slice(0, 160),
    path: `/specialities/${s.slug}`,
  });
}

export default async function SpecialityPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSpeciality((await params).slug);
  if (!s) notFound();
  const treatments = treatmentsFor(s.slug);
  const team = s.doctors.map((d) => doctors.find((x) => x.slug === d)).filter((d) => !!d);
  const related = s.related.map((r) => getSpeciality(r)).filter((r) => !!r);

  const toc = [
    ["overview", "Overview"],
    ...(treatments.length ? [["treatments", "Treatments"]] : []),
    ["conditions", "Conditions"],
    ["services", "Services"],
    ["doctors", "Doctors"],
    ["faqs", "FAQs"],
  ];

  return (
    <>
      <PageHero eyebrow="Speciality" title={s.name} intro={s.headline} crumbs={[{ label: "Home", href: "/" }, { label: "Specialities", href: "/specialities" }, { label: s.name }]}>
        <div className="flex flex-wrap gap-3">
          <Link href="/appointment" className="rounded-xl bg-teal-500 px-6 py-3 font-semibold text-brand-900 transition hover:bg-white">Book Appointment</Link>
          <a href={`tel:${hospital.phones[0].tel}`} className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"><Phone className="h-4 w-4" aria-hidden /> {hospital.phones[0].display}</a>
        </div>
      </PageHero>

      <Container className="py-12 lg:py-16">
        <nav aria-label="On this page" className="mb-12 flex flex-wrap gap-2">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`} className="rounded-full border border-line px-4 py-1.5 text-sm font-medium text-ink-soft hover:border-brand-600 hover:text-brand-700">{label}</a>)}
        </nav>

        <div className="space-y-16">
          <Section id="overview" title={`About ${s.name}`}>
            <div className="flex flex-col gap-6 lg:flex-row">
              <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft">{s.overview.map((p) => <p key={p}>{p}</p>)}</div>
              <span className="hidden h-28 w-28 shrink-0 place-items-center rounded-3xl bg-brand-50 text-brand-600 lg:grid"><SpecialityIcon name={s.icon} className="h-14 w-14" /></span>
            </div>
          </Section>

          {treatments.length > 0 && (
            <Section id="treatments" title="Treatment guides">
              <p className="mb-6 max-w-3xl text-ink-soft">Educational guides to conditions this department commonly evaluates. Please call to confirm that a specific service is available.</p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{treatments.map((t) => <TreatmentCard key={t.slug} t={t} />)}</div>
            </Section>
          )}

          <Section id="conditions" title="Conditions commonly evaluated"><BulletList items={s.conditions} /></Section>

          <Section id="services" title="Procedures and services">
            <ul className="grid gap-3 sm:grid-cols-2">{s.services.map((x) => <li key={x} className="flex gap-3 text-ink"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden />{x}</li>)}</ul>
            {s.facilities && (
              <div className="mt-8 rounded-2xl bg-brand-50 p-6">
                <h3 className="font-bold text-brand-900">Facilities available</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{s.facilities.map((f) => <li key={f} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-brand-700">{f}</li>)}</ul>
              </div>
            )}
          </Section>

          <Section id="doctors" title="Doctors">
            {team.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-3">{team.map((d) => <DoctorCard key={d!.slug} doctor={d!} />)}</div>
            ) : (
              <p className="max-w-2xl rounded-2xl bg-sand p-6 text-ink-soft">Consultant details for this department are available on request. Please call {hospital.phones[0].display} to ask about doctor availability and timings.</p>
            )}
          </Section>

          <Section id="faqs" title="Frequently asked questions"><FAQAccordion faqs={s.faqs} /></Section>

          <AppointmentCTA title={`Consult our ${s.name} team`} />

          <Section title="Related specialities">
            <div className="grid gap-5 md:grid-cols-3">{related.map((r) => <SpecialityCard key={r!.slug} s={r!} count={treatmentsFor(r!.slug).length} />)}</div>
          </Section>
        </div>
      </Container>
    </>
  );
}
