import BeforeAfter from "@/components/BeforeAfter";
import DemoProjects from "@/components/DemoProjects";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Offer from "@/components/Offer";
import Pricing from "@/components/Pricing";
import Problem from "@/components/Problem";
import Process from "@/components/Process";
import Services from "@/components/Services";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import TrustBar from "@/components/TrustBar";
import WhyMe from "@/components/WhyMe";
import MotionProvider from "@/components/ui/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustBar />
        <Problem />
        <Offer />
        <Services />
        <DemoProjects />
        <BeforeAfter />
        <Pricing />
        <Process />
        <WhyMe />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
    </MotionProvider>
  );
}
