import { IconArrowRight, IconWhatsApp } from "./icons";

type CTAProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "whatsapp" | "ghost";
  size?: "md" | "lg";
  className?: string;
  /** Show the WhatsApp glyph instead of the arrow. */
  whatsappIcon?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-300 will-change-transform focus-visible:outline-gold-400";

const variants = {
  gold: "bg-gold-gradient text-ink shadow-glow-gold hover:shadow-glow-gold-lg hover:-translate-y-0.5",
  whatsapp: "bg-whatsapp text-ink shadow-glow-whatsapp hover:brightness-110 hover:-translate-y-0.5",
  ghost:
    "border border-white/15 bg-white/[0.03] text-cream backdrop-blur-sm hover:border-gold-400/50 hover:bg-white/[0.06] hover:-translate-y-0.5",
};

const sizes = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

/**
 * Primary call-to-action link. External (WhatsApp) links open in a new tab.
 */
export function CTA({ href, children, variant = "gold", size = "md", className = "", whatsappIcon }: CTAProps) {
  const external = href.startsWith("http");
  const Icon = whatsappIcon ? IconWhatsApp : IconArrowRight;

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {whatsappIcon ? <Icon className="h-5 w-5 shrink-0" /> : null}
      <span>{children}</span>
      {!whatsappIcon ? (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </a>
  );
}
