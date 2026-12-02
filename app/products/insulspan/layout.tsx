import JsonLd from "@/components/JsonLd";
import data from "@/content/insulspan.json";
import prices from "@/content/insulspan-prices.json";
import { ORGANIZATION_ID, SITE_URL, absoluteUrl, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("insulspan", "/products/insulspan");

/* The offer is the panel "from" price the page shows (content/insulspan-prices.json, synced from our
   price list by scripts/sync-insulspan-prices.mjs), per linear metre inc GST. No ratings: none are
   collected here. */
const ts = data.technicalSpecs;
const PAGE_URL = absoluteUrl("/products/insulspan");
const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${SITE_URL}/products/insulspan#product`,
  name: "Insulspan Insulated Roof Panel",
  url: absoluteUrl("/products/insulspan"),
  brand: { "@type": "Brand", name: "Insulspan" },
  manufacturer: { "@id": ORGANIZATION_ID },
  offers: {
    "@type": "Offer",
    url: `${PAGE_URL}#prices`,
    priceCurrency: "AUD",
    price: prices.panel.fromIncGst.toFixed(2),
    availability: "https://schema.org/MadeToOrder",
    seller: { "@id": ORGANIZATION_ID },
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: prices.panel.fromIncGst.toFixed(2),
      priceCurrency: "AUD",
      valueAddedTaxIncluded: true,
      unitCode: "MTR",
      unitText: "linear metre",
    },
  },
  category: "Insulated roof panels",
  material: ts.construction.items.join("; "),
  description: data.heroLead,
  image: [absoluteUrl(data.heroPhoto), absoluteUrl(data.overviewPhoto), absoluteUrl(data.bannerPhoto)],
  color: data.colourSwatches.map((s) => s.name.replace(/[®™]/g, "")).join(", "),
  additionalProperty: [
    { "@type": "PropertyValue", name: "Maximum single span", value: "8,100 mm" },
    { "@type": "PropertyValue", name: "Bushfire attack level", value: "BAL-29" },
    { "@type": "PropertyValue", name: "Underside", value: "0.5 mm steel, Surfmist" },
    { "@type": "PropertyValue", name: "Profiles", value: data.profiles.map((p) => p.name).join(", ") },
    { "@type": "PropertyValue", name: "Acoustic", value: `${ts.acoustic.value} (${ts.acoustic.note})` },
    ...ts.thicknessHeaders.flatMap((t, i) => [
      { "@type": "PropertyValue", name: `${t} panel: R value`, value: `R${ts.rValues[i]}` },
      { "@type": "PropertyValue", name: `${t} panel: weight`, value: `${ts.weights[i]} kg/m²` },
    ]),
  ],
};

/* The page itself, carrying the visible "Updated" date. */
const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": PAGE_URL,
  url: PAGE_URL,
  name: "Insulspan Insulated Roof Panel",
  dateModified: data.updated,
  mainEntity: { "@id": `${SITE_URL}/products/insulspan#product` },
  publisher: { "@id": ORGANIZATION_ID },
};

/* The install animation embedded on the page (served from patiokits.com.au). */
const video = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: data.video.h2.replace(/\.$/, ""),
  description: data.video.lead,
  thumbnailUrl: [absoluteUrl(data.heroPhoto)],
  uploadDate: data.video.uploadDate,
  duration: data.video.duration,
  contentUrl: data.video.src,
  publisher: { "@id": ORGANIZATION_ID },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={webPage} />
      <JsonLd data={product} />
      <JsonLd data={video} />
      <JsonLd data={breadcrumbJsonLd([{ label: "Products", href: "/products" }, { label: "Insulspan", href: "/products/insulspan" }])} />
      <JsonLd data={faqJsonLd(data.faq)} />
      {children}
    </>
  );
}
