import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";

/* ── Buttons ──────────────────────────────────────────────────── */

const BTN_VARIANTS = {
  gold: "bg-gold text-ink hover:bg-gold-2 shadow-[0_14px_34px_-12px_rgba(214,168,78,.45)]",
  outline: "border border-cream/25 text-cream hover:border-gold/70 hover:text-gold",
  ghost: "text-gold hover:text-gold-2",
} as const;

const BTN_SIZES = {
  md: "h-12 px-6 text-sm",
  sm: "h-10 px-4 text-xs",
} as const;

export function LinkButton({
  href,
  variant = "gold",
  size = "md",
  icon,
  iconAfter,
  external = false,
  className = "",
  children,
  ariaLabel,
}: {
  href: string;
  variant?: keyof typeof BTN_VARIANTS;
  size?: keyof typeof BTN_SIZES;
  icon?: IconName;
  iconAfter?: IconName;
  /** opens in a new tab (WhatsApp, maps, …) */
  external?: boolean;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-wide transition-all duration-300 active:scale-[.98] ${BTN_VARIANTS[variant]} ${BTN_SIZES[size]} ${className}`}
    >
      {icon ? <Icon name={icon} className="size-4 shrink-0" /> : null}
      <span>{children}</span>
      {iconAfter ? <Icon name={iconAfter} className="size-4 shrink-0" /> : null}
    </a>
  );
}

/* ── Section heading ──────────────────────────────────────────── */

export function SectionHeading({
  id,
  kicker,
  title,
  note,
  align = "left",
}: {
  /** id placed on the <h2> so sections can use aria-labelledby */
  id: string;
  kicker: string;
  title: ReactNode;
  /** small caption shown beside / under the heading */
  note?: string;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <div
      className={
        centered
          ? "mx-auto flex max-w-2xl flex-col items-center text-center"
          : "flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      }
    >
      <div className={centered ? "flex flex-col items-center" : ""}>
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
          <span className="hairline w-8" aria-hidden="true" />
          {kicker}
          {centered ? <span className="hairline w-8" aria-hidden="true" /> : null}
        </p>
        <h2
          id={id}
          className="mt-4 font-display text-4xl leading-[1.06] font-light tracking-tight text-cream md:text-5xl [&_em]:font-light [&_em]:italic [&_em]:text-gold"
        >
          {title}
        </h2>
      </div>
      {note ? (
        <p className={`max-w-xs text-sm leading-relaxed text-stone ${centered ? "mt-5" : "md:text-right"}`}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
