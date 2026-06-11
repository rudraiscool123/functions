import { PlateArt } from "@/components/plate-art";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/ui";
import { waLink, waMessages } from "@/lib/wa";
import { menu } from "@/config/site";

/**
 * Today’s Menu — every dish, description and price comes from
 * `src/config/site.ts`. Edit there, never here.
 */
export function MenuSection() {
  return (
    <section id="menu" aria-labelledby="menu-heading" className="relative bg-coal py-24 md:py-32">
      <div className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="grain" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="menu-heading"
            kicker="From the pot today"
            title={
              <>
                Today’s <em>menu</em>
              </>
            }
            note="Sample dishes & prices for this demo — the live menu is updated by Mmammidi any time, straight from a phone."
          />
        </Reveal>

        <ul className="mt-14 grid list-none gap-5 md:grid-cols-2 lg:grid-cols-3">
          {menu.map((dish, i) => (
            <li key={dish.name}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col rounded-2xl border border-cream/8 bg-clay p-6 shadow-[0_24px_55px_-32px_rgba(0,0,0,.85)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/35 hover:bg-clay-2">
                  {dish.tag ? (
                    <span className="absolute -top-3 right-5 rounded-full border border-gold/40 bg-ink px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                      {dish.tag}
                    </span>
                  ) : null}

                  <div className="flex items-center gap-5">
                    <PlateArt
                      variant={dish.art}
                      className="w-20 shrink-0"
                      label={`Stylised artwork for ${dish.name}`}
                    />
                    <div>
                      <h3 className="font-display text-xl font-light text-cream">{dish.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-sand">{dish.description}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-cream/8 pt-5">
                    <span className="rounded-full border border-gold/30 bg-gold/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold">
                      {dish.price}
                    </span>
                    <a
                      href={waLink(dish.quoteOnly ? waMessages.catering : waMessages.dish(dish.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-cream/8 px-4 py-2 text-xs font-semibold text-cream transition-colors duration-300 hover:bg-gold hover:text-ink"
                    >
                      <Icon name="whatsapp" className="size-3.5" />
                      {dish.quoteOnly ? "Request a quote" : "Order"}
                      <span className="sr-only"> — {dish.name} on WhatsApp</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <p className="mt-10 text-center text-xs text-stone">
            Prices shown are demo placeholders — the final menu and prices are set by Mmammidi.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
