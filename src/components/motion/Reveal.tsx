"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  as?: "div" | "section" | "article" | "header" | "footer" | "li";
};

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  once = true,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  // Mount-aware: SSR / first paint renders content at full opacity so crawlers,
  // no-JS users and slow hydration paths never see a blank section. Once the
  // client mounts, we hand off to framer-motion for the actual fade-up.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const props: HTMLMotionProps<"div"> = {
    initial: !mounted || reduce ? false : { opacity: 0, y, filter: "blur(6px)" },
    whileInView:
      !mounted || reduce
        ? undefined
        : { opacity: 1, y: 0, filter: "blur(0px)" },
    viewport: { once, margin: "-80px" },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] },
    className,
  };

  const C = motion[as] as typeof motion.div;
  return <C {...props}>{children}</C>;
}
