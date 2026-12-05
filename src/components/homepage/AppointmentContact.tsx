import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { hospital } from "@/data/hospital";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("KK Hospital, " + hospital.address.full)}`;
const tile = "rounded-[2rem] border border-white bg-white p-7 shadow-[0_20px_50px_-26px_rgba(80,20,30,0.3)]";
const chip = "grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-teal-600 text-white shadow-md";

export function AppointmentContact() {
  const phone = hospital.phones[0];
  return (
    <>
      <section id="appointment" aria-labelledby="appt-title" className="bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 overflow-hidden rounded-[2.5rem] border border-white bg-gradient-to-br from-brand-100 via-brand-50 to-teal-500/20 p-5 shadow-[0_50px_110px_-40px_rgba(80,20,30,0.5)] sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/70 blur-[90px]" aria-hidden />
          <div className="relative">
            <h2 id="appt-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl">Your health can’t wait. Let’s get you seen.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">Share your details and our team will confirm your consultation.</p>
            <a href={`tel:${phone.tel}`} className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full bg-gradient-to-b from-brand-600 to-brand-700 py-3 pl-3 pr-7 text-white shadow-[0_18px_40px_-12px_rgba(150,30,40,0.7)] transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-700"><Phone className="h-5 w-5" aria-hidden /></span>
              <span><span className="block text-xs text-brand-100">Urgent? Open 24 hours</span><span className="block font-display text-xl font-extrabold">{phone.display}</span></span>
            </a>
          </div>
          <div className="relative"><AppointmentForm /></div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-white py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="contact-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Find KK Hospital</h2>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">Serving {hospital.serviceAreas.join(", ")}.</p>
          <div className="mt-9 grid gap-4 md:grid-cols-6 lg:grid-cols-12">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="group relative flex min-h-[20rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-brand-700 p-7 text-white shadow-[0_34px_70px_-28px_rgba(150,30,40,0.7)] md:col-span-6 lg:col-span-7 lg:row-span-2">
              <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-teal-500/40 blur-3xl" aria-hidden />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/40 bg-white/25 backdrop-blur"><MapPin className="h-7 w-7" aria-hidden /></span>
              <span className="relative">
                <span className="block break-words font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{hospital.address.full}</span>
                <span className="mt-2 block text-brand-50">{hospital.address.landmark}</span>
                <span className="mt-1 block text-brand-50">Opposite Pillar No. 316, near Udyog Nagar Metro Station.</span>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-brand-700 shadow-lg transition duration-300 group-hover:-translate-y-0.5">Get directions <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
              </span>
            </a>
            <div className={`${tile} md:col-span-3 lg:col-span-5`}>
              <span className={chip}><Phone className="h-6 w-6" aria-hidden /></span><h3 className="mt-4 font-display text-lg font-bold text-brand-900">Phone</h3>
              {hospital.phones.map((p) => (<a key={p.tel} href={`tel:${p.tel}`} className="mt-1 block text-lg text-ink-soft transition hover:text-brand-700">{p.display}</a>))}
            </div>
            <div className={`${tile} md:col-span-3 lg:col-span-5`}>
              <div className="grid gap-6 sm:grid-cols-2">
                <div><span className={chip}><Mail className="h-6 w-6" aria-hidden /></span><h3 className="mt-4 font-display text-lg font-bold text-brand-900">Email</h3>
                  {hospital.emails.map((m) => (<a key={m} href={`mailto:${m}`} className="mt-1 block break-all text-ink-soft transition hover:text-brand-700">{m}</a>))}</div>
                <div><span className={chip}><Clock className="h-6 w-6" aria-hidden /></span><h3 className="mt-4 font-display text-lg font-bold text-brand-900">Hours</h3><p className="mt-1 text-ink-soft">{hospital.hours}</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
