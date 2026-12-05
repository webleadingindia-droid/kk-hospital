import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";

/** Renders only verified testimonials. With none supplied, the section is omitted entirely. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  const [featured, ...rest] = testimonials;
  return (
    <section aria-labelledby="testi-title" className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="testi-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">What our patients say</h2>
        <div className="mt-9 grid gap-4 lg:grid-cols-12">
          <figure className={`relative overflow-hidden rounded-[2.5rem] border border-white bg-gradient-to-br from-white via-white to-brand-100 p-6 shadow-[0_40px_90px_-36px_rgba(80,20,30,0.45)] sm:p-12 ${rest.length ? "lg:col-span-7" : "lg:col-span-12"}`}>
            <Quote className="pointer-events-none absolute -right-4 -top-4 h-44 w-44 text-teal-500/15" aria-hidden />
            <blockquote className="relative font-display text-2xl font-semibold leading-snug text-brand-900 sm:text-3xl">{featured.quote}</blockquote>
            <figcaption className="relative mt-8 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-teal-600 font-bold text-white shadow-md">{featured.name.charAt(0)}</span>
              <span><span className="block font-bold text-brand-900">{featured.name}</span><span className="text-sm text-ink-soft">{featured.context}</span></span>
            </figcaption>
          </figure>
          {rest.length > 0 && (
            <ul className="grid gap-4 lg:col-span-5">
              {rest.map((t) => (
                <li key={t.name} className="rounded-[2rem] border border-white bg-white p-7 shadow-[0_20px_50px_-26px_rgba(80,20,30,0.3)] transition duration-500 motion-safe:hover:-translate-y-1">
                  <blockquote className="leading-relaxed text-ink">{t.quote}</blockquote>
                  <p className="mt-4 font-bold text-brand-900">{t.name}</p>
                  <p className="text-sm text-ink-soft">{t.context}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
