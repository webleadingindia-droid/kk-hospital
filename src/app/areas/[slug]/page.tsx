import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { areas } from "@/data/extra";
import { hospital } from "@/data/hospital";
import { buildMetadata } from "@/lib/seo";
import { loadContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
async function find({ params }: Props) {
  const { slug } = await params;
  await loadContent();
  return areas.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await find(props);
  return buildMetadata({ title: a.title, description: a.description, path: `/areas/${a.slug}` });
}
export default async function AreaPage(props: Props) {
  const a = await find(props);
  return (
    <article className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="text-4xl font-bold">{a.title}</h1>
      <p className="mt-2">{[a.area, a.city, a.district, a.state].filter(Boolean).join(", ")}</p>
      {a.image && <div className="relative mt-6 aspect-video"><Image src={a.image} alt={a.title} fill className="rounded-2xl object-cover" /></div>}
      <div className="mt-6 whitespace-pre-line leading-relaxed">{a.content}</div>
      <p className="mt-8 flex gap-4 font-semibold"><a href={`tel:${hospital.phones[0].tel}`}>Call {hospital.phones[0].display}</a><Link href="/appointment">Book appointment</Link></p>
    </article>
  );
}
