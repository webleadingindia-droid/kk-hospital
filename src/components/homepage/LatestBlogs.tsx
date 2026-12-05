import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";
import { BlogCard } from "@/components/shared/BlogCard";

export function LatestBlogs() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="relative isolate overflow-hidden bg-white py-12 lg:py-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 text-brand-600/[0.13] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]" style={{ backgroundImage: "radial-gradient(currentColor 1.2px, transparent 1.2px)", backgroundSize: "24px 24px" }} />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-80 w-80 rounded-full bg-teal-500/20 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-200/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -left-40 top-6 -z-10 h-[26rem] w-[26rem] rounded-full border border-brand-200/70" />
      <div aria-hidden className="pointer-events-none absolute -left-28 top-20 -z-10 h-[18rem] w-[18rem] rounded-full border border-teal-500/25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="blog-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-900 sm:text-5xl lg:text-[3.4rem]">Latest from<br className="hidden sm:block" /> our blog</h2>
          <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-6 py-3 font-semibold text-brand-700 shadow-[0_14px_30px_-16px_rgba(80,20,30,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-16px_rgba(80,20,30,0.45)]">
            View all articles <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">Awareness and prevention guidance from the KK Hospital team.</p>
        <div className="mt-9 grid gap-7 md:grid-cols-3">
          {blogs.slice(0, 3).map((b) => (<BlogCard key={b.slug} blog={b} />))}
        </div>
      </div>
    </section>
  );
}
