import { Packages } from "@/components/shared/Extras";
import { loadContent } from "@/lib/content";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, ClipboardList, Clock, MessageCircleQuestion, Phone, Sparkles, Stethoscope } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getTreatment, treatments } from "@/data/treatments";
import { getSpeciality } from "@/data/specialities";
import { doctors } from "@/data/doctors";
import { hospital } from "@/data/hospital";
import { getEnrichment } from "@/data/enrichment";
import { specialityPhoto } from "@/data/visuals";
import { Container } from "@/components/shared/Prose";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { ArchHero, Block, CheckGrid, DotList, GhostButton, MythFacts, PhotoBand, PrimaryButton, Steps, TipCard, UrgentBand } from "@/components/content/blocks";


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  await loadContent();
  const t = getTreatment((await params).slug);
  if (!t) return {};
  return buildMetadata({
    title: `${t.name}: Symptoms, Causes & Care | KK Hospital`,
    description: `${t.tagline} Learn about symptoms, causes, diagnosis and treatment options, and when to consult a doctor.`.slice(0, 160),
    path: `/treatments/${t.slug}`,
  });
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  await loadContent();
  const t = getTreatment((await params).slug);
  if (!t) notFound();
  const sp = getSpeciality(t.speciality)!;
  const e = getEnrichment(sp.slug);
  const related = t.related.map((r) => getTreatment(r)).filter((x) => !!x);
  const team = sp.doctors.map((d) => doctors.find((x) => x.slug === d)).filter((d) => !!d).slice(0, 3);
  const plain = t.name.replace(/ treatment$/i, "");
  const faqs = [...t.faqs, ...e.extraFaqs];
  const questions = [
    `What is the exact cause of my ${plain.toLowerCase()} problem?`,
    "Which tests do I need, and how will they change the plan?",
    "What are all my options, including waiting and observation?",
    "What are the benefits, risks and likely recovery time of each option?",
    "What can I do at home to speed up recovery or prevent it from returning?",
    "Which warning signs mean I should call or come back early?",
    "When is my next follow-up visit?",
  ];

  const toc: [string, string][] = [
    ["what", "Overview"],
    ["symptoms", "Symptoms"],
    ["causes", "Causes"],
    ["diagnosis", "Diagnosis"],
    ["options", "Treatment options"],
    ["consult", "When to see a doctor"],
    ["recovery", "Recovery"],
    ["visit", "Prepare for your visit"],
    ["prevention", "Prevention and care"],
    ["myths", "Myths and facts"],
    ["faqs", "FAQs"],
  ];

  return (
    <>
      <ArchHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }, { label: sp.name, href: `/specialities/${sp.slug}` }, { label: t.name }]}
        badge={
          <Link href={`/specialities/${sp.slug}`} className="inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-4 text-sm font-semibold text-brand-700 shadow-card hover:text-brand-900">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white"><SpecialityIcon name={sp.icon} className="h-4 w-4" /></span>
            {sp.name}
          </Link>
        }
        title={t.name}
        intro={t.tagline}
        image={specialityPhoto(sp.slug, 1)}
        imageAlt={`${t.name} consultation`}
        imageFallback={<SpecialityIcon name={sp.icon} className="h-24 w-24" />}
        floating={{ title: "Open 24 hours", text: "Consult our doctors any day", icon: <Clock className="h-5 w-5" aria-hidden /> }}
        chips={[
          { icon: <Stethoscope className="h-4 w-4" aria-hidden />, label: `${t.symptoms.length} common symptoms` },
          { icon: <ClipboardList className="h-4 w-4" aria-hidden />, label: `${t.diagnosis.length} diagnostic steps` },
          { icon: <Sparkles className="h-4 w-4" aria-hidden />, label: `${t.options.length} options to discuss` },
        ]}
      >
        <PrimaryButton href="/appointment"><CalendarCheck className="h-5 w-5" aria-hidden /> Book Appointment</PrimaryButton>
        <GhostButton href={`tel:${hospital.phones[0].tel}`}><Phone className="h-5 w-5" aria-hidden /> {hospital.phones[0].display}</GhostButton>
      </ArchHero>

      <Container className="py-12 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <article className="min-w-0 space-y-20">
            <Block id="what" title={`What is ${plain.toLowerCase()}?`}>
              <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
                <p className="text-xl leading-relaxed text-ink">{t.intro}</p>
                <p>{t.whatIs}</p>
                <p>Understanding the condition helps you describe your symptoms clearly and take part in decisions about your care. The sections below explain the signs, likely causes, how doctors confirm the problem and what treatment can involve. They are general guides and cannot replace an examination.</p>
              </div>
              <div className="mt-8"><PhotoBand src={specialityPhoto(sp.slug, 4)} alt={`${sp.name} team at KK Hospital`} caption={`${sp.name} at KK Hospital`} fallback={<SpecialityIcon name={sp.icon} className="h-20 w-20" />} /></div>
            </Block>

            <Block id="symptoms" title="Symptoms to watch for" lead="Not everyone has every symptom, and some of these also occur in other conditions. A doctor can tell them apart.">
              <CheckGrid items={t.symptoms} />
            </Block>

            <Block id="causes" title="Causes and risk factors" lead="Knowing what raises the risk helps with prevention and with discussions about lifestyle.">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8"><DotList items={t.causes} /></div>
            </Block>

            <Block id="diagnosis" title="How it is diagnosed" lead="The doctor usually moves from simple steps to more detailed tests only as needed.">
              <Steps steps={t.diagnosis.map((d) => ({ title: d, text: "" }))} />
            </Block>

            <Block id="options" title="Treatment options your doctor may discuss">
              <div className="grid gap-4 sm:grid-cols-2">
                {t.options.map((o) => (
                  <div key={o} className="rounded-2xl bg-brand-50 p-5 leading-relaxed text-ink">{o}</div>
                ))}
              </div>
              <p className="mt-5 text-sm text-ink-soft">The right option depends on your examination and test results. Your doctor will explain what suits you and why.</p>
            </Block>

            <div id="consult" className="scroll-mt-28"><UrgentBand title="When to consult a doctor" items={t.whenToConsult} phone={hospital.phones[0].display} phoneTel={hospital.phones[0].tel} /></div>

            <Block id="recovery" title="Recovery and aftercare" lead="Recovery differs from person to person. Follow your own doctor's instructions first.">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8"><DotList items={t.recovery} /></div>
            </Block>

            <Block id="visit" title="Prepare for your visit" lead="A little preparation makes the consultation more useful.">
              <div className="grid gap-6 lg:grid-cols-2">
                <TipCard title="What to bring and note" icon={<ClipboardList className="h-5 w-5" aria-hidden />} items={e.prepare} />
                <TipCard title="Questions to ask your doctor" icon={<MessageCircleQuestion className="h-5 w-5" aria-hidden />} items={questions} />
              </div>
            </Block>

            <Block id="prevention" title="Prevention and everyday care" lead={`General habits that support ${sp.name.toLowerCase()} health.`}>
              <CheckGrid items={e.lifestyle} />
            </Block>

            <Block id="myths" title="Myths and facts"><MythFacts items={e.myths} /></Block>

            {team.length > 0 && (
              <Block id="doctors" title={`Doctors in ${sp.name}`}>
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{team.map((d) => <DoctorCard key={d!.slug} doctor={d!} />)}</div>
              </Block>
            )}

            <Block id="faqs" title="Frequently asked questions"><FAQAccordion faqs={faqs} /></Block>

            <p className="rounded-2xl bg-sand p-5 text-sm leading-relaxed text-ink-soft">This page is general educational information, not a diagnosis or personal medical advice. Results and recovery vary between people. Please call {hospital.phones[0].display} to confirm that this service is available and to arrange a consultation.</p>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl bg-brand-700 p-6 text-white shadow-lift">
              <h2 className="text-xl font-bold">Book a consultation</h2>
              <p className="mt-2 text-brand-100">Speak to our {sp.name} team. Open 24 hours.</p>
              <Link href="/appointment" className="mt-5 block rounded-xl bg-teal-500 px-5 py-3 text-center font-semibold text-brand-900 hover:bg-white">Book Appointment</Link>
              <a href={`tel:${hospital.phones[0].tel}`} className="mt-3 block text-center font-semibold hover:underline">{hospital.phones[0].display}</a>
            </div>
            <nav aria-label="On this page" className="hidden rounded-3xl border border-line bg-white p-6 lg:block">
              <h2 className="font-bold text-brand-900">On this page</h2>
              <ul className="mt-3 space-y-1">
                {toc.map(([id, label]) => <li key={id}><a href={`#${id}`} className="block rounded-lg px-3 py-1.5 text-sm text-ink-soft hover:bg-brand-50 hover:text-brand-700">{label}</a></li>)}
              </ul>
            </nav>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-bold text-brand-900">Speciality</h2>
              <Link href={`/specialities/${sp.slug}`} className="mt-2 block font-semibold text-brand-700 hover:text-brand-900">{sp.name} &rarr;</Link>
              <p className="mt-4 text-sm text-ink-soft">{hospital.address.locality}, {hospital.address.landmark}</p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-24"><Block title="Related treatments"><div className="grid gap-5 md:grid-cols-3">{related.map((r) => <TreatmentCard key={r!.slug} t={r!} showSpeciality />)}</div></Block></div>
        )}
        <div className="mt-20"><AppointmentCTA /></div>
      </Container>
      <Packages treatment={t.slug} />
    </>
  );
}
