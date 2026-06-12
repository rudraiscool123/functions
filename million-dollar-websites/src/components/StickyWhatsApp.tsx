"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { waLinks } from "@/lib/site";
import { IconWhatsApp } from "./ui/icons";

/** Floating WhatsApp action — appears after the hero, always one tap away. */
export default function StickyWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.21, 0.61, 0.35, 1] }}
          className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7"
        >
          <a
            href={waLinks.preview}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Rudra on WhatsApp — free homepage preview"
            className="group flex items-center gap-2.5 rounded-full bg-whatsapp py-3.5 pl-4 pr-5 font-semibold text-ink shadow-glow-whatsapp transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
          >
            <span className="relative grid place-items-center">
              <span aria-hidden className="absolute h-8 w-8 animate-ping rounded-full bg-white/25 [animation-duration:2.4s]" />
              <IconWhatsApp className="relative h-6 w-6" />
            </span>
            <span className="text-sm">WhatsApp Rudra</span>
          </a>
        </m.div>
      )}
    </AnimatePresence>
  );
}
