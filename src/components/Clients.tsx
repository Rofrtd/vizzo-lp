import Image from "next/image";
import { CLIENTS } from "@/content/home";
import { Reveal } from "./motion/Reveal";

export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="relative isolate bg-[var(--vz-bg)]">
      <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-20">
        <Reveal>
          <h2
            id="clients-title"
            className="text-center text-xs font-medium uppercase tracking-[0.25em] text-white/45"
          >
            {CLIENTS.title}
          </h2>
        </Reveal>
        {/* --logo is the side of a square with the area each logo should cover. */}
        <ul className="mt-10 grid grid-cols-3 items-center gap-x-4 gap-y-8 [--logo:44px] sm:grid-cols-4 sm:gap-x-6 sm:[--logo:54px] md:gap-y-12 lg:grid-cols-6 lg:[--logo:60px]">
          {CLIENTS.logos.map((l, i) => {
            const k = Math.sqrt(l.w / l.h);
            return (
              <Reveal key={l.name} as="li" delay={i * 0.03} className="flex justify-center">
                <Image
                  src={l.src}
                  alt={l.name}
                  width={l.w}
                  height={l.h}
                  sizes="180px"
                  unoptimized={l.src.endsWith(".svg")}
                  style={{
                    width: `min(100%, calc(var(--logo) * ${k.toFixed(3)}))`,
                    height: "auto",
                  }}
                  className="opacity-55 brightness-0 invert transition-opacity duration-300 hover:opacity-100"
                />
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
