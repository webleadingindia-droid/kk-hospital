import { packages, videos } from "@/data/extra";

export function Packages({ treatment }: { treatment?: string }) {
  const list = packages.filter((p) => !treatment || p.treatmentSlug === treatment);
  if (!list.length) return treatment ? null : <p className="p-10 text-center">Packages will be listed here soon.</p>;
  return (
    <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p, i) => (
        <article key={i} className="rounded-2xl border border-line bg-white p-6">
          <h2 className="text-xl font-bold">{p.name}</h2>
          {p.price && <p className="mt-1 font-semibold text-crimson-600">{p.price}</p>}
          <ul className="mt-3 list-disc space-y-1 pl-5">{p.points.map((x, j) => <li key={j}>{x}</li>)}</ul>
        </article>
      ))}
    </section>
  );
}
export function Videos() {
  const list = videos.map((v) => ({ ...v, id: v.youtubeUrl.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1] })).filter((v) => v.id);
  if (!list.length) return <p className="p-10 text-center">Videos will be added soon.</p>;
  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-2">
      {list.map((v, i) => (
        <figure key={i}>
          <iframe className="aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${v.id}`} title={v.title} loading="lazy" allowFullScreen />
          <figcaption className="mt-2 font-semibold">{v.title} ({v.type})</figcaption>
        </figure>
      ))}
    </section>
  );
}
