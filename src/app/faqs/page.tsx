import { loadContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { generalFaqs } from "@/data/faqs";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Frequently Asked Questions | KK Hospital, Delhi",
  description: "Answers to common questions about KK Hospital, Peera Garhi: location, timings, appointments, specialities and emergency care.",
  path: "/faqs",
});
}

export default async function FaqsPage() {
  await loadContent();
  return (
    <>
      <PageHero eyebrow="FAQs" title="Frequently asked questions" intro="Quick answers about visiting KK Hospital." crumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />
      <Container className="max-w-4xl py-16 lg:py-24">
        <FAQAccordion faqs={generalFaqs} />
        <div className="mt-16"><AppointmentCTA title="Still have a question?" text="Call or message us and our team will help." /></div>
      </Container>
    </>
  );
}
