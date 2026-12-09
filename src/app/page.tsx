import type { Metadata } from "next";
import Image from "next/image";
import { SITE } from "@/lib/site";

const TITLE = "Vizzo Digital — Content, Brand & Growth Studio";
const DESCRIPTION =
  "Vizzo Digital is a content, brand and growth studio in Sydney. Our new website is on the way.";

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
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-default.png"],
  },
};

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <main className="relative flex min-h-[100svh] flex-col px-6 py-8 sm:px-12 sm:py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_10%,rgba(228,46,255,0.28),transparent_70%),radial-gradient(45%_40%_at_0%_100%,rgba(182,30,204,0.18),transparent_70%)]"
      />

      <header className="relative z-10 flex items-center justify-between gap-6">
        <Image src="/mark.png" alt={SITE.name} width={72} height={48} priority />
        <p className="hidden text-xs uppercase tracking-[0.3em] text-white/50 sm:block">
          Content · Brand · Growth
        </p>
      </header>

      <section className="relative z-10 flex flex-1 flex-col justify-center py-16">
        <h1 className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-[0.92]">
          Brands worth
          <br />
          <span className="text-vz-primary">following.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-white/70">
          Our new website is on the way. In the meantime, we&apos;re one email away.
        </p>
        <a
          href={`mailto:${SITE.contact.email}`}
          className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-vz-primary hover:text-white"
        >
          {SITE.contact.email}
          <span aria-hidden>→</span>
        </a>
      </section>

      <footer className="relative z-10 flex flex-col gap-1 text-sm text-white/45 sm:flex-row sm:justify-between">
        <span>
          © {year} {SITE.name}
        </span>
        <span>Sydney, Australia</span>
      </footer>
    </main>
  );
}
