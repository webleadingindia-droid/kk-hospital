import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { whatsappUrl } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";

export const metadata = buildMetadata({
  title: "Contact KK Hospital | Address, Phone, Directions, Peera Garhi",
  description: "Contact KK Hospital, 2 Inder Enclave, Main Rohtak Road, Peera Garhi, New Delhi 110087. Phone, WhatsApp, email and directions. Open 24 hours.",
  path: "/contact",
});

const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("KK Hospital, " + hospital.address.full)}`;
const card = "rounded-2xl border border-line bg-white p-6 shadow-card";
const icon = "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600";

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We are here, day and night" intro="Reach KK Hospital by phone, WhatsApp or email, or visit us in Peera Garhi." crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
      <Container className="py-16 lg:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className={card}><span className={icon}><MapPin className="h-6 w-6" aria-hidden /></span><h2 className="mt-4 font-bold text-brand-900">Address</h2><address className="mt-1 not-italic leading-relaxed text-ink-soft">{hospital.address.full}</address><p className="mt-1 text-sm text-ink-soft">{hospital.address.landmark}</p></div>
          <div className={card}><span className={icon}><Phone className="h-6 w-6" aria-hidden /></span><h2 className="mt-4 font-bold text-brand-900">Phone</h2><ul className="mt-1 space-y-1">{hospital.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="text-ink-soft hover:text-brand-700">{p.display}</a></li>)}</ul></div>
          <div className={card}><span className={icon}><Mail className="h-6 w-6" aria-hidden /></span><h2 className="mt-4 font-bold text-brand-900">Email</h2><ul className="mt-1 space-y-1">{hospital.emails.map((m) => <li key={m}><a href={`mailto:${m}`} className="break-all text-ink-soft hover:text-brand-700">{m}</a></li>)}</ul></div>
          <div className={card}><span className={icon}><Clock className="h-6 w-6" aria-hidden /></span><h2 className="mt-4 font-bold text-brand-900">Hours</h2><p className="mt-1 text-ink-soft">{hospital.hours}</p></div>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <a href={maps} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-brand-700 p-7 text-white transition hover:bg-brand-900"><Navigation className="h-9 w-9 text-teal-500" aria-hidden /><span><span className="block text-xl font-bold">Get directions</span><span className="text-brand-100">Open in Google Maps</span></span></a>
          <a href={whatsappUrl(hospital.whatsapp.number, "Hello KK Hospital, I have a query.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-teal-600 p-7 text-white transition hover:bg-teal-700"><MessageCircle className="h-9 w-9" aria-hidden /><span><span className="block text-xl font-bold">Chat on WhatsApp</span><span className="text-white/85">{hospital.whatsapp.display}</span></span></a>
        </div>
        <p className="mt-10 text-ink-soft">Serving {hospital.serviceAreas.join(", ")} and nearby areas. For medical emergencies, call or come directly to the hospital.</p>
      </Container>
    </>
  );
}
