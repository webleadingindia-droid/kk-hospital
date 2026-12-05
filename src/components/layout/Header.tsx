import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { TopBar } from "./TopBar";
import { Logo } from "@/components/shared/Logo";
import { Navigation } from "@/components/navigation/Navigation";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { appointmentLink, resolveHref } from "@/data/navigation";

export function Header() {
  return (
    <>
      <TopBar />
      <header
        className="sticky top-0 z-50 border-b border-line bg-white"
        style={{ ["--header-h" as string]: "4.5rem" }}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />
          <Navigation />
          <div className="flex items-center gap-3">
            <Link
              href={resolveHref(appointmentLink)}
              className="hidden items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-lift sm:inline-flex whitespace-nowrap"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden /> Book Appointment
            </Link>
            <MobileNavigation />
          </div>
        </div>
      </header>
    </>
  );
}
