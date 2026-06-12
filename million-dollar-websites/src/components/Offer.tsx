import { waLinks } from "@/lib/site";
import { CTA } from "./ui/buttons";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { IconCheck, IconShield } from "./ui/icons";

const inclusions = [
  "Premium custom design",
  "Mobile-friendly on every phone",
  "WhatsApp enquiry button",
  "Google Maps & directions",
  "Services or menu section",
  "Photo gallery",
  "Contact form",
  "SEO basics done properly",
  "Fast loading speed",
  "Social media links",
];

export default function Offer() {
  return (
    <section id="offer" className="grain relative overflow-hidden bg-coal py-24 lg:py-32">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-gold-500/[0.07] blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="The Portfolio Launch Offer"
          title={
            <>
              A P20,000-level website.{" "}
              <span className="font-accent italic font-normal text-gold-gradient">P4,000.</span>
              <br />
              Here&apos;s why.
            </>
          }
          lead="This isn't a discount website — it's a premium build at a launch price, for a simple reason."
        />

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* The honest why */}
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-gold-400/20 bg-card p-8 sm:p-10">
              <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-gold-400">
                The honest reason
              </p>
              <p className="mt-6 text-lg leading-relaxed text-cream sm:text-xl">
                I&apos;m launching my Botswana portfolio, and a portfolio needs exceptional local projects
                with real businesses behind them.
              </p>
              <p className="mt-5 leading-relaxed text-muted">
                So my first clients get the full premium build — the same design standard, the same
                attention to detail — at a portfolio price. My incentive is simple:{" "}
                <strong className="font-semibold text-cream">
                  your website has to be good enough to represent my work publicly.
                </strong>{" "}
                Average isn&apos;t an option for either of us.
              </p>

              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-sky-400/20 bg-sky-400/[0.05] p-5">
                <IconShield className="mt-0.5 h-6 w-6 shrink-0 text-sky-300" />
                <div>
                  <p className="font-semibold text-cream">Zero-risk start: free homepage preview</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    I design your homepage before you pay anything. You only continue if you love what
                    you see — if not, no pressure and no cost.
                  </p>
                </div>
              </div>

              <p className="mt-8 border-t border-white/[0.07] pt-6 text-sm leading-relaxed text-gold-300">
                This portfolio price is only available for my first few Botswana clients. Once the
                portfolio is full, new projects start from P7,500+.
              </p>
            </div>
          </Reveal>

          {/* What's included */}
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col rounded-3xl border border-white/[0.07] bg-card p-8 sm:p-10">
              <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-muted">
                Everything included
              </p>
              <ul className="mt-7 grid flex-1 grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-400/15">
                      <IconCheck className="h-3 w-3 text-gold-400" />
                    </span>
                    <span className="text-[15px] leading-snug text-cream/90">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-9">
                <CTA href={waLinks.claim} variant="gold" size="lg" className="w-full sm:w-auto">
                  Claim Portfolio Price
                </CTA>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
