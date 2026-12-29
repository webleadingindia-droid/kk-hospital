import { Packages } from "@/components/shared/Extras";
import { buildMetadata } from "@/lib/seo";
import { loadContent } from "@/lib/content";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({ title: "Packages | KK Hospital", description: "Packages from KK Hospital, Peera Garhi, Delhi.", path: "/packages" });
}
export default async function Page() {
  await loadContent();
  return (<><h1 className="px-5 pt-14 text-center text-4xl font-bold">Packages</h1><Packages /></>);
}
