import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedOrbs } from "@/components/motion/AnimatedOrbs";
import { TRADES, getTrade, type Trade } from "@/data/trades";
import { CITIES, getCity, getNeighborCities, type City } from "@/data/cities";
import { getDict } from "@/lib/i18n";
import {
  isLocale,
  type Locale,
  localePath,
  absoluteUrl,
  SITE,
} from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

const AU_CITIES = CITIES.filter((c) => c.country === "AU");

type ParsedSlug = { trade: Trade; city: City };

function parseSlug(slug: string): ParsedSlug | null {
  const marker = "-marketing-";
  const idx = slug.indexOf(marker);
  if (idx === -1) return null;
  const tradeSlug = slug.slice(0, idx);
  const citySlug = slug.slice(idx + marker.length);
  const trade = getTrade(tradeSlug);
  const city = getCity(citySlug);
  if (!trade || !city || city.country !== "AU") return null;
  return { trade, city };
}

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of SITE.locales) {
    for (const trade of TRADES) {
      for (const city of AU_CITIES) {
        params.push({
          locale,
          slug: `${trade.slug}-marketing-${city.slug}`,
        });
      }
    }
  }
  return params;
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const parsed = parseSlug(slug);
  if (!parsed) return {};
  const t = getDict(locale).programmatic;
  const tradePlural = parsed.trade[locale].plural;
  return buildMetadata({
    locale,
    title: t.metaTitle(tradePlural, parsed.city.name),
    description: t.metaDescription(tradePlural, parsed.city.name),
    path: slug,
  });
}

export default async function ProgrammaticPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const parsed = parseSlug(slug);
  if (!parsed) notFound();
  const l = locale as Locale;
  const t = getDict(l);
  const prog = t.programmatic;

  const tradeSingular = parsed.trade[l].singular;
  const tradePlural = parsed.trade[l].plural;
  const cityName = parsed.city.name;
  const neighbors = getNeighborCities(parsed.city);

  const services = [
    t.services.content,
    t.services.branding,
    t.services.growth,
    t.services.automation,
  ];

  return (
    <>
      <Breadcrumbs
        locale={l}
        crumbs={[
          { name: l === "pt" ? "Início" : "Home", path: "" },
          { name: t.nav.services, path: "services" },
          { name: prog.h1(tradePlural, cityName), path: slug },
        ]}
      />
      <header className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
        <AnimatedOrbs variant="hero" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {prog.eyebrow(cityName)}
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-8xl">
              {prog.h1(tradePlural, cityName)}
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/65 md:text-xl">
              {prog.intro(tradePlural, cityName)}
            </p>
          </Reveal>
        </div>
      </header>

      <section className="relative isolate bg-[var(--vz-bg)]">
        <div className="mx-auto max-w-4xl px-6 py-24 md:py-32">
          <Reveal>
            <div className="vz-glass-card rounded-3xl p-8 md:p-12">
              <h2 className="font-display text-3xl font-medium tracking-tight text-white md:text-5xl">
                {prog.sections.whyLocal(cityName)}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
                {prog.sections.whyLocalBody(tradeSingular, cityName)}
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-6">
            <div className="vz-glass-card rounded-3xl p-8 md:p-12">
              <h2 className="font-display text-3xl font-medium tracking-tight text-white md:text-4xl">
                {prog.sections.whatWeDo}
              </h2>
              <ul className="mt-6 space-y-3 text-base leading-relaxed text-white/75 md:text-lg">
                {prog.sections.whatWeDoBullets.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[var(--vz-primary)]" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap gap-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={localePath(l, `services/${s.slug}`)}
                className="vz-glass-chip rounded-full px-4 py-2 text-xs font-medium text-white/80 transition hover:border-[var(--vz-primary)]/40 hover:text-[var(--vz-primary)]"
              >
                {s.cardTitle}
              </Link>
            ))}
          </Reveal>

          <Reveal className="mt-10">
            <Link
              href={localePath(l, "contact")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--vz-primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_15px_40px_-10px_rgba(228,46,255,0.6)] transition hover:bg-white hover:text-neutral-900"
            >
              {prog.sections.cta(cityName)}
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {neighbors.length > 0 && (
        <section className="relative isolate bg-[var(--vz-bg)]">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
            <Reveal>
              <h2 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                {prog.related(cityName)}
              </h2>
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-3">
              {neighbors.map((n) => (
                <Link
                  key={n.slug}
                  href={localePath(l, `${parsed.trade.slug}-marketing-${n.slug}`)}
                  className="vz-glass-chip rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:border-[var(--vz-primary)]/40 hover:text-[var(--vz-primary)]"
                >
                  {n.name}
                </Link>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <FinalCTA locale={l} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Marketing for ${tradePlural} in ${cityName}`,
          description: prog.metaDescription(tradePlural, cityName),
          provider: { "@id": `${SITE.url}#organization` },
          areaServed: {
            "@type": "City",
            name: cityName,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: parsed.city.region,
            },
          },
          url: absoluteUrl(localePath(l, slug)),
        }}
      />
    </>
  );
}
