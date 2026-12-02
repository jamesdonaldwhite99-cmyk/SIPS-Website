import saved from "@/content/insulspan-prices.json";

/*
 * The cheapest Insulspan attached and flyover kit, at the price the Patio Kits shop charges right now.
 *
 * Each kit's price is read from its own patiokits.com.au product page (the Offer price in its
 * structured data, which is the shop's catalogue price with the shop's sale switch applied), and
 * re-read at most once an hour. So when the shop's sale starts or ends, this page follows on its
 * own. If a page cannot be read, that kit falls back to content/insulspan-prices.json, written from
 * the same catalogue by scripts/sync-insulspan-prices.mjs.
 */

const SHOP = "https://www.patiokits.com.au";
export const REVALIDATE_SECONDS = 3600;

type SavedKit = (typeof saved.attached)[number];
export type KitFrom = { price: number; w: number; d: number; name: string; live: boolean };
export type InsulspanKitPrices = { attached: KitFrom; flyover: KitFrom };

async function livePrice(id: string): Promise<number | null> {
  try {
    const res = await fetch(`${SHOP}/shop/p/${id}`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const html = await res.text();
    const m = html.match(/"offers":\{"@type":"Offer"[^}]*?"price":"(\d+(?:\.\d+)?)"/);
    const n = m ? Number(m[1]) : NaN;
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

async function cheapest(kits: SavedKit[]): Promise<KitFrom> {
  const priced = await Promise.all(
    kits.map(async (k) => {
      const live = await livePrice(k.id);
      return { price: live ?? k.currentIncGst, w: k.w, d: k.d, name: k.name, live: live != null };
    }),
  );
  return priced.reduce((a, b) => (b.price < a.price ? b : a));
}

export async function insulspanKitPrices(): Promise<InsulspanKitPrices> {
  const [attached, flyover] = await Promise.all([cheapest(saved.attached), cheapest(saved.flyover)]);
  return { attached, flyover };
}
