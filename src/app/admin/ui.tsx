import { getEnquiries } from "@/lib/store";
import { Sidebar } from "./Sidebar";

export const input = "mt-1.5 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-base text-ink";
export const button = "rounded-lg bg-crimson-600 px-5 py-2.5 font-semibold text-white hover:bg-crimson-700";
export const card = "rounded-xl border border-line bg-white p-4 sm:p-6";

export async function Shell({ title, children }: { title: string; children: React.ReactNode }) {
  const newLeads = (await getEnquiries()).filter((e) => e.status === "New").length;
  return (
    <div className="min-h-screen bg-paper text-ink lg:flex">
      <Sidebar newLeads={newLeads} />
      <div className="min-w-0 flex-1 p-4 sm:p-8">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-5 text-2xl font-bold">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
