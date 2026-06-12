"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import SectionHeader from "./ui/SectionHeader";
import Reveal from "./ui/Reveal";
import { IconPlus } from "./ui/icons";

const faqs = [
  {
    q: "Why is the price only P4,000?",
    a: "Because I'm building my Botswana portfolio. A strong portfolio needs real local businesses with exceptional websites, so my first clients get the full premium build at a launch price. Once the portfolio is complete, new projects start from P7,500+. It's a genuine launch window, not a permanent discount.",
  },
  {
    q: "Is this a cheap website?",
    a: "No — it's a premium build at a portfolio price. Same design standard, same mobile-first quality, same attention to detail as a P20,000 project. The only thing reduced is the price, and only for my first few clients. My own incentive keeps the quality high: every launch site goes into my public portfolio.",
  },
  {
    q: "Do I pay before seeing anything?",
    a: "Never. I design a free homepage preview for your business first. You only pay if you love it and want the full website built. If it's not for you, you walk away owing nothing.",
  },
  {
    q: "What businesses do you work with?",
    a: "Restaurants, cafés, salons, barbers, car washes, construction and plumbing companies, electronics stores, retail shops, gyms, lodges, tourism operators, clinics and other local service businesses across Botswana. If customers look you up online before buying, this is built for you.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes. If you already have a site that looks outdated or doesn't work well on phones, I can rebuild it to the same premium standard — keeping your name, your content and anything else worth keeping.",
  },
  {
    q: "Do you also help with ads?",
    a: "Yes. I design Facebook and Instagram ad creatives and set up WhatsApp-first lead funnels, so the website and your advertising work together instead of separately.",
  },
  {
    q: "How long does it take?",
    a: "The free homepage preview usually takes a few days. After approval, most full websites launch within 7–14 days, depending on how quickly content like photos and service details comes together.",
  },
  {
    q: "What do I need to provide?",
    a: "Your business details, services and prices, photos if you have them, and your logo if one exists. Don't have professional photos or a logo? We'll find a practical solution together — it's more common than you'd think.",
  },
  {
    q: "Is hosting and the domain included?",
    a: "Domain and hosting are discussed per project, because the right setup depends on your business. For most local businesses the yearly cost is small, and I handle all the technical setup either way — you won't need to touch anything.",
  },
  {
    q: "Can I pay a deposit?",
    a: "Yes. After you approve the free preview, payment can be split — for example 50% to start the full build and 50% at launch. The preview itself always stays free.",
  },
];

function FAQItem({ q, a, open, onToggle, id }: { q: string; a: string; open: boolean; onToggle: () => void; id: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-card transition-colors duration-300 data-[open=true]:border-gold-400/30" data-open={open}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left sm:px-7"
        >
          <span className="font-display text-base font-semibold tracking-tight text-cream sm:text-lg">{q}</span>
          <span
            aria-hidden
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
              open ? "rotate-45 border-gold-400/60 bg-gold-400/15 text-gold-300" : "border-white/15 text-muted"
            }`}
          >
            <IconPlus className="h-4 w-4" />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.21, 0.61, 0.35, 1] }}
          >
            <p className="px-6 pb-6 leading-relaxed text-muted sm:px-7">{a}</p>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="Questions"
          title={
            <>
              Asked before. Answered{" "}
              <span className="font-accent italic font-normal text-gold-gradient">honestly.</span>
            </>
          }
        />
        <div className="mx-auto mt-14 max-w-3xl space-y-3.5 lg:mt-16">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={Math.min(i * 0.04, 0.25)}>
              <FAQItem
                q={faq.q}
                a={faq.a}
                id={`faq-panel-${i}`}
                open={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
