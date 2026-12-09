import Image from "next/image";
import { getDict } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

const PARTNERS = [
  { src: "/logo-automacao.png", name: "Automacao" },
  { src: "/logo-conecta.png", name: "Conecta" },
  { src: "/logo-infynia.png", name: "Infynia" },
  { src: "/logo-lexmaile.png", name: "Lexmaile" },
  { src: "/logo-ns.png", name: "NS" },
  { src: "/logo-orbis.png", name: "Orbis" },
  { src: "/logo-loja-buchele.png", name: "Loja Buchele" },
  { src: "/logo-cc.png", name: "CC" },
  { src: "/logo-rockbar.png", name: "Rockbar" },
];

export function PartnersStrip({ locale }: { locale: Locale }) {
  const t = getDict(locale).home.partners;
  const loop = [...PARTNERS, ...PARTNERS];
  return (
    <section className="relative isolate border-y border-white/5 bg-[var(--vz-bg)]/95">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(122,59,255,0.10),transparent_70%)]"
      />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <p className="text-center text-xs font-medium uppercase tracking-[0.25em] text-white/45">
          {t.title}
        </p>
        <div className="vz-marquee mt-10" aria-hidden>
          <div className="vz-marquee-track">
            {loop.map((p, i) => (
              <div
                key={`${p.src}-${i}`}
                className="flex h-14 w-36 items-center justify-center"
              >
                <Image
                  src={p.src}
                  alt={p.name}
                  width={144}
                  height={56}
                  className="h-10 w-auto object-contain opacity-60 brightness-0 invert transition hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
        <ul className="sr-only">
          {PARTNERS.map((p) => (
            <li key={p.name}>{p.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
