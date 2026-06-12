/** Browser chrome wrapper that makes any mockup read instantly as "a website". */
export default function BrowserFrame({
  domain,
  children,
  className = "",
}: {
  domain: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#161922] shadow-elevated ${className}`}
    >
      <div className="relative flex items-center border-b border-white/[0.06] bg-white/[0.03] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-[#FF5F57]/60" />
          <span className="h-2 w-2 rounded-full bg-[#FEBC2E]/60" />
          <span className="h-2 w-2 rounded-full bg-[#28C840]/60" />
        </div>
        <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/40 px-3 py-0.5">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gold-400/70" />
          <span className="text-[8px] font-medium tracking-wide text-white/50">{domain}</span>
        </div>
      </div>
      {children}
    </div>
  );
}
