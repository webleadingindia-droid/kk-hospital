"use client";
import { useState } from "react";
import { Phone, Search } from "lucide-react";
import type { Enquiry } from "@/lib/store";
import { updateStatus } from "@/app/admin/actions";
import { card, input } from "./ui";

const statuses = ["New", "Contacted", "Booked", "Closed"];
const tone: Record<string, string> = { New: "bg-orange-100 text-orange-800", Contacted: "bg-blue-100 text-blue-800", Booked: "bg-green-100 text-green-800", Closed: "bg-gray-200 text-gray-700" };

export function EnquiryList({ list }: { list: Enquiry[] }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const shown = list.filter((e) => (filter === "All" || e.status === filter) && `${e.ref} ${e.name} ${e.phone} ${e.speciality}`.toLowerCase().includes(q.trim().toLowerCase()));
  const count = (s: string) => (s === "All" ? list.length : list.filter((e) => e.status === s).length);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {["All", ...statuses].map((s) => (
          <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}
            className={`${card} p-4 text-left transition first:col-span-2 md:first:col-span-1 ${filter === s ? "border-crimson-600 ring-2 ring-crimson-600/20" : "hover:border-crimson-600/40"}`}>
            <span className="block text-2xl font-bold">{count(s)}</span>
            <span className="text-sm text-ink-soft">{s === "All" ? "All enquiries" : s}</span>
          </button>
        ))}
      </div>
      <label className="relative mt-5 block">
        <span className="sr-only">Search enquiries</span>
        <Search className="pointer-events-none absolute left-3.5 top-1/2 mt-0.5 h-4 w-4 -translate-y-1/2 text-ink-soft" aria-hidden />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, phone, speciality or reference" className={`${input} pl-10`} />
      </label>
      {!shown.length && <p className={`${card} mt-4 p-8 text-center text-sm text-ink-soft`}>{list.length ? "No enquiry matches this search or filter." : "No enquiries yet. Website form submissions will appear here."}</p>}
      <ul className="mt-4 space-y-3">
        {shown.map((e) => (
          <li key={e.ref} className={`${card} grid gap-4 p-4 sm:p-5 md:grid-cols-[1fr_auto]`}>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2">
                <span className="break-words font-semibold">{e.name || "No name"}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone[e.status] ?? ""}`}>{e.status}</span>
              </p>
              <a href={`tel:${e.phone}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson-600"><Phone className="h-3.5 w-3.5" aria-hidden />{e.phone}</a>
              <p className="mt-1 text-sm text-ink-soft">{[e.speciality, e.date && `Preferred date: ${e.date}`].filter(Boolean).join(" · ")}</p>
              {e.message && <p className="mt-2 break-words rounded-lg bg-paper px-3 py-2 text-sm">{e.message}</p>}
              <p className="mt-2 break-all text-xs text-ink-soft">{e.ref} · {new Date(e.at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}</p>
            </div>
            <form action={updateStatus} className="self-start">
              <input type="hidden" name="ref" value={e.ref} />
              <label className="text-xs font-medium text-ink-soft">Status
                <select key={e.status} name="status" defaultValue={e.status} onChange={(ev) => ev.target.form?.requestSubmit()} className={`${input} md:w-40`}>
                  {statuses.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
