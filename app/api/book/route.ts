import { NextResponse } from "next/server";
import { booking, visitorHeaders } from "@/lib/nurture";

/* The booking form's only door to James's calendar (components/BookCall.tsx). Books as "systems"
   (automations/nurture/public-booking.js BRANDS): the texts say Quick Built Systems and the Capsule contact gets no End
   User tag (these are builders and trade). No key (James, 2 Dec 2026: "no vercel keys ever"): the service checks the
   origin, the honeypot, the fields and the rate limits, and this route checks the same first so junk never leaves the site. */
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const slots = await booking("/slots", { headers: visitorHeaders(request) });
  if (slots.status !== 200) return NextResponse.json({ ok: false, error: slots.data.error || "Booking is unavailable right now." }, { status: 502 });
  return NextResponse.json({ ok: true, slots: slots.data.slots || [] });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 }); }
  const str = (v: unknown, max = 200) => String(v ?? "").slice(0, max);
  /* The honeypot (a field people never see): a bot that fills it is told it worked and nothing is booked. */
  if (str(body.website).trim()) return NextResponse.json({ ok: true, when: "" });
  const answers = (body.answers || {}) as Record<string, unknown>;
  const payload = {
    brand: "systems",
    start: str(body.start, 40),
    name: str(body.name, 120),
    email: str(body.email, 200),
    mobile: str(body.mobile, 30),
    answers: {
      project: str(answers.project, 80), size: str(answers.size, 120), timeframe: str(answers.timeframe, 60), notes: str(answers.notes, 1000),
    },
  };
  if (!payload.name.trim() || !payload.email.includes("@") || !payload.mobile.trim() || !payload.start) {
    return NextResponse.json({ ok: false, error: "Please add your name, mobile and email." }, { status: 400 });
  }
  console.log(`[/api/book] ${payload.name} <${payload.email}> ${payload.start}`);
  const r = await booking("/book", { method: "POST", body: payload, timeoutMs: 30000, headers: visitorHeaders(request) });
  return NextResponse.json(r.data, { status: r.status });
}
