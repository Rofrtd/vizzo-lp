import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { type Locale, localePath } from "@/lib/site";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.hero;
  const tickerLoop = [...t.ticker, ...t.ticker];

  return (
    <section className="relative isolate overflow-hidden">
      <AnimatedOrbs variant="hero" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent,rgba(7,6,12,0.6)_70%,rgba(7,6,12,1))]"
      />

      <div className="mx-auto max-w-7xl px-6 pb-32 pt-28 md:pb-48 md:pt-40">
        <div className="vz-fade-up flex">
          <span className="vz-glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/85">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--vz-primary)] opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--vz-primary)]" />
            </span>
            {t.eyebrow}
          </span>
        </div>
        <h1 className="vz-fade-up vz-stagger-1 mt-8 font-display text-[clamp(3.5rem,11vw,11rem)] font-medium leading-[0.9] tracking-[-0.04em] text-white">
          {t.h1Lines[0]}
          <br />
          <span className="vz-shimmer-text">{t.h1Lines[1]}</span>
        </h1>
        <p className="vz-fade-up vz-stagger-2 mt-10 max-w-2xl text-lg leading-relaxed text-white/65 md:text-xl">
          {t.sub}
        </p>
        <div className="vz-fade-up vz-stagger-3 mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={localePath(locale, "contact")}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-neutral-900 transition hover:bg-[var(--vz-primary)] hover:text-white"
          >
            {t.ctaPrimary}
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
          </Link>
          <Link
            href={localePath(locale, "work")}
            className="vz-glass-chip inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[var(--vz-primary)]/40 hover:text-[var(--vz-primary)]"
          >
            {t.ctaSecondary}
          </Link>
        </div>
      </div>

      <div className="vz-marquee vz-fade-up vz-stagger-4 border-y border-white/5 bg-white/[0.02] py-5">
        <div className="vz-marquee-track text-sm font-medium uppercase tracking-[0.2em] text-white/55">
          {tickerLoop.map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-12 whitespace-nowrap">
              <span className="text-[var(--vz-primary)]/60">◆</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
