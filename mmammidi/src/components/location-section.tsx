import { Icon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { LinkButton, SectionHeading } from "@/components/ui";
import { telLink, waLink, waMessages } from "@/lib/wa";
import { contact, hours, location } from "@/config/site";

/** Location & hours — address, schedule and map are all set in src/config/site.ts. */
export function LocationSection() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className="relative bg-coal py-24 md:py-32">
      <div className="hairline absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="grain" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            id="visit-heading"
            kicker="Find us"
            title={
              <>
                Visit <em>Mmammidi</em>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
          {/* stylised map preview — replaced by a live embedded map at launch */}
          <Reveal className="h-full">
            <div className="relative h-72 overflow-hidden rounded-3xl border border-cream/10 bg-ink md:h-full md:min-h-[420px]">
              <svg
                viewBox="0 0 600 440"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* abstract street grid */}
                <g stroke="#cabda7" strokeOpacity="0.07" strokeWidth="10" fill="none">
                  <path d="M-20 120 H620" />
                  <path d="M-20 300 H620" />
                  <path d="M140 -20 V460" />
                  <path d="M430 -20 V460" />
                </g>
                <g stroke="#cabda7" strokeOpacity="0.045" strokeWidth="4" fill="none">
                  <path d="M-20 60 H620" />
                  <path d="M-20 210 H620" />
                  <path d="M-20 384 H620" />
                  <path d="M60 -20 V460" />
                  <path d="M250 -20 V460" />
                  <path d="M340 -20 V460" />
                  <path d="M520 -20 V460" />
                </g>
                {/* main road */}
                <path
                  d="M-20 420 C 120 360, 200 250, 300 220 S 520 130, 620 40"
                  stroke="#d6a84e"
                  strokeOpacity="0.22"
                  strokeWidth="13"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* city blocks */}
                <g fill="#f6eede" fillOpacity="0.028">
                  <rect x="160" y="135" width="74" height="60" rx="6" />
                  <rect x="262" y="318" width="64" height="52" rx="6" />
                  <rect x="448" y="220" width="58" height="66" rx="6" />
                  <rect x="62" y="220" width="62" height="64" rx="6" />
                  <rect x="350" y="70" width="66" height="36" rx="6" />
                </g>
              </svg>

              {/* pulsing pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="relative flex size-5">
                  <span className="absolute inset-0 rounded-full bg-gold motion-safe:animate-ping-pin" />
                  <span className="relative flex size-5 items-center justify-center rounded-full bg-gold shadow-[0_0_24px_rgba(214,168,78,.65)]">
                    <span className="size-1.5 rounded-full bg-ink" />
                  </span>
                </span>
              </div>

              <p className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5 rounded-xl border border-cream/12 bg-ink/80 px-4 py-3 text-xs text-sand backdrop-blur-md md:right-auto">
                <Icon name="pin" className="size-4 shrink-0 text-gold" />
                Map preview — the live site carries your exact pin &amp; directions.
              </p>
            </div>
          </Reveal>

          {/* address, hours, actions */}
          <Reveal delay={0.12} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-cream/8 bg-clay/60 p-8 md:p-10">
              <h3 className="font-display text-2xl font-light text-cream">
                {location.area}, {location.city}
              </h3>
              <p className="mt-1.5 text-sm text-sand">
                {location.country} · <span className="italic text-stone">{location.addressNote}</span>
              </p>

              <h4 className="mt-9 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
                <Icon name="clock" className="size-4" />
                Opening hours
              </h4>
              <ul className="mt-3 list-none">
                {hours.map((h) => (
                  <li
                    key={h.days}
                    className="flex items-baseline justify-between gap-4 border-b border-cream/8 py-3.5 text-sm"
                  >
                    <span className="text-cream/90">{h.days}</span>
                    <span className="text-sand">{h.time}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-stone">Sample hours — set the real schedule any time.</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <LinkButton href={waLink(waMessages.order)} external icon="whatsapp">
                  WhatsApp us
                </LinkButton>
                <LinkButton href={telLink} variant="outline" icon="phone">
                  {contact.phoneDisplay}
                </LinkButton>
                <LinkButton href={location.mapsUrl} external variant="ghost" iconAfter="external" className="px-2">
                  Open in Google Maps
                </LinkButton>
              </div>

              <p className="mt-auto pt-8 text-xs leading-relaxed text-stone">
                Walk-ins welcome — pre-order on WhatsApp to skip the wait.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
