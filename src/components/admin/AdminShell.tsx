"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Activity, BarChart3, ExternalLink, FileText, HeartPulse, HelpCircle, Image as Img, Images, Inbox, Info, ListChecks, LogOut, MapPin, Menu, Package, Search, Settings, Star, Stethoscope, Video, X } from "lucide-react";
import { logout } from "@/app/admin/actions";

const s = (key: string) => `/admin/content?s=${key}`;
const groups = [
  ["Overview", [["Enquiries", "/admin", Inbox], ["Page visits", "/admin/visits", BarChart3]]],
  ["Website content", [["Doctors", s("doctors"), Stethoscope], ["Specialities", s("specialities"), HeartPulse], ["Speciality details", s("specialityDetails"), ListChecks], ["Treatments", s("treatments"), Activity], ["Health packages", s("packages"), Package], ["Blogs", s("blogs"), FileText], ["FAQs", s("faqs"), HelpCircle], ["Testimonials", s("testimonials"), Star]]],
  ["Media", [["Site images", s("images"), Img], ["Gallery", s("gallery"), Images], ["Videos", s("videos"), Video]]],
  ["Settings", [["Hospital details", s("hospital"), Info], ["Area pages", s("areas"), MapPin], ["SEO", s("seo"), Search], ["Tracking", "/admin/settings", Settings]]],
] as const;
const item = "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium";
const idle = "text-slate-300 hover:bg-white/10 hover:text-white";

export function AdminShell({ logo, title, subtitle, children }: { logo: string | null; title: string; subtitle: string; children: React.ReactNode }) {
  const path = usePathname();
  const section = useSearchParams().get("s");
  const current = path === "/admin/content" ? s(section ?? "doctors") : path;
  const [open, setOpen] = useState(false);
  // Ask before leaving a page that has unsaved edits
  const leave = (e: React.MouseEvent) => {
    if (document.body.dataset.dirty && !confirm("You have unsaved changes. Leave without saving?")) return e.preventDefault();
    setOpen(false);
  };
  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900 lg:pl-64">
      {open && <button type="button" aria-label="Close menu" className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 flex-col bg-slate-900 text-white lg:flex ${open ? "flex" : "hidden"}`}>
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-4">
          {logo && <Image src={logo} alt="" width={120} height={44} className="h-10 w-auto rounded-md bg-white p-1" />}
          <span className="font-bold">KK Hospital</span>
          <button type="button" aria-label="Close menu" className="ml-auto lg:hidden" onClick={() => setOpen(false)}><X aria-hidden /></button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3">
          {groups.map(([name, links]) => (
            <div key={name} className="mb-4">
              <p className="mb-1 px-3 text-xs text-slate-500">{name}</p>
              {links.map(([label, href, Icon]) => (
                <Link key={href} href={href} onClick={leave} aria-current={current === href ? "page" : undefined} className={`${item} ${current === href ? "bg-crimson-600 text-white" : idle}`}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden />{label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <form action={logout} className="border-t border-white/10 p-3"><button onClick={leave} className={`${item} ${idle}`}><LogOut className="h-4 w-4" aria-hidden />Log out</button></form>
      </aside>
      <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
        <button type="button" aria-label="Open menu" aria-expanded={open} className="lg:hidden" onClick={() => setOpen(true)}><Menu aria-hidden /></button>
        <h1 className="min-w-0 truncate !font-sans text-lg font-bold">{title}</h1>
        <a href="/" target="_blank" className="ml-auto flex shrink-0 items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50"><ExternalLink className="h-4 w-4" aria-hidden />View website</a>
      </header>
      <div className="p-4 sm:p-6">
        <p className="mb-4 text-sm text-slate-600">{subtitle}</p>
        {children}
      </div>
    </div>
  );
}
