import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { doctors, getDoctor } from "@/data/doctors";
import { getSpeciality } from "@/data/specialities";
import { PageHero } from "@/components/shared/PageHero";
import { Container, Section } from "@/components/shared/Prose";
import { SpecialityCard } from "@/components/shared/SpecialityCard";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export const dynamicParams = false;
export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDoctor((await params).slug);
  if (!d) return {};
  return buildMetadata({ title: `${d.name}, ${d.role} | KK Hospital, Delhi`, description: `${d.bio}`.slice(0, 160), path: `/doctors/${d.slug}` });
}

export default async function DoctorPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDoctor((await params).slug);
  if (!d) notFound();
  const sps = d.specialities.map((s) => getSpeciality(s)).filter((s) => !!s);
  const ld = { "@context": "https://schema.org", "@type": "Physician", name: d.name, description: d.bio, worksFor: { "@type": "Hospital", name: "KK Hospital" } };
  return (
    <>
      <PageHero eyebrow={d.speciality} title={d.name} intro={d.role} crumbs={[{ label: "Home", href: "/" }, { label: "Doctors", href: "/doctors" }, { label: d.name }]} />
      <Container className="max-w-4xl space-y-12 py-16">
        <Section title="Profile">
          <p className="text-lg leading-relaxed text-ink-soft">{d.bio}</p>
          {d.qualifications && <p className="mt-5 flex items-start gap-3 rounded-2xl bg-brand-50 p-5 text-ink"><GraduationCap className="mt-0.5 h-6 w-6 shrink-0 text-brand-600" aria-hidden /> <span><strong className="block text-brand-900">Qualifications</strong>{d.qualifications}</span></p>}
          <p className="mt-5 text-sm text-ink-soft">Please call the hospital to confirm consultation days and timings.</p>
        </Section>
        {sps.length > 0 && <Section title="Departments"><div className="grid gap-5 sm:grid-cols-2">{sps.map((s) => <SpecialityCard key={s!.slug} s={s!} />)}</div></Section>}
        <AppointmentCTA title={`Consult ${d.name}`} />
        <Link href="/doctors" className="inline-block font-semibold text-brand-700">&larr; All doctors</Link>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
