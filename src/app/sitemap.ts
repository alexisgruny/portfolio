import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { SITE } from "@/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((lang) => ({
    url: `${SITE.url}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: Object.fromEntries(
        locales.map((other) => [other, `${SITE.url}/${other}`])
      ),
    },
  }));
}
