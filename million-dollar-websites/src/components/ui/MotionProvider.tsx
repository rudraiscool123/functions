"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Loads only the DOM-animation subset of Framer Motion (~i.e. tree-shaken),
 * keeping the bundle lean for mobile-data visitors.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
