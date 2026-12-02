import type { MetadataRoute } from "next";
import { readdirSync } from "fs";
import { join } from "path";
import { tradeAccountEnabled } from "@/lib/tradeAccount";
import dates from "@/content/sitemap-dates.json";
import insulspan from "@/content/insulspan.json";

// The live site's canonical address. Used to build the full URLs Google needs.
const BASE_URL = "https://www.quickbuiltsystems.com.au";

// Walk the /app folder and collect every route that has a page file, so any
// new page added to the site automatically appears in the sitemap on deploy.
function findRoutes(dir: string, basePath = ""): string[] {
  const routes: string[] = [];
  const entries = readdirSync(dir, { withFileTypes: true });

  // A folder that contains a page file is a real, visitable page.
  if (entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js|mdx)$/.test(e.name))) {
    routes.push(basePath === "" ? "/" : basePath);
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    // Skip API routes, private folders (_) and dynamic segments ([id]).
    if (name === "api" || name.startsWith("_") || name.startsWith("[")) continue;
    // Route groups like (marketing) don't add to the URL — recurse, keep path.
    const nextBase = name.startsWith("(") ? basePath : `${basePath}/${name}`;
    routes.push(...findRoutes(join(dir, name), nextBase));
  }

  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // /trade-account is a "coming soon" page (noindex) until the online application is switched on.
  const hidden = new Set(tradeAccountEnabled() ? [] : ["/trade-account"]);
  const routes = findRoutes(join(process.cwd(), "app")).filter((r) => !hidden.has(r)).sort();

  // <lastmod> is the date the page last changed in git (content/sitemap-dates.json, written by
  // scripts/sitemap-dates.mjs before each build). A page with no saved date gets none rather than a guess.
  const pageDates: Record<string, string> = dates.pages;
  const fileDates: Record<string, string> = dates.files;
  const pages: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    ...(pageDates[route] ? { lastModified: pageDates[route] } : {}),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : route.startsWith("/products") ? 0.9 : 0.7,
  }));

  // The Insulspan brochure (with the span table) and install guides, so Google can index them
  // (robots.txt no longer blocks /pdfs/, 3 Dec 2026). Only files that are really in public/pdfs.
  const pdfDir = join(process.cwd(), "public", "pdfs");
  const onDisk = new Set(readdirSync(pdfDir));
  const pdfs: MetadataRoute.Sitemap = insulspan.relatedResources.files
    .filter((f) => onDisk.has(f))
    .map((f) => {
      const path = `/pdfs/${f}`;
      return {
        url: `${BASE_URL}${path}`,
        ...(fileDates[path] ? { lastModified: fileDates[path] } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      };
    });

  return [...pages, ...pdfs];
}
