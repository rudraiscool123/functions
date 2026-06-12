import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "./fonts/space-grotesk-var-latin.woff2",
  weight: "300 700",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/inter-var-latin.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const accent = localFont({
  src: "./fonts/instrument-serif-italic-latin.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Million-Dollar Websites by Micro IT | Premium Website Design in Botswana",
    template: "%s | Million-Dollar Websites by Micro IT",
  },
  description:
    "Premium website design in Gaborone, Botswana. P20,000-level business websites for P4,000 during our portfolio launch — with a free homepage preview before you pay. WhatsApp-first websites, redesigns and ad systems for Botswana businesses.",
  keywords: [
    "website design Botswana",
    "website designer Gaborone",
    "business websites Botswana",
    "digital marketing Botswana",
    "website redesign Botswana",
    "affordable premium websites Botswana",
    "WhatsApp lead websites Botswana",
    "web developer Gaborone",
    "landing pages Botswana",
    "Facebook ads Botswana",
  ],
  authors: [{ name: site.founder }],
  creator: site.fullName,
  openGraph: {
    type: "website",
    locale: "en_BW",
    url: site.url,
    siteName: site.fullName,
    title: "P20,000-Level Websites for P4,000 — Portfolio Launch Offer",
    description:
      "Premium websites and WhatsApp lead systems for Botswana businesses. Free homepage preview before you pay anything. Built in Gaborone.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Million-Dollar Websites by Micro IT",
    description:
      "Premium website design for Botswana businesses. P20,000-level builds for P4,000 — portfolio launch offer with a free homepage preview.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.fullName,
  description:
    "Premium website design, redesigns, WhatsApp lead systems and social media ad creatives for businesses in Botswana.",
  url: site.url,
  email: site.email,
  telephone: site.phoneIntl,
  founder: { "@type": "Person", name: site.founder },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "BW",
  },
  areaServed: { "@type": "Country", name: "Botswana" },
  priceRange: "P4,000 - P20,000",
  makesOffer: {
    "@type": "Offer",
    name: "Portfolio Launch Website",
    description:
      "P20,000-level business website for P4,000 — limited portfolio launch offer with a free homepage preview before payment.",
    price: "4000",
    priceCurrency: "BWP",
  },
  knowsAbout: [
    "Website design",
    "Website redesign",
    "Landing pages",
    "WhatsApp lead generation",
    "Facebook and Instagram advertising",
    "Search engine optimisation",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${accent.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
