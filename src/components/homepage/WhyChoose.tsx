import { BedDouble, Clock, FlaskConical, HeartPulse, Stethoscope, Users, Wallet } from "lucide-react";

// Drawn from the original site's feature list and ENT page. No unverifiable claims.
const left = [
  { icon: Stethoscope, title: "Experienced consultants", text: "Specialists across medicine and surgery under one roof." },
  { icon: Clock, title: "Open 24 hours", text: "Emergency facility and care available every day of the week." },
  { icon: FlaskConical, title: "In-house diagnostics", text: "Digital laboratory and ultrasound support faster answers." },
];
const right = [
  { icon: BedDouble, title: "Comfortable stays", text: "Deluxe, private, semi-private and general ward options." },
  { icon: Users, title: "Courteous staff", text: "A patient-first team focused on clear, respectful communication." },
  { icon: Wallet, title: "Easy to reach", text: "On Main Rohtak Road, opposite Pillar No. 316, near Udyog Nagar Metro." },
];

type Item = (typeof left)[number];
function Reason({ item, side }: { item: Item; side: "l" | "r" }) {
  const Icon = item.icon;
  return (
    <li className={`group relative flex items-start gap-4 rounded-3xl border border-white bg-white/90 p-5 shadow-[0_20px_50px_-26px_rgba(80,20,30,0.35)] backdrop-blur transition duration-500 ease-out motion-safe:hover:-translate-y-1 hover:shadow-[0_32px_64px_-26px_rgba(80,20,30,0.45)] ${side === "l" ? "lg:flex-row-reverse lg:text-right" : ""}`}>
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-600 shadow-inner transition duration-500 group-hover:from-brand-500 group-hover:to-teal-600 group-hover:text-white"><Icon className="h-6 w-6" aria-hidden /></span>
      <div>
        <h3 className="font-display text-lg font-bold text-brand-900">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft sm:text-base">{item.text}</p>
      </div>
      {/* connector to the centre emblem */}
      <span aria-hidden className={`absolute top-1/2 hidden h-px w-12 lg:block ${side === "l" ? "-right-12 bg-gradient-to-r from-brand-200 to-teal-500/70" : "-left-12 bg-gradient-to-l from-brand-200 to-teal-500/70"}`}>
        <span className={`absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-teal-500 ${side === "l" ? "right-0" : "left-0"}`} />
      </span>
    </li>
  );
}

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-brand-50 py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="why-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Care built around the patient</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">Everything you need for diagnosis, treatment and recovery, close to home.</p>
        </div>

        <div className="mt-10 grid items-center gap-6 lg:grid-cols-[1fr_15rem_1fr] lg:gap-x-12">
          {/* centre emblem */}
          <div className="relative mx-auto grid h-52 w-52 place-items-center sm:h-60 sm:w-60 lg:order-2">
            <div className="absolute inset-0 rounded-full border border-brand-200/80" aria-hidden />
            <div className="absolute inset-5 rounded-full border border-dashed border-teal-500/40" aria-hidden />
            <div className="absolute inset-0 -z-10 rounded-full bg-teal-500/20 blur-3xl" aria-hidden />
            <div className="grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-brand-500 via-brand-600 to-teal-600 text-center text-white shadow-[0_30px_60px_-18px_rgba(150,30,40,0.7)] sm:h-36 sm:w-36">
              <div><HeartPulse className="mx-auto h-9 w-9" aria-hidden /><p className="mt-1 font-display text-2xl font-extrabold leading-none">24×7</p><p className="mt-1 text-xs text-white/85">patient-first</p></div>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-5">
            {left.map((i) => (<Reason key={i.title} item={i} side="l" />))}
          </ul>
          <ul className="grid gap-4 sm:grid-cols-2 lg:order-3 lg:grid-cols-1 lg:gap-5">
            {right.map((i) => (<Reason key={i.title} item={i} side="r" />))}
          </ul>
        </div>
      </div>
    </section>
  );
}
