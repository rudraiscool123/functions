"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BrowserFrame from "./ui/BrowserFrame";
import MiniSite, { type MiniTheme } from "./ui/MiniSite";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { IconCheck } from "./ui/icons";

const afterTheme: MiniTheme = {
  brand: "YOUR BUSINESS",
  domain: "yourbusiness.co.bw",
  accent: "#E6C27C",
  hero: "linear-gradient(120deg, #141008 0%, #4A3A14 50%, #B9852F 100%)",
  gallery: [
    "linear-gradient(135deg, #3E3110, #75591C)",
    "linear-gradient(135deg, #292008, #524012)",
    "linear-gradient(135deg, #524012, #8F6E22)",
  ],
};

/** The "before": a scattered Facebook-only presence. Deliberately generic — no real business. */
function BeforeMock() {
  return (
    <div aria-hidden className="flex h-full items-center justify-center bg-[#101216] p-5 sm:p-8">
      <div className="w-full max-w-[340px] space-y-3 opacity-90 grayscale">
        {/* Page header */}
        <div className="rounded-lg border border-white/[0.07] bg-[#181B21] p-3">
          <div className="h-12 rounded bg-gradient-to-r from-[#23262d] to-[#2c2f37]" />
          <div className="-mt-4 ml-3 flex items-end gap-2.5">
            <div className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#181B21] bg-[#33363e] text-sm font-bold text-white/40">
              ?
            </div>
            <div className="pb-1">
              <p className="text-[11px] font-bold text-white/70">Your Business</p>
              <p className="text-[9px] text-white/35">Page · 47 likes · No website listed</p>
            </div>
          </div>
        </div>

        {/* Old post with prices in comments */}
        <div className="-rotate-1 rounded-lg border border-white/[0.07] bg-[#181B21] p-3">
          <p className="text-[9px] text-white/30">Posted · 14 March 2023</p>
          <p className="mt-1.5 text-[11px] text-white/65">New stock has arrived!! Prices in the comments 👇👇</p>
          <div className="mt-2 h-16 rounded bg-[#22252c]" />
          <div className="mt-2 space-y-1.5 border-t border-white/[0.06] pt-2">
            <p className="rounded-full bg-[#22252c] px-2.5 py-1 text-[9px] text-white/45">
              💬 How much for delivery to Mogoditshane?
            </p>
            <p className="rounded-full bg-[#22252c] px-2.5 py-1 text-[9px] text-white/45">
              💬 Hello?? Are you still open?
            </p>
            <p className="px-2.5 text-[8px] italic text-white/25">Seen · no reply yet</p>
          </div>
        </div>

        {/* Scattered info */}
        <div className="rotate-[0.6deg] rounded-lg border border-white/[0.07] bg-[#181B21] p-3">
          <p className="text-[11px] text-white/65">Are we open tomorrow? Check our other page for the number 🙏</p>
        </div>
      </div>
    </div>
  );
}

/** The "after": a premium website presence. */
function AfterMock() {
  return (
    <div aria-hidden className="relative flex h-full items-center justify-center overflow-hidden bg-gradient-to-br from-ink via-graphite to-[#1A150C] p-5 sm:p-8">
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-500/15 blur-[80px]" />
      <div className="relative w-full max-w-[360px]">
        <BrowserFrame domain={afterTheme.domain}>
          <MiniSite theme={afterTheme} />
        </BrowserFrame>
        <span className="absolute -bottom-3 right-6 flex items-center gap-1.5 rounded-full bg-whatsapp px-3 py-1.5 text-[10px] font-bold text-ink shadow-glow-whatsapp">
          ● WhatsApp enquiry — 1 tap
        </span>
      </div>
    </div>
  );
}

const takeaways = [
  "Customers trust you at first glance",
  "Enquiries start with one WhatsApp tap",
  "Prices, photos, maps — all in one place",
];

export default function BeforeAfter() {
  const [pos, setPos] = useState(88);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const animated = useRef(false);

  // Auto-sweep the divider once when the slider scrolls into view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;
        if (reduced) {
          setPos(50);
          return;
        }
        const start = performance.now();
        const tween = (t: number) => {
          const k = Math.min((t - start) / 1300, 1);
          const ease = 1 - Math.pow(1 - k, 3);
          setPos(88 - 38 * ease);
          if (k < 1 && !dragging.current) requestAnimationFrame(tween);
        };
        requestAnimationFrame(tween);
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const updateFromX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(94, Math.max(6, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    animated.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateFromX(e.clientX);
  };

  return (
    <section id="transformation" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="Before & After"
          title={
            <>
              The upgrade your customers can{" "}
              <span className="font-accent italic font-normal text-gold-gradient">feel.</span>
            </>
          }
          lead="Drag the divider. Same business, same prices, same people — a completely different first impression."
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 max-w-4xl lg:mt-16">
            <div
              ref={containerRef}
              onPointerDown={onPointerDown}
              onPointerMove={(e) => dragging.current && updateFromX(e.clientX)}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
              className="relative aspect-[4/5] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl border border-white/10 shadow-elevated sm:aspect-[16/10]"
            >
              <BeforeMock />
              <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
                <AfterMock />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/60 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-white/60 backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-gold-400/40 bg-ink/80 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-300 backdrop-blur-sm">
                After
              </span>

              {/* Divider handle */}
              <div className="absolute inset-y-0" style={{ left: `${pos}%` }}>
                <div className="absolute inset-y-0 -ml-px w-0.5 bg-gold-400 shadow-glow-gold" />
                <button
                  type="button"
                  role="slider"
                  aria-label="Compare before and after"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(pos)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") setPos((p) => Math.max(6, p - 5));
                    if (e.key === "ArrowRight") setPos((p) => Math.min(94, p + 5));
                  }}
                  className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-gold-300/60 bg-gold-gradient text-ink shadow-glow-gold-lg"
                >
                  <span aria-hidden className="text-sm font-bold tracking-tighter">⟷</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
          {takeaways.map((item, i) => (
            <Reveal key={item} delay={0.15 + i * 0.08}>
              <p className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-card px-5 py-4 text-sm leading-snug text-cream/90">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/15">
                  <IconCheck className="h-3 w-3 text-gold-400" />
                </span>
                {item}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
