import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SOURCE_COOKIE, SOURCE_COOKIE_DAYS, encodeSource, landingSource } from "./lib/adSource";

// Enforced bot blocking. The worst crawlers ignore robots.txt, so we also return
// 403 for them here. Real browsers, Googlebot, Bingbot and facebookexternalhit
// are unaffected. GPTBot, ClaudeBot and CCBot are allowed (James, 3 Nov 2026:
// AI assistants may read the site), matching robots.ts.
const BLOCKED = /(Bytespider|AhrefsBot|SemrushBot|MJ12bot|DotBot|PetalBot|DataForSeoBot)/i;

export function middleware(req: NextRequest) {
  const ua = req.headers.get("user-agent") || "";
  if (BLOCKED.test(ua)) {
    return new NextResponse("Forbidden", { status: 403 });
  }
  const res = NextResponse.next();
  // An ad or email click: remember it so the enquiry, days later, still says where it came from (lib/adSource).
  const src = landingSource(req.nextUrl.searchParams);
  if (src) {
    res.cookies.set(SOURCE_COOKIE, encodeSource(src), {
      maxAge: SOURCE_COOKIE_DAYS * 86400, path: "/", sameSite: "lax", secure: true, httpOnly: true,
    });
  }
  return res;
}

// Skip /api (lead forms, autoresponder, sales@ flow), Next.js internals and the
// favicon — this guard only screens page and asset requests.
export const config = {
  matcher: ["/((?!api/|_next/|favicon.ico).*)"],
};
