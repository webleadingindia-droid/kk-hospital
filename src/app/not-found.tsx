import Link from "next/link";
import { Container } from "@/components/shared/Prose";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal-600">Error 404</p>
      <h1 className="mt-3 text-4xl font-bold text-brand-900">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-xl bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-900">Go to homepage</Link>
        <Link href="/specialities" className="rounded-xl border border-brand-200 px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50">Browse specialities</Link>
      </div>
    </Container>
  );
}
