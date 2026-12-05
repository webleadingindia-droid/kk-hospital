import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { hospital } from "@/data/hospital";
import { specialities } from "@/data/specialities";
import { footerLinks, resolveHref } from "@/data/navigation";

const colTitle = "mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-teal-500";
const link = "text-[0.95rem] text-brand-100 transition hover:text-white";

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-brand-200">{hospital.description}</p>
          <ul className="mt-6 flex gap-3">
            {hospital.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 px-3.5 py-2 text-sm font-medium text-white transition hover:border-teal-500 hover:bg-white/5"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
          <div>
            <h2 className={colTitle}>Hospital</h2>
            <ul className="space-y-2.5">
              {footerLinks.hospital.map((l) => (
                <li key={l.label}><Link href={resolveHref(l)} className={link}>{l.label}</Link></li>
              ))}
            </ul>
            <h2 className={`${colTitle} mt-8`}>Patients</h2>
            <ul className="space-y-2.5">
              {footerLinks.patients.map((l) => (
                <li key={l.label}><Link href={resolveHref(l)} className={link}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <h2 className={colTitle}>Specialities</h2>
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {specialities.map((s) => (
                <li key={s.slug}><Link href={`/specialities/${s.slug}`} className={link}>{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={colTitle}>Contact</h2>
            <ul className="space-y-3.5 text-[0.95rem]">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-500" aria-hidden />{hospital.address.full}</li>
              {hospital.phones.map((p) => (
                <li key={p.tel} className="flex gap-2.5">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-500" aria-hidden />
                  <a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a>
                </li>
              ))}
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-500" aria-hidden />
                <a href={`mailto:${hospital.emails[0]}`} className="break-all hover:text-white">{hospital.emails[0]}</a>
              </li>
              <li className="flex gap-2.5"><Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-500" aria-hidden />{hospital.hours}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-brand-200 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {hospital.name}. All rights reserved.</p>
          <p>For medical emergencies, call {hospital.phones[0].display} or visit us any time.</p>
        </div>
      </div>
    </footer>
  );
}
