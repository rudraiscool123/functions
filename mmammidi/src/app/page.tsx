import { IntroProvider } from "@/components/intro-context";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { MenuSection } from "@/components/menu-section";
import { CateringSection } from "@/components/catering-section";
import { Testimonials } from "@/components/testimonials";
import { GallerySection } from "@/components/gallery-section";
import { LocationSection } from "@/components/location-section";
import { OwnerValue } from "@/components/owner-value";
import { SiteFooter } from "@/components/site-footer";
import { MobileBar } from "@/components/mobile-bar";

/**
 * Mmammidi — one-page demo.
 * Section order tells the story: arrive → crave → order → book → trust → visit.
 * All editable content lives in src/config/site.ts.
 */
export default function Home() {
  return (
    <IntroProvider>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Marquee />
        <MenuSection />
        <CateringSection />
        <Testimonials />
        <GallerySection />
        <LocationSection />
        <OwnerValue />
      </main>
      <SiteFooter />
      <MobileBar />
    </IntroProvider>
  );
}
