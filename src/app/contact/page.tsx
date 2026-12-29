import { loadContent } from "@/lib/content";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Siren,
  ArrowUpRight,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { whatsappUrl } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SectionHeading } from "@/components/shared/SectionHeading";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Contact KK Hospital | Address, Phone, Directions, Peera Garhi",
  description:
    "Contact KK Hospital, 2 Inder Enclave, Main Rohtak Road, Peera Garhi, New Delhi 110087. Phone, WhatsApp, email and directions. Open 24 hours.",
  path: "/contact",
});
}

const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "KK Hospital, " + hospital.address.full
)}`;

const card =
  "group flex flex-col rounded-2xl border border-line bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift";
const iconWrap =
  "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600";

const contactCards = [
  {
    icon: MapPin,
    title: "Address",
    body: (
      <>
        <address className="mt-2 not-italic leading-relaxed text-ink-soft">
          {hospital.address.full}
        </address>
        <p className="mt-2 text-sm text-ink-soft">{hospital.address.landmark}</p>
      </>
    ),
  },
  {
    icon: Phone,
    title: "Phone",
    body: (
      <ul className="mt-2 space-y-1.5">
        {hospital.phones.map((p) => (
          <li key={p.tel}>
            <a href={`tel:${p.tel}`} className="text-ink-soft hover:text-brand-700">
              {p.display}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
  {
    icon: Mail,
    title: "Email",
    body: (
      <ul className="mt-2 space-y-1.5">
        {hospital.emails.map((m) => (
          <li key={m}>
            <a href={`mailto:${m}`} className="break-all text-ink-soft hover:text-brand-700">
              {m}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
  {
    icon: Clock,
    title: "Hours",
    body: (
      <>
        <p className="mt-2 text-ink-soft">{hospital.hours}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 w-fit">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden />
          Open now · 24/7
        </p>
      </>
    ),
  },
];

export default async function ContactPage() {
  await loadContent();
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="We are here, day and night"
        intro="Reach KK Hospital by phone, WhatsApp or email, or visit us in Peera Garhi."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <Container className="py-16 lg:py-24">
        {/* Primary quick-action bar */}
        <section className="grid gap-4 sm:grid-cols-2">
          <a
            href={`tel:${hospital.phones[0]?.tel}`}
            className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition hover:border-brand-200 hover:shadow-lift"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <Phone className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block text-lg font-bold text-brand-900">Call the hospital</span>
                <span className="text-sm text-ink-soft">{hospital.phones[0]?.display ?? "24 hours"}</span>
              </span>
            </div>
            <ArrowUpRight className="h-5 w-5 text-brand-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>

          <a
            href={whatsappUrl(hospital.whatsapp.number, "Hello KK Hospital, I have a query.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition hover:border-brand-200 hover:shadow-lift"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                <MessageCircle className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block text-lg font-bold text-brand-900">Chat on WhatsApp</span>
                <span className="text-sm text-ink-soft">{hospital.whatsapp.display}</span>
              </span>
            </div>
            <ArrowUpRight className="h-5 w-5 text-brand-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </section>

        {/* Contact cards */}
        <section className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map(({ icon: Icon, title, body }) => (
            <div key={title} className={card}>
              <span className={iconWrap}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-4 font-bold text-brand-900">{title}</h2>
              {body}
            </div>
          ))}
        </section>

        {/* Directions + Map - Now in a clean light layout */}
        <section className="mt-16 grid gap-6 lg:grid-cols-5 lg:items-stretch">
          {/* Text Info Card (Light Theme) */}
          <div className="flex flex-col justify-between rounded-3xl border border-line bg-white p-8 shadow-card lg:col-span-2">
            <div>
              <SectionHeading eyebrow="Find us" title="Easy to reach, right on Main Rohtak Road" />
              <p className="mt-4 text-lg text-ink-soft">
                Located near Udyog Nagar Metro, with convenient access from Peera Garhi and nearby colonies.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-ink-soft">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                  {hospital.address.full}
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" aria-hidden />
                  Open 24 hours, every day
                </li>
              </ul>
            </div>
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 font-semibold text-white transition hover:bg-brand-700 sm:w-auto"
            >
              <Navigation className="h-4 w-4" aria-hidden />
              Get directions
            </a>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-3xl border border-line bg-sand shadow-card lg:col-span-3 min-h-[350px]">
            <iframe
              title="KK Hospital location on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                "KK Hospital, " + hospital.address.full
              )}&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        {/* Emergency callout */}
        <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-red-200 bg-red-50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
              <Siren className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-bold text-red-900">Medical emergency?</h2>
              <p className="mt-1 text-red-800/80">
                Call us directly or come to the hospital. We are open 24 hours for emergencies.
              </p>
            </div>
          </div>
          <a
            href={`tel:${hospital.phones[0]?.tel}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call emergency line
          </a>
        </section>

        <p className="mt-10 text-center text-ink-soft">
          Serving {hospital.serviceAreas.join(", ")} and nearby areas. For medical emergencies, call or come
          directly to the hospital.
        </p>
      </Container>
    </>
  );
}