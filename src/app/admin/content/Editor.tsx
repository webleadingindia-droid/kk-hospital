"use client";
import { useState } from "react";
import type { Key } from "@/data/registry";
import { saveContent, upload } from "./actions";

const box = "w-full rounded-lg border border-line bg-white px-3 py-2";
const empty = (v: any): any => Array.isArray(v) ? [] : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, empty(x)])) : typeof v === "boolean" ? false : typeof v === "number" ? 0 : "";

function Field({ name, value, onChange, shape }: { name: string; value: any; onChange: (v: any) => void; shape?: any }) {
  if (Array.isArray(value))
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <details key={i} open={typeof item !== "object"} className="rounded-lg border border-line p-2">
            <summary>{item?.name ?? item?.title ?? item?.question ?? `${name} ${i + 1}`}</summary>
            <Field name={name} value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
            <button type="button" className="mt-2 text-sm text-red-700" onClick={() => confirm("Remove this item?") && onChange(value.filter((_, j) => j !== i))}>Remove</button>
          </details>
        ))}
        <button type="button" className="underline" onClick={() => onChange([...value, shape ? structuredClone(shape) : empty(value[0] ?? "")])}>Add to {name}</button>
      </div>
    );
  if (value && typeof value === "object")
    return <div className="space-y-3">{Object.entries(value).map(([k, v]) => <div key={k}><p className="text-sm font-semibold">{k}</p><Field name={k} value={v} onChange={(x) => onChange({ ...value, [k]: x })} /></div>)}</div>;
  if (typeof value === "boolean") return <input type="checkbox" aria-label={name} checked={value} onChange={(e) => onChange(e.target.checked)} />;
  if (typeof value === "number") return <input type="number" aria-label={name} className={box} value={value} onChange={(e) => onChange(Number(e.target.value))} />;
  const text = value ?? "";
  const isImage = /image|photo|src|logo|hero|about|infrastructure|flagship/i.test(name);
  return (
    <div>
      <textarea aria-label={name} className={box} rows={text.length > 80 ? 4 : 1} value={text} onChange={(e) => onChange(e.target.value)} />
      {isImage && (
        <input type="file" accept="image/*" aria-label={`Upload ${name}`} onChange={async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          if (file.size > 4_000_000) return alert("Image must be under 4 MB.");
          const f = new FormData();
          f.set("file", file);
          const r = await upload(f);
          r.url ? onChange(r.url) : alert(r.error);
        }} />
      )}
    </div>
  );
}

export function Editor({ section, initial, shape }: { section: Key; initial: any; shape?: object }) {
  const [data, setData] = useState(initial);
  const [msg, setMsg] = useState("");
  return (
    <div>
      <Field name={section} value={data} shape={shape} onChange={(v) => { setData(v); setMsg("Unsaved changes"); }} />
      <p className="sticky bottom-0 mt-4 flex items-center gap-3 bg-paper py-3">
        <button className="rounded-lg bg-crimson-600 px-5 py-2 font-semibold text-white" onClick={async () => setMsg(await saveContent(section, data))}>Save changes</button>
        <span role="status">{msg}</span>
      </p>
    </div>
  );
}
