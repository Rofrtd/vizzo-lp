import Image from "next/image";
import { NAV } from "@/content/home";
import { MAILTO, SITE, TEL } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate border-t border-white/5 bg-[var(--vz-bg)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(228,46,255,0.10),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <a href="#top" className="flex w-fit items-center gap-2.5">
              <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9" />
              <span className="font-display text-2xl tracking-tight text-white">
                Vizzo Digital
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              {SITE.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                On this page
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="transition hover:text-[var(--vz-primary)]">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a href={MAILTO} className="transition hover:text-[var(--vz-primary)]">
                    {SITE.contact.email}
                  </a>
                </li>
                <li>
                  <a href={TEL} className="transition hover:text-[var(--vz-primary)]">
                    {SITE.contact.phoneDisplay}
                  </a>
                </li>
                <li className="text-white/55">Sydney, Australia</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="vz-divider-glow mt-14" />
        <div className="mt-8 flex flex-col gap-2 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>ABN {SITE.legal.abn}</p>
        </div>
      </div>
    </footer>
  );
}
