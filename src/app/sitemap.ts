import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site.constants";

// One-page site: only "/". lastModified is the build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
