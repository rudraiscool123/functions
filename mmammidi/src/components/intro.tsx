"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/icons";
import { site } from "@/config/site";

/**
 * Cinematic opening sequence (~6s, skippable).
 * Pure typography, light and texture — no stock or AI imagery.
 * Auto-enters when the progress line completes; Enter/Esc/Space
 * or the button skip straight in. Skipped entirely for visitors
 * who prefer reduced motion.
 */
const AUTO_ENTER_MS = 5600;
const T = { emblem: 0.2, kicker: 1.05, word: 1.3, line: 2.6, rule: 3.2, button: 1.5 };

const LETTERS = site.name.split("");

export function Intro({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);
  const prefersReduced = useReducedMotion();

  /* Reduced motion → no intro at all (globals.css also hides it instantly). */
  useEffect(() => {
    if (!prefersReduced) return;
    const raf = requestAnimationFrame(() => setVisible(false));
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  /* Auto-enter after the sequence finishes. */
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setVisible(false), AUTO_ENTER_MS);
    return () => clearTimeout(t);
  }, [visible]);

  /* Keyboard skip. */
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === "Escape" || e.key === " ") {
        e.preventDefault();
        setVisible(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  /* Hold the page still while the curtain is up. */
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="intro"
          id="intro-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Mmammidi"
          className="fixed inset-0 z-[80] overflow-hidden bg-ink"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: prefersReduced ? 0 : 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* ambience */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 32%, rgba(214,168,78,.10), transparent 70%), radial-gradient(45% 40% at 18% 88%, rgba(194,86,42,.08), transparent 70%)",
            }}
          />
          <div className="grain" />

          <motion.div
            className="relative flex h-full flex-col items-center justify-center px-6 text-center"
            exit={{ y: -48, opacity: 0, transition: { duration: 0.55, ease: "easeIn" } }}
          >
            {/* emblem — gold ring drawing itself around an M */}
            <div className="relative mb-8 size-[4.6rem]">
              <svg viewBox="0 0 80 80" className="absolute inset-0" aria-hidden="true">
                <motion.circle
                  cx="40"
                  cy="40"
                  r="37"
                  fill="none"
                  stroke="var(--color-gold)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.8"
                  transform="rotate(-90 40 40)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: T.emblem, duration: 1.15, ease: "easeInOut" }}
                />
              </svg>
              <motion.span
                className="absolute inset-0 flex items-center justify-center font-display text-3xl font-light italic text-gold"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: T.emblem + 0.55, duration: 0.7 }}
              >
                M
              </motion.span>
            </div>

            <motion.p
              className="text-[11px] font-semibold uppercase tracking-[0.42em] text-sand"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: T.kicker, duration: 0.7 }}
            >
              Gaborone · Botswana
            </motion.p>

            <h1 className="mt-4 font-display text-[clamp(3.1rem,14vw,7rem)] font-light leading-none tracking-tight text-cream">
              <span className="sr-only">{site.name}</span>
              <span aria-hidden="true">
                {LETTERS.map((ch, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: T.word + i * 0.055, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.p
              className="mt-5 font-display text-lg font-light italic text-gold md:text-2xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: T.line, duration: 0.8 }}
            >
              Setswana soul food, cooked the slow way.
            </motion.p>

            <motion.div
              className="hairline mt-8 w-40"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: T.rule, duration: 0.9, ease: "easeOut" }}
            />

            {/* skip / enter */}
            <motion.button
              type="button"
              autoFocus
              onClick={() => setVisible(false)}
              className="absolute bottom-12 inline-flex items-center gap-2.5 rounded-full border border-cream/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-sand transition-colors duration-300 hover:border-gold/70 hover:text-gold"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: T.button, duration: 0.7 }}
            >
              Enter the site
              <Icon name="arrow-right" className="size-3.5" />
            </motion.button>
          </motion.div>

          {/* auto-enter progress line */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold/70"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: AUTO_ENTER_MS / 1000, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
