import { BIZ } from "@/lib/business";

/**
 * LocalBusiness / Restaurant structured data with the CORRECT West Boylston
 * address, phone, geo and hours. Hours are expressed as opening specs, not a
 * frozen single date.
 */
export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${BIZ.url}/#business`,
    name: BIZ.name,
    description:
      "Deli and full-service catering in West Boylston, MA. Corporate breakfasts & lunches, college team boxed lunches, BBQs and signature Breakfast Pizza across the Greater Worcester area.",
    url: BIZ.url,
    telephone: BIZ.phone,
    email: BIZ.email,
    servesCuisine: ["Deli", "American", "Catering", "Breakfast", "Sandwiches"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: BIZ.address.street,
      addressLocality: BIZ.address.city,
      addressRegion: BIZ.address.state,
      postalCode: BIZ.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BIZ.geo.lat,
      longitude: BIZ.geo.lng,
    },
    areaServed: BIZ.serviceArea,
    sameAs: [BIZ.facebookUrl, BIZ.toastUrl],
    hasMenu: `${BIZ.url}/menu`,
    acceptsReservations: "False",
    potentialAction: {
      "@type": "OrderAction",
      target: BIZ.toastUrl,
    },
    // Walk-in storefront hours (catering is scheduled separately, by phone).
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "06:30",
        closes: "14:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Structured data is static, generated from BIZ constants.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
