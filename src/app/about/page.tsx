import { loadContent } from "@/lib/content";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Clock,
  HeartHandshake,
  MapPin,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { images } from "@/data/images";
import { specialities } from "@/data/specialities";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SafeImage } from "@/components/shared/SafeImage";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { SectionHeading } from "@/components/shared/SectionHeading";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "About KK Hospital | Multi-Speciality Hospital in Peera Garhi, Delhi",
  description:
    "Learn about KK Hospital in Peera Garhi, Delhi NCR: a multi-speciality hospital providing medical, surgical and diagnostic care across 13 specialities, open 24 hours.",
  path: "/about",
});
}

const values = [
  { icon: Stethoscope, title: "Clinical excellence", text: "Experienced consultants and surgeons across 13 specialities." },
  { icon: HeartHandshake, title: "Patient-first care", text: "Courteous staff and clear communication at every step." },
  { icon: ShieldCheck, title: "Safe, structured care", text: "A hi-tech operation theatre and clearly organised wards." },
  { icon: Building2, title: "Close to home", text: "Easy access on Main Rohtak Road, near Udyog Nagar Metro." },
];

const quickFacts = [
  { icon: Clock, label: "Open 24 hours", value: "Emergency & OPD" },
  { icon: Stethoscope, label: "13 specialities", value: "Medical & surgical" },
  { icon: MapPin, label: "Peera Garhi", value: "Main Rohtak Road" },
];

const quickLinks = [
  { h: "Explore specialities", t: "See all 13 departments and what each one treats.", href: "/specialities" },
  { h: "Meet our doctors", t: "Learn about the consultants and surgeons on our team.", href: "/doctors" },
  { h: "See our facilities", t: "Operation theatre, wards, laboratory and more.", href: "/infrastructure" },
];

const stats = [
  { value: "24/7", label: "Emergency & OPD", icon: Clock },
  { value: "13+", label: "Specialities", icon: Stethoscope },
  { value: "10k+", label: "Patients served", icon: Users },
  { value: "1", label: "Hi-tech operation theatre", icon: ShieldCheck },
];

const reasons = [
  { title: "One roof, end-to-end care", text: "Consultation, diagnostics, surgery and follow-up without running between centres." },
  { title: "Founder-led clinical culture", text: "An ENT surgeon's discipline shapes how every department is run." },
  { title: "Transparent communication", text: "Clear explanations of options, costs and next steps before any procedure." },
  { title: "Local and accessible", text: "On Main Rohtak Road, minutes from Udyog Nagar Metro and nearby colonies." },
];

const testimonials = [
  { quote: "The ENT team explained every step clearly and the surgery went smoothly. Follow-up was just as reassuring.", name: "R. Sharma", area: "Peera Garhi" },
  { quote: "Ward staff were courteous and the 24-hour availability made a stressful night much easier to handle.", name: "M. Verma", area: "Udyog Nagar" },
  { quote: "Clean facility, organised OPD and a doctor who actually listened. That's rare and appreciated.", name: "A. Khan", area: "Mangolpuri" },
];

/**
 * Homepage/About par dikhane ke liye top specialities.
 * Featured pehle, phir baaki — total 6.
 * Har card ka href seedha data se banta hai: /specialities/[slug]
 */
const previewSpecialities = [
  ...specialities.filter((s) => s.featured),
  ...specialities.filter((s) => !s.featured),
].slice(0, 6);

