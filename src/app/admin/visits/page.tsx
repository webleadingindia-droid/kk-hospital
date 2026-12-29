import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { card } from "@/components/admin/ui";
import { images } from "@/data/images";
import { loadContent } from "@/lib/content";
import { supabase } from "@/lib/store";
import { isAdmin } from "../actions";

export const metadata = { title: "Page visits", robots: { index: false } };

export default async function Visits() {
  if (!(await isAdmin())) redirect("/admin");
  await loadContent();
  const { data } = await supabase().from("page_views").select("*").order("views", { ascending: false }).limit(30);
  const views = data ?? [];
  const max = Math.max(1, ...views.map((v) => v.views));
  return (
    <AdminShell logo={images.logo} title="Page visits" subtitle="Top 30 pages by number of visits.">
      <ul className={`${card} divide-y divide-line`}>
        {views.map((v) => (
          <li key={v.path} className="px-4 py-3 sm:px-5">
            <p className="flex justify-between gap-4 text-sm"><span className="min-w-0 break-all">{v.path}</span><strong>{v.views}</strong></p>
            <div className="mt-2 h-1.5 rounded-full bg-paper"><div className="h-full rounded-full bg-teal-600" style={{ width: `${(v.views / max) * 100}%` }} /></div>
          </li>
        ))}
        {!views.length && <li className="p-8 text-center text-sm text-ink-soft">No visits recorded yet.</li>}
      </ul>
    </AdminShell>
  );
}
