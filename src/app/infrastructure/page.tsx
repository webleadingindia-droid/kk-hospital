import { loadContent } from "@/lib/content";
import { BedDouble, Building2, FlaskConical, Microscope, Pill, ScanSearch, Siren, Syringe, Waves } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { images } from "@/data/images";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { SafeImage } from "@/components/shared/SafeImage";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Hospital Infrastructure & Facilities | KK Hospital, Delhi",
  description: "Facilities at KK Hospital, Peera Garhi: hi-tech operation theatre, deluxe, private, semi-private and general wards, digital laboratory, ultrasound, pharmacy and 24-hour emergency.",
  path: "/infrastructure",
});
}

// All facilities below are named on the original KK Hospital website.
const facilities = [
  { icon: Syringe, title: "Hi-tech operation theatre", text: "A dedicated operation theatre for ENT and other surgical procedures." },
  { icon: Microscope, title: "ENT microscopes", text: "Carl Zeiss operating microscopes used in ENT surgery." },
  { icon: ScanSearch, title: "ENT endoscopes", text: "Storz endoscopes for examination of the ear, nose and throat." },
  { icon: BedDouble, title: "Hi-fi rooms and wards", text: "Deluxe, private, semi-private and general ward options." },
  { icon: Siren, title: "Emergency facility", text: "An emergency facility is listed by the hospital, which is open 24 hours every day. Call ahead to confirm." },
  { icon: FlaskConical, title: "Digital laboratory", text: "In-house laboratory for common diagnostic tests." },
  { icon: Waves, title: "Ultrasound", text: "Ultrasound imaging to support diagnosis." },
  { icon: Pill, title: "Pharmacy", text: "Pharmacy services for in-patients and visitors." },
];

export default async function InfrastructurePage() {
  await loadContent();
  return (
    <>
      <PageHero eyebrow="Infrastructure" title="Facilities designed for safe, comfortable care" intro="From the operation theatre to the ward, every space at KK Hospital is organised around patient comfort and clinical safety." crumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }]} />
      <Container className="py-16 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-5">
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {facilities.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-6 shadow-card transition hover:border-teal-500/50">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-6 w-6" aria-hidden /></span>
                <h2 className="mt-4 text-lg font-bold text-brand-900">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p>
              </li>
            ))}
          </ul>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift lg:col-span-2 lg:sticky lg:top-28">
            <SafeImage src={images.infrastructure} alt="KK Hospital building" sizes="(min-width:1024px) 40vw, 100vw" fallback={<Building2 className="h-24 w-24 text-brand-500/40" aria-hidden />} />
          </div>
        </div>
        <p className="mt-10 text-sm text-ink-soft">Facilities and availability may change. Please call the hospital to confirm a specific service.</p>
        <div className="mt-12"><AppointmentCTA title="Plan your visit" text="Call us to confirm facilities, timings and doctor availability before you come." /></div>
      </Container>
    </>
  );
}
