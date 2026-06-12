import { site, waLinks } from "@/lib/site";
import { CTA } from "./ui/buttons";
import Reveal from "./ui/Reveal";

export default function FinalCTA() {
  return (
    <section id="contact" className="grain relative overflow-hidden bg-coal py-24 lg:py-36">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/[0.1] blur-[160px]" />
        <div className="pattern-tswana absolute inset-0 opacity-[0.03] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]" />
        <div className="pattern-zigzag absolute inset-x-0 top-0 h-3 opacity-20" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
            <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-400" />
            The portfolio window is open
            <span aria-hidden className="inline-block h-1.5 w-1.5 rotate-45 bg-gold-400" />
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tightest text-cream sm:text-5xl lg:text-6xl text-balance">
            Your business could look{" "}
            <span className="font-accent italic font-normal text-gold-gradient">premium online</span> this
            week.
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Claim the portfolio launch price before it disappears. Message me on WhatsApp and I&apos;ll
            create a free homepage preview for your business — no payment, no commitment.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <CTA href={waLinks.preview} variant="whatsapp" size="lg" whatsappIcon className="text-lg">
              Message Rudra on WhatsApp
            </CTA>
            <p className="text-sm text-muted">
              {site.phoneDisplay} &nbsp;·&nbsp; or email{" "}
              <a
                href={`mailto:${site.email}`}
                className="font-medium text-gold-300 underline decoration-gold-300/40 underline-offset-4 transition-colors hover:text-gold-200"
              >
                {site.email}
              </a>
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <p className="mt-12 inline-block rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-faint">
            Free preview · No deposit · Reply within a day
          </p>
        </Reveal>
      </div>
    </section>
  );
}
