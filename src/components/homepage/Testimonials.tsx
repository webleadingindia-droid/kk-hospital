import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** Renders only verified testimonials. With none supplied, the section is omitted entirely. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testi-title" className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="testi-title" align="center" eyebrow="Patient Stories" title="What our patients say" />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name} className="rounded-2xl bg-white p-7 shadow-card">
              <Quote className="h-8 w-8 text-teal-500" aria-hidden />
              <blockquote className="mt-4 leading-relaxed text-ink">{t.quote}</blockquote>
              <p className="mt-5 font-bold text-brand-900">{t.name}</p>
              <p className="text-sm text-ink-soft">{t.context}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
