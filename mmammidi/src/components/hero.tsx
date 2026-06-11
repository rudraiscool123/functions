"use client";

import type { PointerEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PlateArt } from "@/components/plate-art";
import { Icon, type IconName } from "@/components/icons";
import { LinkButton } from "@/components/ui";
import { useIntro } from "@/components/intro-context";
import { waLink, waMessages } from "@/lib/wa";
import { hoursNote, menu } from "@/config/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const { done } = useIntro();

  /* Pointer parallax — desktop only (ignored for touch). */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 110, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 110, damping: 18 });
  const chipX = useSpring(useTransform(mx, [-0.5, 0.5], [10, -10]), { stiffness: 90, damping: 16 });
  const chipY = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 90, damping: 16 });

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="top"
      aria-label="Welcome"
      onPointerMove={onPointerMove}
      className="relative flex min-h-svh items-center overflow-hidden pt-28 pb-24 md:pt-32"
    >
      {/* ambience: warm glows + grain + vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 44% at 78% 24%, rgba(214,168,78,.13), transparent 70%), radial-gradient(40% 36% at 8% 86%, rgba(194,86,42,.09), transparent 70%), radial-gradient(90% 70% at 50% 110%, rgba(0,0,0,.5), transparent 60%)",
        }}
      />
      <div className="grain" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
        {/* ── copy ─────────────────────────────────────────────── */}
        <motion.div variants={container} initial="hidden" animate={done ? "show" : "hidden"}>
          <motion.p
            variants={fadeUp}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold"
          >
            <span className="hairline w-9" aria-hidden="true" />
            Traditional Setswana kitchen · Gaborone
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-[clamp(2.7rem,8.6vw,5.4rem)] font-light leading-[1.03] tracking-tight text-cream"
          >
            The taste of{" "}
            <em className="bg-gradient-to-r from-gold-2 to-gold bg-clip-text font-light italic text-transparent">
              home
            </em>
            ,<br className="hidden sm:block" /> served with{" "}
            <em className="bg-gradient-to-r from-gold-2 to-gold bg-clip-text font-light italic text-transparent">
              pride
            </em>
            .
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-sand md:text-lg">
            Tender seswaa, creamy pap and slow-simmered stews — cooked the way
            Botswana remembers, ready for your table, your office or your big day.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3.5">
            <LinkButton href={waLink(waMessages.order)} external icon="whatsapp">
              Order on WhatsApp
            </LinkButton>
            <LinkButton href="#menu" variant="outline">
              View Menu
            </LinkButton>
            <LinkButton href="#catering" variant="ghost" iconAfter="arrow-right" className="px-2">
              Book Catering
            </LinkButton>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-medium uppercase tracking-[0.18em] text-stone"
          >
            Generous plates
            <Dot />
            Pre-order for pickup
            <Dot />
            Catering for every occasion
          </motion.p>
        </motion.div>

        {/* ── plate composition ────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={done ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-[min(74vw,420px)] lg:w-[460px]"
          style={{ perspective: 1100 }}
        >
          <motion.div style={{ rotateX, rotateY }}>
            <PlateArt variant="seswaa" animated label="Stylised seswaa plate artwork" />
          </motion.div>

          {/* floating cards — pull live data from the menu config */}
          <motion.div style={{ x: chipX, y: chipY }} className="absolute inset-0" aria-hidden="false">
            <FloatChip className="-left-2 top-[9%] sm:-left-6" icon="star" duration="5.2s">
              <strong>{menu[0].name}</strong>
              <span>
                {menu[0].tag} · {menu[0].price}
              </span>
            </FloatChip>
            <FloatChip
              className="-right-2 top-[48%] hidden sm:flex md:-right-8"
              icon="clock"
              duration="6.4s"
              delay="-2.1s"
            >
              <strong>{hoursNote}</strong>
              <span>Walk-ins &amp; pre-orders</span>
            </FloatChip>
            <FloatChip className="bottom-[2%] left-[4%] sm:bottom-[5%]" icon="sparkle" duration="7.1s" delay="-3.4s">
              <strong>Catering 10 – 500+ guests</strong>
              <span>Weddings · offices · events</span>
            </FloatChip>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#menu"
        aria-label="Scroll to the menu"
        initial={{ opacity: 0 }}
        animate={done ? { opacity: 1 } : {}}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-stone transition-colors hover:text-gold md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <Icon name="chevron-down" className="size-4 motion-safe:animate-bounce" />
      </motion.a>
    </section>
  );
}

function Dot() {
  return (
    <span aria-hidden="true" className="size-1 rounded-full bg-gold/60" />
  );
}

function FloatChip({
  children,
  className = "",
  icon,
  duration,
  delay,
}: {
  children: React.ReactNode;
  className?: string;
  icon: IconName;
  duration?: string;
  delay?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-3 rounded-2xl border border-cream/12 bg-ink/75 px-4 py-3 shadow-[0_24px_50px_-20px_rgba(0,0,0,.7)] backdrop-blur-md motion-safe:animate-floaty ${className}`}
      style={{ animationDuration: duration, animationDelay: delay }}
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/12 text-gold">
        <Icon name={icon} className="size-4" />
      </span>
      <span className="flex flex-col [&>span]:text-[11px] [&>span]:text-stone [&>strong]:text-xs [&>strong]:font-semibold [&>strong]:text-cream">
        {children}
      </span>
    </div>
  );
}
