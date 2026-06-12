import { waIndustry } from "@/lib/site";
import BrowserFrame from "./ui/BrowserFrame";
import MiniSite, { type MiniTheme } from "./ui/MiniSite";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { IconArrowRight } from "./ui/icons";

type Demo = {
  theme: MiniTheme;
  category: string;
  industry: string;
  includes: string[];
  outcome: string;
};

const demos: Demo[] = [
  {
    category: "Restaurant",
    industry: "restaurant",
    theme: {
      brand: "SESWAA HOUSE",
      domain: "seswaahouse.co.bw",
      accent: "#E8865A",
      hero: "linear-gradient(120deg, #2A1208 0%, #6B2F14 45%, #C4642E 100%)",
      gallery: [
        "linear-gradient(135deg, #5C2710, #A85420)",
        "linear-gradient(135deg, #3D1A0B, #7A3A18)",
        "linear-gradient(135deg, #6E3013, #C4642E)",
      ],
    },
    includes: ["Digital menu", "Food gallery", "WhatsApp table bookings", "Maps & opening hours"],
    outcome: "Turns hungry scrollers into table bookings.",
  },
  {
    category: "Salon & Barber",
    industry: "salon",
    theme: {
      brand: "CROWN & GLORY",
      domain: "crownglory.co.bw",
      accent: "#D98BA6",
      hero: "linear-gradient(120deg, #1F0E16 0%, #57243B 50%, #9C4467 100%)",
      gallery: [
        "linear-gradient(135deg, #4A1E33, #8A3D5C)",
        "linear-gradient(135deg, #2E1322, #5C2740)",
        "linear-gradient(135deg, #5C2740, #A04E6E)",
      ],
    },
    includes: ["Style gallery", "Price list", "WhatsApp appointments", "Before & after photos"],
    outcome: "Fills the booking calendar between walk-ins.",
  },
  {
    category: "Construction & Plumbing",
    industry: "construction company",
    theme: {
      brand: "KGALAGADI BUILD",
      domain: "kgalagadibuild.co.bw",
      accent: "#E9B949",
      hero: "linear-gradient(120deg, #14130B 0%, #4A3D14 50%, #8F7222 100%)",
      gallery: [
        "linear-gradient(135deg, #3E3310, #756018)",
        "linear-gradient(135deg, #292208, #524312)",
        "linear-gradient(135deg, #524312, #8F7222)",
      ],
    },
    includes: ["Project portfolio", "Services & coverage areas", "Quote request form", "Trust credentials"],
    outcome: "Wins bigger contracts by looking established.",
  },
  {
    category: "Electronics Shop",
    industry: "electronics shop",
    theme: {
      brand: "VOLT DISTRICT",
      domain: "voltdistrict.co.bw",
      accent: "#5BA8E8",
      hero: "linear-gradient(120deg, #0A1220 0%, #15355C 50%, #2D6AAE 100%)",
      gallery: [
        "linear-gradient(135deg, #102A48, #295E9C)",
        "linear-gradient(135deg, #0B1C30, #1D4470)",
        "linear-gradient(135deg, #1D4470, #3D7BC0)",
      ],
    },
    includes: ["Product showcase", "Price ranges", "WhatsApp stock enquiries", "Location & hours"],
    outcome: "Customers check stock by WhatsApp instead of walking past.",
  },
  {
    category: "Lodge & Tourism",
    industry: "lodge",
    theme: {
      brand: "MOKORO RIVER LODGE",
      domain: "mokororiverlodge.co.bw",
      accent: "#7FB069",
      hero: "linear-gradient(120deg, #0C1410 0%, #24432B 50%, #4A7A4E 100%)",
      gallery: [
        "linear-gradient(135deg, #1D3823, #3E6B42)",
        "linear-gradient(135deg, #122416, #2A4D2F)",
        "linear-gradient(135deg, #2A4D2F, #57885B)",
      ],
    },
    includes: ["Cinematic photo gallery", "Rooms & rates", "Booking enquiries", "Activities & directions"],
    outcome: "Looks world-class to international travellers searching online.",
  },
];

function DemoCard({ demo, delay }: { demo: Demo; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group flex h-full flex-col rounded-3xl border border-white/[0.07] bg-card p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/30 hover:shadow-card-hover">
        <div className="relative">
          <BrowserFrame domain={demo.theme.domain}>
            <MiniSite theme={demo.theme} />
          </BrowserFrame>
          <span className="absolute -top-2.5 right-4 rounded-full border border-white/10 bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
            Demo concept
          </span>
        </div>

        <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">{demo.category}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {demo.includes.map((inc) => (
              <li
                key={inc}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-muted"
              >
                {inc}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex-1 text-[15px] leading-relaxed text-cream/90">
            <span className="text-muted">Built to:</span> {demo.outcome}
          </p>
          <a
            href={waIndustry(demo.industry)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 transition-colors hover:text-gold-200"
          >
            Request a preview like this
            <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export default function DemoProjects() {
  return (
    <section id="demos" className="relative overflow-hidden bg-coal py-24 lg:py-32">
      <div aria-hidden className="pattern-tswana absolute inset-0 opacity-[0.025]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="Demo Projects"
          title={
            <>
              What your industry&apos;s website{" "}
              <span className="font-accent italic font-normal text-gold-gradient">could look like.</span>
            </>
          }
          lead="I'm building my Botswana portfolio, so instead of borrowed testimonials you get something more honest: live design concepts. Yours gets designed around your business — free, before any payment."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {demos.map((demo, i) => (
            <DemoCard key={demo.category} demo={demo} delay={(i % 3) * 0.08} />
          ))}

          {/* Your business slot */}
          <Reveal delay={0.16} className="h-full">
            <a
              href={waIndustry("business")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-gold-400/35 bg-gold-400/[0.04] p-8 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/70 hover:bg-gold-400/[0.07]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-400/40 bg-gold-400/10 font-display text-2xl text-gold-300 transition-transform duration-300 group-hover:scale-110">
                +
              </span>
              <p className="mt-6 font-display text-xl font-semibold tracking-tight text-cream">
                Your business here
              </p>
              <p className="mt-2.5 max-w-[240px] text-sm leading-relaxed text-muted">
                The next concept gets designed around your business — as a free homepage preview.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                Claim this slot
                <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
