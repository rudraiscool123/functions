import { site } from "@/lib/site";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { IconChat, IconEye, IconGlobe, IconLayers, IconSparkle, IconZap } from "./ui/icons";

const reasons = [
  {
    icon: IconZap,
    title: "Days, not months",
    body: "Modern tools and a focused process mean your site launches while others are still scheduling meetings.",
  },
  {
    icon: IconLayers,
    title: "Next-generation stack",
    body: "Built with the same technology used by world-class international brands — fast, secure, future-proof.",
  },
  {
    icon: IconChat,
    title: "WhatsApp-first conversion",
    body: "Designed around how Botswana customers actually buy: one tap from your website into a chat with you.",
  },
  {
    icon: IconGlobe,
    title: "Botswana-focused",
    body: "Local pricing in pula, local search behaviour, and businesses I can actually sit down with.",
  },
  {
    icon: IconEye,
    title: "Premium visual standard",
    body: "Every detail — spacing, motion, typography — held to the standard you see on this very page.",
  },
  {
    icon: IconSparkle,
    title: "Portfolio launch pricing",
    body: "You get agency-level work at a fraction of the price, because your project builds my portfolio.",
  },
];

export default function WhyMe() {
  return (
    <section id="why" className="relative overflow-hidden bg-coal py-24 lg:py-32">
      <div aria-hidden className="pattern-tswana absolute inset-0 opacity-[0.02]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          {/* Manifesto */}
          <div>
            <SectionHeader
              align="left"
              tag="Why Work With Me"
              title={
                <>
                  Built like an agency.{" "}
                  <span className="font-accent italic font-normal text-gold-gradient">
                    Moves like a founder.
                  </span>
                </>
              }
            />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Most businesses don&apos;t need months of meetings and overpriced agency delays. They need
                a premium online presence that looks professional, loads fast, and makes customers
                message. That&apos;s exactly what I build — nothing less, nothing unnecessary.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <figure className="mt-10 rounded-2xl border-l-2 border-gold-400 bg-card p-7">
                <blockquote className="font-accent text-xl italic leading-relaxed text-cream">
                  &ldquo;This website is my proof of work. Everything you see here — the design, the
                  motion, the speed — is the standard your business gets.&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-gold-400/40 bg-gold-400/10 font-display text-sm font-bold text-gold-300">
                    RS
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-cream">{site.founder}</span>
                    <span className="block text-xs text-muted">Founder, Micro IT · {site.city}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Reason grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, i) => (
              <Reveal key={reason.title} delay={i * 0.06}>
                <article className="group h-full rounded-2xl border border-white/[0.07] bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/30">
                  <reason.icon className="h-6 w-6 text-gold-400 transition-transform duration-300 group-hover:scale-110" />
                  <h3 className="mt-4 font-display text-base font-semibold tracking-tight text-cream">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{reason.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
