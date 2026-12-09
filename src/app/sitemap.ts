import type { MetadataRoute } from "next";
import { SITE, absoluteUrl, localePath } from "@/lib/site";
import { CASES } from "@/data/cases";
import { TRADES } from "@/data/trades";
import { CITIES } from "@/data/cities";

const STATIC_PATHS = [
  "",
  "services",
  "services/content",
  "services/branding",
  "services/growth",
  "services/automation",
  "work",
  "about",
  "contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PATHS) {
    for (const locale of SITE.locales) {
      const url = absoluteUrl(localePath(locale, path));
      const languages: Record<string, string> = {};
      for (const l of SITE.locales) {
        languages[l === "pt" ? "pt-BR" : "en-AU"] = absoluteUrl(
          localePath(l, path),
        );
      }
      languages["x-default"] = absoluteUrl(
        localePath(SITE.defaultLocale, path),
      );
      entries.push({
        url,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
        alternates: { languages },
      });
    }
  }

  for (const c of CASES) {
    for (const locale of SITE.locales) {
      entries.push({
        url: absoluteUrl(localePath(locale, `work/${c.slug}`)),
        lastModified: c.publishedISO,
        changeFrequency: "yearly",
        priority: 0.7,
      });
    }
  }

  const auCities = CITIES.filter((c) => c.country === "AU");
  for (const trade of TRADES) {
    for (const city of auCities) {
      const slug = `${trade.slug}-marketing-${city.slug}`;
      for (const locale of SITE.locales) {
        entries.push({
          url: absoluteUrl(localePath(locale, slug)),
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.6,
        });
      }
    }
  }

  return entries;
}
