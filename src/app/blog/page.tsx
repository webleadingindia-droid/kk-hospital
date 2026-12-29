import { loadContent } from "@/lib/content";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { blogCategories, blogs, slugifyCategory } from "@/data/blogs";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { BlogCard } from "@/components/shared/BlogCard";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Health Blog | Cancer Awareness & Prevention | KK Hospital",
  description: "Health articles from KK Hospital on cancer awareness, oral health and prevention.",
  path: "/blog",
});
}

export default async function BlogPage() {
  await loadContent();
  return (
    <>
      <PageHero eyebrow="Blog" title="Health articles" intro="Awareness and prevention guidance from the KK Hospital team." crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <Container className="py-16 lg:py-24">
        <ul className="mb-10 flex flex-wrap gap-2" aria-label="Categories">
          <li><span className="rounded-full bg-brand-700 px-4 py-1.5 text-sm font-semibold text-white">All</span></li>
          {blogCategories.map((c) => <li key={c}><Link href={`/blog/category/${slugifyCategory(c)}`} className="rounded-full border border-line px-4 py-1.5 text-sm font-medium text-ink-soft hover:border-brand-600 hover:text-brand-700">{c}</Link></li>)}
        </ul>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{blogs.map((b) => <BlogCard key={b.slug} blog={b} />)}</div>
      </Container>
    </>
  );
}
