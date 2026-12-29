"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { hospital } from "@/data/hospital";
import { specialities } from "@/data/specialities";
import { whatsappUrl } from "@/lib/utils";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30";

/**
 * No backend: the form composes a WhatsApp message to the hospital's appointment number.
 */
export function AppointmentForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter your name and a valid 10-digit phone number.");
      return;
    }
    setError("");
    const lines = [
      "Hello KK Hospital, I would like to request an appointment.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      f.get("speciality") ? `Speciality: ${f.get("speciality")}` : "",
      f.get("date") ? `Preferred date: ${f.get("date")}` : "",
      String(f.get("message") ?? "").trim() ? `Note: ${String(f.get("message")).trim()}` : "",
    ].filter(Boolean);
    fetch("/api/enquiry", { method: "POST", keepalive: true, body: JSON.stringify(Object.fromEntries(f)) }).catch(() => {});
    window.dispatchEvent(new Event("kk:lead"));
    window.open(whatsappUrl(hospital.whatsapp.number, lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8">
      <h3 className="text-2xl font-bold text-brand-900">Request an appointment</h3>
      <p className="mt-1 text-sm text-ink-soft">Send your details on WhatsApp and our team will confirm your slot.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">Full name
          <input name="name" autoComplete="name" required className={field} placeholder="Your name" />
        </label>
        <label className="text-sm font-medium">Phone number
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={field} placeholder="10-digit mobile number" />
        </label>
        <label className="text-sm font-medium">Speciality
          <select name="speciality" defaultValue="" className={field}>
            <option value="">Not sure / General</option>
            {specialities.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium">Preferred date
          <input name="date" type="date" className={field} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">Message (optional)
          <textarea name="message" rows={3} className={field} placeholder="Briefly describe your concern" />
        </label>
      </div>
      {error && <p role="alert" className="mt-4 text-sm font-medium text-red-700">{error}</p>}
      <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3.5 font-semibold text-white transition hover:bg-teal-700">
        <MessageCircle className="h-5 w-5" aria-hidden /> Send on WhatsApp
      </button>
      <p className="mt-3 text-xs text-ink-soft">In an emergency, do not wait for a reply. Call {hospital.phones[0].display} or visit the hospital directly.</p>
    </form>
  );
}
