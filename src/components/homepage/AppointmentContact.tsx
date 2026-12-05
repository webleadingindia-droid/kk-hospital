import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { SectionHeading } from "@/components/shared/SectionHeading";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("KK Hospital, " + hospital.address.full)}`;

export function AppointmentContact() {
  return (
    <>
      {/* Appointment CTA + form */}
      <section id="appointment" aria-labelledby="appt-title" className="relative overflow-hidden bg-brand-700 py-20 lg:py-24">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="text-white">
            <SectionHeading id="appt-title" light eyebrow="Book an Appointment" title="Your health can't wait. Let's get you seen." intro="Share your details and our team will confirm your consultation. For urgent care, we are open 24 hours." />
            <a href={`tel:${hospital.phones[0].tel}`} className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/25 px-6 py-4 text-lg font-semibold transition hover:bg-white/10">
              <Phone className="h-6 w-6 text-teal-500" aria-hidden /> {hospital.phones[0].display}
            </a>
          </div>
          <AppointmentForm />
        </div>
      </section>

      {/* Contact + location */}
      <section id="contact" aria-labelledby="contact-title" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading id="contact-title" eyebrow="Visit Us" title="Find KK Hospital" intro={`Serving ${hospital.serviceAreas.join(", ")}.`} />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl border border-line p-8 lg:col-span-2">
              <ul className="grid gap-7 sm:grid-cols-2">
                <li className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><MapPin className="h-6 w-6" aria-hidden /></span>
                  <div><h3 className="font-bold text-brand-900">Address</h3><p className="mt-1 text-ink-soft">{hospital.address.full}</p><p className="text-sm text-ink-soft">{hospital.address.landmark}</p></div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Phone className="h-6 w-6" aria-hidden /></span>
                  <div><h3 className="font-bold text-brand-900">Phone</h3>
                    {hospital.phones.map((p) => (<p key={p.tel}><a href={`tel:${p.tel}`} className="text-ink-soft hover:text-brand-700">{p.display}</a></p>))}
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Mail className="h-6 w-6" aria-hidden /></span>
                  <div><h3 className="font-bold text-brand-900">Email</h3>
                    {hospital.emails.map((m) => (<p key={m}><a href={`mailto:${m}`} className="break-all text-ink-soft hover:text-brand-700">{m}</a></p>))}
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Clock className="h-6 w-6" aria-hidden /></span>
                  <div><h3 className="font-bold text-brand-900">Hours</h3><p className="mt-1 text-ink-soft">{hospital.hours}</p></div>
                </li>
              </ul>
            </div>
            <div className="flex flex-col justify-between rounded-3xl bg-brand-50 p-8">
              <div>
                <Navigation className="h-9 w-9 text-teal-600" aria-hidden />
                <h3 className="mt-4 text-xl font-bold text-brand-900">Getting here</h3>
                <p className="mt-2 text-ink-soft">On Main Rohtak Road, opposite Pillar No. 316, near Udyog Nagar Metro Station.</p>
              </div>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 font-semibold text-white transition hover:bg-brand-900">
                <MapPin className="h-5 w-5" aria-hidden /> Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
