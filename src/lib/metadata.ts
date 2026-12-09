import type { Metadata } from "next";
import { SITE, type Locale, localePath, absoluteUrl } from "./site";

type BuildMetadataOpts = {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

const LOCALE_TAG: Record<Locale, string> = {
  en: "en_AU",
  pt: "pt_BR",
};

const HREFLANG_TAG: Record<Locale, string> = {
  en: "en-AU",
  pt: "pt-BR",
};

export function buildMetadata(opts: BuildMetadataOpts): Metadata {
  const { locale, title, description, path = "", image, noIndex } = opts;
  const canonical = absoluteUrl(localePath(locale, path));
  const ogImage = image ?? "/og-default.png";

  const languages: Record<string, string> = {};
  for (const l of SITE.locales) {
    languages[HREFLANG_TAG[l]] = absoluteUrl(localePath(l, path));
  }
  languages["x-default"] = absoluteUrl(localePath(SITE.defaultLocale, path));

  // Titles that already name the brand skip the root " · Vizzo" template,
  // so they don't render as "… — Vizzo · Vizzo".
  const brandRe = new RegExp(`\\b${SITE.shortName}\\b`);
  const pageTitle = brandRe.test(title) ? { absolute: title } : title;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      locale: LOCALE_TAG[locale],
      url: canonical,
      siteName: SITE.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-snippet": -1,
            "max-image-preview": "large",
            "max-video-preview": -1,
          },
        },
  };
}
