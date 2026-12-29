"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Settings } from "@/lib/store";

export function Tracking({ s }: { s: Settings }) {
  const path = usePathname();
  const admin = path.startsWith("/admin");
  useEffect(() => {
    if (!admin) fetch("/api/hit", { method: "POST", body: path }).catch(() => {});
  }, [path, admin]);
  useEffect(() => {
    if (admin) return;
    const w = window as any;
    const load = (id: string, src: string) => {
      if (document.getElementById(id)) return false;
      const el = document.createElement("script");
      el.id = id; el.async = true; el.src = src;
      document.head.appendChild(el);
      return true;
    };
    w.dataLayer = w.dataLayer || [];
    if (s.gtm && !document.getElementById("gtm")) {
      w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      load("gtm", `https://www.googletagmanager.com/gtm.js?id=${s.gtm}`);
    }
    const g = s.ga4 || s.ads;
    if (g && load("gtag", `https://www.googletagmanager.com/gtag/js?id=${g}`)) {
      w.gtag = function () { w.dataLayer.push(arguments); };
      w.gtag("js", new Date());
      if (s.ga4) w.gtag("config", s.ga4);
      if (s.ads) w.gtag("config", s.ads);
    }
    if (s.pixel && !w.fbq) {
      const f: any = (w.fbq = function (...a: unknown[]) { f.callMethod ? f.callMethod(...a) : f.queue.push(a); });
      f.queue = []; f.loaded = true; f.version = "2.0"; f.push = f;
      load("fbp", "https://connect.facebook.net/en_US/fbevents.js");
      w.fbq("init", s.pixel);
      w.fbq("track", "PageView");
    }
    const track = (name: string, label: string | undefined, fb: string) => {
      w.dataLayer.push({ event: name });
      w.gtag?.("event", name);
      if (s.ads && label) w.gtag?.("event", "conversion", { send_to: `${s.ads}/${label}` });
      w.fbq?.("track", fb);
    };
    const click = (e: MouseEvent) => {
      const href = (e.target as Element).closest("a")?.href ?? "";
      if (href.startsWith("tel:")) track("call_click", s.callLabel, "Contact");
      else if (href.includes("wa.me") || href.includes("whatsapp.com")) track("whatsapp_click", s.waLabel, "Contact");
    };
    const lead = () => track("form_submit", s.formLabel, "Lead");
    document.addEventListener("click", click);
    window.addEventListener("kk:lead", lead);
    return () => { document.removeEventListener("click", click); window.removeEventListener("kk:lead", lead); };
  }, [s, admin]);
  return null;
}
