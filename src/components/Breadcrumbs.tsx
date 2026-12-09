import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { absoluteUrl, localePath, type Locale } from "@/lib/site";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({
  locale,
  crumbs,
}: {
  locale: Locale;
  crumbs: Crumb[];
}) {
  const items = crumbs.map((c) => ({
    name: c.name,
    url: absoluteUrl(localePath(locale, c.path)),
  }));
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mx-auto max-w-7xl px-6 pt-12 text-xs text-white/45"
      >
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((c, i) => (
            <li key={`${c.name}-${i}`} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-white/30">/</span>}
              {i < crumbs.length - 1 ? (
                <Link
                  href={localePath(locale, c.path)}
                  className="transition hover:text-white"
                >
                  {c.name}
                </Link>
              ) : (
                <span className="text-white">{c.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
