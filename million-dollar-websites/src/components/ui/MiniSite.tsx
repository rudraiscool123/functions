export type MiniTheme = {
  brand: string;
  domain: string;
  accent: string;
  /** CSS gradient painted as the hero visual. */
  hero: string;
  /** Three gallery tile gradients. */
  gallery: [string, string, string];
};

/**
 * A miniature, abstracted homepage rendered entirely in CSS.
 * Reads as a designed website concept — honest (clearly a mockup),
 * instant to load, and themable per industry.
 */
export default function MiniSite({ theme, compact = false }: { theme: MiniTheme; compact?: boolean }) {
  return (
    <div className="bg-[#0D0F15]" aria-hidden>
      {/* Mini navbar */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rotate-45" style={{ background: theme.accent }} />
          <span className="text-[7px] font-bold tracking-[0.18em] text-white/90">{theme.brand}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="skeleton-line h-[3px] w-5 text-white/30" />
          <span className="skeleton-line h-[3px] w-4 text-white/30" />
          <span className="skeleton-line h-[3px] w-5 text-white/30" />
          <span className="h-[10px] w-9 rounded-full" style={{ background: theme.accent }} />
        </div>
      </div>

      {/* Mini hero */}
      <div className={`relative overflow-hidden ${compact ? "h-[72px]" : "h-[92px]"}`}>
        <div className="absolute inset-0" style={{ background: theme.hero }} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <div className="absolute left-3 top-1/2 -translate-y-1/2 space-y-[5px]">
          <div className="skeleton-line h-[7px] w-24 text-white/95" />
          <div className="skeleton-line h-[7px] w-16" style={{ color: theme.accent, opacity: 0.95 }} />
          <div className="skeleton-line h-[3.5px] w-20 text-white/40" />
          <div className="flex items-center gap-1.5 pt-[3px]">
            <span className="h-[11px] w-12 rounded-full" style={{ background: theme.accent }} />
            <span className="flex h-[11px] w-9 items-center justify-center rounded-full bg-[#25D366]">
              <span className="h-[5px] w-[5px] rounded-full bg-black/35" />
            </span>
          </div>
        </div>
      </div>

      {/* Mini service cards */}
      <div className="grid grid-cols-3 gap-1.5 p-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-md border border-white/[0.06] bg-white/[0.04] p-1.5">
            <span className="block h-2 w-2 rounded-[2px]" style={{ background: theme.accent, opacity: 0.85 }} />
            <span className="skeleton-line mt-1.5 block h-[3px] w-full text-white/35" />
            <span className="skeleton-line mt-1 block h-[3px] w-2/3 text-white/25" />
          </div>
        ))}
      </div>

      {/* Mini gallery */}
      {!compact && (
        <div className="grid grid-cols-3 gap-1.5 px-2">
          {theme.gallery.map((g, i) => (
            <div key={i} className="h-9 rounded-md" style={{ background: g }} />
          ))}
        </div>
      )}

      {/* Mini footer: map + WhatsApp bar */}
      <div className="m-2 flex items-center gap-2 rounded-md border border-white/[0.06] bg-white/[0.04] p-1.5">
        <div className="relative h-7 w-1/3 overflow-hidden rounded bg-[#11151d]">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)",
              backgroundSize: "8px 8px",
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: theme.accent }}
          />
        </div>
        <div className="flex-1 space-y-1">
          <span className="skeleton-line block h-[3px] w-3/4 text-white/35" />
          <span className="skeleton-line block h-[3px] w-1/2 text-white/25" />
        </div>
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#25D366]">
          <span className="h-1.5 w-1.5 rounded-full bg-black/35" />
        </span>
      </div>
    </div>
  );
}
