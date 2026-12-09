import Image from "next/image";
import Link from "next/link";
import { getDict } from "@/lib/i18n";
import { SITE, type Locale, localePath } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const year = new Date().getFullYear();

  const explore = [
    { label: t.nav.work, href: localePath(locale, "work") },
    { label: t.nav.about, href: localePath(locale, "about") },
    { label: t.nav.contact, href: localePath(locale, "contact") },
  ];
  const services = [
    { label: t.services.content.cardTitle, href: localePath(locale, "services/content") },
    { label: t.services.branding.cardTitle, href: localePath(locale, "services/branding") },
    { label: t.services.growth.cardTitle, href: localePath(locale, "services/growth") },
    { label: t.services.automation.cardTitle, href: localePath(locale, "services/automation") },
  ];

  return (
    <footer className="relative isolate border-t border-white/5 bg-[var(--vz-bg)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(228,46,255,0.10),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={localePath(locale)} className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Vizzo Digital"
                width={36}
                height={36}
                className="h-9 w-9"
              />
              <span className="font-display text-2xl tracking-tight text-white">
                Vizzo
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {t.footer.tagline}
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.25em] text-white/40">
              {t.footer.presence}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {t.footer.sections.services}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="transition hover:text-[var(--vz-primary)]"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {t.footer.sections.explore}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {explore.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="transition hover:text-[var(--vz-primary)]"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                {t.footer.sections.follow}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[var(--vz-primary)]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[var(--vz-primary)]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[var(--vz-primary)]"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="vz-divider-glow mt-16" />
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/50 md:flex-row md:items-center">
          <p>{t.footer.rights(year)}</p>
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${SITE.contact.email}`}
              className="transition hover:text-white"
            >
              {SITE.contact.email}
            </a>
            <a
              href={`tel:${SITE.contact.phone}`}
              className="transition hover:text-white"
            >
              {SITE.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
