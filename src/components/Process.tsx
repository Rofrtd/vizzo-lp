import { PROCESS } from "@/content/home";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";
import { Reveal } from "./motion/Reveal";
import { Eyebrow, SectionTitle } from "./ui";

export function Process() {
  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-[var(--vz-bg)]"
    >
      <AnimatedOrbs variant="section" />
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow>{PROCESS.eyebrow}</Eyebrow>
            <SectionTitle>{PROCESS.title}</SectionTitle>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
              {PROCESS.sub}
            </p>
          </div>
        </Reveal>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:grid-cols-3">
          {PROCESS.steps.map((s, i) => (
            <Reveal
              key={s.n}
              as="li"
              delay={i * 0.08}
              className="relative bg-[var(--vz-bg)]/90 p-8 backdrop-blur-xl md:p-10"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-[var(--vz-primary)]">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-3xl font-medium tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/60">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
