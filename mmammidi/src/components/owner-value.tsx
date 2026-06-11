import { Icon, type IconName } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { sitePerks } from "@/config/site";

/**
 * The quiet conversion block: reads like part of the restaurant’s story,
 * while showing the owner exactly what this page does for the business —
 * fewer repeated questions, easier orders, better catering enquiries.
 */
export function OwnerValue() {
  return (
    <section id="why" aria-labelledby="why-heading" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: "radial-gradient(56% 48% at 50% 0%, rgba(214,168,78,.08), transparent 70%)",
        }}
      />
      <div className="grain" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="why-heading"
            align="center"
            kicker="One page, every answer"
            title={
              <>
                The kitchen cooks.
                <br />
                <em>This page answers.</em>
              </>
            }
          />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-sand">
            Share one link and customers see today’s menu, prices, hours and the map —
            then order straight on WhatsApp. Fewer repeated questions for the kitchen,
            smoother orders for everyone.
          </p>
        </Reveal>

        <ul className="mt-14 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sitePerks.map((perk, i) => (
            <li key={perk.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <article className="h-full rounded-2xl border border-cream/8 bg-clay/50 p-6">
                  <span className="flex size-10 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <Icon name={perk.icon as IconName} className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-light text-cream">{perk.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand">{perk.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
