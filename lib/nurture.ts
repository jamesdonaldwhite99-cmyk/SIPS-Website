/* Server-side calls from this site to the call booker on the QBS service (Render): James's free times and the booking.
 *
 * The same service and the same calendar as the homes site's booking (automations/nurture/booking.js). No key: James,
 * 2 Dec 2026, "no vercel keys ever i just want these things in code". The booking goes to the service's public doors
 * (/nurture/public/slots and /nurture/public/book, automations/nurture/public-booking.js), which check it the way the web
 * forms are checked: this site's origin, the honeypot, every field, and rate limits per visitor, per email and per day.
 * This route passes on the page's origin and the visitor's address so those checks see the real visitor.
 *
 * Service address: in code (the live Render service). QUOTE_SERVICE_URL, where Vercel already has it, still wins, so
 * a test deployment can point somewhere else; nothing needs setting for the form to work. */
export const SERVICE_DEFAULT = "https://accounts-payable-ya88.onrender.com";
const SERVICE = (process.env.QUOTE_SERVICE_URL || SERVICE_DEFAULT).replace(/\/quote\/?$/, "").replace(/\/$/, "");

/** Who sent this request, for the service's checks: the page's origin and the visitor's address. */
export function visitorHeaders(request: Request): Record<string, string> {
  const h = request.headers;
  const origin = h.get("origin") || (() => { try { return new URL(h.get("referer") || "").origin; } catch { return ""; } })();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "";
  return { ...(origin ? { "x-qbs-site-origin": origin } : {}), ...(ip ? { "x-qbs-client-ip": ip } : {}) };
}

export async function booking(path: "/slots" | "/book", init: { method?: string; body?: unknown; timeoutMs?: number; headers?: Record<string, string> } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), init.timeoutMs ?? 20000);
  try {
    const res = await fetch(`${SERVICE}/nurture/public${path}`, {
      method: init.method || "GET",
      headers: {
        ...(init.headers || {}),
        ...(init.body !== undefined ? { "content-type": "application/json" } : {}),
      },
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      signal: ctrl.signal,
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    return { status: res.status, data };
  } catch {
    return { status: 502, data: { ok: false, error: "Booking is unavailable right now. Please call James on 0466 062 906." } };
  } finally {
    clearTimeout(timer);
  }
}
