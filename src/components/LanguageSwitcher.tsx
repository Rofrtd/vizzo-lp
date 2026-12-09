"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { SITE, type Locale } from "@/lib/site";

const LABELS: Record<Locale, { flag: string; short: string; full: string }> = {
  en: { flag: "🇦🇺", short: "EN", full: "English" },
  pt: { flag: "🇧🇷", short: "PT", full: "Português" },
};

function swapLocale(pathname: string, target: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return `/${target}`;
  if ((SITE.locales as readonly string[]).includes(segments[0])) {
    segments[0] = target;
  } else {
    segments.unshift(target);
  }
  return `/${segments.join("/")}`;
}

export function LanguageSwitcher({ current }: { current: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? `/${current}`;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="vz-glass-chip flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-white/85 transition hover:text-white"
      >
        <span aria-hidden>{LABELS[current].flag}</span>
        <span>{LABELS[current].short}</span>
        <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.19l3.71-3.96a.75.75 0 111.08 1.04l-4.25 4.54a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          className="vz-glass-strong absolute right-0 mt-2 w-40 overflow-hidden rounded-2xl text-sm shadow-2xl"
        >
          {SITE.locales.map((l) => (
            <li key={l}>
              <Link
                href={swapLocale(pathname, l)}
                onClick={() => setOpen(false)}
                hrefLang={l === "pt" ? "pt-BR" : "en-AU"}
                className={`flex items-center gap-2 px-3 py-2 transition hover:bg-white/10 ${
                  l === current ? "text-white" : "text-white/70"
                }`}
              >
                <span aria-hidden>{LABELS[l].flag}</span>
                <span>{LABELS[l].full}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
