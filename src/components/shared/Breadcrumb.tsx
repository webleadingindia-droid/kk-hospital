import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb { label: string; href?: string }

export function breadcrumbJsonLd(items: Crumb[], base = "https://www.kk-hospital.com") {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: base + c.href } : {}),
    })),
  };
}

export function Breadcrumb({ items, light = true }: { items: Crumb[]; light?: boolean }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? "text-brand-200" : "text-ink-soft"}`}>
          {items.map((c, i) => (
            <li key={c.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />}
              {c.href && i < items.length - 1 ? (
                <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">{c.label}</Link>
              ) : (
                <span aria-current="page" className={light ? "font-medium text-white" : "font-medium text-ink"}>{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(items)) }} />
    </>
  );
}
