// Downloads every remote image referenced in src/ into public/images/ and rewrites the references to local paths.
// Usage (needs internet): node scripts/localize-images.mjs
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const HOST = process.env.IMG_HOST ?? "https://plain-apac-prod-public.komododecks.com/";
const targets = {
  "202612/04/xCPqHewDOPCdDYItlbYs": "homepage/hero-main",
  "202612/04/HbVZimYCx8urHKoeHT0d": "homepage/about-hospital",
  "202612/05/IUNKMgwsFKhd4nkbayMD": "homepage/flagship-cancer-centre",
  "202612/05/akLEu5qNmplf9STbufT7": "infrastructure/hospital-facilities",
  "202612/05/7Otbai5cXgWeMcoiib4x": "doctors/dr-ak-singh",
  "202612/05/pr4clDKcTXQrbEsfechB": "doctors/dr-renu-singh",
  "202612/05/DDEICFZAC3WzY70kXit4": "gallery/blog-head-neck-cancer-symptoms",
  "202612/05/EQdCdUKexYbxplBlAaSL": "gallery/blog-mouth-ulcers",
  "202612/05/rG8qCW6XVKvlvAEm9DfK": "gallery/blog-oral-cancer-prevention",
};

const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) && files.push(p); } })("src");

let sources = files.map((f) => [f, readFileSync(f, "utf8")]);
for (const [id, name] of Object.entries(targets)) {
  const re = new RegExp(HOST.replace(/[.]/g, "\\.") + id + "/image\\.(\\w+)");
  const hit = sources.find(([, t]) => re.test(t));
  if (!hit) { console.log("skip (not referenced):", id); continue; }
  const url = hit[1].match(re)[0];
  const res = await fetch(url);
  if (!res.ok) { console.error("FAILED", res.status, url); continue; }
  const local = `/images/${name}${extname(url)}`;
  mkdirSync(join("public", "images", name.split("/")[0]), { recursive: true });
  writeFileSync(join("public", local), Buffer.from(await res.arrayBuffer()));
  sources = sources.map(([f, t]) => [f, t.split(url).join(local)]);
  console.log("saved", local);
}
for (const [f, t] of sources) writeFileSync(f, t);
console.log("Done. You can now remove `remotePatterns` from next.config.ts.");
