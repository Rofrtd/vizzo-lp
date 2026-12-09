import { SERVICES } from "@/content/home";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";
import { Reveal } from "./motion/Reveal";
import { CheckIcon, Eyebrow, SectionTitle } from "./ui";

type ServiceKey = (typeof SERVICES.items)[number]["key"];

function ServiceIcon({ name }: { name: ServiceKey }) {
  const common = {
    className: "h-6 w-6",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "software") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 8.5h18M9 13l-2 2 2 2M15 13l2 2-2 2" />
      </svg>
    );
  }
  if (name === "ai") {
    return (
      <svg {...common}>
        <path d="M12 3l1.8 4.6L18.5 9.4l-4.7 1.8L12 16l-1.8-4.8L5.5 9.4l4.7-1.8z" />
        <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="5.5" cy="6" r="2.5" />
      <circle cx="18.5" cy="12" r="2.5" />
      <circle cx="5.5" cy="18" r="2.5" />
      <path d="M8 6h3.5a3 3 0 013 3v0a3 3 0 003 3M8 18h3.5a3 3 0 003-3v0a3 3 0 013-3" />
    </svg>
  );
}

const ACCENTS: Record<ServiceKey, string> = {
  software: "text-[var(--vz-primary)] bg-[var(--vz-primary)]/12 border-[var(--vz-primary)]/25",
  ai: "text-[#b28bff] bg-[var(--vz-violet)]/15 border-[var(--vz-violet)]/30",
  automation: "text-[var(--vz-cyan)] bg-[var(--vz-cyan)]/10 border-[var(--vz-cyan)]/25",
};

export function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[var(--vz-bg)]"
    >
      <AnimatedOrbs variant="section" />
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>{SERVICES.eyebrow}</Eyebrow>
              <SectionTitle className="max-w-3xl">{SERVICES.title}</SectionTitle>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-white/60">
              {SERVICES.sub}
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {SERVICES.items.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08} className="h-full">
              <article className="vz-glass-card flex h-full flex-col p-8 md:p-10">
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${ACCENTS[s.key]}`}
                >
                  <ServiceIcon name={s.key} />
                </span>
                <h3 className="mt-8 font-display text-3xl font-medium leading-tight tracking-tight text-white md:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-base leading-relaxed text-white/65">{s.body}</p>
                <ul className="mt-8 space-y-2.5 border-t border-white/5 pt-6 text-sm text-white/75">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-3">
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-white/40" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
