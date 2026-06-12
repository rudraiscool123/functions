import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import {
  IconBook,
  IconCalendar,
  IconChat,
  IconLayout,
  IconMapPin,
  IconMegaphone,
  IconPen,
  IconRefresh,
  IconTarget,
} from "./ui/icons";

const services = [
  {
    icon: IconLayout,
    title: "Premium Business Websites",
    body: "A complete website that makes your business look established, trustworthy and easy to choose.",
    featured: true,
  },
  {
    icon: IconRefresh,
    title: "Website Redesigns",
    body: "Keep your name and your customers — replace the outdated look with one they respect.",
  },
  {
    icon: IconChat,
    title: "WhatsApp Lead Systems",
    body: "Every page engineered so the next step is one tap: a WhatsApp chat with you.",
  },
  {
    icon: IconMegaphone,
    title: "Facebook & Instagram Ads",
    body: "Scroll-stopping ad creatives that send the right people to your website.",
  },
  {
    icon: IconTarget,
    title: "Landing Pages",
    body: "One focused page for a promotion, product launch or seasonal campaign.",
  },
  {
    icon: IconBook,
    title: "Restaurant Menus",
    body: "A beautiful digital menu customers can browse from any phone — no app, no PDF.",
  },
  {
    icon: IconCalendar,
    title: "Booking & Quote Forms",
    body: "Let customers request bookings and quotes 24/7 — even while you sleep.",
  },
  {
    icon: IconMapPin,
    title: "Google Maps Integration",
    body: "Directions, opening hours and location — so finding you takes zero effort.",
  },
  {
    icon: IconPen,
    title: "Brand Polish & Copywriting",
    body: "Words and visual details that sound as professional as your work looks.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="Services"
          title={
            <>
              Everything your business needs to{" "}
              <span className="font-accent italic font-normal text-gold-gradient">win online.</span>
            </>
          }
          lead="No confusing tech packages. Just the things that make customers find you, trust you and message you."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 0.07}>
              <article
                className={`group relative h-full overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover ${
                  service.featured
                    ? "border-gold-400/35 bg-gradient-to-br from-gold-400/[0.1] to-card"
                    : "border-white/[0.07] bg-card hover:border-gold-400/30"
                }`}
              >
                <div
                  aria-hidden
                  className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gold-400/[0.06] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.07] text-gold-400 transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-cream">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{service.body}</p>
                {service.featured ? (
                  <p className="mt-4 inline-block rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                    Portfolio offer · P4,000
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