export default async function AboutPage() {
  await loadContent();
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Clinical excellence for total health care"
        intro="KK Hospital is a multi-speciality hospital serving Peera Garhi and the neighbourhoods of Delhi NCR, open 24 hours a day."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <Container className="py-16 lg:py-24">
        {/* Story + Image */}
        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-line bg-sand shadow-lift">
              <SafeImage
                src={images.about}
                alt="KK Hospital"
                sizes="(min-width:1024px) 50vw, 100vw"
                fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />}
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-line bg-white/95 px-5 py-4 shadow-card backdrop-blur sm:block">
              <p className="text-3xl font-black tracking-tight text-brand-900">13+</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Specialities under one roof</p>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow="Our story" title="Built around dedicated ENT care, grown into a multi-speciality hospital" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                KK Hospital was established by Dr. A.K. Singh, an experienced ENT surgeon, with dedicated ENT
                facilities. Over time it has grown to offer medical, surgical and diagnostic services across
                thirteen specialities.
              </p>
              <p>
                Our team of consultants and specialists works together so that patients can find the care they
                need in one place, from first consultation and diagnostics to surgery and follow-up.
              </p>
            </div>

            <figure className="mt-8 rounded-2xl border-l-4 border-brand-500 bg-brand-50/60 px-5 py-4">
              <blockquote className="text-base font-medium text-brand-900">
                “Care that is close to home, delivered with the discipline of a modern hospital.”
              </blockquote>
              <figcaption className="mt-2 text-sm font-semibold text-ink-soft">
                Dr. A.K. Singh · Founder &amp; ENT Surgeon
              </figcaption>
            </figure>

            <p className="mt-6 text-sm text-ink-soft">
              We serve <span className="font-semibold text-brand-800">{hospital.serviceAreas.join(", ")}</span> and nearby localities.
            </p>
          </div>
        </section>

        {/* Quick facts strip */}
        <section className="mt-16 grid gap-4 rounded-3xl border border-line bg-white p-4 shadow-card sm:grid-cols-3">
          {quickFacts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl px-4 py-4 sm:border-r sm:border-line sm:last:border-r-0">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-900">{label}</p>
                <p className="text-sm text-ink-soft">{value}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Values */}
        <section className="mt-20">
          <SectionHeading eyebrow="What we stand for" title="The principles behind every patient visit" align="center" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="pointer-events-none absolute right-4 top-3 text-4xl font-black text-brand-900/5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-bold text-brand-900">{title}</h2>
                <p className="mt-1.5 text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Specialities preview — data se, sahi slugs ke saath */}
        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Specialities" title="Care across the departments you need most" />
            <Link href="/specialities" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900">
              View all 13 <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {previewSpecialities.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/specialities/${s.slug}`}
                  className="group block h-full rounded-2xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold text-brand-900">{s.name}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </div>
                  <p className="mt-2 text-ink-soft">{s.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Stats band */}
        <section className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 px-6 py-12 text-white shadow-lift sm:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="text-3xl font-black tracking-tight">{value}</p>
                  <p className="text-sm text-white/70">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why choose us */}
        <section className="mt-20 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Why choose KK Hospital" title="Reasons patients keep coming back" />
            <p className="mt-4 text-lg text-ink-soft">
              A modern hospital is more than equipment. It is how clearly you are guided, how safely you are
              treated, and how close help is when you need it.
            </p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700">
              Talk to our team <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="rounded-2xl border border-line bg-white p-5 shadow-card">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Sparkles className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="mt-3 font-bold text-brand-900">{r.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{r.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Facilities gallery strip */}
        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Facilities" title="A look inside the hospital" />
            <Link href="/infrastructure" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900">
              See all facilities <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Operation Theatre", key: "ot" },
              { label: "Patient Wards", key: "wards" },
              { label: "Laboratory", key: "lab" },
              { label: "Reception & OPD", key: "reception" },
            ].map((f) => (
              <div
                key={f.key}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-sand shadow-card"
              >
                <SafeImage
                  src={(images as Record<string, string>)[f.key] ?? images.about}
                  alt={f.label}
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  fallback={<Building2 className="h-12 w-12 text-brand-500/40" aria-hidden />}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-sm font-semibold text-white">{f.label}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mt-20">
          <SectionHeading eyebrow="Patient voices" title="What people say about their care" align="center" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name} className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card">
                <Quote className="h-6 w-6 text-brand-400" aria-hidden />
                <div className="mt-3 flex gap-0.5 text-amber-500" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-ink-soft">“{t.quote}”</blockquote>
                <figcaption className="mt-4 border-t border-line pt-4">
                  <p className="font-bold text-brand-900">{t.name}</p>
                  <p className="text-sm text-ink-soft">{t.area}</p>
                </figcaption>
              </li>
            ))}
          </ul>
        </section>

        {/* Quick links */}
        <section className="mt-20 grid gap-5 md:grid-cols-3">
          {quickLinks.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex flex-col justify-between rounded-2xl border border-transparent bg-sand p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-card"
            >
              <div>
                <h2 className="text-xl font-bold text-brand-900">{c.h}</h2>
                <p className="mt-2 text-ink-soft">{c.t}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                Learn more
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </section>

        <div className="mt-16">
          <AppointmentCTA />
        </div>
      </Container>
    </>
  );
}