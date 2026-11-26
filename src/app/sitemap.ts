import type { MetadataRoute } from "next";
import { routing } from "@/src/i18n/routing";
import { localeAlternates } from "@/src/i18n/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: localeAlternates[locale],
    alternates: { languages: localeAlternates },
  }));
}
