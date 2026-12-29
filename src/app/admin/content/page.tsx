import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { images } from "@/data/images";
import { blank, sections, type Key } from "@/data/registry";
import { loadContent } from "@/lib/content";
import { isAdmin } from "../actions";
import { Editor } from "./Editor";

export const metadata = { title: "Edit content", robots: { index: false } };
const names: Record<Key, string> = { hospital: "Hospital details", images: "Site images", doctors: "Doctors", specialities: "Specialities", specialityDetails: "Speciality details", treatments: "Treatments", packages: "Packages", blogs: "Blogs", faqs: "FAQs", testimonials: "Testimonials", gallery: "Gallery", videos: "Videos", areas: "Area pages", seo: "SEO" };

export default async function Content({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  if (!(await isAdmin())) redirect("/admin");
  const q = (await searchParams).s as Key;
  const key: Key = Object.hasOwn(sections, q) ? q : "doctors";
  await loadContent();
  return (
    <AdminShell logo={images.logo} title={names[key]} subtitle="Make your changes, then press Save changes to update the website.">
      <Editor key={key} section={key} initial={JSON.parse(JSON.stringify(sections[key]))} shape={blank[key]} />
    </AdminShell>
  );
}
