import Link from "next/link";
import { Building2, HeartHandshake, ShieldCheck, Stethoscope } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SafeImage } from "@/components/shared/SafeImage";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata = buildMetadata({
  title: "About KK Hospital | Multi-Speciality Hospital in Peera Garhi, Delhi",
  description: "Learn about KK Hospital in Peera Garhi, West Delhi: a multi-speciality hospital providing medical, surgical and diagnostic care across 13 specialities, open 24 hours.",
  path: "/about",
});

const values = [
  { icon: Stethoscope, title: "Clinical excellence", text: "Experienced consultants and surgeons across 13 specialities." },
  { icon: HeartHandshake, title: "Patient-first care", text: "Courteous staff and clear communication at every step." },
  { icon: ShieldCheck, title: "Safe, structured care", text: "A hi-tech operation theatre and clearly organised wards." },
  { icon: Building2, title: "Close to home", text: "Easy access on Main Rohtak Road, near Udyog Nagar Metro." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Clinical excellence for total health care" intro="KK Hospital is a multi-speciality hospital serving Peera Garhi and the neighbourhoods of West Delhi, open 24 hours a day." crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
      <Container className="py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-lift">
            <SafeImage src={images.about} alt="KK Hospital" sizes="(min-width:1024px) 50vw, 100vw" fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />} />
          </div>
          <div>
            <SectionHeading eyebrow="Our story" title="Built around dedicated ENT care, grown into a multi-speciality hospital" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>KK Hospital was established by Dr. A.K. Singh, an experienced ENT surgeon, with dedicated ENT facilities. Over time it has grown to offer medical, surgical and diagnostic services across thirteen specialities.</p>
              <p>Our team of consultants and specialists works together so that patients can find the care they need in one place, from first consultation and diagnostics to surgery and follow-up.</p>
              <p>We serve {hospital.serviceAreas.join(", ")} and nearby localities.</p>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-6 w-6" aria-hidden /></span>
              <h2 className="mt-4 text-lg font-bold text-brand-900">{title}</h2>
              <p className="mt-1.5 text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            { h: "Explore specialities", t: "See all 13 departments and what each one treats.", href: "/specialities" },
            { h: "Meet our doctors", t: "Learn about the consultants and surgeons on our team.", href: "/doctors" },
            { h: "See our facilities", t: "Operation theatre, wards, laboratory and more.", href: "/infrastructure" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="rounded-2xl bg-sand p-7 transition hover:bg-brand-50 hover:shadow-card">
              <h2 className="text-xl font-bold text-brand-900">{c.h}</h2>
              <p className="mt-2 text-ink-soft">{c.t}</p>
              <span className="mt-4 inline-block font-semibold text-brand-700">Learn more &rarr;</span>
            </Link>
          ))}
        </div>
        <div className="mt-16"><AppointmentCTA /></div>
      </Container>
    </>
  );
}
