import { supabase } from "@/lib/store";

export async function POST(req: Request) {
  const path = (await req.text()).slice(0, 200);
  if (path.startsWith("/") && !path.startsWith("/admin")) await supabase().rpc("hit", { p: path });
  return new Response(null, { status: 204 });
}
