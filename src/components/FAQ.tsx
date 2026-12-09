import { FAQS } from "@/content/home";
import { Reveal } from "./motion/Reveal";
import { Eyebrow, SectionTitle } from "./ui";

export function FAQ() {
  return (
    <section id="faq" className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-4xl px-6 py-24 md:py-32">
        <Reveal>
          <Eyebrow>{FAQS.eyebrow}</Eyebrow>
          <SectionTitle>{FAQS.title}</SectionTitle>
        </Reveal>
        <div className="mt-14 space-y-3">
          {FAQS.items.map((it, i) => (
            <Reveal key={it.q} delay={i * 0.04}>
              <details className="vz-faq group rounded-2xl border border-white/10 bg-white/[0.03] transition-colors open:border-[var(--vz-primary)]/30 open:bg-white/[0.05]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 md:px-8 md:py-6">
                  <span className="font-display text-xl tracking-tight text-white md:text-2xl">
                    {it.q}
                  </span>
                  <span
                    aria-hidden
                    className="relative h-4 w-4 shrink-0 text-[var(--vz-primary)] before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded before:bg-current after:absolute after:left-1/2 after:top-0 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded after:bg-current after:transition-transform group-open:after:scale-y-0"
                  />
                </summary>
                <p className="px-6 pb-6 text-base leading-relaxed text-white/65 md:px-8 md:pb-7">
                  {it.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
