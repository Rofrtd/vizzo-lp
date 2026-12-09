export const SITE = {
  name: "Vizzo Digital",
  shortName: "Vizzo",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vizzo.digital",
  tagline:
    "Custom software, AI agents and automations for Australian businesses.",
  brand: {
    primary: "#E42EFF",
    violet: "#7A3BFF",
    cyan: "#2BD8FF",
    bg: "#07060C",
  },
  contact: {
    email: "hello@vizzo.digital",
    phone: "+61451650026",
    phoneDisplay: "0451 650 026",
    addressLocality: "Sydney",
    addressRegion: "NSW",
    addressCountry: "AU",
  },
  legal: {
    abn: "18 980 106 683",
  },
} as const;

export const MAILTO = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(
  "Intro call with Vizzo Digital",
)}`;
export const TEL = `tel:${SITE.contact.phone}`;

export function absoluteUrl(path = "/"): string {
  const base = SITE.url.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
