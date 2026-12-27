/**
 * Client configuration. A new client launch starts by editing this file
 * and the records in src/content.
 *
 * Everything below is fictional demo data.
 */

/** "demo" unless NEXT_PUBLIC_SITE_MODE is set to "production". */
const mode = process.env.NEXT_PUBLIC_SITE_MODE ?? "demo";

const isDemo = mode === "demo";

export const siteConfig = {
  mode,

  brand: {
    name: "Bluestead Plumbing",
    tagline: "Plumbing done properly, first time.",
    description:
      "Residential, commercial and emergency plumbing services across Greater Manchester.",
    logo: null,
  },

  theme: {
    color: "blue",
    font: "manrope",
  },

  contact: {
    // Ofcom drama numbers: these can never reach a real person.
    phone: "0161 496 0000",
    emergencyPhone: "0161 496 0999",
    emergencyAvailability: null,
    whatsapp: "+44 7700 900000",
    email: "hello@example.com",
    mapEmbedUrl: null,
    address: {
      street: "1 Sample Street",
      city: "Manchester",
      postcode: "M1 0AA",
    },
    hours: [
      { days: "Monday to Friday", time: "8:00 am to 6:00 pm" },
      { days: "Saturday", time: "9:00 am to 2:00 pm" },
      { days: "Sunday", time: "Closed" },
    ],
    openingHoursSchema: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
  },

  region: {
    locale: "en-GB",
    currency: "GBP",
    timezone: "Europe/London",
    areaName: "Greater Manchester",
  },

  social: [],

  reviews: { rating: null, count: null, link: null },

  seo: {
    siteUrl: "https://example.com",
    allowIndexing: !isDemo,
  },

  features: {
    demoToolbar: isDemo,
    demoLabels: isDemo,
    emergencyBanner: true,
    whatsapp: true,
    reviews: true,
    gallery: true,
    darkTheme: false,
  },
};
