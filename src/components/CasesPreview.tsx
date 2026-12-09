import Link from "next/link";
import { CaseCard } from "./CaseCard";
import { CASES } from "@/data/cases";
import { getDict } from "@/lib/i18n";
import { type Locale, localePath } from "@/lib/site";
import { Reveal } from "./motion/Reveal";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";

export function CasesPreview({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.cases;
  const featured = CASES.slice(0, 3);
  return (
    <section id="work" className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
      <AnimatedOrbs variant="section" />
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-36">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl">
                {t.title}
              </h2>
            </div>
            <Link
              href={localePath(locale, "work")}
              className="vz-glass-chip inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[var(--vz-primary)]/40 hover:text-[var(--vz-primary)]"
            >
              {t.cta}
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
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {featured.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <CaseCard caseStudy={c} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
