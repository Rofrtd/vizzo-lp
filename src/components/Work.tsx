import { WORK } from "@/content/home";
import { Reveal } from "./motion/Reveal";
import { ArrowIcon, Eyebrow, SectionTitle } from "./ui";

export function Work() {
  return (
    <section id="work" className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{WORK.eyebrow}</Eyebrow>
              <SectionTitle className="max-w-3xl">{WORK.title}</SectionTitle>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-white/60">{WORK.sub}</p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {WORK.items.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.08} className="h-full">
              <article className="vz-glass-card flex h-full flex-col p-8 md:p-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">
                  {w.sector}
                </span>
                <h3 className="mt-6 font-display text-3xl font-medium leading-tight tracking-tight text-white md:text-[2.75rem]">
                  {w.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-white/65 md:text-lg">
                  {w.body}
                </p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                  {w.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-white/70"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <a
            href="#contact"
            className="group mt-6 flex flex-col gap-4 rounded-[28px] border border-dashed border-white/15 px-8 py-7 transition hover:border-[var(--vz-primary)]/50 sm:flex-row sm:items-center sm:justify-between md:px-10"
          >
            <span className="font-display text-2xl tracking-tight text-white md:text-3xl">
              {WORK.next.title}
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors group-hover:text-[var(--vz-primary)]">
              {WORK.next.cta}
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
