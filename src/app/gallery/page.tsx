import { loadContent } from "@/lib/content";
import { Camera, Play } from "lucide-react";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { galleryImages } from "@/data/gallery";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Hospital Gallery | KK Hospital, Peera Garhi, Delhi",
  description: "A look inside KK Hospital, Peera Garhi, Delhi NCR: building, wards, operation theatre and care team.",
  path: "/gallery",
});
}

export default async function GalleryPage() {
  await loadContent();
  return (
    <>
      <PageHero eyebrow="Gallery" title="A look inside KK Hospital" intro="Photographs of our building, wards and facilities." crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <Container className="py-16 lg:py-24">
        {galleryImages.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((g) => (
              <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover transition duration-500 hover:scale-105" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-2xl rounded-3xl border border-dashed border-brand-200 bg-brand-50/50 p-10 text-center">
            <Camera className="mx-auto h-12 w-12 text-brand-600" aria-hidden />
            <h2 className="mt-4 text-2xl font-bold text-brand-900">Photo gallery coming soon</h2>
            <p className="mt-3 text-ink-soft">We are preparing photographs of the hospital. In the meantime you can see our latest updates on our social channels.</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {hospital.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-5 py-2.5 font-semibold text-brand-700 hover:bg-brand-50">
                    {s.label === "YouTube" && <Play className="h-4 w-4" aria-hidden />} {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </>
  );
}
