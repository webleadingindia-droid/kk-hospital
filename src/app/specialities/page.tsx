import { loadContent } from "@/lib/content";
import Link from "next/link";
import { Clock, HeartPulse, MapPin, Phone, Stethoscope, ClipboardList, UserRound, CalendarCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { specialities } from "@/data/specialities";
import { treatments, treatmentsFor } from "@/data/treatments";
import { hospital } from "@/data/hospital";
import { specialityPhoto, hospitalPhotos } from "@/data/visuals";
import { Container } from "@/components/shared/Prose";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { PhotoImage } from "@/components/shared/PhotoImage";
import { ArchHero, Block, GhostButton, PrimaryButton, Steps } from "@/components/content/blocks";
import { SpecialityExplorer } from "@/components/content/SpecialityExplorer";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Specialities | 13 Departments at KK Hospital, Peera Garhi, Delhi",
  description: "Explore all 13 specialities at KK Hospital: cancer surgery, ENT, laparoscopy, neurology, gynaecology, orthopaedics, medicine, chest, skin, eye, dental, physiotherapy and ultrasound.",
  path: "/specialities",
});
}

const faqs = [
  { q: "How do I choose the right speciality?", a: "If you know what is wrong, pick the matching department. If you are unsure, start with General Medicine or call the hospital. The front desk will guide you to the right doctor based on your symptoms." },
  { q: "Do I need an appointment, or can I walk in?", a: `You can book through the appointment page or call ${hospital.phones[0].display}. The hospital is open 24 hours, and the team can tell you the best time to visit a specific department.` },
  { q: "What should I carry to my first visit?", a: "A photo ID, any previous prescriptions, test reports and scans related to your problem, and a list of the medicines you take. This helps the doctor give you a complete assessment on the first visit." },
  { q: "Are all treatments in the guides available at all times?", a: "The guides are educational and describe conditions in general terms. Availability of a particular service or doctor can vary, so please call to confirm before you travel." },
  { q: "Can I consult more than one department in the same visit?", a: "Yes. If your problem needs more than one specialist, the team can help coordinate visits so that you do not have to repeat your story or your tests." },
];

export default async function SpecialitiesPage() {
  await loadContent();
  const items = specialities.map((s) => ({
    slug: s.slug,
    name: s.name,
    short: s.short,
    icon: s.icon,
    image: specialityPhoto(s.slug),
    count: treatmentsFor(s.slug).length,
    conditions: s.conditions,
  }));

  return (
    <>
      <ArchHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Specialities" }]}
        badge={<span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-card"><Stethoscope className="h-4 w-4" aria-hidden /> {specialities.length} departments under one roof</span>}
        title="Thirteen specialities, one hospital, open all day and night"
        intro="From a routine check-up to surgery, find the department that fits your problem. Each page explains what the team treats, the facilities, the doctors and the common questions patients ask."
        image={hospitalPhotos.building}
        imageAlt="KK Hospital building"
        imageFallback={<Stethoscope className="h-20 w-20" aria-hidden />}
        floating={{ title: `${treatments.length} treatment guides`, text: "Plain-language condition guides", icon: <ClipboardList className="h-5 w-5" aria-hidden /> }}
        chips={[
          { icon: <Clock className="h-4 w-4" aria-hidden />, label: "Open 24 hours, 7 days" },
          { icon: <MapPin className="h-4 w-4" aria-hidden />, label: `${hospital.address.locality}, Delhi` },
          { icon: <HeartPulse className="h-4 w-4" aria-hidden />, label: "Medical and surgical care" },
        ]}
      >
        <PrimaryButton href="/appointment"><CalendarCheck className="h-5 w-5" aria-hidden /> Book Appointment</PrimaryButton>
        <GhostButton href={`tel:${hospital.phones[0].tel}`}><Phone className="h-5 w-5" aria-hidden /> {hospital.phones[0].display}</GhostButton>
      </ArchHero>

      <Container className="space-y-24 py-16 lg:py-24">
        <Block id="all" title="Find your department" lead="Search by speciality name or by a condition, such as knee pain, sinus, migraine or acne. Open any card for full details.">
          <SpecialityExplorer items={items} />
        </Block>

        <section aria-labelledby="how-h" className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 id="how-h" className="text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">How a visit to any department works</h2>
            <p className="mt-3 text-lg leading-relaxed text-ink-soft">The steps are the same across departments, so you always know what to expect.</p>
            <div className="mt-8">
              <Steps steps={[
                { title: "Book or walk in", text: "Call, use the appointment page or message us on WhatsApp. The hospital is open 24 hours." },
                { title: "Consult the specialist", text: "Describe your symptoms and share old reports. The doctor examines you and explains the findings." },
                { title: "Get tests if required", text: "Investigations are advised only when they will help decide your care." },
                { title: "Plan and follow up", text: "You agree on a plan with your doctor and return for review as advised." },
              ]} />
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl bg-brand-100 shadow-lift">
              <PhotoImage src={hospitalPhotos.infrastructure} alt="Inside KK Hospital" sizes="(min-width: 1024px) 36rem, 100vw" fallback={<Stethoscope className="h-16 w-16" aria-hidden />} />
            </div>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lift">
              <UserRound className="h-6 w-6 text-brand-600" aria-hidden />
              <p className="text-sm font-semibold text-brand-900">Doctors, nurses and support staff<br /><span className="font-normal text-ink-soft">working as one team</span></p>
            </div>
          </div>
        </section>

        <section aria-labelledby="area-h" className="rounded-3xl bg-brand-50 p-8 sm:p-12">
          <h2 id="area-h" className="text-3xl font-bold text-brand-900">Care close to where you live</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-soft">{hospital.address.full}. {hospital.address.landmark}. Patients regularly visit from the neighbouring areas listed below.</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {hospital.serviceAreas.map((a) => <li key={a} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-brand-700 shadow-card">{a}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryButton href="/contact">Get directions</PrimaryButton>
            <Link href="/treatments" className="inline-flex items-center rounded-xl border border-brand-200 bg-white px-6 py-3.5 font-semibold text-brand-700 hover:border-brand-600">Browse treatment guides</Link>
          </div>
        </section>

        <Block id="faqs" title="Questions before you visit"><FAQAccordion faqs={faqs} /></Block>

        <AppointmentCTA />
      </Container>
    </>
  );
}
