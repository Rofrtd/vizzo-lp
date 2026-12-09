export const SITE = {
  name: "Vizzo Digital",
  shortName: "Vizzo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vizzo.digital",
  defaultLocale: "en" as const,
  locales: ["en", "pt"] as const,
  brand: {
    primary: "#E42EFF",
    secondary: "#B61ECC",
    bg: "#0A0A0A",
    ink: "#F8FAFC",
  },
  contact: {
    phone: "+61451650026",
    phoneDisplay: "+61 451 650 026",
    whatsapp: "61451650026",
    email: "hello@vizzo.digital",
    addressCountry: "AU",
    addressRegion: "NSW",
    addressLocality: "Sydney",
  },
  social: {
    instagram: "https://www.instagram.com/vizzo.digital",
    linkedin: "https://www.linkedin.com/company/vizzo-digital",
    facebook: "https://www.facebook.com/vizzo.digital",
  },
  legal: {
    abn: "",
  },
} as const;

export type Locale = (typeof SITE.locales)[number];

export function isLocale(value: string): value is Locale {
  return (SITE.locales as readonly string[]).includes(value);
}

export function absoluteUrl(path = "/"): string {
  const base = SITE.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}
