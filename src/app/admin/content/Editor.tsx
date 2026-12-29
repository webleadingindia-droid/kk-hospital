"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, Plus, Search, Trash2 } from "lucide-react";
import { button, card, input as box } from "@/components/admin/ui";
import type { Key } from "@/data/registry";
import { saveContent, upload } from "./actions";

const words = (k: string) => k.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());
const empty = (v: any): any => Array.isArray(v) ? [] : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, empty(x)])) : typeof v === "boolean" ? false : typeof v === "number" ? 0 : "";

type Update = (change: (old: any) => any) => void;
const title = (item: any, fallback: string) => item?.name || item?.title || item?.question || item?.area || item?.path || item?.alt || fallback;
const outline = "inline-flex items-center justify-center gap-2 rounded-md border border-dashed border-slate-300 px-4 py-2 text-sm font-semibold text-crimson-600 hover:bg-crimson-50";
const danger = "inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50";
const isLong = (v: any) => (typeof v === "string" && v.length > 70) || (!!v && typeof v === "object");

// Changes are passed as functions, so a slow image upload never overwrites newer typing
function Field({ name, value, update, shape }: { name: string; value: any; update: Update; shape?: any }) {
  const child = (k: string | number): Update => (change) => update((old) => Array.isArray(old) ? old.map((x, j) => (j === k ? change(x) : x)) : { ...old, [k]: change(old[k]) });
  if (Array.isArray(value))
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i} className={`flex items-start gap-2 ${typeof item === "object" ? "rounded-md border border-slate-200 bg-slate-50 p-3" : ""}`}>
            <div className="min-w-0 flex-1"><Field name={name} value={item} update={child(i)} /></div>
            <button type="button" aria-label="Remove" className={danger} onClick={() => confirm("Remove this item?") && update((old) => old.filter((_: any, j: number) => j !== i))}><Trash2 className="h-4 w-4" aria-hidden /></button>
          </div>
        ))}
        <button type="button" className={outline} onClick={() => update((old) => [...old, shape ? structuredClone(shape) : empty(old[0] ?? "")])}><Plus className="h-4 w-4" aria-hidden /> Add to {words(name)}</button>
      </div>
    );
  if (value && typeof value === "object")
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(value).map(([k, v]) => (
          <div key={k} className={`min-w-0 ${isLong(v) ? "md:col-span-2" : ""}`}>
            <p className="text-sm font-semibold text-slate-700">{words(k)}</p>
            <Field name={k} value={v} update={child(k)} />
          </div>
        ))}
      </div>
    );
  if (typeof value === "boolean") return <input type="checkbox" className="mt-2 h-5 w-5 accent-crimson-600" aria-label={words(name)} checked={value} onChange={(e) => { const v = e.target.checked; update(() => v); }} />;
  if (typeof value === "number") return <input type="number" aria-label={words(name)} className={box} value={value} onChange={(e) => { const v = Number(e.target.value); update(() => v); }} />;
  const text = value ?? "";
  const isImage = /image|photo|src|logo|hero|about|infrastructure|flagship/i.test(name);
  const Tag = text.length > 70 || /description|content|answer|quote|bio|intro|text|body/i.test(name) ? "textarea" : "input";
  return (
    <div>
      {isImage && /^(https?:\/\/|\/)/.test(text) && <img src={text} alt="" className="mt-1.5 h-28 max-w-full rounded-md border border-slate-200 object-contain" />}
      <Tag aria-label={words(name)} className={box} rows={Tag === "textarea" ? Math.min(10, Math.max(3, Math.ceil(text.length / 80))) : undefined} value={text} onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { const v = e.target.value; update(() => v); }} />
      {isImage && (
        <input type="file" className="mt-2 block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-crimson-50 file:px-3 file:py-2 file:font-semibold file:text-crimson-700" accept="image/*" aria-label={`Upload ${words(name)}`} onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          if (file.size > 4_000_000) return alert("Image must be under 4 MB.");
          const f = new FormData();
          f.set("file", file);
          const r = await upload(f);
          r.url ? update(() => r.url) : alert(r.error);
        }} />
      )}
    </div>
  );
}

