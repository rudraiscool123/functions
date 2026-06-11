"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "@/components/icons";
import { LinkButton } from "@/components/ui";
import { useIntro } from "@/components/intro-context";
import { waLink, waMessages } from "@/lib/wa";
import { site } from "@/config/site";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Catering", href: "#catering" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export function Navbar() {
  const { done } = useIntro();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={done ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "border-b border-cream/8 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8 md:h-[4.5rem]">
        <a href="#top" className="font-display text-xl font-light tracking-tight text-cream">
          {site.name}
          <span className="text-gold">.</span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-sand transition-colors duration-300 hover:text-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center">
          <div className="hidden md:block">
            <LinkButton href={waLink(waMessages.order)} external size="sm" icon="whatsapp">
              Order on WhatsApp
            </LinkButton>
          </div>
          {/* compact WhatsApp button for phones */}
          <div className="md:hidden">
            <a
              href={waLink(waMessages.order)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp"
              className="flex size-10 items-center justify-center rounded-full bg-gold text-ink transition-colors hover:bg-gold-2"
            >
              <Icon name="whatsapp" className="size-4.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
