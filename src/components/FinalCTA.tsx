import { getDict } from "@/lib/i18n";
import { SITE, type Locale } from "@/lib/site";
import { Reveal } from "./motion/Reveal";
import { AnimatedOrbs } from "./motion/AnimatedOrbs";

export function FinalCTA({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.finalCta;
  const wa = `https://wa.me/${SITE.contact.whatsapp}?text=${encodeURIComponent(
    t.whatsappMessage,
  )}`;
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[var(--vz-bg)]"
    >
      <AnimatedOrbs variant="cta" />
      <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
        <Reveal>
          <div className="vz-glass-strong mx-auto max-w-5xl rounded-[40px] p-10 text-center md:p-20">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--vz-primary)]">
              {t.eyebrow}
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-tight text-white md:text-8xl">
              {t.title}
            </h2>
            <p className="mx-auto mt-7 max-w-2xl text-lg text-white/70">{t.sub}</p>
            <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--vz-primary)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_20px_50px_-15px_rgba(228,46,255,0.6)] transition hover:bg-white hover:text-neutral-900"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.52 3.478A11.933 11.933 0 0012.004.001C5.373.001-.001 5.375-.001 12.006a11.9 11.9 0 001.7 6.036L0 24l6.182-1.624A11.96 11.96 0 0012.004 24c6.63 0 12.004-5.374 12.004-11.994 0-3.205-1.248-6.217-3.488-8.528z" />
                </svg>
                {t.primary}
              </a>
              <a
                href={`tel:${SITE.contact.phone}`}
                className="vz-glass-chip inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/40"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M6.62 10.79a15.46 15.46 0 006.59 6.59l2.2-2.2a1 1 0 01.99-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1v3.5a1 1 0 01-1 1C10.48 22 2 13.52 2 3.5A1 1 0 013 2.5H6.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57.12.36.04.77-.25 1.05l-2.2 2.17z" />
                </svg>
                {t.secondary}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
