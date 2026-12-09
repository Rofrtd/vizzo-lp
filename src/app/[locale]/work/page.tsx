import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CaseCard } from "@/components/CaseCard";
import { FinalCTA } from "@/components/FinalCTA";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedOrbs } from "@/components/motion/AnimatedOrbs";
import { CASES } from "@/data/cases";
import { getDict } from "@/lib/i18n";
import { isLocale, type Locale } from "@/lib/site";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).workIndex;
  return buildMetadata({
    locale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "work",
  });
}

export default async function WorkIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;
  const t = getDict(l);
  return (
    <>
      <Breadcrumbs
        locale={l}
        crumbs={[
          { name: l === "pt" ? "Início" : "Home", path: "" },
          { name: t.nav.work, path: "work" },
        ]}
      />
      <section className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
        <AnimatedOrbs variant="hero" />
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pb-20 md:pt-24">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {t.workIndex.eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-9xl">
              {t.workIndex.h1}
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-white/65">{t.workIndex.sub}</p>
          </Reveal>
        </div>
      </section>
      <section className="relative isolate bg-[var(--vz-bg)]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CASES.map((c, i) => (
              <Reveal key={c.slug} delay={i * 0.06}>
                <CaseCard caseStudy={c} locale={l} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA locale={l} />
    </>
  );
}
