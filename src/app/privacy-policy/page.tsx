import { loadContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";

export const metadata = buildMetadata({ title: "Privacy Policy | KK Hospital", description: "How the KK Hospital website handles information you share with us.", path: "/privacy-policy" });

export default async function PrivacyPage() {
  await loadContent();
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <Container className="max-w-3xl space-y-8 py-16 leading-relaxed text-ink-soft">
        <section><h2 className="text-2xl font-bold text-brand-900">Information we collect</h2><p className="mt-3">This website does not use accounts or a database, and it does not store the details you type into the appointment form. When you submit the form, your browser opens WhatsApp with a pre-filled message that you choose whether to send. Any information you send us by WhatsApp, phone or email is used only to respond to your request and to arrange care.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Medical information</h2><p className="mt-3">Please do not send detailed medical records through the website. Share them with your doctor at the hospital. Articles on this site are for general information and are not personal medical advice.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Cookies and third parties</h2><p className="mt-3">This website does not set advertising cookies. Links to WhatsApp, Google Maps, Facebook, Instagram and YouTube open those services, which have their own privacy policies.</p></section>
        <section><h2 className="text-2xl font-bold text-brand-900">Contact</h2><p className="mt-3">For privacy questions, email <a className="font-semibold text-brand-700" href={`mailto:${hospital.emails[0]}`}>{hospital.emails[0]}</a> or write to {hospital.address.full}.</p></section>
        <p className="text-sm">This policy is a plain-language summary and should be reviewed by the hospital&rsquo;s legal adviser before publication.</p>
      </Container>
    </>
  );
}
