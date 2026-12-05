import Image from "next/image";
import Link from "next/link";
import type { Doctor } from "@/types";

function initials(name: string) {
  return name.replace(/^Dr\.?\s*/i, "").split(/[\s.]+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
}

export function DoctorCard({ doctor, link = true }: { doctor: Doctor; link?: boolean }) {
  const body = (
    <article className="h-full overflow-hidden rounded-3xl border border-line bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] bg-gradient-to-br from-brand-100 to-brand-50">
        {doctor.photo ? (
          <Image src={doctor.photo} alt={`Portrait of ${doctor.name}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
        ) : (
          <div className="absolute inset-0 grid place-items-center" role="img" aria-label={`${doctor.name} (photo coming soon)`}>
            <span className="grid h-28 w-28 place-items-center rounded-full bg-brand-600 font-display text-4xl font-bold text-white">{initials(doctor.name)}</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-600">{doctor.speciality}</p>
        <h3 className="mt-1.5 text-xl font-bold text-brand-900">{doctor.name}</h3>
        <p className="text-sm font-medium text-ink-soft">{doctor.role}</p>
        {doctor.qualifications && <p className="mt-2 text-sm text-ink">{doctor.qualifications}</p>}
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{doctor.bio}</p>
      </div>
    </article>
  );
  return link ? <Link href={`/doctors/${doctor.slug}`} className="block h-full">{body}</Link> : body;
}
