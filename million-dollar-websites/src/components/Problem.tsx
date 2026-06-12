import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";
import { IconClock, IconPhoneOff, IconScatter, IconSearchX } from "./ui/icons";

const pains = [
  {
    icon: IconSearchX,
    title: "No website at all",
    body: "Customers search before they spend. If nothing comes up, many quietly assume the business is too small — and choose the competitor who does show up.",
  },
  {
    icon: IconClock,
    title: "An outdated website",
    body: "A site that looks five years old tells customers your standards have slipped — even when your actual work is excellent.",
  },
  {
    icon: IconScatter,
    title: "Facebook-only presence",
    body: "Posts vanish in the feed. Prices hide in comments. When a serious customer wants to check you properly, there's nothing solid to send them.",
  },
  {
    icon: IconPhoneOff,
    title: "Hard to contact",
    body: "If finding your number or location takes more than a few seconds, the customer simply messages the next business on their list.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          tag="The Reality"
          title={
            <>
              Your customers check you online{" "}
              <span className="font-accent italic font-normal text-gold-gradient">before</span> they ever
              message you.
            </>
          }
          lead="Before a customer in Gaborone calls, books or drives across town, they look you up on their phone. What they find in those first few seconds decides who gets their money."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16">
          {pains.map((pain, i) => (
            <Reveal key={pain.title} delay={i * 0.07}>
              <article className="group h-full rounded-2xl border border-white/[0.07] bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/30 hover:shadow-card-hover sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06] text-gold-400 transition-colors duration-300 group-hover:bg-gold-400/[0.12]">
                  <pain.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-cream">
                  {pain.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{pain.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-12 max-w-2xl text-center text-lg leading-relaxed text-muted">
            None of this means a business is bad — it means the online presence hasn&apos;t caught up with
            the quality of the real thing. <span className="font-semibold text-cream">That&apos;s the gap I close.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
