import { site, waLinks } from "@/lib/site";
import { IconMail, IconMapPin, IconWhatsApp } from "./ui/icons";

const columns = [
  {
    heading: "Services",
    links: [
      { label: "Premium Websites", href: "#services" },
      { label: "Website Redesigns", href: "#services" },
      { label: "WhatsApp Lead Systems", href: "#services" },
      { label: "Facebook & Instagram Ads", href: "#services" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "The Offer", href: "#offer" },
      { label: "Demo Projects", href: "#demos" },
      { label: "Pricing", href: "#pricing" },
      { label: "Process", href: "#process" },
      { label: "FAQ", href: "#faq" },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink">
      <div aria-hidden className="pattern-zigzag absolute inset-x-0 top-0 h-3 opacity-[0.12]" />

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <p className="font-display text-base font-bold uppercase tracking-[0.14em] text-cream">
              Million-Dollar <span className="text-gold-400">Websites</span>
            </p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.3em] text-muted">{site.byline}</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Premium websites and WhatsApp-first ad systems for Botswana businesses — designed in
              Gaborone, built to international standards.
            </p>
            <p className="mt-5 text-xs leading-relaxed text-faint">
              This site is my own proof of work — your business gets the same standard.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">{col.heading}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors duration-200 hover:text-gold-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contact */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">Contact</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={waLinks.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-muted transition-colors hover:text-whatsapp"
                >
                  <IconWhatsApp className="h-5 w-5 shrink-0 text-whatsapp" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-3 text-muted transition-colors hover:text-gold-300"
                >
                  <IconMail className="h-5 w-5 shrink-0 text-gold-400" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted">
                <IconMapPin className="h-5 w-5 shrink-0 text-gold-400" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 sm:flex-row">
          <p className="text-xs text-faint">
            © {new Date().getFullYear()} {site.fullName}. All rights reserved.
          </p>
          <p className="text-xs text-faint">
            Designed &amp; built in <span className="text-muted">Gaborone, Botswana</span> 🇧🇼
          </p>
        </div>
      </div>
    </footer>
  );
}
