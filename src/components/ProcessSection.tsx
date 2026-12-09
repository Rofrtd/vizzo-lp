import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { Reveal } from "./motion/Reveal";

export function ProcessSection({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.process;
  return (
    <section className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-36">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-7xl">
              {t.title}
            </h2>
          </div>
        </Reveal>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:grid-cols-4">
          {t.steps.map((s, i) => (
            <Reveal
              key={s.n}
              as="li"
              delay={i * 0.06}
              className="relative bg-[var(--vz-bg)]/90 p-8 backdrop-blur-xl md:p-10"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-[var(--vz-primary)]">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-white md:text-3xl">
                {s.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/60">
                {s.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
