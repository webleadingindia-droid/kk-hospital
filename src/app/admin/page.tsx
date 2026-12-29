import type { Metadata } from "next";
import Image from "next/image";
import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiryList } from "@/components/admin/EnquiryList";
import { LoginForm } from "@/components/admin/LoginForm";
import { card } from "@/components/admin/ui";
import { images } from "@/data/images";
import { loadContent } from "@/lib/content";
import { getEnquiries } from "@/lib/store";
import { isAdmin } from "./actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function Admin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const q = await searchParams;
  await loadContent();
  if (!(await isAdmin()))
    return (
      <div className="grid min-h-dvh bg-paper text-ink lg:grid-cols-2">
        <div className="bg-grid hidden flex-col justify-center bg-crimson-900 p-12 text-white lg:flex">
          <p className="font-display text-4xl font-bold leading-tight">KK Hospital<br />Admin panel</p>
          <p className="mt-4 max-w-sm text-white/75">Manage appointment enquiries, website content, images and tracking from one place.</p>
        </div>
        <div className="flex items-center justify-center p-4 sm:p-8">
          <div className={`${card} w-full max-w-md p-6 sm:p-8`}>
            {images.logo && <Image src={images.logo} alt="KK Hospital" width={200} height={80} priority className="h-20 w-auto" />}
            <h1 className="mt-4 text-2xl font-bold">Welcome back</h1>
            <p className="mt-1 text-sm text-ink-soft">Log in to the KK Hospital admin panel.</p>
            <LoginForm failed={!!q.error} />
          </div>
        </div>
      </div>
    );
  return (
    <AdminShell logo={images.logo} title="Appointments and enquiries" subtitle="Requests sent from the website forms. Changing a status saves it at once.">
      <EnquiryList list={await getEnquiries()} />
    </AdminShell>
  );
}
