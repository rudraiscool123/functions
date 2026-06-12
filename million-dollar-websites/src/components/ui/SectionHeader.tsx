import Reveal from "./Reveal";

type SectionHeaderProps = {
  tag: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
};

/** Consistent eyebrow + headline + lead paragraph for every section. */
export default function SectionHeader({ tag, title, lead, align = "center" }: SectionHeaderProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
      <Reveal>
        <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400 ${align === "center" ? "justify-center" : ""}`}>
          <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-400" />
          {tag}
          <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-400" />
        </p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-tightest text-cream sm:text-4xl lg:text-[2.75rem] text-balance ${alignCls}`}>
          {title}
        </h2>
      </Reveal>
      {lead ? (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${alignCls}`}>{lead}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
