"use server";
import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/store";
import { sections, type Key } from "@/data/registry";
import { isAdmin } from "../actions";

export async function saveContent(key: Key, data: unknown) {
  if (!(await isAdmin()) || !(key in sections)) return "Please log in again.";
  const { error } = await supabase().from("content").upsert({ key, data });
  revalidatePath("/", "layout");
  return error ? error.message : "Saved.";
}
export async function upload(f: FormData) {
  if (!(await isAdmin())) return { error: "Please log in again." };
  const file = f.get("file") as File;
  if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return { error: "Use a JPG, PNG, WebP or GIF image." };
  const name = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
  const bucket = supabase().storage.from("media");
  const { error } = await bucket.upload(name, file, { contentType: file.type });
  return error ? { error: error.message } : { url: bucket.getPublicUrl(name).data.publicUrl };
}
