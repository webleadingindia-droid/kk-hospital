import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import type { Blog } from "@/types";
import { formatDate } from "@/lib/utils";
import { SafeImage } from "./SafeImage";

export function BlogCard({ blog }: { blog: Blog }) {
  // Blog detail pages are built in Phase 5; until then cards point at the homepage blog section.
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[16/9]">
        <SafeImage src={blog.image} alt="" sizes="(min-width: 768px) 33vw, 100vw" fallback={<Newspaper className="h-12 w-12 text-brand-500/40" aria-hidden />} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-600">
          {blog.category} · <time dateTime={blog.date}>{formatDate(blog.date)}</time>
        </p>
        <h3 className="mt-2.5 text-lg font-bold leading-snug text-brand-900"><Link href={`/blog/${blog.slug}`} className="after:absolute after:inset-0 hover:text-brand-700">{blog.title}</Link></h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{blog.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </article>
  );
}
