import "server-only";
import { cache } from "react";
import { apply } from "@/data/registry";
import { supabase } from "./store";

export const loadContent = cache(async () => {
  let saved: Record<string, unknown> = {};
  try {
    const { data, error, status } = await supabase().from("content").select("key,data");
    if (error) {
      console.log("CONTENT ERROR:", status, "|", error.code, "|", error.message, "|", error.details, "|", error.hint);
    } else {
      saved = Object.fromEntries(data.map((r) => [r.key, r.data]));
    }
  } catch (e) {
    console.log("CONTENT CRASH:", e instanceof Error ? e.message : e);
  }
  apply(saved);
  return saved;
});