"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/** Setswana dishes drifting past — editorial divider between hero and menu. */
const WORDS = ["Seswaa", "Bogobe", "Morogo", "Dikgobe", "Chakalaka", "Magwinya"];

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 38,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="relative select-none overflow-hidden border-y border-cream/8 bg-coal/50 py-6"
    >
      <div ref={trackRef} className="flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className="text-outline-gold px-7 font-display text-3xl font-light italic tracking-wide md:text-5xl">
            {w}
          </span>
          <span className="size-1.5 rounded-full bg-gold/50" />
        </span>
      ))}
    </div>
  );
}
