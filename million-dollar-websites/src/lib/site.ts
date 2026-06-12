/**
 * Single source of truth for business details, contact links and shared copy.
 * Update here once — every section of the site stays consistent.
 */

export const site = {
  name: "Million-Dollar Websites",
  byline: "by Micro IT",
  fullName: "Million-Dollar Websites by Micro IT",
  founder: "Rudra Sood",
  city: "Gaborone",
  country: "Botswana",
  location: "Gaborone, Botswana",
  phoneDisplay: "+267 75 799 225",
  phoneIntl: "+26775799225",
  phoneRaw: "26775799225",
  email: "soodrudra09@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://million-dollar-websites.vercel.app",
} as const;

/** Build a wa.me link with a pre-filled message. */
export function wa(message: string): string {
  return `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export const waLinks = {
  claim: wa("Hi Rudra, I want to claim the portfolio price for a website"),
  preview: wa("Hi Rudra, I want a free homepage preview for my business"),
  redesign: wa("Hi Rudra, I'd like to talk about redesigning my existing website"),
  ads: wa("Hi Rudra, I'm interested in the website + ads system"),
  general: wa("Hi Rudra, I'd like to know more about your websites"),
} as const;

/** Per-industry preview requests used by the demo project cards. */
export function waIndustry(industry: string): string {
  return wa(`Hi Rudra, I run a ${industry} in Botswana and I'd like a free homepage preview like your demo`);
}

export const nav = [
  { label: "The Offer", href: "#offer" },
  { label: "Services", href: "#services" },
  { label: "Demo Projects", href: "#demos" },
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
] as const;
