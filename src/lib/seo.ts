import { seo } from "@/data/extra";
import type { Metadata } from "next";
import { hospital } from "@/data/hospital";

export function buildMetadata(opts: { title: string; description: string; path?: string }): Metadata {
  const custom = seo.find((x) => x.path === (opts.path ?? "/"));
  if (custom) opts = { ...opts, title: custom.title || opts.title, description: custom.description || opts.description };
  const path = opts.path ?? "/";
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: path },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url: path,
      siteName: hospital.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

// Hospital schema using only details verified on the original site.
export function hospitalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.name,
    url: hospital.siteUrl,
    telephone: hospital.phones[0].tel,
    email: hospital.emails[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${hospital.address.line1}, ${hospital.address.line2}`,
      addressLocality: hospital.address.locality,
      addressRegion: "Delhi",
      postalCode: hospital.address.pincode,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: hospital.social.map((s) => s.href),
  };
}
