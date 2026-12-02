/**
 * Business facts in one place. Collected on 2 Dec 2026 from Alpha Klima's
 * Google Maps listing, Instagram (@alpha.klima) and Facebook (alphaklima.al).
 *
 * Values marked TODO(client) still need the owner's confirmation before launch.
 */
export const site = {
  name: "Alpha Klima",

  // TODO(client): production domain (alphaklima.al if free; alpha-klima.com belongs to another company).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://alphaklima.al",

  contact: {
    phoneDisplay: "+355 68 895 6601",
    phoneHref: "tel:+355688956601",
    whatsapp: "355688956601",
    // TODO(client): email address, if they have one. null hides it.
    email: null as string | null,
  },

  address: {
    street: "Bulevardi i Ri, Rruga Karl Gega",
    city: "Tiranë",
    postalCode: "1001",
    country: "AL",
    lat: 41.3374648,
    lng: 19.8171593,
  },

  /** As listed on Google Maps (2 Dec 2026). TODO(client): confirm. */
  open24h: true,

  google: {
    rating: 4.9,
    reviewCount: 52,
    mapsUrl:
      "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031ac6a370fe1:0xae8a3355c0a4b983",
    reviewsUrl:
      "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031ac6a370fe1:0xae8a3355c0a4b983",
    embedUrl:
      "https://www.google.com/maps?q=Alpha+klima,+Rruga+Karl+Gega,+Tiran%C3%AB&ll=41.3374648,19.8171593&z=16&output=embed",
  },

  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/alpha.klima" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/alphaklima.al" },
  ],

  /** Brands they sell, as named in their own posts. */
  brands: ["Mitsubishi Electric", "Hisense", "Bruno"],

  // TODO(client): NIPT. null hides it.
  registration: null as string | null,
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
