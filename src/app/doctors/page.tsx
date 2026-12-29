import { loadContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { doctors } from "@/data/doctors";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Our Doctors | KK Hospital, Peera Garhi, Delhi",
  description: "Meet the doctors at KK Hospital, Peera Garhi, including Dr. A.K. Singh (ENT), Dr. Renu Singh (Gynaecology) and the laparoscopy and urology team.",
  path: "/doctors",
});
}

export default async function DoctorsPage() {
  await loadContent();
  return (
    <>
      <PageHero eyebrow="Our Doctors" title="Meet the team" intro="Consultants and surgeons who lead care across our departments." crumbs={[{ label: "Home", href: "/" }, { label: "Doctors" }]} />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{doctors.map((d) => <DoctorCard key={d.slug} doctor={d} />)}</div>
        <p className="mt-10 text-sm text-ink-soft">Doctor availability and timings vary. Please call the hospital before your visit.</p>
        <div className="mt-14"><AppointmentCTA title="Book a consultation" /></div>
      </Container>
    </>
  );
}
