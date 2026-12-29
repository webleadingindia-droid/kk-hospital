import "server-only";
import { cache } from "react";
import { apply } from "@/data/registry";
import { supabase } from "./store";

export const loadContent = cache(async () => {
  let saved: Record<string, unknown> = {};
  try {
    const { data, error } = await supabase().from("content").select("key,data");
    if (error) throw error;
    saved = Object.fromEntries(data.map((r) => [r.key, r.data]));
  } catch (e) {
    console.error(e);
  }
  apply(saved);
  return saved;
});
