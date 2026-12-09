import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProcessSection } from "@/components/ProcessSection";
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
  const t = getDict(locale).about;
  return buildMetadata({
    locale,
    title: t.metaTitle,
    description: t.metaDescription,
    path: "about",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const l = locale as Locale;
  const t = getDict(l);
  const about = t.about;
  return (
    <>
      <Breadcrumbs
        locale={l}
        crumbs={[
          { name: l === "pt" ? "Início" : "Home", path: "" },
          { name: t.nav.about, path: "about" },
        ]}
      />
      <header className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
        <AnimatedOrbs variant="hero" />
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {about.eyebrow}
            </p>
            <h1 className="mt-5 max-w-5xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-9xl">
              {about.h1}
            </h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/65 md:text-xl">
              {about.intro}
            </p>
          </Reveal>
        </div>
      </header>
      <section className="relative isolate bg-[var(--vz-bg)]">
        <div className="mx-auto max-w-5xl px-6 py-24 md:py-32">
          <div className="grid gap-4 md:grid-cols-3">
            {about.sections.map((sec, i) => (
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
      <ProcessSection locale={l} />
      <FinalCTA locale={l} />
    </>
  );
}
