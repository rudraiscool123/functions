import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { LinkButton, SectionHeading } from "@/components/ui";
import { waLink, waMessages } from "@/lib/wa";
import { cateringSteps, eventTypes } from "@/config/site";

/** Catering & Events — the section that earns the bookings. */
export function CateringSection() {
  return (
    <section id="catering" aria-labelledby="catering-heading" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 40% at 88% 12%, rgba(214,168,78,.10), transparent 70%), radial-gradient(40% 36% at 4% 96%, rgba(194,86,42,.08), transparent 70%)",
        }}
      />
      <div className="grain" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <Reveal>
            <SectionHeading
              id="catering-heading"
              kicker="Events & gatherings"
              title={
                <>
                  Catering that <em>carries the day</em>
                </>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-sand">
              From a family Sunday to a five-hundred-seat wedding, Mmammidi cooks the
              food people remember the occasion by — generous, traditional and on time.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-9 grid list-none grid-cols-2 gap-3">
              {eventTypes.map((e) => (
                <li
                  key={e.label}
                  className="flex items-center gap-3 rounded-xl border border-cream/8 bg-clay/60 px-4 py-3.5 text-sm text-cream/90"
                >
                  <Icon name={e.icon as IconName} className="size-5 shrink-0 text-gold" />
                  {e.label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <LinkButton href={waLink(waMessages.catering)} external icon="whatsapp">
                Request Catering Quote
              </LinkButton>
              <p className="text-xs text-stone">Straight to our WhatsApp — no forms, no waiting.</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-3xl border border-cream/10 bg-gradient-to-b from-clay to-coal p-8 md:p-10">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 size-56 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(214,168,78,.16), transparent 70%)" }}
            />
            <h3 className="relative font-display text-2xl font-light text-cream">How it works</h3>
            <ol className="relative mt-7 list-none space-y-7">
              {cateringSteps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-base italic text-gold">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-cream">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-sand">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="hairline mt-9" aria-hidden="true" />
            <p className="mt-5 text-xs leading-relaxed text-stone">
              Weddings to memorial services — every event handled with care and respect.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
