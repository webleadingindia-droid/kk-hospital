"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { hospital } from "@/data/hospital";
import { specialities } from "@/data/specialities";
import { whatsappUrl } from "@/lib/utils";

const field =
  "w-full rounded-full border border-line bg-paper px-5 py-3.5 text-[0.95rem] text-ink placeholder:text-ink-soft/70 focus:border-saffron-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-saffron-500/30";

/** Compact call-back request under the hero. Opens WhatsApp with the details filled in. */
export function QuickBook() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone") ?? "").trim();
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    const speciality = String(f.get("speciality") ?? "");
    const lines = [
      "Hello KK Hospital, please call me back to book an appointment.",
      `Phone: ${phone}`,
      speciality ? `Speciality: ${speciality}` : "",
    ].filter(Boolean);
    fetch("/api/enquiry", { method: "POST", keepalive: true, body: JSON.stringify(Object.fromEntries(f)) }).catch(() => {});
    window.dispatchEvent(new Event("kk:lead"));
    window.open(whatsappUrl(hospital.whatsapp.number, lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Request a call back"
      className="rise grid gap-4 rounded-[1.75rem] border border-line bg-white p-5 shadow-soft sm:p-6 lg:grid-cols-[1fr_1.25fr_1.25fr_auto] lg:items-center lg:gap-5 lg:rounded-full lg:py-4 lg:pl-9 lg:pr-4"
      style={{ ["--i" as string]: 6 }}
    >
      <div>
        <p className="font-display text-2xl leading-tight text-crimson-900">Need an appointment?</p>
        <p className="mt-0.5 text-sm text-ink-soft">We confirm your slot on WhatsApp.</p>
      </div>
      <label>
        <span className="sr-only">Speciality</span>
        <select name="speciality" defaultValue="" className={field}>
          <option value="">Not sure / General</option>
          {specialities.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Mobile number</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Your mobile number" className={field} />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-crimson-600 px-7 py-3.5 font-semibold text-white transition hover:bg-crimson-700"
      >
        Request call back <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
      {error && <p role="alert" className="text-sm font-medium text-crimson-700 lg:col-span-4 lg:pl-1">{error}</p>}
    </form>
  );
}
