import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { absoluteUrl, site } from "@/content/site";

/** LocalBusiness facts for search engines. Only facts that appear on the page. */
export function businessSchema(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/og.jpg"),
    description: dict.meta.description,
    telephone: site.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
    hasMap: site.google.mapsUrl,
    openingHoursSpecification: site.open24h
      ? [{
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        }]
      : undefined,
    areaServed: { "@type": "Country", name: "Albania" },
    brand: site.brands.map((name) => ({ "@type": "Brand", name })),
    sameAs: site.socials.map((s) => s.href),
    availableLanguage: ["sq", "en"],
  };
}
