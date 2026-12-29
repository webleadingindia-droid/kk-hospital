import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { button, card, input } from "@/components/admin/ui";
import { images } from "@/data/images";
import { loadContent } from "@/lib/content";
import { getSettings } from "@/lib/store";
import { isAdmin, saveSettings } from "../actions";

export const metadata = { title: "Tracking and verification", robots: { index: false } };
const groups = [
  { title: "Analytics and tags", fields: [["gtm", "Google Tag Manager ID", "GTM-XXXX"], ["ga4", "Google Analytics 4 ID", "G-XXXX"], ["pixel", "Meta Pixel ID", ""], ["ads", "Google Ads ID", "AW-XXXX"]] },
  { title: "Google Ads conversion labels", fields: [["callLabel", "Call", ""], ["waLabel", "WhatsApp", ""], ["formLabel", "Form", ""]] },
  { title: "Site verification", fields: [["gsc", "Search Console verification code", ""], ["fbVerify", "Meta domain verification code", ""]] },
] as const;

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  if (!(await isAdmin())) redirect("/admin");
  await loadContent();
  const [s, q] = await Promise.all([getSettings(), searchParams]);
  return (
    <AdminShell logo={images.logo} title="Tracking and verification" subtitle="Add GA4 and Pixel either here or inside Tag Manager, not both, to avoid double counting.">
      {q.saved && <p role="status" className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">Settings saved.</p>}
      <form action={saveSettings} className="space-y-4">
        {groups.map((g) => (
          <fieldset key={g.title} className={`${card} p-4 sm:p-6`}>
            <legend className="float-left mb-4 w-full font-semibold">{g.title}</legend>
            <div className="clear-both grid gap-4 md:grid-cols-2">
              {g.fields.map(([k, label, hint]) => <label key={k} className="block text-sm font-medium">{label}<input name={k} defaultValue={s[k]} placeholder={hint} className={input} /></label>)}
            </div>
          </fieldset>
        ))}
        <button className={`${button} w-full sm:w-auto`}>Save settings</button>
      </form>
    </AdminShell>
  );
}
