import InsulspanPage from "./InsulspanPage";
import { insulspanKitPrices } from "@/lib/insulspanKitPrices";

/* Re-read the kit prices from the Patio Kits shop at most once an hour, so the page follows its sale. */
export const revalidate = 3600;

export default async function Page() {
  const kitPrices = await insulspanKitPrices();
  return <InsulspanPage kitPrices={kitPrices} />;
}
