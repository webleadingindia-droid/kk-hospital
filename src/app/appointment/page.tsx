import { loadContent } from "@/lib/content";
import {
  CheckCircle2,
  Clock,
  Headphones,
  MessageCircle,
  Phone,
  ShieldCheck,
  CalendarCheck,
  Stethoscope,
  FileText,
  UserCheck,
  ChevronDown,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { hospital } from "@/data/hospital";
import { specialities } from "@/data/specialities";
import { whatsappUrl } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Prose";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { SectionHeading } from "@/components/shared/SectionHeading";
import Link from "next/link";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({
  title: "Book an Appointment | KK Hospital, Peera Garhi, Delhi",
  description:
    "Request a consultation at KK Hospital, Peera Garhi, Delhi NCR. Send your details on WhatsApp or call us. Open 24 hours.",
  path: "/appointment",
});
}

// NEW: Benefits Data
const benefits = [
  { icon: CalendarCheck, title: "Skip the queue", desc: "Book your slot in advance and avoid long waiting times at the OPD." },
  { icon: Clock, title: "Save time", desc: "Fill the form in under 2 minutes. We'll confirm your slot on WhatsApp." },
  { icon: UserCheck, title: "Right specialist", desc: "Choose the department you need and we will connect you to the right doctor." },
  { icon: ShieldCheck, title: "Secure & private", desc: "Your details are not stored on our servers. Sent directly via WhatsApp." },
];

const faqs = [
  { q: "Is my appointment confirmed immediately?", a: "No. Once you submit the form, it opens WhatsApp with your details pre-filled. You send the message, and our team will reply to confirm your exact time slot based on doctor availability." },
  { q: "What if I need to reschedule?", a: "You can simply reply to the same WhatsApp message or call our front desk. We will be happy to find a new slot for you." },
  { q: "Do I need to bring past medical records?", a: "Yes, please bring any previous prescriptions, reports, or scans to help the doctor understand your history better." },
  { q: "Are walk-ins allowed?", a: "Yes, the hospital is open 24/7. However, booking an appointment online helps you skip the wait, especially for OPD consultations." },
];

export default async function AppointmentPage() {
  await loadContent();
  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title="Request a consultation"
        intro="Tell us what you need and our team will confirm your appointment."
        crumbs={[{ label: "Home", href: "/" }, { label: "Book Appointment" }]}
      />

      <Container className="py-12 lg:py-20">
        
        {/* =============================================
            SECTION 1: THE MAIN SPLIT FORM
        ============================================= */}
        <div className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-lift lg:grid-cols-12 lg:items-stretch">
          
          {/* LEFT SIDE (Desktop): Premium Dark Panel */}
          <div className="relative bg-brand-900 p-8 text-white sm:p-10 lg:col-span-5 lg:flex lg:flex-col lg:justify-between xl:col-span-5">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-800 via-brand-900 to-brand-950 opacity-90" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-100">
                <Headphones className="h-4 w-4" /> 24/7 Support
              </div>
              <h2 className="mt-6 text-3xl font-bold leading-tight text-white">
                We're here to help you <span className="text-teal-400">get better</span>, faster.
              </h2>
              <p className="mt-4 text-brand-100">
                Skip the form if you prefer speaking directly. Our front desk is always available for immediate assistance.
              </p>

              <div className="mt-10 space-y-4">
                {hospital.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="group flex items-center justify-between rounded-2xl bg-white/5 px-5 py-4 transition hover:bg-white/10 border border-white/10"
                  >
                    <span className="flex items-center gap-3 font-semibold text-lg">
                      <Phone className="h-5 w-5 text-teal-400" aria-hidden />
                      {p.display}
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wider text-brand-200 group-hover:text-white">
                      {p.label}
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href={whatsappUrl(hospital.whatsapp.number, "Hello KK Hospital, I would like to book an appointment.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 font-bold text-white transition hover:bg-[#20bd5a] hover:shadow-lg hover:shadow-[#25D366]/30"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-12 hidden rounded-2xl border border-white/10 bg-white/5 p-5 lg:block">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden />
                <p className="text-sm text-brand-100">
                  <strong className="text-white">{hospital.hours}.</strong> Doctor timings vary, so we confirm your slot after you send the request.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (Mobile & Desktop): Form Panel */}
          <div className="relative p-6 sm:p-10 lg:col-span-7 xl:col-span-7">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-brand-900">Book your visit</h2>
              <p className="mt-2 text-ink-soft">
                Please provide your details below. We will redirect you to WhatsApp to confirm.
              </p>
            </div>
            
            <AppointmentForm />

            <div className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-sand px-4 py-3 text-sm text-ink-soft">
              <ShieldCheck className="h-5 w-5 text-brand-600" aria-hidden />
              This form doesn't store your data. It simply opens WhatsApp.
            </div>
          </div>
        </div>

        {/* =============================================
            SECTION 2: WHY BOOK ONLINE (Benefits)
        ============================================= */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Why Book Online"
            title="A faster way to see your doctor"
            align="center"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center rounded-2xl border border-line bg-white p-6 text-center shadow-card transition hover:-translate-y-1 hover:border-brand-200">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand-600">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-bold text-brand-900">{title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* =============================================
            SECTION 3: EXPLORE DEPARTMENTS
        ============================================= */}
        <div className="mt-20 rounded-3xl bg-sand px-6 py-12 sm:px-10 lg:px-16">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-sm">
              <Stethoscope className="h-3.5 w-3.5" /> Specialities
            </span>
            <h2 className="mt-4 text-3xl font-bold text-brand-900">Not sure which doctor to see?</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Explore our departments to understand what conditions they treat. You can then book directly from their page.
            </p>
          </div>
          
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specialities.slice(0, 6).map((spec) => (
              <Link
                key={spec.slug}
                href={`/specialities/${spec.slug}`}
                className="group flex items-center justify-between rounded-xl border border-line bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
              >
                <span className="font-semibold text-brand-900">{spec.name}</span>
                <ChevronDown className="h-4 w-4 -rotate-90 text-brand-400 transition group-hover:text-brand-700" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/specialities" className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-sm transition hover:bg-brand-50">
              View All 13 Specialities
            </Link>
          </div>
        </div>

        {/* =============================================
            SECTION 4: FAQ
        ============================================= */}
        <div className="mt-20 max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            align="center"
          />
          <div className="mt-10 space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group rounded-2xl border border-line bg-white p-6 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-brand-900">
                  {faq.q}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-brand-600 transition group-open:-rotate-180">
                    <ChevronDown className="h-5 w-5" aria-hidden />
                  </span>
                </summary>
                <p className="mt-4 text-ink-soft leading-relaxed border-t border-line pt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

      </Container>
    </>
  );
}