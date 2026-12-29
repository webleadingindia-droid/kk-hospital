import type { Metadata } from "next";
import { getEnquiries, getSettings, supabase } from "@/lib/store";
import { isAdmin, login, logout, saveSettings, updateStatus } from "./actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
const input = "mt-1 w-full rounded-lg border border-line bg-white px-3 py-2";
const button = "rounded-lg bg-crimson-600 px-4 py-2 font-semibold text-white";
const fields = [
  ["gtm", "Google Tag Manager ID (GTM-XXXX)"], ["ga4", "Google Analytics 4 ID (G-XXXX)"],
  ["pixel", "Meta Pixel ID"], ["ads", "Google Ads ID (AW-XXXX)"],
  ["callLabel", "Ads conversion label: call"], ["waLabel", "Ads conversion label: WhatsApp"],
  ["formLabel", "Ads conversion label: form"], ["gsc", "Search Console verification code"],
  ["fbVerify", "Meta domain verification code"],
] as const;

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const q = await searchParams;
  const shell = "fixed inset-0 z-[200] overflow-auto bg-paper p-5 text-ink";
  if (!(await isAdmin()))
    return (
      <div className={shell}>
        <form action={login} className="mx-auto mt-24 max-w-sm">
          <h1 className="text-2xl font-bold">KK Hospital admin</h1>
          <label className="mt-4 block">Email<input type="email" name="email" required className={input} /></label>
          <label className="mt-4 block">Password<input type="password" name="password" required className={input} /></label>
          {q.error && <p role="alert" className="mt-2 text-red-700">Login failed. Check your email and password.</p>}
          <button className={`${button} mt-4`}>Log in</button>
        </form>
      </div>
    );
  const [s, list] = await Promise.all([getSettings(), getEnquiries()]);
  const { data: views } = await supabase().from("page_views").select("*").order("views", { ascending: false }).limit(30);
  return (
    <div className={shell}>
      <div className="mx-auto max-w-5xl">
        <header className="flex justify-between"><h1 className="text-2xl font-bold">KK Hospital admin</h1><form action={logout}><button>Log out</button></form></header>
        <p className="mt-4"><a href="/admin/content" className="font-bold underline">Edit website content, images, gallery, videos, packages, area pages and SEO</a></p>
        <h2 className="mt-8 text-xl font-bold">Appointments and enquiries ({list.length})</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr>{["Reference", "Received", "Name", "Phone", "Speciality", "Date", "Message", "Status"].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
            <tbody>
              {list.map((e) => (
                <tr key={e.ref} className="border-t border-line">
                  {[e.ref, new Date(e.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }), e.name, e.phone, e.speciality, e.date, e.message].map((v, i) => <td key={i} className="p-2">{v}</td>)}
                  <td className="p-2">
                    <form action={updateStatus} className="flex gap-1">
                      <input type="hidden" name="ref" value={e.ref} />
                      <select key={e.status} name="status" defaultValue={e.status}>{["New", "Contacted", "Booked", "Closed"].map((o) => <option key={o}>{o}</option>)}</select>
                      <button className="underline">Save</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!list.length && <p className="p-2">No enquiries yet. Website form submissions will appear here.</p>}
        </div>
        <h2 className="mt-10 text-xl font-bold">Page visits</h2>
        <ul className="text-sm">{(views ?? []).map((v) => <li key={v.path}>{v.path}: {v.views}</li>)}</ul>
        <h2 className="mt-10 text-xl font-bold">Tracking and verification</h2>
        <p className="text-sm">Add GA4 and Pixel either here or inside Tag Manager, not both, to avoid double counting.</p>
        {q.saved && <p role="status" className="mt-2 text-green-700">Settings saved.</p>}
        <form action={saveSettings} className="mt-3 grid gap-4 sm:grid-cols-2">
          {fields.map(([k, label]) => <label key={k} className="text-sm">{label}<input name={k} defaultValue={s[k]} className={input} /></label>)}
          <div className="sm:col-span-2"><button className={button}>Save settings</button></div>
        </form>
      </div>
    </div>
  );
}
