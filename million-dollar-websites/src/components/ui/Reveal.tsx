"use client";

import { m, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  /** Seconds to wait before animating in. */
  delay?: number;
  /** Pixels to rise while fading in. */
  y?: number;
  className?: string;
};

/** Scroll-triggered fade-and-rise. Renders static for reduced-motion users. */
export default function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.61, 0.35, 1] }}
      className={className}
    >
      {children}
    </m.div>
  );
}
