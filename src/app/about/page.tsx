import Link from "next/link";
import {
  Building2, ClipboardList, Clock, FlaskConical, HeartHandshake, MapPin,
  Scissors, ShieldCheck, Stethoscope, Train,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SafeImage } from "@/components/shared/SafeImage";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export const metadata = buildMetadata({
  title: "About KK Hospital | Multi-Speciality Hospital in Peera Garhi, Delhi",
  description:
    "KK Hospital in Peera Garhi, Delhi NCR is a multi-speciality hospital offering medical, surgical and diagnostic care across 13 specialities, open 24 hours.",
  path: "/about",
});

const facts = [
  { icon: Stethoscope, big: "13", label: "specialities under one roof" },
  { icon: Clock, big: "24 hrs", label: "open every day" },
  { icon: Scissors, big: "Hi-tech", label: "operation theatre" },
  { icon: Train, big: "Near", label: "Udyog Nagar Metro" },
];

const pillars = [
  {
    icon: Stethoscope,
    title: "Medical care",
    text: "Consultations, diagnosis and ongoing management of everyday and long-term conditions by experienced consultants.",
  },
  {
    icon: Scissors,
    title: "Surgical care",
    text: "Planned and necessary surgeries performed by our surgeons in a hi-tech operation theatre, with ward care afterwards.",
  },
  {
    icon: FlaskConical,
    title: "Diagnostic care",
    text: "Laboratory tests and investigations on site, so reports reach your doctor without running between buildings.",
  },
];

const journey = [
  { title: "Consult", text: "Meet the right specialist and explain your problem. Our staff will guide you to the correct department." },
  { title: "Diagnose", text: "Tests and investigations are advised only where needed and are done within the hospital." },
  { title: "Treat", text: "Medical treatment, or surgery in our operation theatre, with a clear explanation of the plan." },
  { title: "Follow up", text: "Recovery in organised wards, and review visits with the same team that treated you." },
];

const values = [
  { icon: Stethoscope, title: "Clinical excellence", text: "Experienced consultants and surgeons across 13 specialities." },
  { icon: HeartHandshake, title: "Patient-first care", text: "Courteous staff and clear communication at every step." },
  { icon: ShieldCheck, title: "Safe, structured care", text: "A hi-tech operation theatre and clearly organised wards." },
  { icon: Building2, title: "Close to home", text: "Easy access on Main Rohtak Road, near Udyog Nagar Metro." },
];

