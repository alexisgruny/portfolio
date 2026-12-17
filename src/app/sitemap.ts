import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

const SITE_URL = "https://alexisgrunyportfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: Object.fromEntries(
        locales.map((other) => [other, `${SITE_URL}/${other}`])
      ),
    },
  }));
}
