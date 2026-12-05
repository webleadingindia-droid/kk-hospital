import { Clock, Phone, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

export const metadata = buildMetadata({
  title: "Book an Appointment | KK Hospital, Peera Garhi, Delhi",
  description: "Request a consultation at KK Hospital, Peera Garhi, West Delhi. Send your details on WhatsApp or call us. Open 24 hours.",
  path: "/appointment",
});

export default function AppointmentPage() {
  return (
    <>
      <PageHero eyebrow="Book Appointment" title="Request a consultation" intro="Tell us what you need and our team will confirm your appointment." crumbs={[{ label: "Home", href: "/" }, { label: "Book Appointment" }]} />
      <Container className="grid gap-12 py-16 lg:grid-cols-5 lg:py-24">
        <div className="lg:col-span-3"><AppointmentForm /></div>
        <aside className="space-y-5 lg:col-span-2">
          <div className="rounded-2xl bg-brand-50 p-6">
            <h2 className="text-lg font-bold text-brand-900">Prefer to call?</h2>
            <ul className="mt-4 space-y-3">
              {hospital.phones.map((p) => (
                <li key={p.tel}><a href={`tel:${p.tel}`} className="flex items-center gap-3 font-semibold text-brand-700 hover:text-brand-900"><Phone className="h-5 w-5" aria-hidden /> {p.display}<span className="text-sm font-normal text-ink-soft">{p.label}</span></a></li>
              ))}
            </ul>
          </div>
          <div className="flex gap-3 rounded-2xl border border-line p-6"><Clock className="h-6 w-6 shrink-0 text-brand-600" aria-hidden /><p className="text-ink-soft"><strong className="text-brand-900">{hospital.hours}.</strong> Doctor timings vary, so we confirm your slot after you send the request.</p></div>
          <div className="flex gap-3 rounded-2xl border border-line p-6"><ShieldCheck className="h-6 w-6 shrink-0 text-brand-600" aria-hidden /><p className="text-ink-soft">This form does not store your details on our website. It opens WhatsApp with your message ready to send.</p></div>
        </aside>
      </Container>
    </>
  );
}
