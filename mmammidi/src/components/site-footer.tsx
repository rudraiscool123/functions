import { Icon } from "@/components/icons";
import { telLink, waLink, waMessages } from "@/lib/wa";
import { agency, contact, hours, location, site } from "@/config/site";

export function SiteFooter() {
  return (
    /* extra bottom padding on mobile keeps content clear of the sticky order bar */
    <footer className="relative border-t border-cream/8 bg-ink pt-16 pb-32 md:pb-12">
      <div className="grain" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-light tracking-tight text-cream">
              {site.name}
              <span className="text-gold">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand">
              Setswana soul food — seswaa, pap and slow-cooked classics from our
              kitchen in {location.city} to your table.
            </p>
          </div>

          <nav aria-label="Visit">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">Visit</h3>
            <ul className="mt-4 list-none space-y-2.5 text-sm text-sand">
              <li className="flex items-center gap-2.5">
                <Icon name="pin" className="size-4 shrink-0 text-stone" />
                {location.area}, {location.city}, {location.country}
              </li>
              <li className="flex items-center gap-2.5">
                <Icon name="clock" className="size-4 shrink-0 text-stone" />
                {hours[0].days} · {hours[0].time}
              </li>
              <li>
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Icon name="external" className="size-4 shrink-0 text-stone" />
                  Get directions
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Order">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">Order</h3>
            <ul className="mt-4 list-none space-y-2.5 text-sm text-sand">
              <li>
                <a
                  href={waLink(waMessages.order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Icon name="whatsapp" className="size-4 shrink-0 text-stone" />
                  WhatsApp {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={telLink} className="inline-flex items-center gap-2.5 transition-colors hover:text-gold">
                  <Icon name="phone" className="size-4 shrink-0 text-stone" />
                  Call us
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-gold"
                >
                  <Icon name="menu" className="size-4 shrink-0 text-stone" />
                  {contact.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="hairline mt-12" aria-hidden="true" />

        <div className="mt-7 flex flex-col items-start justify-between gap-4 text-xs text-stone md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {site.name} · Demo concept website — sample menu, prices &amp; reviews.
          </p>
          <p>
            Demo website concept by{" "}
            <a
              href={waMessages.agency(agency.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-sand transition-colors hover:text-gold"
            >
              {agency.name}
            </a>{" "}
            · WhatsApp {agency.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
