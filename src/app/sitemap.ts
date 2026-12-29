import { loadContent } from "@/lib/content";
import { areas } from "@/data/extra";
import type { MetadataRoute } from "next";
import { hospital } from "@/data/hospital";
import { specialities } from "@/data/specialities";
import { treatments } from "@/data/treatments";
import { doctors } from "@/data/doctors";
import { blogs, blogCategories, slugifyCategory } from "@/data/blogs";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await loadContent();
  const base = hospital.siteUrl;
  const statics = ["", "/about", "/departments", "/specialities", "/treatments", "/doctors", "/infrastructure", "/gallery", "/blog", "/faqs", "/contact", "/appointment", "/videos", "/packages", "/privacy-policy", "/terms-and-conditions"];
  const entries = [
    ...statics.map((p) => ({ url: base + p, priority: p === "" ? 1 : 0.8 })),
    ...specialities.map((s) => ({ url: `${base}/specialities/${s.slug}`, priority: 0.8 })),
    ...treatments.map((t) => ({ url: `${base}/treatments/${t.slug}`, priority: 0.7 })),
    ...doctors.map((d) => ({ url: `${base}/doctors/${d.slug}`, priority: 0.6 })),
    ...blogs.map((b) => ({ url: `${base}/blog/${b.slug}`, priority: 0.5, lastModified: new Date(b.date) })),
    ...blogCategories.map((c) => ({ url: `${base}/blog/category/${slugifyCategory(c)}`, priority: 0.4 })),
  ];
  return [...entries, ...areas.map((a) => ({ url: `${base}/areas/${a.slug}`, priority: 0.6 }))];
}
