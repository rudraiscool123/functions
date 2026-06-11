"use client";

import { Icon } from "@/components/icons";
import { useIntro } from "@/components/intro-context";
import { waLink, waMessages } from "@/lib/wa";

/**
 * Sticky mobile order bar — always within thumb’s reach on phones.
 * Slides up once the intro finishes; hidden on md+ screens.
 */
export function MobileBar() {
  const { done } = useIntro();

  return (
    <nav
      aria-label="Quick actions"
      className={`fixed inset-x-0 bottom-0 z-40 transition-transform duration-700 ease-out md:hidden ${
        done ? "translate-y-0" : "translate-y-[120%]"
      }`}
    >
      <div
        className="mx-3 grid grid-cols-3 gap-2 rounded-2xl border border-cream/12 bg-ink/85 p-2 shadow-[0_-10px_40px_-12px_rgba(0,0,0,.8)] backdrop-blur-xl"
        style={{ marginBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
      >
        <a
          href={waLink(waMessages.order)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-gold py-3 text-[13px] font-bold text-ink transition-colors active:bg-gold-2"
        >
          <Icon name="whatsapp" className="size-4" />
          Order
        </a>
        <a
          href="#menu"
          className="flex items-center justify-center gap-2 rounded-xl bg-cream/6 py-3 text-[13px] font-semibold text-cream transition-colors active:bg-cream/12"
        >
          <Icon name="menu" className="size-4 text-gold" />
          Menu
        </a>
        <a
          href="#catering"
          className="flex items-center justify-center gap-2 rounded-xl bg-cream/6 py-3 text-[13px] font-semibold text-cream transition-colors active:bg-cream/12"
        >
          <Icon name="calendar" className="size-4 text-gold" />
          Catering
        </a>
      </div>
    </nav>
  );
}
