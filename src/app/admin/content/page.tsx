import Link from "next/link";
import { redirect } from "next/navigation";
import { blank, sections, type Key } from "@/data/registry";
import { loadContent } from "@/lib/content";
import { isAdmin } from "../actions";
import { Editor } from "./Editor";

export const metadata = { title: "Edit content", robots: { index: false } };

export default async function Content({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  if (!(await isAdmin())) redirect("/admin");
  const q = (await searchParams).s as Key;
  const key: Key = Object.hasOwn(sections, q) ? q : "doctors";
  await loadContent();
  return (
    <div className="fixed inset-0 z-[200] overflow-auto bg-paper p-5 text-ink">
      <div className="mx-auto max-w-4xl">
        <nav className="flex flex-wrap gap-3"><Link href="/admin">Enquiries and settings</Link>{Object.keys(sections).map((k) => <Link key={k} href={`?s=${k}`} className={k === key ? "font-bold underline" : ""}>{k}</Link>)}</nav>
        <h1 className="my-5 text-2xl font-bold">{key}</h1>
        <Editor key={key} section={key} initial={JSON.parse(JSON.stringify(sections[key]))} shape={blank[key]} />
      </div>
    </div>
  );
}
