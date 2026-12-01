import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { seoPages, pagePath } from "@/lib/seo-pages";

export const dynamic = "force-static";

/** Home + páginas de servicios, giros y resultados. Se genera solo en cada build. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...seoPages.map((p) => ({ url: `${site.url}${pagePath(p)}`, lastModified: now, changeFrequency: "monthly" as const, priority: p.group === "servicios" ? 0.9 : 0.8 })),
  ];
}
