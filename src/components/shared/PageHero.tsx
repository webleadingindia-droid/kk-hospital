import type { ReactNode } from "react";
import { Breadcrumb, type Crumb } from "./Breadcrumb";

export function PageHero({ title, intro, eyebrow, crumbs, children }: { title: string; intro?: string; eyebrow?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-14">
        <Breadcrumb items={crumbs} />
        {eyebrow && <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-teal-500">{eyebrow}</p>}
        <h1 className={`${eyebrow ? "mt-3" : "mt-8"} max-w-3xl text-4xl font-bold leading-[1.12] sm:text-5xl`}>{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
