const items = [
  "Premium Business Websites",
  "WhatsApp Lead Systems",
  "Facebook & Instagram Ads",
  "Built for Botswana Businesses",
  "Free Homepage Preview",
  "Mobile-First Design",
];

/** Infinite marquee of capabilities — pure CSS animation, pauses for reduced motion. */
export default function TrustBar() {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
          <span className="whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.22em] text-muted">
            {item}
          </span>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold-500/70" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="What we do" className="relative border-y border-white/[0.06] bg-coal py-5">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex animate-marquee">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
