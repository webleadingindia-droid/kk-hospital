import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === "/") return NextResponse.next();
  return NextResponse.redirect(new URL("/", req.url));
}

export const config = {
  // _next, api aur static files (images, fonts, css) ko chhod kar baaki sab path
  matcher: ["/((?!_next/|api/|favicon.ico|.*\\..*).*)"],
};