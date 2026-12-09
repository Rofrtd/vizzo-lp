import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#07060c] text-white">
        <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_50%_30%,rgba(228,46,255,0.18),transparent_70%)]"
          />
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/45">
            404
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium tracking-tight md:text-7xl">
            Page not found
          </h1>
          <p className="mt-5 max-w-md text-white/70">
            We couldn&apos;t find that page. Try one of these instead.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/en"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:bg-[var(--vz-primary)] hover:text-white"
            >
              Home (EN)
            </Link>
            <Link
              href="/pt"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Início (PT)
            </Link>
            <Link
              href="/en/services"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Services
            </Link>
            <Link
              href="/en/contact"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
