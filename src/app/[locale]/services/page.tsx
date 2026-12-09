import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServicesGrid } from "@/components/ServicesGrid";
import { PackagesSection } from "@/components/PackagesSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Reveal } from "@/components/motion/Reveal";
import { AnimatedOrbs } from "@/components/motion/AnimatedOrbs";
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
  const t = getDict(locale).servicesIndex;
  return buildMetadata({
    locale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "services",
  });
}

export default async function ServicesIndexPage({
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
          { name: t.nav.services, path: "services" },
        ]}
      />
      <section className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
        <AnimatedOrbs variant="hero" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {t.servicesIndex.eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-6xl font-medium leading-[1.02] tracking-tight text-white md:text-9xl">
              {t.servicesIndex.h1}
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-white/65">
              {t.servicesIndex.sub}
            </p>
          </Reveal>
        </div>
      </section>
      <ServicesGrid locale={l} variant="full" />
      <PackagesSection locale={l} />
      <FinalCTA locale={l} />
    </>
  );
}
