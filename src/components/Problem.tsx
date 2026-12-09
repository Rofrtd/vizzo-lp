import { PROBLEM } from "@/content/home";
import { Reveal } from "./motion/Reveal";
import { CheckIcon, Eyebrow, SectionTitle } from "./ui";

export function Problem() {
  const log = PROBLEM.runLog;
  return (
    <section className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:py-32 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>{PROBLEM.eyebrow}</Eyebrow>
            <SectionTitle className="max-w-3xl">{PROBLEM.title}</SectionTitle>
          </Reveal>
          <ul className="mt-10 space-y-4">
            {PROBLEM.pains.map((p, i) => (
              <Reveal key={p} as="li" delay={i * 0.05} className="flex gap-4 text-lg text-white/70">
                <span aria-hidden className="mt-3 h-px w-6 shrink-0 bg-[var(--vz-primary)]" />
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <p className="mt-10 font-display text-3xl tracking-tight text-white md:text-4xl">
              {PROBLEM.closer}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="vz-glass-card p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                {log.label}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vz-cyan)]/30 bg-[var(--vz-cyan)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--vz-cyan)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--vz-cyan)]" />
                Running
              </span>
            </div>
            <p className="mt-6 font-display text-3xl tracking-tight text-white">
              {log.title}
            </p>
            <ol className="mt-6 space-y-3">
              {log.steps.map((s, i) => (
                <Reveal
                  key={s}
                  as="li"
                  delay={0.25 + i * 0.18}
                  className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white/80"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--vz-primary)]/15 text-[var(--vz-primary)]">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {s}
                </Reveal>
              ))}
            </ol>
            <figcaption className="mt-6 border-t border-white/5 pt-5 text-sm text-white/55">
              {log.footer}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
