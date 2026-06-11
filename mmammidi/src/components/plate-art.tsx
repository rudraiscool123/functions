/**
 * Abstract “plated dish” artwork — pure CSS, zero image files.
 * Used as elegant stand-ins until real food photography is shot;
 * each variant suggests a dish through colour, not literal drawing.
 */
type Variant = "seswaa" | "pap" | "stew" | "chicken" | "traditional" | "platter";

type Blob = {
  /** percentage geometry inside the plate well */
  left: string;
  top: string;
  size: string;
  radius: string;
  from: string;
  to: string;
  rotate?: string;
};

const FOOD: Record<Variant, Blob[]> = {
  seswaa: [
    { left: "4%", top: "16%", size: "58%", radius: "47% 53% 50% 50% / 52% 48% 52% 48%", from: "#71492a", to: "#3c2715" },
    { left: "46%", top: "38%", size: "44%", radius: "52% 48% 55% 45% / 48% 52% 46% 54%", from: "#f1e6cf", to: "#d9c7a2", rotate: "14deg" },
    { left: "22%", top: "62%", size: "26%", radius: "55% 45% 50% 50% / 50% 50% 55% 45%", from: "#c2562a", to: "#7e3315" },
    { left: "58%", top: "10%", size: "23%", radius: "48% 52% 45% 55% / 55% 45% 52% 48%", from: "#5c6a3d", to: "#333f1f" },
  ],
  pap: [
    { left: "10%", top: "12%", size: "62%", radius: "50% 50% 48% 52% / 52% 48% 50% 50%", from: "#f3e9d3", to: "#dccaa6" },
    { left: "50%", top: "46%", size: "38%", radius: "52% 48% 50% 50% / 48% 52% 50% 50%", from: "#6f4727", to: "#3d2614", rotate: "-10deg" },
    { left: "26%", top: "64%", size: "22%", radius: "55% 45% 52% 48% / 50% 50% 48% 52%", from: "#d9a84e", to: "#9a6f24" },
  ],
  stew: [
    { left: "8%", top: "14%", size: "60%", radius: "48% 52% 52% 48% / 52% 48% 50% 50%", from: "#7d3b21", to: "#45200f" },
    { left: "48%", top: "42%", size: "42%", radius: "52% 48% 50% 50% / 50% 50% 52% 48%", from: "#efe4cc", to: "#d6c39d", rotate: "8deg" },
    { left: "20%", top: "60%", size: "24%", radius: "50% 50% 55% 45% / 52% 48% 50% 50%", from: "#a8431f", to: "#6c2710" },
  ],
  chicken: [
    { left: "6%", top: "18%", size: "58%", radius: "50% 50% 46% 54% / 54% 46% 50% 50%", from: "#c98c3c", to: "#7d4f1c" },
    { left: "46%", top: "40%", size: "42%", radius: "48% 52% 52% 48% / 50% 50% 48% 52%", from: "#f1e6cf", to: "#d9c7a2", rotate: "-12deg" },
    { left: "56%", top: "12%", size: "24%", radius: "52% 48% 50% 50% / 48% 52% 52% 48%", from: "#5c6a3d", to: "#333f1f" },
    { left: "20%", top: "64%", size: "20%", radius: "50% 50% 52% 48% / 52% 48% 50% 50%", from: "#c2562a", to: "#86391a" },
  ],
  traditional: [
    { left: "8%", top: "14%", size: "56%", radius: "52% 48% 50% 50% / 48% 52% 50% 50%", from: "#647142", to: "#363f22" },
    { left: "44%", top: "40%", size: "44%", radius: "50% 50% 52% 48% / 52% 48% 50% 50%", from: "#ecdfc4", to: "#d2bd96", rotate: "10deg" },
    { left: "22%", top: "62%", size: "26%", radius: "48% 52% 50% 50% / 50% 50% 52% 48%", from: "#8a5a30", to: "#4f3015" },
  ],
  platter: [
    { left: "6%", top: "14%", size: "44%", radius: "50% 50% 48% 52% / 52% 48% 50% 50%", from: "#71492a", to: "#3c2715" },
    { left: "50%", top: "12%", size: "40%", radius: "52% 48% 50% 50% / 48% 52% 50% 50%", from: "#f1e6cf", to: "#d9c7a2" },
    { left: "12%", top: "56%", size: "34%", radius: "48% 52% 52% 48% / 50% 50% 48% 52%", from: "#c98c3c", to: "#7d4f1c" },
    { left: "50%", top: "54%", size: "36%", radius: "50% 50% 52% 48% / 52% 48% 50% 50%", from: "#5c6a3d", to: "#333f1f" },
  ],
};

export function PlateArt({
  variant,
  animated = false,
  className = "",
  label,
}: {
  variant: Variant;
  /** slow plate rotation — used on the hero only */
  animated?: boolean;
  className?: string;
  /** accessible description, e.g. “Stylised Seswaa Plate artwork” */
  label?: string;
}) {
  return (
    <div
      className={`relative aspect-square select-none ${className}`}
      role="img"
      aria-label={label ?? `Stylised artwork of ${variant} dish`}
    >
      {/* floor shadow */}
      <div className="absolute -bottom-[5%] left-1/2 h-[12%] w-[74%] -translate-x-1/2 rounded-full bg-black/55 blur-2xl" />

      {/* ceramic rim */}
      <div
        className="absolute inset-0 rounded-full ring-1 ring-white/15"
        style={{
          background:
            "conic-gradient(from 220deg, #f6efe0, #e4d6ba, #f2e9d6, #dccdae, #f6efe0)",
          boxShadow:
            "inset 0 2px 14px rgba(60,40,20,.28), inset 0 -10px 24px rgba(60,40,20,.16), 0 36px 70px -28px rgba(0,0,0,.75)",
        }}
      />

      {/* plate well */}
      <div
        className="absolute inset-[11%] rounded-full"
        style={{
          background: "radial-gradient(circle at 38% 30%, #f2e8d4, #e1d2b3 72%, #d3c19c)",
          boxShadow: "inset 0 8px 26px rgba(82,58,28,.32), inset 0 -4px 14px rgba(255,250,238,.5)",
        }}
      />

      {/* food composition (rotates slowly when animated) */}
      <div className={`absolute inset-[17%] ${animated ? "motion-safe:animate-rot-slower" : ""}`}>
        {FOOD[variant].map((b, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: b.left,
              top: b.top,
              width: b.size,
              height: b.size,
              borderRadius: b.radius,
              transform: b.rotate ? `rotate(${b.rotate})` : undefined,
              background: `radial-gradient(circle at 36% 30%, ${b.from}, ${b.to} 78%)`,
              boxShadow: "inset 0 -5px 12px rgba(0,0,0,.3), 0 8px 18px -8px rgba(0,0,0,.45)",
            }}
          />
        ))}
        {/* gold garnish specks */}
        <div className="absolute left-[40%] top-[30%] size-[4%] rounded-full bg-gold-2/80" />
        <div className="absolute left-[66%] top-[58%] size-[3%] rounded-full bg-gold-2/60" />
        <div className="absolute left-[30%] top-[48%] size-[2.5%] rounded-full bg-gold-2/50" />
      </div>

      {/* soft ceramic glint */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 34%)",
        }}
      />
      <div className="grain rounded-full" />
    </div>
  );
}
