import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "pt"] as const;
const DEFAULT_LOCALE = "en";
type Locale = (typeof LOCALES)[number];

function pickLocale(request: NextRequest): Locale {
  const header = request.headers.get("accept-language") ?? "";
  const lower = header.toLowerCase();

  const ranked = lower
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.trim(), q: q ? parseFloat(q) : 1 };
    })
    .filter((p) => p.tag.length > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of ranked) {
    if (tag.startsWith("pt")) return "pt";
    if (tag.startsWith("en")) return "en";
  }
  return DEFAULT_LOCALE;
}

function detectLocaleFromPath(pathname: string): Locale | null {
  for (const l of LOCALES) {
    if (pathname === `/${l}` || pathname.startsWith(`/${l}/`)) return l;
  }
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const fromPath = detectLocaleFromPath(pathname);

  if (fromPath) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-vz-locale", fromPath);
    requestHeaders.set("x-vz-pathname", pathname);
    const res = NextResponse.next({ request: { headers: requestHeaders } });
    res.headers.set("Vary", "Accept-Language");
    return res;
  }

  const locale = pickLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  if (search) url.search = search;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language");
  return res;
}

export const config = {
  matcher: [
    "/((?!_next/|api/|.*\\.(?:ico|png|jpg|jpeg|svg|gif|webp|avif|css|js|woff|woff2|ttf|map|xml|txt|json|webmanifest)$).*)",
  ],
};
