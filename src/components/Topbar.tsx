import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/site";
import { localePath } from "@/lib/site";

export function Topbar({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const nav = [
    { label: t.nav.services, href: localePath(locale, "services") },
    { label: t.nav.work, href: localePath(locale, "work") },
    { label: t.nav.about, href: localePath(locale, "about") },
    { label: t.nav.contact, href: localePath(locale, "contact") },
  ];

  return (
    <header className="sticky top-3 z-50 mx-3 md:top-5 md:mx-6">
      <div className="vz-glass-strong mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3 md:h-16 md:px-5">
        <Link
          href={localePath(locale)}
          aria-label="Vizzo Digital — Home"
          className="flex items-center gap-2"
        >
          <Image
            src="/logo.png"
            alt="Vizzo Digital"
            width={28}
            height={28}
            priority
            className="h-7 w-7"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            vizzo
          </span>
        </Link>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-white/65 md:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 md:gap-3">
          <Link
            href={localePath(locale, "contact")}
            className="hidden rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-neutral-900 transition hover:bg-[var(--vz-primary)] hover:text-white md:inline-flex"
          >
            {t.nav.cta}
          </Link>
          <LanguageSwitcher current={locale} />
        </div>
      </div>
    </header>
  );
}
