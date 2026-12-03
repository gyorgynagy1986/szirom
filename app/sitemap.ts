import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Egyoldalas landing: egyelőre csak a főoldal szerepel. Ha külön oldalak
// készülnek (blogcikkek, adatkezelési tájékoztató), ide kell felvenni őket.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: site.lastUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/adatkezeles`,
      lastModified: site.lastUpdated,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
