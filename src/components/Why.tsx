import { WHY } from "@/content/home";
import { Reveal } from "./motion/Reveal";
import { Eyebrow, SectionTitle } from "./ui";

export function Why() {
  return (
    <section id="why" className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>{WHY.eyebrow}</Eyebrow>
            <SectionTitle>{WHY.title}</SectionTitle>
          </Reveal>
          <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
            {WHY.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.06}>
                <div className="vz-divider-glow mb-6" />
                <dt className="font-display text-2xl tracking-tight text-white md:text-3xl">
                  {it.title}
                </dt>
                <dd className="mt-3 text-base leading-relaxed text-white/60">{it.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
