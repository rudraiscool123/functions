import { contact } from "@/config/site";

/**
 * WhatsApp deep-link helpers.
 * Every order/enquiry on the site routes through these — no backend needed.
 * The pre-filled messages are editable below.
 */
export function waLink(message: string, number: string = contact.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  order: "Dumela Mmammidi! I’d like to place an order, please.",
  dish: (dish: string) => `Dumela Mmammidi! I’d like to order: ${dish}. Is it available today?`,
  catering:
    "Dumela Mmammidi! I’d like a catering quote.\n• Event: \n• Date: \n• Venue: \n• Guests: ",
  agency: (agencyNumber: string) =>
    waLink(
      "Hi Rudra — I saw the Mmammidi demo website and I’d like to talk about getting it live.",
      agencyNumber,
    ),
};

export const telLink = `tel:+${contact.whatsappNumber}`;
