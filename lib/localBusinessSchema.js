const SITE_URL = "https://www.legassystudio.com";

/**
 * Schema.org TattooParlor (LocalBusiness) para la home y el layout.
 * Datos tomados de locales/{es,en}/home.json (book_consultation / footer).
 */
export function buildLocalBusinessSchema(locale) {
  return {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    "@id": `${SITE_URL}/#business`,
    name: "Legassy Studio",
    // Búsquedas frecuentes con el nombre mal escrito ("legacy", "legacy cali").
    alternateName: ["Legacy Studio", "Legassy Tattoo Studio", "Legacy Tattoo Studio Cali"],
    url: `${SITE_URL}/${locale}`,
    image: `${SITE_URL}/${locale}/opengraph-image.jpg`,
    logo: `${SITE_URL}/img/mb_logo.svg`,
    telephone: "+573103110611",
    email: "contacto@legassystudio.com",
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle 7 # 56 - 55",
      addressLocality: "Cali",
      addressRegion: "Valle del Cauca",
      postalCode: "760001",
      addressCountry: "CO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 3.4076539,
      longitude: -76.5447613,
    },
    hasMap: "https://maps.app.goo.gl/p3jzZbkTe7SJs1By5",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "17:00",
      },
    ],
    areaServed: ["Cali", "Colombia", "United States"],
    availableLanguage: ["es", "en"],
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom tattoos", url: `${SITE_URL}/${locale}/portfolio` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Body piercing", url: `${SITE_URL}/${locale}/piercing` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tattoo academy", url: `${SITE_URL}/${locale}/academy` } },
    ],
    sameAs: [
      "https://www.instagram.com/legassystudio/",
      "https://www.tiktok.com/@legassystudio",
      "https://www.youtube.com/@LegassyStudioColombia",
    ],
  };
}
