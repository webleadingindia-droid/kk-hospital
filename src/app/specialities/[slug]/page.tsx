import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, CheckCircle2, ClipboardList, Clock, MapPin, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getSpeciality, specialities } from "@/data/specialities";
import { treatmentsFor } from "@/data/treatments";
import { doctors } from "@/data/doctors";
import { hospital } from "@/data/hospital";
import { getEnrichment, journeySteps } from "@/data/enrichment";
import { hospitalPhotos, specialityPhoto } from "@/data/visuals";
import { Container } from "@/components/shared/Prose";
import { TreatmentCard } from "@/components/shared/TreatmentCard";
import { SpecialityCard } from "@/components/shared/SpecialityCard";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { SpecialityIcon } from "@/components/shared/SpecialityIcon";
import { PhotoImage } from "@/components/shared/PhotoImage";
import { ArchHero, Block, CheckGrid, GhostButton, MythFacts, PhotoBand, PrimaryButton, Steps, TipCard } from "@/components/content/blocks";

export const dynamicParams = false;
export function generateStaticParams() {
  return specialities.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getSpeciality((await params).slug);
  if (!s) return {};
  return buildMetadata({
    title: `${s.name} | KK Hospital, Peera Garhi, Delhi`,
    description: `${s.headline}. ${s.short} Consult at KK Hospital, Peera Garhi, Delhi NCR. Open 24 hours.`.slice(0, 160),
    path: `/specialities/${s.slug}`,
  });
}

