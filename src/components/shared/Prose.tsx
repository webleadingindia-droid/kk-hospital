import type { ReactNode } from "react";

export function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-h` : undefined} className="scroll-mt-28">
      <h2 id={id ? `${id}-h` : undefined} className="text-2xl font-bold text-brand-900 sm:text-3xl">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((i) => (
        <li key={i} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-ink">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-500" aria-hidden />
          <span className="leading-relaxed">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}
