import Image from "next/image";
import { NAV } from "@/content/home";

export function Topbar() {
  return (
    <header className="sticky top-3 z-50 mx-3 md:top-5 md:mx-6">
      <div className="vz-glass-strong mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3 md:h-16 md:px-5">
        <a href="#top" aria-label="Vizzo Digital, back to top" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt=""
            width={28}
            height={28}
            priority
            className="h-7 w-7"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            Vizzo Digital
          </span>
        </a>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-white/65 md:flex"
        >
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold text-neutral-900 transition hover:bg-[var(--vz-primary)] hover:text-white"
        >
          Book a call
        </a>
      </div>
    </header>
  );
}
