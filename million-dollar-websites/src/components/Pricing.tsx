import { waLinks } from "@/lib/site";
import { CTA } from "./ui/buttons";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { IconCheck } from "./ui/icons";

const launchIncludes = [
  "Premium homepage design",
  "1–5 page structure, built around your business",
  "Mobile-friendly on every screen",
  "WhatsApp enquiry button",
  "Google Maps section",
  "Services or menu section",
  "Photo gallery",
  "Contact form",
  "Basic SEO setup",
  "Fast-loading build",
  "Social media links",
  "Free homepage preview before payment",
];

const futurePlans = [
  {
    name: "Premium Website",
    price: "from P7,500+",
    note: "Full custom build at standard pricing once the portfolio closes.",
    items: ["Everything in the launch build", "Extended pages & content", "Priority delivery"],
  },
  {
    name: "Website + Ads System",
    price: "from P10,000+",
    note: "Website plus the system that fills it with visitors.",
    items: ["Premium website", "Facebook & Instagram ad creatives", "WhatsApp lead funnel"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="grain relative overflow-hidden bg-coal py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-24 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gold-500/[0.08] blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="Pricing"
          title={
            <>
              One launch offer.{" "}
              <span className="font-accent italic font-normal text-gold-gradient">Zero risk.</span>
            </>
          }
          lead="The portfolio price exists for a limited number of first clients. After that, these are the prices new projects will start from."
        />

        <div className="mt-16 grid items-stretch gap-6 lg:mt-20 lg:grid-cols-[0.9fr_1.2fr_0.9fr]">
          {/* Future plan — left */}
          <Reveal delay={0.15} className="order-2 lg:order-1">
            <FuturePlanCard plan={futurePlans[0]} />
          </Reveal>

          {/* The star — portfolio launch */}
          <Reveal className="order-1 lg:order-2">
            <article className="relative h-full rounded-3xl border border-gold-400/45 bg-gradient-to-b from-gold-400/[0.1] via-card to-card p-8 shadow-glow-gold sm:p-10">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold-gradient px-5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ink">
                Portfolio launch offer
              </span>

              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-cream">
                Portfolio Launch Website
              </h3>
              <div className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-1">
                <p className="font-display text-6xl font-bold tracking-tightest text-gold-gradient">P4,000</p>
                <p className="pb-1.5 text-sm text-muted">
                  real value <s>P20,000+</s>
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                The full premium build — at the price reserved for my first Botswana clients.
              </p>

              <ul className="mt-8 space-y-3.5">
                {launchIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/15">
                      <IconCheck className="h-3 w-3 text-gold-400" />
                    </span>
                    <span
                      className={`text-[15px] leading-snug ${
                        item.includes("preview") ? "font-semibold text-gold-300" : "text-cream/90"
                      }`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <CTA href={waLinks.claim} variant="gold" size="lg" className="w-full">
                  Claim Portfolio Price
                </CTA>
                <p className="mt-4 text-center text-xs leading-relaxed text-faint">
                  Limited to my first few Botswana clients — then standard pricing applies.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Future plan — right */}
          <Reveal delay={0.15} className="order-3">
            <FuturePlanCard plan={futurePlans[1]} />
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-relaxed text-muted">
            No hidden costs. Domain and hosting are discussed openly per project — for most businesses
            they&apos;re a small yearly amount, and I handle the technical setup.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FuturePlanCard({ plan }: { plan: (typeof futurePlans)[number] }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-white/[0.07] bg-card/70 p-8">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-faint">Future pricing</p>
      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-cream/90">{plan.name}</h3>
      <p className="mt-3 font-display text-3xl font-bold tracking-tight text-muted">{plan.price}</p>
      <p className="mt-3 text-sm leading-relaxed text-faint">{plan.note}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {plan.items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/30" />
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-7 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-center text-xs text-faint">
        Available after the portfolio launch closes
      </p>
    </article>
  );
}
