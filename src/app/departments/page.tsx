import { loadContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { specialities, getSpeciality } from "@/data/specialities";
import { treatmentsFor } from "@/data/treatments";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SpecialityCard } from "@/components/shared/SpecialityCard";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Departments | KK Hospital, Peera Garhi, Delhi",
  description: "Explore the clinical departments of KK Hospital: surgical, medical, women's health, and diagnostic and rehabilitation services under one roof in Delhi NCR.",
  path: "/departments",
});
}

const groups: { title: string; text: string; slugs: string[] }[] = [
  { title: "Surgical departments", text: "Operative care, from cancer surgery to minimally invasive procedures.", slugs: ["cancer-surgery-treatment", "ent-hearing", "laparoscopy-surgery", "orthopedics", "dental-surgery"] },
  { title: "Medical departments", text: "Diagnosis and long-term management for adults.", slugs: ["medicine", "chest-physician", "neurology", "skin-vd", "ophthalmology"] },
  { title: "Women's health", text: "Care through every stage of a woman's life.", slugs: ["gynecology-obstetrics"] },
  { title: "Diagnostics and rehabilitation", text: "Imaging and therapy that support treatment and recovery.", slugs: ["ultrasound", "physiotherapy"] },
];

export default async function DepartmentsPage() {
  await loadContent();
  return (
    <>
      <PageHero eyebrow="Our Departments" title="Every department you need, under one roof" intro="KK Hospital brings 13 specialities together so your tests, consultation and treatment can happen in one place." crumbs={[{ label: "Home", href: "/" }, { label: "Departments" }]} />
      <Container className="space-y-16 py-16 lg:py-24">
        {groups.map((g) => (
          <section key={g.title} aria-labelledby={g.title.replace(/\W+/g, "-")}>
            <h2 id={g.title.replace(/\W+/g, "-")} className="text-2xl font-bold text-brand-900 sm:text-3xl">{g.title}</h2>
            <p className="mt-2 text-ink-soft">{g.text}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.slugs.map((slug) => {
                const s = getSpeciality(slug)!;
                return <SpecialityCard key={slug} s={s} count={treatmentsFor(slug).length} />;
              })}
            </div>
          </section>
        ))}
        <p className="text-sm text-ink-soft">{specialities.length} specialities listed. Please call the hospital to confirm doctor availability and timings.</p>
        <AppointmentCTA />
      </Container>
    </>
  );
}
