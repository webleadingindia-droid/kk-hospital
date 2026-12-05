import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { blogCategories, blogs, slugifyCategory } from "@/data/blogs";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { BlogCard } from "@/components/shared/BlogCard";

export const dynamicParams = false;
export function generateStaticParams() {
  return blogCategories.map((c) => ({ category: slugifyCategory(c) }));
}
const find = (slug: string) => blogCategories.find((c) => slugifyCategory(c) === slug);

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const c = find((await params).category);
  if (!c) return {};
  return buildMetadata({ title: `${c} Articles | KK Hospital Blog`, description: `Health articles on ${c.toLowerCase()} from KK Hospital, Peera Garhi, Delhi.`, path: `/blog/category/${slugifyCategory(c)}` });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const c = find((await params).category);
  if (!c) notFound();
  const list = blogs.filter((b) => b.category === c);
  return (
    <>
      <PageHero eyebrow="Blog category" title={c} crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: c }]} />
      <Container className="py-16 lg:py-24">
        <ul className="mb-10 flex flex-wrap gap-2">
          <li><Link href="/blog" className="rounded-full border border-line px-4 py-1.5 text-sm font-medium text-ink-soft hover:border-brand-600">All</Link></li>
          {blogCategories.map((x) => <li key={x}><Link href={`/blog/category/${slugifyCategory(x)}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${x === c ? "bg-brand-700 text-white" : "border border-line text-ink-soft hover:border-brand-600"}`}>{x}</Link></li>)}
        </ul>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{list.map((b) => <BlogCard key={b.slug} blog={b} />)}</div>
      </Container>
    </>
  );
}
