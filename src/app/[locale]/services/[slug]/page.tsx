import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedOrbs } from "@/components/motion/AnimatedOrbs";
import { TiltCard } from "@/components/motion/TiltCard";
import { getDict, SERVICE_SLUGS, type ServiceSlug } from "@/lib/i18n";
import { isLocale, type Locale, localePath, SITE } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return SITE.locales.flatMap((locale) =>
    SERVICE_SLUGS.map((slug) => ({ locale, slug })),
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
  if (!(SERVICE_SLUGS as readonly string[]).includes(slug)) return {};
  const svc = getDict(locale).services[slug as ServiceSlug];
  return buildMetadata({
    locale,
    title: svc.metaTitle,
    description: svc.metaDescription,
    path: `services/${slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (!(SERVICE_SLUGS as readonly string[]).includes(slug)) notFound();
  const l = locale as Locale;
  const t = getDict(l);
  const svc = t.services[slug as ServiceSlug];

  const others = SERVICE_SLUGS.filter((s) => s !== slug).map(
    (s) => t.services[s],
  );

  return (
    <>
      <Breadcrumbs
        locale={l}
        crumbs={[
          { name: l === "pt" ? "Início" : "Home", path: "" },
          { name: t.nav.services, path: "services" },
          { name: svc.cardTitle, path: `services/${svc.slug}` },
        ]}
      />
      <article>
        <header className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
          <AnimatedOrbs variant="hero" />
          <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vz-primary)]">
                {svc.cardEyebrow} · {svc.cardTitle}
              </p>
              <h1 className="mt-5 max-w-5xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-8xl">
                {svc.h1}
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/65 md:text-xl">
                {svc.intro}
              </p>
            </Reveal>
          </div>
        </header>

        <section className="relative isolate bg-[var(--vz-bg)]">
          <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
            <div className="grid gap-4 md:grid-cols-2">
              {svc.sections.map((sec, i) => (
                <Reveal key={sec.h2} delay={i * 0.06}>
                  <div className="vz-glass-card h-full rounded-3xl p-8 md:p-10">
                    <h2 className="font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                      {sec.h2}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-white/65">
                      {sec.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <FAQ
          title={l === "pt" ? "Perguntas frequentes" : "Frequently asked"}
          items={svc.faqs.map((f) => ({ q: f.q, a: f.a }))}
        />

        <section className="relative isolate bg-[var(--vz-bg)]">
          <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
                {l === "pt" ? "Continuar explorando" : "Keep exploring"}
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-white md:text-6xl">
                {l === "pt" ? "Outros serviços" : "Other services"}
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.06}>
                  <Link href={localePath(l, `services/${o.slug}`)} className="group block">
                    <TiltCard
                      className="vz-glass-card relative flex h-full flex-col p-8 md:p-10"
                      intensity={6}
                    >
                      <div className="relative z-20 flex items-start justify-between">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                          {o.cardEyebrow}
                        </p>
                        <span aria-hidden className="font-display text-3xl text-[var(--vz-primary)]/70">
                          {o.glyph}
                        </span>
                      </div>
                      <h3 className="relative z-20 mt-6 font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                        {o.cardTitle}
                      </h3>
                      <p className="relative z-20 mt-3 text-sm text-white/60">{o.cardDesc}</p>
                      <span className="relative z-20 mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-[var(--vz-primary)]">
                        {l === "pt" ? "Ver serviço" : "Explore"}
                        <svg
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden
                        >
                          <path d="M5 12h14M13 5l7 7-7 7" />
                        </svg>
                      </span>
                    </TiltCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </article>
      <FinalCTA locale={l} />
      <JsonLd
        data={serviceSchema({
          locale: l,
          name: svc.cardTitle,
          description: svc.metaDescription,
          slug: svc.slug,
        })}
      />
    </>
  );
}
