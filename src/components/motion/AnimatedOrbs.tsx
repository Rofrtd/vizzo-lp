"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type Variant = "hero" | "section" | "cta";

export function AnimatedOrbs({ variant = "section" }: { variant?: Variant }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const o1 = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 0.9, 0.55]);

  const palette: Record<Variant, { c1: string; c2: string; c3: string }> = {
    hero: {
      c1: "rgba(228,46,255,0.55)",
      c2: "rgba(122,59,255,0.5)",
      c3: "rgba(43,216,255,0.28)",
    },
    section: {
      c1: "rgba(228,46,255,0.3)",
      c2: "rgba(122,59,255,0.25)",
      c3: "rgba(43,216,255,0.15)",
    },
    cta: {
      c1: "rgba(228,46,255,0.7)",
      c2: "rgba(122,59,255,0.55)",
      c3: "rgba(43,216,255,0.3)",
    },
  };
  const p = palette[variant];

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
    >
      <motion.div
        className="vz-orb vz-orb-1"
        style={{
          y: y1,
          opacity: o1,
          background: `radial-gradient(circle at center, ${p.c1}, transparent 70%)`,
          width: "55vw",
          height: "55vw",
          top: "-12vw",
          left: "-12vw",
        }}
      />
      <motion.div
        className="vz-orb vz-orb-2"
        style={{
          y: y2,
          background: `radial-gradient(circle at center, ${p.c2}, transparent 70%)`,
          width: "45vw",
          height: "45vw",
          top: "10vw",
          right: "-10vw",
        }}
      />
      <motion.div
        className="vz-orb vz-orb-3"
        style={{
          y: y3,
          background: `radial-gradient(circle at center, ${p.c3}, transparent 70%)`,
          width: "40vw",
          height: "40vw",
          bottom: "-15vw",
          left: "30vw",
        }}
      />
    </div>
  );
}
