import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { type Locale, localePath } from "@/lib/site";
import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";

export function ServicesGrid({
  locale,
  variant = "preview",
}: {
  locale: Locale;
  variant?: "preview" | "full";
}) {
  const t = getDict(locale);
  const home = t.home.services;
  const services = [
    t.services.content,
    t.services.branding,
    t.services.growth,
    t.services.automation,
  ];

  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[var(--vz-bg)]"
    >
      <AnimatedOrbs variant="section" />
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
                {home.eyebrow}
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl">
                {home.title}
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/60">
              {home.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link
                href={localePath(locale, `services/${s.slug}`)}
                className="group block"
              >
                <TiltCard className="vz-glass-card relative flex h-full flex-col justify-between p-8 md:p-10">
                  <div className="relative z-20">
                    <div className="flex items-start justify-between gap-6">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                        {s.cardEyebrow} / {variant === "preview" ? "Service" : "Discipline"}
                      </span>
                      <span
                        aria-hidden
                        className="font-display text-4xl text-[var(--vz-primary)]/70 transition-colors duration-500 group-hover:text-[var(--vz-primary)]"
                      >
                        {s.glyph}
                      </span>
                    </div>
                    <h3 className="mt-8 font-display text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">
                      {s.cardTitle}
                    </h3>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-white/60">
                      {s.cardDesc}
                    </p>
                  </div>
                  <div className="relative z-20 mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[var(--vz-primary)]">
                    {locale === "pt" ? "Ver serviço" : "Explore service"}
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
                  </div>
                </TiltCard>
              </Link>
            </Reveal>
          ))}
        </div>

        {variant === "preview" && (
          <div className="mt-14 flex justify-center">
            <Link
              href={localePath(locale, "services")}
              className="vz-glass-chip inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:border-[var(--vz-primary)]/40 hover:text-[var(--vz-primary)]"
            >
              {home.ctaAll}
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
          </div>
        )}
      </div>
    </section>
  );
}
