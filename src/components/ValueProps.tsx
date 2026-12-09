import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { Reveal } from "./motion/Reveal";

export function ValueProps({ locale }: { locale: Locale }) {
  const items = getDict(locale).home.valueProps;
  return (
    <section className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-36">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.08}
              className="relative bg-[var(--vz-bg)]/85 p-8 backdrop-blur-xl md:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--vz-primary)]">
                {item.kicker}
              </p>
              <h3 className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-white md:text-5xl">
                {item.title}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-white/65">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
