import { Videos } from "@/components/shared/Extras";
import { buildMetadata } from "@/lib/seo";
import { loadContent } from "@/lib/content";

export async function generateMetadata() {
  await loadContent();
  return buildMetadata({ title: "Videos | KK Hospital", description: "Videos from KK Hospital, Peera Garhi, Delhi.", path: "/videos" });
}
export default async function Page() {
  await loadContent();
  return (<><h1 className="px-5 pt-14 text-center text-4xl font-bold">Videos</h1><Videos /></>);
}
