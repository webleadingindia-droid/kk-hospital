import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { blogs, getBlog, slugifyCategory } from "@/data/blogs";
import { formatDate } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { BlogCard } from "@/components/shared/BlogCard";
import { AppointmentCTA } from "@/components/shared/AppointmentCTA";

export const dynamicParams = false;
export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBlog((await params).slug);
  if (!b) return {};
  const m = buildMetadata({ title: `${b.title} | KK Hospital Blog`, description: b.excerpt, path: `/blog/${b.slug}` });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: b.date } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBlog((await params).slug);
  if (!b) notFound();
  const more = blogs.filter((x) => x.slug !== b.slug).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "BlogPosting", headline: b.title, datePublished: b.date, description: b.excerpt, publisher: { "@type": "Organization", name: "KK Hospital" } };
  return (
    <>
      <PageHero title={b.title} crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: b.title }]}>
        <p className="text-sm text-brand-100"><Link href={`/blog/category/${slugifyCategory(b.category)}`} className="font-semibold text-teal-500 hover:underline">{b.category}</Link> · <time dateTime={b.date}>{formatDate(b.date)}</time></p>
      </PageHero>
      <Container className="py-14 lg:py-20">
        <article className="mx-auto max-w-3xl space-y-5 text-lg leading-relaxed text-ink-soft">
          {(() => {
            const out: React.ReactNode[] = [];
            let bullets: string[] = [];
            const flush = () => { if (bullets.length) { out.push(<ul key={`u${out.length}`} className="space-y-2 pl-1">{bullets.map((x) => <li key={x} className="flex gap-3"><span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-teal-500" aria-hidden />{x}</li>)}</ul>); bullets = []; } };
            b.body.forEach((line, i) => {
              if (line.startsWith("- ")) { bullets.push(line.slice(2)); return; }
              flush();
              if (line.startsWith("## ")) out.push(<h2 key={i} className="pt-4 text-2xl font-bold text-brand-900">{line.slice(3)}</h2>);
              else out.push(<p key={i}>{line}</p>);
            });
            flush();
            return out;
          })()}
          <p className="rounded-2xl bg-sand p-5 text-sm">This article is general health information and not personal medical advice. If you have symptoms, please consult a doctor.</p>
        </article>
        <div className="mx-auto mt-16 max-w-5xl"><AppointmentCTA title="Worried about a symptom?" text="Do not wait. Speak to a doctor at KK Hospital." /></div>
        <section className="mt-20" aria-labelledby="more-h">
          <h2 id="more-h" className="text-2xl font-bold text-brand-900">More articles</h2>
          <div className="mt-6 grid gap-7 md:grid-cols-3">{more.map((x) => <BlogCard key={x.slug} blog={x} />)}</div>
        </section>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
