import { addEnquiry } from "@/lib/store";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const get = (k: string) => String(b?.[k] ?? "").trim().slice(0, 500);
  if (get("phone").replace(/\D/g, "").length < 10) return Response.json({ error: "Invalid phone" }, { status: 400 });
  const ref = `KK-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4)}`;
  await addEnquiry({ ref, at: new Date().toISOString(), name: get("name"), phone: get("phone"), speciality: get("speciality"), date: get("date"), message: get("message"), status: "New" });
  return Response.json({ ref });
}
