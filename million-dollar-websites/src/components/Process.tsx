import { waLinks } from "@/lib/site";
import { CTA } from "./ui/buttons";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

const steps = [
  {
    title: "Message me on WhatsApp",
    body: "Tell me your business name and what you do. That's genuinely all I need to start.",
  },
  {
    title: "I study your business",
    body: "Your industry, your competitors, what your customers search for — before designing anything.",
  },
  {
    title: "Free homepage preview",
    body: "Within days, you see your own homepage designed. Before paying a single pula.",
  },
  {
    title: "You decide",
    body: "Love it? We continue. Not for you? No pressure, no cost, no hard feelings.",
  },
  {
    title: "Build & launch",
    body: "I complete the full site and launch it live — typically days, not months.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="The Process"
          title={
            <>
              From first message to launch —{" "}
              <span className="font-accent italic font-normal text-gold-gradient">risk-free.</span>
            </>
          }
          lead="No long meetings. No contracts before you've seen anything. The preview comes first; the decision is always yours."
        />

        <ol className="relative mt-16 grid gap-10 lg:mt-20 lg:grid-cols-5 lg:gap-6">
          {/* Connecting line (desktop) */}
          <div aria-hidden className="absolute left-0 right-0 top-7 hidden lg:block">
            <div className="hairline mx-16" />
          </div>

          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.1}>
              <li className="relative flex gap-5 lg:block">
                <div className="relative z-10 flex flex-col items-center lg:items-start">
                  <span
                    className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border font-display text-lg font-bold ${
                      i === 2
                        ? "border-gold-400/60 bg-gold-400/15 text-gold-300 shadow-glow-gold"
                        : "border-white/10 bg-card text-muted"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < steps.length - 1 ? (
                    <span aria-hidden className="mt-2 h-full w-px bg-white/[0.08] lg:hidden" />
                  ) : null}
                </div>
                <div className="pb-2 lg:mt-5">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
                  {i === 2 ? (
                    <p className="mt-3 inline-block rounded-full border border-gold-400/30 bg-gold-400/[0.08] px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                      Free — always
                    </p>
                  ) : null}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.3}>
          <div className="mt-14 flex justify-center">
            <CTA href={waLinks.preview} variant="ghost" size="lg">
              Start with the free preview
            </CTA>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
