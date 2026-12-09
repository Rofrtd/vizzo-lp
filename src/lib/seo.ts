import { SITE, type Locale, absoluteUrl, localePath } from "./site";

const LOCALE_LANG: Record<Locale, string> = {
  en: "en-AU",
  pt: "pt-BR",
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl("/logo.png"),
    sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.facebook],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.contact.phone,
        contactType: "sales",
        areaServed: ["AU", "BR"],
        availableLanguage: ["en", "pt"],
      },
    ],
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}#localbusiness`,
    name: SITE.name,
    url: SITE.url,
    image: absoluteUrl("/logo.png"),
    telephone: SITE.contact.phone,
    email: SITE.contact.email,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      addressCountry: SITE.contact.addressCountry,
      addressRegion: SITE.contact.addressRegion,
      addressLocality: SITE.contact.addressLocality,
    },
    areaServed: [
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Brazil" },
    ],
    sameAs: [SITE.social.instagram, SITE.social.linkedin, SITE.social.facebook],
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}#website`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: LOCALE_LANG[locale],
    publisher: { "@id": `${SITE.url}#organization` },
  };
}

export function serviceSchema(opts: {
  locale: Locale;
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.name,
    provider: { "@id": `${SITE.url}#organization` },
    areaServed: [
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Brazil" },
    ],
    url: absoluteUrl(localePath(opts.locale, `services/${opts.slug}`)),
  };
}

export function faqSchema(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function articleSchema(opts: {
  locale: Locale;
  url: string;
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: opts.url,
    headline: opts.headline,
    description: opts.description,
    image: opts.image ? absoluteUrl(opts.image) : absoluteUrl("/logo.png"),
    datePublished: opts.datePublished,
    dateModified: opts.datePublished,
    inLanguage: LOCALE_LANG[opts.locale],
    author: { "@id": `${SITE.url}#organization` },
    publisher: { "@id": `${SITE.url}#organization` },
  };
}

export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}
