"use client";
import { apply } from "@/data/registry";

export function Hydrate({ saved }: { saved: Record<string, unknown> }) {
  apply(saved);
  return null;
}