const faqs = [
  { q: "Is KK Hospital open 24 hours?", a: "Yes. The hospital is open 24 hours a day." },
  { q: "Where is the hospital located?", a: "KK Hospital is on Main Rohtak Road in Peera Garhi, Delhi, close to Udyog Nagar Metro station." },
  { q: "What kind of care do you provide?", a: "Medical, surgical and diagnostic services across 13 specialities, including dedicated ENT care." },
  { q: "Who founded KK Hospital?", a: "Dr. A.K. Singh, an experienced ENT surgeon, established the hospital with dedicated ENT facilities." },
  { q: "How can I book an appointment?", a: "Use the appointment section at the bottom of this page, or visit the hospital directly." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <PageHero
        eyebrow="About Us"
        title="Clinical excellence for total health care"
        intro="KK Hospital is a multi-speciality hospital serving Peera Garhi and the neighbourhoods of Delhi NCR, open 24 hours a day."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Quick facts strip */}
      <section aria-label="KK Hospital at a glance" className="border-b border-line bg-white">
        <Container>
          <dl className="grid grid-cols-2 divide-line lg:grid-cols-4 lg:divide-x">
            {facts.map(({ icon: Icon, big, label }) => (
              <div key={label} className="flex items-center gap-4 px-2 py-6 lg:px-8">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <dt className="text-xl font-extrabold leading-tight text-brand-900">{big}</dt>
                  <dd className="text-sm text-ink-soft">{label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story + founder */}
      <Container className="py-16 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift">
              <SafeImage
                src={images.about}
                alt="KK Hospital building in Peera Garhi, Delhi"
                sizes="(min-width:1024px) 40vw, 100vw"
                fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />}
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl">
              Started with dedicated ENT care. Grown into a full multi-speciality hospital.
            </h2>
            <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                KK Hospital was established by Dr. A.K. Singh, an experienced ENT surgeon, with dedicated ENT facilities.
                Over time it has grown to offer medical, surgical and diagnostic services across thirteen specialities.
              </p>
              <p>
                Our consultants and specialists work together, so you can find the care you need in one place: from the
                first consultation and diagnostics to surgery and follow-up.
              </p>
            </div>

            <figure className="mt-8 rounded-2xl border-l-4 border-brand-500 bg-brand-50 p-6">
              <blockquote className="text-lg font-medium leading-relaxed text-brand-900">
                Good treatment starts with listening, and a family should never have to travel across the city for
                every test and every opinion.
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-brand-700">
                Founding principle at KK Hospital, led by Dr. A.K. Singh, ENT Surgeon
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>

      {/* Three kinds of care */}
      <section className="bg-brand-900 py-16 text-white lg:py-24">
        <Container>
          <h2 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
            Three kinds of care, coordinated by one team
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-white/15 md:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-brand-900 p-8">
                <Icon className="h-9 w-9 text-brand-100" aria-hidden />
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{text}</p>
              </div>
            ))}
          </div>
          <Link href="/specialities" className="mt-8 inline-block font-semibold text-brand-100 underline-offset-4 hover:underline">
            See all 13 specialities &rarr;
          </Link>
        </Container>
      </section>

      {/* Patient journey: a real sequence, so numbered */}
      <Container className="py-16 lg:py-24">
        <div className="flex items-center gap-3 text-brand-700">
          <ClipboardList className="h-6 w-6" aria-hidden />
          <span className="font-semibold">What to expect when you visit</span>
        </div>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl">
          One clear path from your first visit to your recovery
        </h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {journey.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-brand-500 pt-6">
              <span className="text-4xl font-extrabold text-brand-500/30">{i + 1}</span>
              <h3 className="mt-2 text-xl font-bold text-brand-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      {/* Values */}
      <section className="bg-sand py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <h2 className="text-3xl font-extrabold leading-tight text-brand-900 sm:text-4xl lg:col-span-4">
              What you can count on
            </h2>
            <ul className="divide-y divide-line lg:col-span-8">
              {values.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-5 py-6 first:pt-0">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-brand-600 shadow-card">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-brand-900">{title}</h3>
                    <p className="mt-1 text-ink-soft">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Location + areas served */}
      <Container className="py-16 lg:py-24">
        <div className="grid gap-10 rounded-3xl border border-line bg-white p-8 shadow-card lg:grid-cols-2 lg:p-12">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight text-brand-900">Easy to reach</h2>
            <ul className="mt-6 space-y-4 text-lg text-ink-soft">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                Main Rohtak Road, Peera Garhi, Delhi
              </li>
              <li className="flex gap-3">
                <Train className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                Close to Udyog Nagar Metro station
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                Open 24 hours a day
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-900">Areas we serve</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {hospital.serviceAreas.map((area: string) => (
                <li key={area} className="rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700">
                  {area}
                </li>
              ))}
              <li className="rounded-full border border-line px-4 py-1.5 text-sm text-ink-soft">and nearby localities</li>
            </ul>
          </div>
        </div>
      </Container>

      {/* FAQ: native details/summary, no JS needed */}
      <Container className="pb-16 lg:pb-24">
        <h2 className="text-3xl font-extrabold text-brand-900 sm:text-4xl">Common questions</h2>
        <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-brand-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500">
                {f.q}
                <span className="text-2xl text-brand-600 transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>

      {/* Next steps */}
      <Container className="pb-16 lg:pb-24">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { h: "Explore specialities", t: "See all 13 departments and what each one treats.", href: "/specialities" },
            { h: "Meet our doctors", t: "Learn about the consultants and surgeons on our team.", href: "/doctors" },
            { h: "See our facilities", t: "Operation theatre, wards, laboratory and more.", href: "/infrastructure" },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="rounded-2xl bg-sand p-7 transition hover:bg-brand-50 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-500"
            >
              <h3 className="text-xl font-bold text-brand-900">{c.h}</h3>
              <p className="mt-2 text-ink-soft">{c.t}</p>
              <span className="mt-4 inline-block font-semibold text-brand-700">Learn more &rarr;</span>
            </Link>
          ))}
        </div>
        <div className="mt-16">
          <AppointmentCTA />
        </div>
      </Container>
    </>
  );
}