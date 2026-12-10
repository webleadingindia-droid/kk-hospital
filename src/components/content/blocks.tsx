import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, Lightbulb, XCircle } from "lucide-react";
import { Breadcrumb, type Crumb } from "@/components/shared/Breadcrumb";
import { Container } from "@/components/shared/Prose";
import { PhotoImage } from "@/components/shared/PhotoImage";
import { cn } from "@/lib/utils";

/** Split hero with an arch-shaped photo. Used by list and detail pages. */
export function ArchHero({
  crumbs,
  badge,
  title,
  intro,
  image,
  imageAlt,
  imageFallback,
  floating,
  chips,
  children,
}: {
  crumbs: Crumb[];
  badge?: ReactNode;
  title: string;
  intro?: string;
  image: string | null;
  imageAlt: string;
  imageFallback?: ReactNode;
  floating?: { title: string; text: string; icon: ReactNode };
  chips?: { icon: ReactNode; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-brand-50">
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" aria-hidden />
      <Container className="relative grid items-center gap-10 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:py-16">
        <div>
          <Breadcrumb items={crumbs} light={false} />
          {badge && <div className="mt-8">{badge}</div>}
          <h1 className={cn("max-w-3xl text-4xl font-bold leading-[1.1] text-brand-900 sm:text-5xl lg:text-[3.4rem]", badge ? "mt-4" : "mt-8")}>{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          {chips && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-ink">
              {chips.map((c) => (
                <li key={c.label} className="flex items-center gap-2"><span className="text-teal-600">{c.icon}</span>{c.label}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-brand-100 shadow-lift">
            <PhotoImage src={image} alt={imageAlt} priority sizes="(min-width: 1024px) 28rem, 90vw" fallback={imageFallback} />
          </div>
          {floating && (
            <div className="absolute -bottom-4 -left-3 flex max-w-[16rem] items-center gap-3 rounded-2xl bg-white p-4 shadow-lift sm:-left-8">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">{floating.icon}</span>
              <div>
                <p className="font-bold leading-tight text-brand-900">{floating.title}</p>
                <p className="text-sm text-ink-soft">{floating.text}</p>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

export const PrimaryButton = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-card transition hover:bg-brand-700">{children}</Link>
);

export const GhostButton = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-6 py-3.5 font-semibold text-brand-700 transition hover:border-brand-600">{children}</a>
);

/** Section wrapper with heading and optional lead paragraph. */
export function Block({ id, title, lead, children, className }: { id?: string; title: string; lead?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-h` : undefined} className={cn("scroll-mt-28", className)}>
      <h2 id={id ? `${id}-h` : undefined} className="text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">{title}</h2>
      {lead && <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-soft">{lead}</p>}
      <div className="mt-7">{children}</div>
    </section>
  );
}

export function CheckGrid({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 | 3 }) {
  return (
    <ul className={cn("grid gap-3", cols === 2 && "sm:grid-cols-2", cols === 3 && "sm:grid-cols-2 lg:grid-cols-3")}>
      {items.map((i) => (
        <li key={i} className="flex gap-3 rounded-2xl border border-line bg-white p-4 leading-relaxed text-ink">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function DotList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 leading-relaxed text-ink">
          <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-teal-500" aria-hidden />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

/** Ordered steps. Only use for content that really is a sequence. */
export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="relative space-y-6 border-l-2 border-brand-100 pl-8">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span className="absolute -left-[2.9rem] grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white ring-4 ring-white">{i + 1}</span>
          {s.text ? (
            <>
              <h3 className="text-lg font-bold text-brand-900">{s.title}</h3>
              <p className="mt-1 max-w-2xl leading-relaxed text-ink-soft">{s.text}</p>
            </>
          ) : (
            <p className="max-w-2xl pt-1.5 leading-relaxed text-ink">{s.title}</p>
          )}
        </li>
      ))}
    </ol>
  );
}

export function MythFacts({ items }: { items: { myth: string; fact: string }[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((m) => (
        <article key={m.myth} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
          <div className="flex gap-3 bg-brand-50 p-5">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-brand-700">Myth</p>
              <p className="mt-1 font-semibold leading-snug text-brand-900">{m.myth}</p>
            </div>
          </div>
          <div className="flex flex-1 gap-3 p-5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden />
            <div>
              <p className="text-sm font-semibold text-teal-700">Fact</p>
              <p className="mt-1 leading-relaxed text-ink-soft">{m.fact}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function TipCard({ title, items, icon }: { title: string; items: string[]; icon?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8">
      <h3 className="flex items-center gap-3 text-xl font-bold text-brand-900">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">{icon ?? <Lightbulb className="h-5 w-5" aria-hidden />}</span>
        {title}
      </h3>
      <div className="mt-5"><DotList items={items} /></div>
    </div>
  );
}

export function UrgentBand({ title = "Seek urgent care if you notice", items, phone, phoneTel }: { title?: string; items: string[]; phone: string; phoneTel: string }) {
  return (
    <section aria-label="Warning signs" className="rounded-3xl border border-amber-300 bg-amber-50 p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-brand-900"><AlertTriangle className="h-7 w-7 text-teal-600" aria-hidden /> {title}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {items.map((i) => (
              <li key={i} className="flex gap-2 leading-relaxed text-ink"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden />{i}</li>
            ))}
          </ul>
        </div>
        <div className="shrink-0 rounded-2xl bg-white p-5 shadow-card">
          <p className="text-sm text-ink-soft">Hospital open 24 hours</p>
          <a href={`tel:${phoneTel}`} className="mt-1 inline-flex items-center gap-2 text-xl font-bold text-brand-700 hover:text-brand-900">{phone} <ArrowRight className="h-5 w-5" aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}

/** Rounded photo with caption overlay. */
export function PhotoBand({ src, alt, caption, fallback, className }: { src: string | null; alt: string; caption?: string; fallback?: ReactNode; className?: string }) {
  return (
    <figure className={cn("relative overflow-hidden rounded-3xl bg-brand-100", className)}>
      <div className="relative aspect-[16/7]">
        <PhotoImage src={src} alt={alt} sizes="(min-width: 1024px) 60rem, 100vw" fallback={fallback} />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent" aria-hidden />
      </div>
      {caption && <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-lg font-semibold text-white sm:p-7 sm:text-xl">{caption}</figcaption>}
    </figure>
  );
}
