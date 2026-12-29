"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BarChart3, ExternalLink, FileText, HeartPulse, Image as Img, Inbox, Info, LayoutDashboard, LogOut, MapPin, Menu, Package, Search, Star, Stethoscope, Video, HelpCircle, Settings, X, ListChecks, Activity, Images } from "lucide-react";
import { logout } from "./actions";

const page = (s: string) => `/admin/content?s=${s}`;
const groups = [
  ["", [["Dashboard", "/admin", LayoutDashboard], ["Enquiries", "/admin?tab=leads", Inbox]]],
  ["Content", [["Doctors", page("doctors"), Stethoscope], ["Specialities", page("specialities"), HeartPulse], ["Speciality details", page("specialityDetails"), ListChecks], ["Treatments", page("treatments"), Activity], ["Health packages", page("packages"), Package], ["Blog posts", page("blogs"), FileText], ["FAQs", page("faqs"), HelpCircle], ["Testimonials", page("testimonials"), Star]]],
  ["Media", [["Website images", page("images"), Img], ["Gallery", page("gallery"), Images], ["Videos", page("videos"), Video]]],
  ["Site", [["Hospital details", page("hospital"), Info], ["Area pages", page("areas"), MapPin], ["SEO", page("seo"), Search], ["Analytics and pixels", "/admin?tab=settings", BarChart3]]],
] as const;

export function Sidebar({ newLeads }: { newLeads: number }) {
  const q = useSearchParams().toString();
  const current = usePathname() + (q ? `?${q.replace("&saved=1", "")}` : "");
  const [open, setOpen] = useState(false);
  const leave = (e: React.MouseEvent) => {
    if (document.body.dataset.dirty && !confirm("You have unsaved changes. Leave this page?")) return e.preventDefault();
    delete document.body.dataset.dirty;
    setOpen(false);
  };
  const row = "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium";
  return (
    <aside className="bg-brand-900 text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-4">
        <p className="font-display text-xl">KK Hospital admin</p>
        <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      <nav className={`${open ? "block" : "hidden"} px-3 pb-6 lg:block`}>
        {groups.map(([title, items]) => (
          <div key={title} className="mb-4">
            {title && <p className="mb-1 px-3 text-xs text-white/50">{title}</p>}
            {items.map(([label, href, Icon]) => (
              <Link key={href} href={href} onClick={leave} className={`${row} ${current === href ? "bg-teal-600" : "text-white/80 hover:bg-white/10"}`}>
                <Icon className="h-4 w-4" aria-hidden />{label}
                {label === "Enquiries" && newLeads > 0 && <span className="ml-auto rounded-full bg-crimson-600 px-2 text-xs">{newLeads}</span>}
              </Link>
            ))}
          </div>
        ))}
        <a href="/" target="_blank" className={`${row} border-t border-white/10 text-white/80`}><ExternalLink className="h-4 w-4" aria-hidden />View website</a>
        <form action={logout}><button className={`${row} w-full text-white/80`}><LogOut className="h-4 w-4" aria-hidden />Log out</button></form>
      </nav>
    </aside>
  );
}
