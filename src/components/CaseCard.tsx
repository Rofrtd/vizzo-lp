import Image from "next/image";
import Link from "next/link";
import { type CaseStudy } from "@/data/cases";
import { type Locale, localePath } from "@/lib/site";
import { TiltCard } from "./motion/TiltCard";

export function CaseCard({
  caseStudy: c,
  locale,
}: {
  caseStudy: CaseStudy;
  locale: Locale;
}) {
  return (
    <Link href={localePath(locale, `work/${c.slug}`)} className="group block">
      <TiltCard className="vz-glass-card relative flex h-full flex-col p-8 md:p-10" intensity={6}>
        <div className="relative z-20 flex items-start justify-between gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/50">
            {c.tag[locale]}
          </span>
          {c.logo && (
            <Image
              src={c.logo}
              alt=""
              width={80}
              height={32}
              className="h-7 w-auto object-contain opacity-50 brightness-0 invert transition group-hover:opacity-90"
            />
          )}
        </div>
        <p className="relative z-20 mt-10 font-display text-7xl font-medium tracking-tight text-white drop-shadow-[0_0_40px_rgba(228,46,255,0.5)] md:text-[6rem]">
          <span className="vz-shimmer-text">{c.metric[locale]}</span>
        </p>
        <p className="relative z-20 mt-2 text-sm text-white/55">
          {c.metricLabel[locale]}
        </p>
        <h3 className="relative z-20 mt-10 font-display text-xl font-medium leading-snug tracking-tight text-white md:text-2xl">
          {c.title[locale]}
        </h3>
        <p className="relative z-20 mt-3 text-sm leading-relaxed text-white/60">
          {c.summary[locale]}
        </p>
        <span className="relative z-20 mt-10 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[var(--vz-primary)]">
          {locale === "pt" ? "Ler case" : "Read case"}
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
  );
}
