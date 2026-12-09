import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-white/45">404</p>
      <h1 className="mt-4 font-display text-5xl md:text-7xl">Page not found</h1>
      <Link
        href="/"
        className="mt-10 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition hover:bg-vz-primary hover:text-white"
      >
        Back to home
      </Link>
    </main>
  );
}
