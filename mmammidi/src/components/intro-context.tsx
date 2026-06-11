"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Intro } from "@/components/intro";

/**
 * Coordinates the cinematic intro with the rest of the page:
 * the hero, navbar and mobile bar wait for `done` before animating in.
 * `MotionConfig reducedMotion="user"` makes every animation respect
 * the visitor’s reduced-motion setting automatically.
 */
const IntroContext = createContext<{ done: boolean }>({ done: false });

export function IntroProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={{ done }}>
        <Intro onDone={() => setDone(true)} />
        {children}
      </IntroContext.Provider>
    </MotionConfig>
  );
}

export const useIntro = () => useContext(IntroContext);
