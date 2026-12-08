/**
 * Where a lead came from — so Capsule can say which enquiries an ad paid for.
 *
 * WHY. Meta reports its own "leads" (pixel events), but nothing tied a Capsule contact back to the
 * ad, so cost per booked call or per sale could not be worked out (16 Oct 2026). The ads carry no
 * UTM tags, but every Meta click lands with `fbclid` and every Google ad click with `gclid`.
 *
 * HOW. The middleware sees the landing URL and stores the source in our own cookie, set by the
 * server: Safari deletes cookies set by scripts (Meta's own `_fbc` included) after 7 days, but not
 * these. The lead route reads it when the form is sent. The latest ad click wins.
 *
 * `fbclid` is also added to links in QBS's own Facebook and Instagram posts, so "meta" means "came
 * from a Facebook or Instagram click", nearly all of it the ads.
 */
export const SOURCE_COOKIE = "qb_src";
export const SOURCE_COOKIE_DAYS = 90;

const META = /^(facebook|fb|instagram|ig|meta)$/i;

/** The source a landing URL carries, or null for a visit that came from nowhere in particular. */
export function landingSource(params: URLSearchParams): { source: string; campaign: string | null } | null {
  const utm = (params.get("utm_source") || "").trim().toLowerCase();
  const campaign = params.get("utm_campaign")?.trim().slice(0, 60) || null;
  if (params.has("fbclid") || META.test(utm)) return { source: "meta", campaign };
  if (params.has("gclid") || params.has("gbraid") || params.has("wbraid") || utm === "google") return { source: "google", campaign };
  if (/^[a-z0-9][a-z0-9 _-]{0,29}$/.test(utm)) return { source: utm, campaign };
  return null;
}

export function encodeSource(s: { source: string; campaign: string | null }, today = new Date()): string {
  return encodeURIComponent([s.source, (s.campaign ?? "").replace(/\|/g, " "), today.toISOString().slice(0, 10)].join("|"));
}

/** The source to send with a lead: our cookie first, then Meta's own `_fbc` click cookie. */
export function leadSource(cookieHeader: string | null): { adSource: string; adCampaign: string | null; adClickDate: string | null } | null {
  const jar = new Map(
    (cookieHeader ?? "").split(/;\s*/).filter(Boolean).map((c) => {
      const i = c.indexOf("=");
      return [c.slice(0, i), c.slice(i + 1)] as [string, string];
    }),
  );
  const ours = jar.get(SOURCE_COOKIE);
  if (ours) {
    /* Next's cookies.set encodes the value again, so it arrives as "meta%257C%257C2026-12-08". Decoded only once, the
       source read as "meta%7C%7C..." and the quote service dropped it as not a plain word: from Oct to 8 Dec 2026 only
       14 contacts got "Source: Meta" (from Meta's own _fbc) and none "Source: Google". Decode until the bars show. */
    let raw = ours;
    for (let i = 0; i < 3 && !raw.includes("|") && /%[0-9a-f]{2}/i.test(raw); i++) {
      try { raw = decodeURIComponent(raw); } catch { break; }
    }
    const [source, campaign, date] = raw.split("|");
    if (source) return { adSource: source, adCampaign: campaign || null, adClickDate: date || null };
  }
  if (jar.get("_fbc")) return { adSource: "meta", adCampaign: null, adClickDate: null };
  return null;
}
