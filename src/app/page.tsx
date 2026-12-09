import type { Metadata } from "next";
import { FAQS } from "@/content/home";
import { SITE, absoluteUrl } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Topbar } from "@/components/Topbar";
import { Hero } from "@/components/Hero";
import { Clients } from "@/components/Clients";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Process } from "@/components/Process";
import { Why } from "@/components/Why";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

const TITLE = "Vizzo Digital — Custom Software, AI Agents & Automation in Sydney";
const DESCRIPTION =
  "Vizzo Digital builds custom software, AI agents and automations for Australian businesses. Work directly with the engineer and start with a fixed-price pilot.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: SITE.name,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": absoluteUrl("/#business"),
  name: SITE.name,
  url: SITE.url,
  logo: absoluteUrl("/icon-512.png"),
  image: absoluteUrl("/og.png"),
  description: DESCRIPTION,
  email: SITE.contact.email,
  telephone: SITE.contact.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.contact.addressLocality,
    addressRegion: SITE.contact.addressRegion,
    addressCountry: SITE.contact.addressCountry,
  },
  areaServed: { "@type": "Country", name: "Australia" },
  knowsAbout: [
    "Custom software development",
    "AI agents",
    "Business process automation",
    "API integrations",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.items.map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: it.a },
  })),
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-900"
      >
        Skip to content
      </a>
      <div id="top" />
      <Topbar />
      <main id="main">
        <Hero />
        <Clients />
        <Problem />
        <Services />
        <Work />
        <Process />
        <Why />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <JsonLd data={[businessSchema, faqSchema]} />
    </>
  );
}
