import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedOrbs } from "@/components/motion/AnimatedOrbs";
import { TiltCard } from "@/components/motion/TiltCard";
import { CASES, getCase } from "@/data/cases";
import { getDict } from "@/lib/i18n";
import {
  isLocale,
  type Locale,
  localePath,
  absoluteUrl,
  SITE,
} from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/seo";

export function generateStaticParams() {
  return SITE.locales.flatMap((locale) =>
    CASES.map((c) => ({ locale, slug: c.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const c = getCase(slug);
  if (!c) return {};
  return buildMetadata({
    locale,
    title: c.title[locale],
    description: c.summary[locale],
    path: `work/${slug}`,
    image: c.logo,
  });
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const c = getCase(slug);
  if (!c) notFound();
  const l = locale as Locale;
  const t = getDict(l);

  const related = CASES.filter((x) => x.slug !== slug).slice(0, 2);

  return (
    <>
      <Breadcrumbs
        locale={l}
        crumbs={[
          { name: l === "pt" ? "Início" : "Home", path: "" },
          { name: t.nav.work, path: "work" },
          { name: c.title[l], path: `work/${c.slug}` },
        ]}
      />
      <article>
        <header className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
          <AnimatedOrbs variant="hero" />
          <div className="mx-auto max-w-5xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
                {c.tag[l]}
              </p>
              <h1 className="mt-5 font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl">
                {c.title[l]}
              </h1>
              <div className="vz-glass-card mt-14 flex flex-col items-start gap-6 rounded-3xl p-8 md:flex-row md:items-end md:justify-between md:p-12">
                <div>
                  <p className="font-display text-7xl font-medium tracking-tight md:text-9xl">
                    <span className="vz-shimmer-text">{c.metric[l]}</span>
                  </p>
                  <p className="mt-2 text-sm text-white/60">{c.metricLabel[l]}</p>
                </div>
                {c.logo && (
                  <Image
                    src={c.logo}
                    alt={`${c.title[l]} — client logo`}
                    width={160}
                    height={48}
                    className="h-10 w-auto object-contain opacity-70 brightness-0 invert"
                  />
                )}
              </div>
            </Reveal>
          </div>
        </header>

        <section className="relative isolate bg-[var(--vz-bg)]">
          <div className="mx-auto max-w-4xl px-6 py-24 md:py-32">
            <div className="space-y-4">
              {[
                { h: l === "pt" ? "Desafio" : "Challenge", body: c.challenge[l] },
                { h: l === "pt" ? "Abordagem" : "Approach", body: c.approach[l] },
                { h: l === "pt" ? "Resultado" : "Result", body: c.result[l] },
              ].map((sec, i) => (
                <Reveal key={sec.h} delay={i * 0.06}>
                  <div className="vz-glass-card rounded-3xl p-8 md:p-10">
                    <h2 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                      {sec.h}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
                      {sec.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 flex flex-wrap gap-3">
              {c.services.map((s) => (
                <Link
                  key={s}
                  href={localePath(l, `services/${s}`)}
                  className="vz-glass-chip rounded-full px-4 py-2 text-xs font-medium text-white/80 transition hover:border-[var(--vz-primary)]/40 hover:text-[var(--vz-primary)]"
                >
                  {t.services[s].cardTitle}
                </Link>
              ))}
            </Reveal>
          </div>
        </section>

        {related.length > 0 && (
          <section className="relative isolate bg-[var(--vz-bg)]">
            <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
              <Reveal>
                <h2 className="font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
                  {l === "pt" ? "Ver também" : "More work"}
                </h2>
              </Reveal>
              <div className="mt-12 grid gap-6 md:grid-cols-2">
                {related.map((r, i) => (
                  <Reveal key={r.slug} delay={i * 0.06}>
                    <Link href={localePath(l, `work/${r.slug}`)} className="group block">
                      <TiltCard
                        className="vz-glass-card relative flex h-full flex-col p-8 md:p-10"
                        intensity={6}
                      >
                        <p className="relative z-20 font-display text-6xl font-medium tracking-tight md:text-7xl">
                          <span className="vz-shimmer-text">{r.metric[l]}</span>
                        </p>
                        <p className="relative z-20 mt-2 text-xs text-white/55">
                          {r.metricLabel[l]}
                        </p>
                        <h3 className="relative z-20 mt-7 font-display text-xl font-medium leading-snug tracking-tight text-white md:text-2xl">
                          {r.title[l]}
                        </h3>
                      </TiltCard>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
      <FinalCTA locale={l} />
      <JsonLd
        data={articleSchema({
          locale: l,
          url: absoluteUrl(localePath(l, `work/${c.slug}`)),
          headline: c.title[l],
          description: c.summary[l],
          image: c.logo,
          datePublished: c.publishedISO,
        })}
      />
    </>
  );
}
