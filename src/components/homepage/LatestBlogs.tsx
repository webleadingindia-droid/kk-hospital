import { blogs } from "@/data/blogs";
import { BlogCard } from "@/components/shared/BlogCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

export function LatestBlogs() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="blog-title" eyebrow="Health Articles" title="Latest from our blog" intro="Awareness and prevention guidance from the KK Hospital team." />
        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {blogs.map((b, i) => (
            <Reveal key={b.slug} delay={i * 80}><BlogCard blog={b} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
