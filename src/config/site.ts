const phone = "2348000000000";
const greeting = "Hello Andreily Collections, I'd like to get my wears.";

function encodeWhatsAppMessage(message: string): string {
  return encodeURIComponent(message).replace(/'/g, "%27");
}

export const site = {
  name: "Andreily Collections",
  slogan: "Making You Look Good Is Our Policy",
  description: "Refined fashion, made to be worn.",
  title: "Andreily Collections | Refined Fashion, Made to Be Worn",
  metaDescription:
    "Refined ready-to-wear and made-to-order fashion. Making You Look Good Is Our Policy.",
  defaultMessage: greeting,
  whatsappNumber: phone,
  whatsappUrl: `https://wa.me/${phone}?text=${encodeWhatsAppMessage(greeting)}`,
  instagramUrl: "https://www.instagram.com/",
  areaServed: "City, Country",
  siteUrl: "https://andreilycollections.com",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeWhatsAppMessage(message)}`;
}
