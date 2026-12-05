import { buildMetadata } from "@/lib/seo";
import { specialities } from "@/data/specialities";
import { treatmentsFor } from "@/data/treatments";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SpecialityCard } from "@/components/shared/SpecialityCard";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export const metadata = buildMetadata({
  title: "Specialities | 13 Departments at KK Hospital, Peera Garhi, Delhi",
  description: "Explore all 13 specialities at KK Hospital: cancer surgery, ENT, laparoscopy, neurology, gynaecology, orthopaedics, medicine, chest, skin, eye, dental, physiotherapy and ultrasound.",
  path: "/specialities",
});

export default function SpecialitiesPage() {
  return (
    <>
      <PageHero eyebrow="Our Specialities" title="Thirteen specialities, one hospital" intro="Choose a speciality to see what the department treats, the doctors, and guides to common conditions." crumbs={[{ label: "Home", href: "/" }, { label: "Specialities" }]} />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specialities.map((s) => <SpecialityCard key={s.slug} s={s} count={treatmentsFor(s.slug).length} />)}
        </div>
        <div className="mt-16"><AppointmentCTA /></div>
      </Container>
    </>
  );
}
