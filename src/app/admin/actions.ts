"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { saveSettingsRow, setStatus, supabase } from "@/lib/store";

// Only these Supabase users may open the admin panel
const allowed = (email?: string) => !!email && (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((e) => e.trim()).includes(email.toLowerCase());

export async function isAdmin() {
  const token = (await cookies()).get("admin")?.value;
  if (!token) return false;
  const { data } = await supabase().auth.getUser(token);
  return allowed(data.user?.email);
}
export async function login(f: FormData) {
  const { data } = await supabase().auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
  if (!data.session || !allowed(data.user?.email)) redirect("/admin?error=1");
  (await cookies()).set("admin", data.session.access_token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: data.session.expires_in });
  redirect("/admin");
}
export async function logout() {
  (await cookies()).delete("admin");
  redirect("/admin");
}
export async function saveSettings(f: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  const clean: Record<string, string> = {};
  for (const [k, v] of f) if (!k.startsWith("$")) clean[k] = String(v).trim().replace(/[^\w-]/g, "");
  await saveSettingsRow(clean);
  revalidatePath("/", "layout");
  redirect("/admin?saved=1");
}
export async function updateStatus(f: FormData) {
  if (!(await isAdmin())) redirect("/admin");
  await setStatus(String(f.get("ref")), String(f.get("status")));
  revalidatePath("/admin");
}
