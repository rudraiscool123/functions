import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { testimonials, trustPoints } from "@/config/site";

/**
 * Why customers love Mmammidi.
 * Reviews are clearly labelled as demo samples — swap in real customer
 * feedback in `src/config/site.ts` before launch.
 */
export function Testimonials() {
  return (
    <section id="love" aria-labelledby="love-heading" className="relative bg-coal py-24 md:py-32">
      <div className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="grain" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="love-heading"
            kicker="Word of mouth"
            title={
              <>
                Why Gaborone <em>keeps coming back</em>
              </>
            }
            note="Illustrative reviews written for this demo — replaced with Mmammidi’s real customer feedback at launch."
          />
        </Reveal>

        {/* trust strip */}
        <Reveal delay={0.1}>
          <ul className="mt-12 grid list-none grid-cols-2 gap-3 md:grid-cols-4">
            {trustPoints.map((t) => (
              <li
                key={t.label}
                className="flex items-center gap-3 rounded-xl border border-cream/8 bg-clay/50 px-4 py-3.5 text-sm text-cream/90"
              >
                <Icon name={t.icon as IconName} className="size-5 shrink-0 text-gold" />
                {t.label}
              </li>
            ))}
          </ul>
        </Reveal>

        <ul className="mt-6 grid list-none gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.source}>
              <Reveal delay={i * 0.1} className="h-full">
                <figure className="flex h-full flex-col rounded-2xl border border-cream/8 bg-clay p-7 shadow-[0_24px_55px_-32px_rgba(0,0,0,.85)]">
                  <div className="flex gap-1 text-gold" role="img" aria-label="Five star rating">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Icon key={s} name="star" className="size-3.5" />
                    ))}
                  </div>
                  <blockquote className="mt-5 font-display text-lg font-light leading-snug text-cream/95">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-auto pt-7">
                    <p className="text-sm text-sand">{t.source}</p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone">
                      Sample review · demo
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
