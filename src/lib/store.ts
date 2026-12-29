import "server-only";
import { createClient } from "@supabase/supabase-js";

export function supabase() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Supabase is not configured");
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
export type Settings = Partial<Record<"gtm" | "ga4" | "pixel" | "ads" | "callLabel" | "waLabel" | "formLabel" | "gsc" | "fbVerify", string>>;
export type Enquiry = { ref: string; at: string; name: string; phone: string; speciality: string; date: string; message: string; status: string };

function check<T>({ data, error }: { data: T; error: { message: string } | null }) {
  if (error) throw new Error(error.message);
  return data;
}
// The public site must still load if the database is unreachable
export async function getSettings(): Promise<Settings> {
  try {
    return check(await supabase().from("settings").select("data").maybeSingle())?.data ?? {};
  } catch (e) {
    console.error(e);
    return {};
  }
}
export async function saveSettingsRow(data: Settings) {
  check(await supabase().from("settings").upsert({ id: 1, data }));
}
export async function addEnquiry(e: Enquiry) {
  check(await supabase().from("enquiries").insert(e));
}
export async function getEnquiries(): Promise<Enquiry[]> {
  return check(await supabase().from("enquiries").select("*").order("at", { ascending: false }).limit(500)) ?? [];
}
export async function setStatus(ref: string, status: string) {
  check(await supabase().from("enquiries").update({ status }).eq("ref", ref));
}
