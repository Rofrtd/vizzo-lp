import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { type Locale, localePath } from "@/lib/site";
import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";

export function PackagesSection({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.packages;
  return (
    <section id="packages" className="relative isolate bg-[var(--vz-bg)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-36">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl">
              {t.title}
            </h2>
            <p className="mt-6 text-lg text-white/65">{t.sub}</p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {t.items.map((p, i) => {
            const featured = i === 1;
            return (
              <Reveal key={p.name} delay={i * 0.08}>
                <TiltCard
                  className={`group vz-glass-card relative flex h-full flex-col p-8 md:p-10 ${
                    featured ? "md:scale-[1.02]" : ""
                  }`}
                  intensity={featured ? 5 : 8}
                >
                  {featured && (
                    <span className="absolute -top-3 left-8 inline-flex rounded-full bg-[var(--vz-primary)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(228,46,255,0.5)]">
                      {locale === "pt" ? "Mais escolhido" : "Most picked"}
                    </span>
                  )}
                  <div className="relative z-20">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                      {p.scope}
                    </p>
                    <h3 className="mt-4 font-display text-4xl font-medium tracking-tight text-white md:text-5xl">
                      {p.name}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-white/60">
                      {p.desc}
                    </p>
                    <ul className="mt-7 space-y-3 text-sm text-white/80">
                      {p.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <svg
                            className="mt-0.5 h-4 w-4 flex-none text-[var(--vz-primary)]"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-hidden
                          >
                            <path d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.42 0z" />
                          </svg>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-7 text-xs italic text-white/45">{p.for}</p>
                    <Link
                      href={localePath(locale, "contact")}
                      className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                        featured
                          ? "bg-[var(--vz-primary)] text-white shadow-[0_10px_40px_-10px_rgba(228,46,255,0.6)] hover:bg-white hover:text-neutral-900"
                          : "bg-white text-neutral-900 hover:bg-[var(--vz-primary)] hover:text-white"
                      }`}
                    >
                      {t.cta}
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
