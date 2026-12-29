import { loadContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";

export const metadata = buildMetadata({ title: "Terms & Conditions | KK Hospital", description: "Terms of use for the KK Hospital website.", path: "/terms-and-conditions" });

export default async function TermsPage() {
  await loadContent();
  return (
    <>
      <PageHero title="Terms & Conditions" crumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
      <Container className="max-w-3xl space-y-8 py-16 leading-relaxed text-ink-soft">
        <section><h2 className="text-2xl font-bold text-brand-900">General information only</h2><p className="mt-3">The content on this website, including speciality and treatment guides and blog articles, is general educational information. It is not a diagnosis or a substitute for advice from a qualified doctor who has examined you.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Availability of services</h2><p className="mt-3">Services, facilities, doctors and timings can change. A treatment guide on this site does not mean that a particular procedure is available at all times. Please call {hospital.phones[0].display} to confirm before you visit.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Appointments</h2><p className="mt-3">An appointment request sent through this website is not a confirmed booking. Our team will confirm your slot by phone or WhatsApp.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Emergencies</h2><p className="mt-3">Do not use this website for medical emergencies. Call the hospital or an emergency service immediately.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Intellectual property</h2><p className="mt-3">The KK Hospital name, logo and website content belong to {hospital.name}. Please do not reproduce them without permission.</p></section>
        <p className="text-sm">These terms are a plain-language summary and should be reviewed by the hospital&rsquo;s legal adviser before publication.</p>
      </Container>
    </>
  );
}
