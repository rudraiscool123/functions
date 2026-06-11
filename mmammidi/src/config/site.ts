/**
 * ════════════════════════════════════════════════════════════════════
 *  MMAMMIDI · SITE CONTENT — EDIT EVERYTHING HERE
 *
 *  This is the single source of truth for the demo. To turn the demo
 *  into the real site, you only need to touch this file:
 *
 *    1. WhatsApp number + phone        → `contact`
 *    2. Menu dishes, prices, tags      → `menu`
 *    3. Address, map link, hours       → `location`
 *    4. Reviews (real ones at launch)  → `testimonials`
 *    5. Gallery photos                 → `gallery` (swap placeholders
 *       for real images in the components when photos are ready)
 * ════════════════════════════════════════════════════════════════════
 */

export const site = {
  name: "Mmammidi",
  tagline: "Setswana soul food · Gaborone",
  description:
    "Mmammidi serves traditional Setswana cooking in Gaborone — tender seswaa, creamy pap, slow-simmered stews and full catering for weddings, funerals, offices and family gatherings. Order in one tap on WhatsApp.",
  /* Used for absolute Open Graph URLs. Replace with the real domain at launch. */
  url: "https://mmammidi-demo.vercel.app",
};

export const contact = {
  /**
   * ⚠️ REPLACE BEFORE LAUNCH:
   * This is the Million-Dollar-Websites demo line so the buttons work today.
   * Swap in Mmammidi’s real WhatsApp number — country code first, digits only.
   */
  whatsappNumber: "26775799225",
  phoneDisplay: "+267 75 799 225",
  /* Optional — shown in the footer. Replace or remove. */
  email: "soodrudra09@gmail.com",
};

export const location = {
  /* ⚠️ Sample address — set the exact plot/street when the site goes live. */
  area: "Phase 2",
  city: "Gaborone",
  country: "Botswana",
  addressNote: "Sample location — your exact plot & street go here.",
  /* Where “Open in Google Maps” points. Replace with the pinned share link. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mmammidi+Gaborone",
};

/* ⚠️ Sample hours — set the real schedule before launch. */
export const hours = [
  { days: "Monday – Friday", time: "10:00 – 19:00" },
  { days: "Saturday", time: "10:00 – 16:00" },
  { days: "Sunday & holidays", time: "Catering & pre-orders" },
];
export const hoursNote = "Open today · 10:00 – 19:00"; // shown on the hero chip

export type Dish = {
  name: string;
  description: string;
  /** Keep prices in “from P__” form, or set exact prices — fully editable. */
  price: string;
  tag?: string;
  /** Which abstract plate artwork to draw (see plate-art.tsx). */
  art: "seswaa" | "pap" | "stew" | "chicken" | "traditional" | "platter";
  /** When true the card’s button asks for a quote instead of ordering. */
  quoteOnly?: boolean;
};

/* ⚠️ SAMPLE MENU & PRICES — placeholders for the demo, not Mmammidi’s
   real price list. Edit names, descriptions and prices freely. */
export const menu: Dish[] = [
  {
    name: "Seswaa Plate",
    description: "Slow-pounded beef with creamy pap, morogo and chakalaka.",
    price: "from P65",
    tag: "House favourite",
    art: "seswaa",
  },
  {
    name: "Pap & Meat",
    description: "Soft pap with your choice of beef, oxtail or chicken.",
    price: "from P50",
    art: "pap",
  },
  {
    name: "Beef Stew",
    description: "Rich, slow-simmered stew with rice or pap and seasonal sides.",
    price: "from P55",
    art: "stew",
  },
  {
    name: "Chicken Plate",
    description: "Hardbody or roast chicken, served the proper Sunday way.",
    price: "from P55",
    tag: "Sunday classic",
    art: "chicken",
  },
  {
    name: "Traditional Setswana Meals",
    description: "Dikgobe, bogobe jwa lerotse, morogo wa dinawa and more.",
    price: "from P50",
    tag: "Rotates daily",
    art: "traditional",
  },
  {
    name: "Catering Platters",
    description: "Feed 10 to 500+ — menus built around your event and budget.",
    price: "Quote on request",
    art: "platter",
    quoteOnly: true,
  },
];

export const eventTypes = [
  { label: "Weddings", icon: "rings" },
  { label: "Funerals & memorials", icon: "flower" },
  { label: "Office lunches", icon: "briefcase" },
  { label: "Family gatherings", icon: "home" },
  { label: "Parties & birthdays", icon: "sparkle" },
  { label: "Corporate events", icon: "building" },
] as const;

export const cateringSteps = [
  {
    title: "Tell us the day",
    text: "Send your date, venue and guest count on WhatsApp.",
  },
  {
    title: "We plan the pots",
    text: "You get a menu and a clear quote, shaped around your budget.",
  },
  {
    title: "We cook — you host",
    text: "Hot, generous and on time. Setup and serving by arrangement.",
  },
];

/* ⚠️ ILLUSTRATIVE REVIEWS — written for this demo and labelled as samples
   on the page. Replace with real customer feedback before launch. */
export const testimonials = [
  {
    quote:
      "The seswaa tastes like my grandmother’s — soft, rich and properly pounded. I order every Friday without fail.",
    source: "Regular customer · Gaborone",
  },
  {
    quote:
      "They fed sixty people at our office year-end and every plate came out hot. One WhatsApp message and it was handled.",
    source: "Office lunch client · CBD",
  },
  {
    quote:
      "Our wedding guests are still talking about the food. Generous plates, beautiful presentation, zero stress on the day.",
    source: "Wedding catering client · Tlokweng",
  },
];

export const trustPoints = [
  { label: "Local favourite", icon: "heart" },
  { label: "Fast WhatsApp ordering", icon: "whatsapp" },
  { label: "Generous plates", icon: "plate" },
  { label: "Authentic Setswana taste", icon: "leaf" },
] as const;

/* Gallery placeholders — each becomes a real photo slot.
   `palette` picks the colour treatment of the placeholder tile. */
export type GalleryItem = {
  label: string;
  palette: "seswaa" | "greens" | "ember" | "gold" | "amber" | "cream" | "smoke";
  /** wide tiles span two columns in the mosaic */
  wide?: boolean;
};
export const gallery: GalleryItem[] = [
  { label: "Seswaa & pap, plated", palette: "seswaa", wide: true },
  { label: "Morogo wa dinawa", palette: "greens" },
  { label: "Chakalaka, close up", palette: "ember" },
  { label: "Sunday lunch spread", palette: "gold" },
  { label: "Magwinya, fresh out the oil", palette: "amber" },
  { label: "Catering table, dressed", palette: "cream" },
  { label: "The kitchen at work", palette: "smoke", wide: true },
];

/* The quiet “why this site works” block near the end of the page. */
export const sitePerks = [
  {
    title: "Menu, always current",
    text: "Today’s dishes and prices live here — no more “how much?” messages.",
    icon: "menu",
  },
  {
    title: "Order in one tap",
    text: "Every button opens WhatsApp with the order already typed out.",
    icon: "whatsapp",
  },
  {
    title: "Catering, sorted upfront",
    text: "Date, venue and guest count arrive in the very first message.",
    icon: "calendar",
  },
  {
    title: "Found first time",
    text: "Map, hours and directions — customers arrive without phoning.",
    icon: "pin",
  },
];

/* Demo credit shown small in the footer. */
export const agency = {
  name: "Million-Dollar-Websites",
  founder: "Rudra",
  whatsappNumber: "26775799225",
  whatsappDisplay: "+267 75 799 225",
};
