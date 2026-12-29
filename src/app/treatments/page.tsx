import { loadContent } from "@/lib/content";
import Link from "next/link";
import { BookOpen, ClipboardList, Search, ShieldCheck, Stethoscope } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { specialities } from "@/data/specialities";
import { treatments, treatmentsFor } from "@/data/treatments";
import { hospital } from "@/data/hospital";
import { hospitalPhotos } from "@/data/visuals";
import { Container } from "@/components/shared/Prose";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { ArchHero, Block, GhostButton, PrimaryButton } from "@/components/content/blocks";
import { TreatmentExplorer } from "@/components/content/TreatmentExplorer";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Treatments & Condition Guides | KK Hospital, Peera Garhi, Delhi",
  description: "Educational guides to common conditions and treatments by speciality: ENT, laparoscopy, neurology, gynaecology, orthopaedics, medicine, skin, dental and more.",
  path: "/treatments",
});
}

const faqs = [
  { q: "Are these guides a substitute for seeing a doctor?", a: "No. They explain conditions in general terms so that you understand symptoms, tests and treatment options. Only a doctor who examines you can diagnose a problem and advise treatment." },
  { q: "Does a guide mean the treatment is available at KK Hospital?", a: `Not necessarily at all times. Please call ${hospital.phones[0].display} to confirm that a service and doctor are available before you visit.` },
  { q: "How should I use a guide before my appointment?", a: "Read the symptoms and diagnosis sections, note which ones match your situation, and use the \"questions to ask your doctor\" list during the consultation." },
  { q: "What if I cannot find my problem here?", a: "Our guides cover common conditions in each department. If yours is not listed, book a consultation with the closest speciality or call the hospital for guidance." },
];

export default async function TreatmentsPage() {
  await loadContent();
  const items = treatments.map((t) => {
    const s = specialities.find((x) => x.slug === t.speciality)!;
    return { slug: t.slug, name: t.name, tagline: t.tagline, symptoms: t.symptoms, specialitySlug: s.slug, specialityName: s.name, icon: s.icon };
  });
  const groups = specialities.map((s) => ({ slug: s.slug, name: s.name.replace("Center for ", "").replace(" & Treatment", ""), count: treatmentsFor(s.slug).length })).filter((g) => g.count > 0);

  return (
    <>
      <ArchHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments" }]}
        badge={<span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-card"><BookOpen className="h-4 w-4" aria-hidden /> {treatments.length} guides across {groups.length} specialities</span>}
        title="Understand your condition before you walk in"
        intro="Each guide explains what a condition is, the symptoms to watch for, how doctors diagnose it, the options that may be discussed, and what recovery looks like. Written in plain language, reviewed by speciality."
        image={hospitalPhotos.infrastructure}
        imageAlt="Doctor consultation at KK Hospital"
        imageFallback={<Stethoscope className="h-20 w-20" aria-hidden />}
        floating={{ title: "General information", text: "Not personal medical advice", icon: <ShieldCheck className="h-5 w-5" aria-hidden /> }}
        chips={[
          { icon: <Search className="h-4 w-4" aria-hidden />, label: "Search by symptom" },
          { icon: <ClipboardList className="h-4 w-4" aria-hidden />, label: "Questions to ask your doctor" },
        ]}
      >
        <PrimaryButton href="/appointment">Book Appointment</PrimaryButton>
        <GhostButton href="#guides">Browse guides</GhostButton>
      </ArchHero>

      <Container className="space-y-24 py-16 lg:py-24">
        <Block id="guides" title="Browse all guides" lead="Filter by speciality or search for a condition or symptom. Open a guide for the full explanation.">
          <TreatmentExplorer items={items} groups={groups} />
        </Block>

        <section aria-labelledby="inside-h" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 id="inside-h" className="text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">What you will find inside every guide</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">All guides follow the same structure, so it is easy to find what you need.</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ["What it is", "A short, clear explanation of the condition and who it affects."],
              ["Symptoms and causes", "Signs to look for, and the factors that raise the risk."],
              ["Diagnosis and options", "The tests a doctor may use and the approaches they may discuss."],
              ["Recovery and prevention", "Aftercare, lifestyle tips, and myths and facts."],
              ["When to see a doctor", "Warning signs that should not wait."],
              ["Questions and FAQs", "A checklist for your visit and common patient questions."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-line bg-white p-5">
                <dt className="font-bold text-brand-900">{t}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="by-sp-h">
          <h2 id="by-sp-h" className="text-3xl font-bold text-brand-900 sm:text-4xl">Jump to a speciality</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specialities.map((s) => {
              const list = treatmentsFor(s.slug);
              if (!list.length) return null;
              return (
                <div key={s.slug} className="rounded-2xl border border-line bg-white p-5">
                  <Link href={`/specialities/${s.slug}`} className="font-bold text-brand-900 hover:text-brand-700">{s.name}</Link>
                  <ul className="mt-3 space-y-1.5">
                    {list.map((t) => <li key={t.slug}><Link href={`/treatments/${t.slug}`} className="text-sm text-ink-soft underline-offset-4 hover:text-brand-700 hover:underline">{t.name}</Link></li>)}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <Block id="faqs" title="About these guides"><FAQAccordion faqs={faqs} /></Block>

        <p className="rounded-2xl bg-sand p-6 text-sm leading-relaxed text-ink-soft">These guides describe conditions in general terms. A guide does not mean a particular procedure is available at all times. Please call the hospital to confirm services and doctor availability.</p>
        <AppointmentCTA />
      </Container>
    </>
  );
}
