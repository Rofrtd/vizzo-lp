import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";
import { Reveal } from "./motion/Reveal";

export function FAQ({
  title,
  items,
}: {
  title: string;
  items: Array<{ q: string; a: string }>;
}) {
  return (
    <section className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-4xl px-6 py-28 md:py-36">
        <Reveal>
          <h2 className="font-display text-4xl font-medium leading-[1.02] tracking-tight text-white md:text-6xl">
            {title}
          </h2>
        </Reveal>
        <dl className="mt-14 space-y-3">
          {items.map((it, i) => (
            <Reveal key={it.q} delay={i * 0.05}>
              <div className="vz-glass-card rounded-2xl p-6 md:p-8">
                <dt className="font-display text-lg font-medium tracking-tight text-white md:text-xl">
                  {it.q}
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-white/65">
                  {it.a}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
