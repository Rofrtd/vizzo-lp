import { FINAL_CTA } from "@/content/home";
import { MAILTO, SITE, TEL } from "@/lib/site";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";
import { Reveal } from "./motion/Reveal";
import { MailIcon, PhoneIcon } from "./ui";

export function FinalCTA() {
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-[var(--vz-bg)]">
      <AnimatedOrbs variant="cta" />
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <div className="vz-glass-strong mx-auto max-w-5xl rounded-[40px] px-6 py-14 text-center sm:px-10 md:p-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {FINAL_CTA.eyebrow}
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[1.0] tracking-tight text-white">
              {FINAL_CTA.title}
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg text-white/70">{FINAL_CTA.sub}</p>
            <div className="mt-12 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={MAILTO}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--vz-primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(228,46,255,0.6)] transition hover:bg-white hover:text-neutral-900"
              >
                <MailIcon />
                {SITE.contact.email}
              </a>
              <a
                href={TEL}
                className="vz-glass-chip inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/40"
              >
                <PhoneIcon />
                {FINAL_CTA.phoneLabel} {SITE.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
