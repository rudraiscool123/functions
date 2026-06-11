import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { contact, location, site } from "@/config/site";

/* Brand typefaces — self-hosted by next/font (no requests to Google at runtime). */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Setswana Soul Food in ${location.city} | Order on WhatsApp`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Mmammidi",
    "Setswana food",
    "seswaa Gaborone",
    "traditional food Botswana",
    "catering Gaborone",
    "pap and meat",
    "Botswana restaurant",
  ],
  openGraph: {
    type: "website",
    locale: "en_BW",
    siteName: site.name,
    title: `${site.name} — Setswana Soul Food in ${location.city}`,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Setswana Soul Food in ${location.city}`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#18120e",
  colorScheme: "dark",
};

/* Structured data so search engines read this as a restaurant. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  description: site.description,
  servesCuisine: ["Setswana", "Traditional Botswana"],
  telephone: `+${contact.whatsappNumber}`,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: location.city,
    addressCountry: "BW",
  },
  priceRange: "P50 – P150",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        {/* keyboard users can jump straight past the fixed navigation */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {/* without JavaScript the intro never plays — reveal the page directly */}
        <noscript>
          <style>{`#intro-overlay{display:none}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
