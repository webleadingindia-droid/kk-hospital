import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";
import { whatsappUrl } from "@/lib/utils";

export function AppointmentCTA({ title = "Need to see a doctor?", text = "Call or message us to book a consultation. We are open 24 hours." }: { title?: string; text?: string }) {
  return (
    <section aria-label="Book an appointment" className="relative overflow-hidden rounded-3xl bg-brand-700 px-6 py-10 text-white shadow-lift sm:px-12 sm:py-14">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold leading-tight">{title}</h2>
          <p className="mt-3 text-lg text-brand-100">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/appointment" className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3.5 font-semibold text-brand-900 transition hover:-translate-y-0.5 hover:bg-white">
            <CalendarCheck className="h-5 w-5" aria-hidden /> Book Appointment
          </Link>
          <a href={`tel:${hospital.phones[0].tel}`} className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold transition hover:bg-white/10">
            <Phone className="h-5 w-5" aria-hidden /> {hospital.phones[0].display}
          </a>
          <a href={whatsappUrl(hospital.whatsapp.number, "Hello KK Hospital, I would like to book an appointment.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 font-semibold transition hover:bg-white/10">
            <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
