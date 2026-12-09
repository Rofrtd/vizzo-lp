import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { Reveal } from "./motion/Reveal";

export function ICPStrip({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.icpStrip;
  return (
    <section className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <Reveal>
          <div className="vz-glass-strong rounded-3xl p-8 md:p-12">
            <p className="font-display text-3xl leading-snug tracking-tight text-white md:text-5xl">
              {t.title}
            </p>
            <ul className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              {t.cities.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <span className="inline-block h-1 w-1 rounded-full bg-[var(--vz-primary)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
