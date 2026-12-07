"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight, Ear, ScanLine, Scissors, Ribbon } from "lucide-react";

// Only services named on the original KK Hospital website.
// `image` me direct URL (https://...) ya public folder ka path (/images/...) dono chalenge.
const services = [
  {
    href: "/treatments/head-and-neck-cancer-treatment",
    icon: Ribbon,
    title: "Head & Neck Cancer Surgery",
    text: "Tumour resections and reconstructive surgery within the Center for Cancer Surgery & Treatment.",
    chip: "from-brand-500 to-brand-700",
    image: "https://plain-apac-prod-public.komododecks.com/202612/07/d5xP3iT3i3vijlnOzIZ3/image.jpg",
  },
  {
    href: "/specialities/ent-hearing",
    icon: Ear,
    title: "ENT Surgeries",
    text: "Ear, nose and throat surgery, including head and neck procedures, in a hi-tech operation theatre.",
    chip: "from-teal-500 to-teal-700",
    image: "https://plain-apac-prod-public.komododecks.com/202612/07/5qKkW6d6U6Hw5bmz8OEl/image.png",
  },
  {
    href: "/treatments/kidney-stone-treatment",
    icon: ScanLine,
    title: "Laparoscopic Stone Surgery",
    text: "Minimally invasive stone surgery and urology care by the laparoscopy team.",
    chip: "from-brand-500 to-teal-600",
    image: "https://plain-apac-prod-public.komododecks.com/202612/07/cQoCjEpEgwzvE13TBjVD/image.jpg",
  },
  {
    href: "/specialities",
    icon: Scissors,
    title: "General & Surgical Care",
    text: "Consultations and surgery across medicine, gynaecology, orthopaedics and more.",
    chip: "from-teal-500 to-brand-600",
    image: "https://plain-apac-prod-public.komododecks.com/202612/07/p0dk1Jy4MBbQcadCCEQk/image.webp",
  },
];

export function KeyServices() {
  const [active, setActive] = useState(0);
  const s = services[active];
  const Icon = s.icon;
  return (
    <section id="services" aria-labelledby="services-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white via-brand-50 to-white py-12 lg:py-20">
      <style>{`@keyframes kk-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
      <div aria-hidden className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="services-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Care we are<br className="hidden sm:block" /> known for</h2>
          <p className="max-w-sm text-lg leading-relaxed text-ink-soft">Procedures our surgical teams perform most. Browse every treatment guide in the Treatments menu.</p>
        </div>

        <div className="mt-9 grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div role="tablist" aria-orientation="vertical" aria-label="Popular treatments" className="flex flex-col gap-3 lg:col-span-5">
            {services.map((x, i) => {
              const I = x.icon;
              const on = i === active;
              return (
                <button key={x.title} type="button" role="tab" id={`svc-tab-${i}`} aria-selected={on} aria-controls="svc-panel" onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className={`group relative flex items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${on ? "border-white bg-white shadow-[0_24px_56px_-26px_rgba(80,20,30,0.45)] lg:translate-x-2" : "border-transparent bg-white/50 hover:bg-white/80"}`}>
                  <span className={`absolute inset-y-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-brand-500 to-teal-600 transition duration-500 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden />
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl transition duration-500 ${on ? `bg-gradient-to-br ${x.chip} text-white shadow-md` : "bg-white text-brand-600 shadow-sm"}`}><I className="h-6 w-6" aria-hidden /></span>
                  <span className="flex-1 font-display text-lg font-bold leading-snug text-brand-900">{x.title}</span>
                  <ChevronRight className={`h-5 w-5 shrink-0 transition duration-500 ${on ? "translate-x-0 text-brand-600" : "-translate-x-1 text-brand-200"}`} aria-hidden />
                </button>
              );
            })}
          </div>

          <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${active}`}
            className="relative flex min-h-[18rem] flex-col justify-between gap-8 overflow-hidden rounded-[2rem] border border-white bg-white p-6 shadow-[0_40px_90px_-36px_rgba(80,20,30,0.45)] sm:p-10 lg:col-span-7">

            {/* Background images: sab stacked rehti hain, sirf active visible (smooth crossfade).
                Plain <img> use kiya hai taaki next.config me domain allow na karna pade. */}
            {services.map((x, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={x.image}
                src={x.image}
                alt=""
                aria-hidden
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}

            {/* Overlay: text readable rahe, right side me image dikhe */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/30 lg:bg-gradient-to-r lg:from-white lg:via-white/80 lg:to-white/0" />

            <span className={`relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${s.chip} text-white shadow-[0_16px_36px_-12px_rgba(150,30,40,0.6)]`}>
              <Icon className="h-8 w-8" aria-hidden />
            </span>

            <div key={active} className="relative animate-[kk-fade_0.5s_ease-out] motion-reduce:animate-none">
              <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-brand-900 sm:text-4xl">{s.title}</h3>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-soft">{s.text}</p>
              <Link href={s.href} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-600 to-brand-700 px-7 py-3.5 font-semibold text-white shadow-[0_14px_34px_-10px_rgba(150,30,40,0.6)] transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
                Learn more <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}