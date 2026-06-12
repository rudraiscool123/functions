"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { nav, site, waLinks } from "@/lib/site";
import { IconMenu, IconWhatsApp, IconX } from "./ui/icons";

function Wordmark() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label={`${site.fullName} — back to top`}>
      <span
        aria-hidden
        className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-gold-400/40 bg-gold-400/[0.07] transition-colors duration-300 group-hover:border-gold-400/70"
      >
        <span className="h-3 w-3 rotate-45 bg-gold-gradient transition-transform duration-500 group-hover:rotate-[225deg]" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-[13px] font-bold uppercase tracking-[0.14em] text-cream">
          Million-Dollar <span className="text-gold-400">Websites</span>
        </span>
        <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.3em] text-muted">
          {site.byline}
        </span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Wordmark />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors duration-200 hover:text-gold-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLinks.general}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-whatsapp/40 bg-whatsapp/10 px-5 py-2.5 text-sm font-semibold text-whatsapp transition-all duration-300 hover:bg-whatsapp hover:text-ink sm:inline-flex"
          >
            <IconWhatsApp className="h-4 w-4" />
            WhatsApp Rudra
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-cream lg:hidden"
          >
            {open ? <IconX className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[76px] z-40 overflow-y-auto border-t border-white/[0.06] bg-ink/97 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-8" aria-label="Mobile">
              {nav.map((item, i) => (
                <m.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                  className="rounded-xl px-4 py-4 font-display text-2xl font-semibold tracking-tight text-cream transition-colors hover:bg-white/[0.04] hover:text-gold-300"
                >
                  {item.label}
                </m.a>
              ))}
              <m.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 border-t border-white/[0.06] pt-8"
              >
                <a
                  href={waLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-4 text-base font-semibold text-ink shadow-glow-whatsapp"
                >
                  <IconWhatsApp className="h-5 w-5" />
                  WhatsApp Rudra
                </a>
                <p className="mt-5 text-center text-sm text-muted">
                  {site.phoneDisplay} · {site.location}
                </p>
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