export default async function SpecialityPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getSpeciality((await params).slug);
  if (!s) notFound();
  const e = getEnrichment(s.slug);
  const treatments = treatmentsFor(s.slug);
  const team = s.doctors.map((d) => doctors.find((x) => x.slug === d)).filter((d) => !!d);
  const related = s.related.map((r) => getSpeciality(r)).filter((r) => !!r);
  const faqs = [...s.faqs, ...e.extraFaqs];
  const icon = <SpecialityIcon name={s.icon} className="h-5 w-5" />;

  const toc: [string, string][] = [
    ["overview", "Overview"],
    ["conditions", "Conditions"],
    ["services", "Services"],
    ...(treatments.length ? ([["treatments", "Treatment guides"]] as [string, string][]) : []),
    ["journey", "Your visit"],
    ["care", "Care at home"],
    ["myths", "Myths and facts"],
    ["doctors", "Doctors"],
    ["why", "Why KK Hospital"],
    ["faqs", "FAQs"],
  ];

  return (
    <>
      <ArchHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Specialities", href: "/specialities" }, { label: s.name }]}
        badge={<span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-card"><span className="text-brand-600">{icon}</span> Speciality</span>}
        title={s.name}
        intro={s.headline}
        image={specialityPhoto(s.slug)}
        imageAlt={`${s.name} consultation`}
        imageFallback={<SpecialityIcon name={s.icon} className="h-24 w-24" />}
        floating={{ title: treatments.length ? `${treatments.length} treatment guides` : "Open 24 hours", text: treatments.length ? "Symptoms, tests and care" : "Monday to Sunday", icon: <ClipboardList className="h-5 w-5" aria-hidden /> }}
        chips={[
          { icon: <Clock className="h-4 w-4" aria-hidden />, label: "Open 24 hours" },
          { icon: <MapPin className="h-4 w-4" aria-hidden />, label: `${hospital.address.locality}, Delhi` },
          { icon: <ShieldCheck className="h-4 w-4" aria-hidden />, label: `${s.conditions.length} conditions evaluated` },
        ]}
      >
        <PrimaryButton href="/appointment"><CalendarCheck className="h-5 w-5" aria-hidden /> Book Appointment</PrimaryButton>
        <GhostButton href={`tel:${hospital.phones[0].tel}`}><Phone className="h-5 w-5" aria-hidden /> {hospital.phones[0].display}</GhostButton>
      </ArchHero>

      <Container className="py-12 lg:py-16">
        <nav aria-label="On this page" className="-mt-2 mb-14 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible">
          {toc.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="shrink-0 rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-ink-soft transition hover:border-brand-600 hover:text-brand-700">{label}</a>
          ))}
        </nav>

        <div className="space-y-24">
          <Block id="overview" title={`About ${s.name}`}>
            <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-ink-soft">
                {s.overview.map((p) => <p key={p}>{p}</p>)}
                {e.deepDive.map((p) => <p key={p}>{p}</p>)}
              </div>
              <aside className="space-y-5 self-start">
                <div className="rounded-3xl bg-brand-50 p-6">
                  <h3 className="text-lg font-bold text-brand-900">At a glance</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div><dt className="font-semibold text-ink">Timings</dt><dd className="text-ink-soft">{hospital.hours}</dd></div>
                    <div><dt className="font-semibold text-ink">Location</dt><dd className="text-ink-soft">{hospital.address.locality}, {hospital.address.landmark}</dd></div>
                    <div><dt className="font-semibold text-ink">Booking</dt><dd className="text-ink-soft">{hospital.phones[0].display}</dd></div>
                  </dl>
                </div>
                {s.facilities && (
                  <div className="rounded-3xl border border-line bg-white p-6">
                    <h3 className="text-lg font-bold text-brand-900">Facilities available</h3>
                    <ul className="mt-4 space-y-2.5">{s.facilities.map((f) => <li key={f} className="flex gap-2.5 text-sm text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden />{f}</li>)}</ul>
                  </div>
                )}
              </aside>
            </div>
          </Block>

          <PhotoBand src={specialityPhoto(s.slug, 3)} alt={`${s.name} care team`} caption="Careful examination first, then tests and treatment only where they help." fallback={<SpecialityIcon name={s.icon} className="h-20 w-20" />} />

          <Block id="conditions" title="Conditions commonly evaluated" lead="These are the kinds of concerns patients bring to this department. If your symptom is not listed, you can still book a consultation.">
            <CheckGrid items={s.conditions} cols={3} />
          </Block>

          <Block id="services" title="Procedures and services" lead="General services this type of department offers. Please call to confirm availability of a specific procedure.">
            <CheckGrid items={s.services} />
          </Block>

          {treatments.length > 0 && (
            <Block id="treatments" title="Treatment guides" lead="Read plain-language guides on conditions this department commonly sees: symptoms, causes, diagnosis, options and recovery.">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{treatments.map((t) => <TreatmentCard key={t.slug} t={t} />)}</div>
            </Block>
          )}

          <Block id="journey" title="What happens during your visit" lead="Knowing the steps in advance makes the first visit less stressful.">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <Steps steps={journeySteps} />
              <div>
                <TipCard title="Before you come" icon={<ClipboardList className="h-5 w-5" aria-hidden />} items={e.prepare} />
              </div>
            </div>
          </Block>

          <Block id="care" title="Looking after yourself" lead="Small daily habits support whatever treatment your doctor advises.">
            <div className="grid gap-6 lg:grid-cols-2">
              <TipCard title="Healthy habits" icon={<Sparkles className="h-5 w-5" aria-hidden />} items={e.lifestyle} />
              <UrgentBandCompact items={e.urgent} />
            </div>
          </Block>

          <Block id="myths" title="Myths and facts" lead="Common beliefs that can delay care, and what is actually true.">
            <MythFacts items={e.myths} />
          </Block>

          <Block id="doctors" title="Doctors">
            {team.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-3">{team.map((d) => <DoctorCard key={d!.slug} doctor={d!} />)}</div>
            ) : (
              <p className="max-w-2xl rounded-2xl bg-sand p-6 text-ink-soft">Consultant details for this department are available on request. Please call {hospital.phones[0].display} to ask about doctor availability and timings.</p>
            )}
          </Block>

          <section id="why" aria-labelledby="why-h" className="scroll-mt-28 overflow-hidden rounded-3xl bg-brand-900 text-white">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12">
                <h2 id="why-h" className="text-3xl font-bold sm:text-4xl">Why patients choose KK Hospital</h2>
                <ul className="mt-6 space-y-4 text-brand-100">
                  {[
                    "Open 24 hours, Monday to Sunday, so care is available when you need it.",
                    "Thirteen specialities in one place, which makes referrals within the hospital simpler.",
                    "Private, semi-private and general ward options.",
                    `Easy to reach from ${hospital.serviceAreas.slice(0, 4).join(", ")} and nearby areas, close to Udyog Nagar Metro Station.`,
                  ].map((t) => <li key={t} className="flex gap-3"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-teal-500" aria-hidden />{t}</li>)}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/appointment" className="rounded-xl bg-teal-500 px-6 py-3 font-semibold text-brand-900 transition hover:bg-white">Book Appointment</Link>
                  <Link href="/infrastructure" className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">See our infrastructure</Link>
                </div>
              </div>
              <div className="relative min-h-72 bg-brand-700">
                <PhotoImage src={hospitalPhotos.infrastructure} alt="KK Hospital facilities" sizes="(min-width: 1024px) 40rem, 100vw" fallback={<SpecialityIcon name={s.icon} className="h-20 w-20" />} />
              </div>
            </div>
          </section>

          <Block id="faqs" title="Frequently asked questions"><FAQAccordion faqs={faqs} /></Block>

          <AppointmentCTA title={`Consult our ${s.name} team`} />

          {related.length > 0 && (
            <Block title="Related specialities">
              <div className="grid gap-5 md:grid-cols-3">{related.map((r) => <SpecialityCard key={r!.slug} s={r!} count={treatmentsFor(r!.slug).length} />)}</div>
            </Block>
          )}
        </div>
      </Container>
    </>
  );
}

function UrgentBandCompact({ items }: { items: string[] }) {
  return (
    <div className="rounded-3xl border border-amber-300 bg-amber-50 p-6 sm:p-8">
      <h3 className="text-xl font-bold text-brand-900">Seek urgent care if you notice</h3>
      <ul className="mt-5 space-y-3">
        {items.map((i) => <li key={i} className="flex gap-3 leading-relaxed text-ink"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-brand-600" aria-hidden />{i}</li>)}
      </ul>
      <a href={`tel:${hospital.phones[0].tel}`} className="mt-6 inline-flex items-center gap-2 font-bold text-brand-700 hover:text-brand-900"><Phone className="h-4 w-4" aria-hidden /> {hospital.phones[0].display}</a>
    </div>
  );
}
