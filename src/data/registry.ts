import { hospital } from "./hospital";
import { images } from "./images";
import { doctors, featuredDoctors } from "./doctors";
import { specialities, featuredSpecialities } from "./specialities";
import { treatments } from "./treatments";
import { blogs, blogCategories } from "./blogs";
import { generalFaqs } from "./faqs";
import { testimonials } from "./testimonials";
import { galleryImages } from "./gallery";
import { enrichment } from "./enrichment";
import { specialityMenu, treatmentMenuGroups } from "./navigation";
import { videos, packages, areas, seo } from "./extra";

export const sections = { hospital, images, doctors, specialities, specialityDetails: enrichment, treatments, packages, blogs, faqs: generalFaqs, testimonials, gallery: galleryImages, videos, areas, seo };
export type Key = keyof typeof sections;
export const defaults = JSON.parse(JSON.stringify(sections)) as Record<Key, any>;
// Shape of a new row for lists that start empty
export const blank: Partial<Record<Key, object>> = {
  gallery: { src: "", alt: "" }, videos: { title: "", youtubeUrl: "", type: "Hospital" },
  packages: { name: "", treatmentSlug: "", price: "", points: [""] },
  areas: { slug: "", area: "", city: "", district: "", state: "", title: "", description: "", content: "", image: "" },
  seo: { path: "", title: "", description: "" }, testimonials: { name: "", quote: "" },
};
const fill = (target: any[], next: any[]) => target.splice(0, target.length, ...next);

// Pages read these shared objects, so saved content is copied into them in place
export function apply(saved: Partial<Record<Key, any>>) {
  for (const key of Object.keys(sections) as Key[]) {
    const target: any = sections[key], next = structuredClone(saved[key] ?? defaults[key]);
    Array.isArray(target) ? fill(target, next) : Object.assign(target, next);
  }
  fill(featuredDoctors, doctors.filter((d) => d.featured));
  fill(featuredSpecialities, specialities.filter((s) => s.featured));
  fill(blogCategories, [...new Set(blogs.map((b) => b.category))]);
  fill(specialityMenu, specialities.map((s) => ({ label: s.name, href: `/specialities/${s.slug}` })));
  fill(treatmentMenuGroups, specialities.map((s) => ({ speciality: s, items: treatments.filter((t) => t.speciality === s.slug).map((t) => ({ label: t.name, href: `/treatments/${t.slug}` })) })).filter((g) => g.items.length));
}
