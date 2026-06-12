"use client";

import { m, useReducedMotion } from "framer-motion";
import { waLinks } from "@/lib/site";
import { CTA } from "./ui/buttons";
import BrowserFrame from "./ui/BrowserFrame";
import HeroOrb from "./ui/HeroOrb";
import MiniSite, { type MiniTheme } from "./ui/MiniSite";

const restaurantTheme: MiniTheme = {
  brand: "SESWAA HOUSE",
  domain: "seswaahouse.co.bw",
  accent: "#E8865A",
  hero: "linear-gradient(120deg, #2A1208 0%, #6B2F14 45%, #C4642E 100%)",
  gallery: [
    "linear-gradient(135deg, #5C2710, #A85420)",
    "linear-gradient(135deg, #3D1A0B, #7A3A18)",
    "linear-gradient(135deg, #6E3013, #C4642E)",
  ],
};

const salonTheme: MiniTheme = {
  brand: "CROWN & GLORY",
  domain: "crownglory.co.bw",
  accent: "#D98BA6",
  hero: "linear-gradient(120deg, #1F0E16 0%, #57243B 50%, #9C4467 100%)",
  gallery: [
    "linear-gradient(135deg, #4A1E33, #8A3D5C)",
    "linear-gradient(135deg, #2E1322, #5C2740)",
    "linear-gradient(135deg, #5C2740, #A04E6E)",
  ],
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.09, ease: [0.21, 0.61, 0.35, 1] as const },
  }),
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="grain relative overflow-hidden">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-gold-500/[0.09] blur-[140px]" />
        <div className="absolute -right-32 top-1/3 h-[480px] w-[480px] rounded-full bg-sky-500/[0.07] blur-[140px]" />
        <div className="pattern-tswana absolute inset-0 opacity-[0.035] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-36 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:pb-32 lg:pt-44">
        {/* ------ Copy column ------ */}
        <div className="relative z-10">
          <m.div variants={fadeUp} initial={reduce ? false : "hidden"} animate="show" custom={0}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold-400/30 bg-gold-400/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span aria-hidden className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-gold-400" />
              Portfolio launch offer — first Botswana clients
            </span>
          </m.div>

          <m.h1
            variants={fadeUp}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={1}
            className="mt-7 font-display text-[2.65rem] font-bold leading-[1.04] tracking-tightest text-cream sm:text-6xl lg:text-[4.1rem] text-balance"
          >
            Botswana businesses deserve websites that{" "}
            <em className="font-accent font-normal not-italic">
              <span className="font-accent italic text-gold-gradient">look expensive</span>
            </em>{" "}
            — and bring customers.
          </m.h1>

          <m.p
            variants={fadeUp}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            I design premium websites and WhatsApp-first ad systems for businesses in Botswana.
            While I build my local portfolio, a limited number of businesses get a{" "}
            <strong className="font-semibold text-cream">P20,000-level website for P4,000</strong> — with a
            free homepage preview before you pay anything.
          </m.p>

          {/* Price anchor */}
          <m.div
            variants={fadeUp}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={3}
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-muted">
              <s className="opacity-70">P20,000 value</s>
            </span>
            <span aria-hidden className="text-gold-400">→</span>
            <span className="rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-2 text-sm font-bold text-gold-300 shadow-glow-gold">
              P4,000 portfolio price
            </span>
            <span className="rounded-full border border-sky-400/30 bg-sky-400/[0.06] px-4 py-2 text-sm font-medium text-sky-300">
              Free preview first
            </span>
          </m.div>

          {/* CTAs */}
          <m.div
            variants={fadeUp}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={4}
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <CTA href={waLinks.claim} variant="gold" size="lg">
              Claim Portfolio Price
            </CTA>
            <CTA href="#demos" variant="ghost" size="lg">
              See Demo Projects
            </CTA>
          </m.div>

          <m.p
            variants={fadeUp}
            initial={reduce ? false : "hidden"}
            animate="show"
            custom={5}
            className="mt-6 text-sm text-faint"
          >
            No deposit for the preview. If you don&apos;t love it, you pay nothing.
          </m.p>
        </div>

        {/* ------ Visual column ------ */}
        <m.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.21, 0.61, 0.35, 1] }}
          className="relative mx-auto h-[420px] w-full max-w-[560px] sm:h-[520px] lg:h-[580px]"
          aria-hidden
        >
          <HeroOrb className="absolute inset-0 h-full w-full" />

          {/* Floating site mockups */}
          <div className="absolute right-0 top-[8%] w-[62%] max-w-[330px] animate-float-slow [--float-rotate:2deg]">
            <BrowserFrame domain={restaurantTheme.domain} className="shadow-card-hover">
              <MiniSite theme={restaurantTheme} />
            </BrowserFrame>
          </div>
          <div className="absolute bottom-[6%] left-0 w-[54%] max-w-[290px] animate-float-slower [--float-rotate:-2.5deg]">
            <BrowserFrame domain={salonTheme.domain} className="shadow-elevated">
              <MiniSite theme={salonTheme} compact />
            </BrowserFrame>
          </div>

          {/* Floating proof chip */}
          <div className="absolute left-[6%] top-[16%] animate-float-slow rounded-full border border-gold-400/30 bg-ink/80 px-4 py-2 text-xs font-semibold text-gold-300 backdrop-blur-md [animation-delay:1.2s]">
            ✦ Built in Gaborone
          </div>
        </m.div>
      </div>

      {/* Scroll indicator */}
      <div aria-hidden className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-faint">Scroll</span>
        <span className="relative h-9 w-[1px] overflow-hidden bg-white/10">
          <span className="absolute left-0 top-0 h-3.5 w-full animate-scroll-hint bg-gold-400" />
        </span>
      </div>
    </section>
  );
}