export function Editor({ section, initial, shape }: { section: Key; initial: any; shape?: object }) {
  const [data, setData] = useState(initial);
  const [msg, setMsg] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (!dirty) return;
    document.body.dataset.dirty = "1";
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => { delete document.body.dataset.dirty; removeEventListener("beforeunload", warn); };
  }, [dirty]);

  const update: Update = (change) => { setData(change); setDirty(true); setMsg(""); };
  const isList = Array.isArray(data);
  // Lists (and speciality details) get an item list on the left and the form on the right
  const split = isList || section === "specialityDetails";
  const keys = split ? Object.keys(data) : [];
  const active = picked !== null && keys.includes(picked) ? picked : keys[0];
  const label = (k: string) => title(data[k as any], isList ? `Item ${Number(k) + 1}` : words(k.replace(/-/g, " ")));
  const shown = keys.filter((k) => String(label(k)).toLowerCase().includes(q.trim().toLowerCase()));
  const current: any = split && active !== undefined ? data[active as any] : undefined;

  const add = () => {
    setPicked(String(data.length));
    setQ("");
    update((old) => [...old, shape ? structuredClone(shape) : empty(old[0] ?? "")]);
  };
  const remove = () => {
    if (!confirm(`Remove "${label(active)}"?`)) return;
    setPicked(null);
    update((old) => old.filter((_: any, j: number) => j !== Number(active)));
  };
  const save = async () => {
    setSaving(true);
    const sent = data;
    const result = await saveContent(section, sent);
    setSaving(false);
    setMsg(result);
    if (result === "Saved.") setData((now: any) => { if (now === sent) setDirty(false); return now; });
  };
  const edit = (k: string): Update => (change) => update((old) => Array.isArray(old) ? old.map((x, j) => (j === Number(k) ? change(x) : x)) : { ...old, [k]: change(old[k]) });
  const [detail, setDetail] = useState(false); // phones show the list or the form, not both

  return (
    <div>
      {split ? (
        <div className="grid items-start gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div className={`${card} ${detail ? "hidden lg:block" : ""}`}>
            <div className="space-y-2 border-b border-slate-200 p-3">
              {isList && <button type="button" className={`${button} w-full`} onClick={() => { add(); setDetail(true); }}><Plus className="h-4 w-4" aria-hidden /> Add new</button>}
              <label className="relative block">
                <Search className="absolute left-3 top-1/2 mt-[3px] h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input type="search" aria-label="Search items" placeholder={`Search ${keys.length} items`} className={`${box} pl-9`} value={q} onChange={(e) => setQ(e.target.value)} />
              </label>
            </div>
            <ul className="max-h-[65vh] overflow-y-auto">
              {shown.map((k) => (
                <li key={k}>
                  <button type="button" aria-current={k === active} onClick={() => { setPicked(k); setDetail(true); }} className={`w-full break-words border-l-4 px-3 py-3 text-left text-sm ${k === active ? "border-crimson-600 bg-crimson-50 font-semibold" : "border-transparent hover:bg-slate-50"}`}>{label(k)}</button>
                </li>
              ))}
              {!shown.length && <li className="p-4 text-center text-sm text-slate-500">{keys.length ? "No match." : "Nothing here yet. Press Add new."}</li>}
            </ul>
          </div>
          <div className={`${card} ${detail ? "" : "hidden lg:block"}`}>
            {current === undefined ? <p className="p-8 text-center text-sm text-slate-500">Select or add an item to edit it here.</p> : (
              <>
                <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3">
                  <button type="button" aria-label="Back to list" className="lg:hidden" onClick={() => setDetail(false)}><ArrowLeft className="h-5 w-5" aria-hidden /></button>
                  <h2 className="min-w-0 flex-1 truncate !font-sans font-bold">{label(active)}</h2>
                  {isList && <button type="button" className={danger} onClick={remove}><Trash2 className="h-4 w-4" aria-hidden /> Remove</button>}
                </div>
                <div key={active} className="p-4 sm:p-5"><Field name={section} value={current} update={edit(active)} /></div>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className={`${card} p-4 sm:p-6`}><Field name={section} value={data} shape={shape} update={update} /></div>
      )}
      <div className={`${card} sticky bottom-3 z-10 mt-4 flex items-center justify-between gap-3 p-3`}>
        <span role="status" className="text-sm text-slate-600">{msg || (dirty ? "You have unsaved changes" : "No changes yet")}</span>
        <button type="button" className={button} disabled={!dirty || saving} onClick={save}>{saving ? "Saving…" : "Save changes"}</button>
      </div>
    </div>
  );
}
