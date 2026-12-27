import { z } from "zod";

/**
 * Shapes of all client-editable data. A missing or misspelled field fails
 * the build. Fields that later page templates need are added with them.
 */

const text = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase-with-dashes");
const image = z.strictObject({ src: text, alt: text });

export const siteSchema = z.strictObject({
  mode: z.enum(["demo", "production"]),
  brand: z.strictObject({
    name: text,
    tagline: text,
    description: text,
    logo: image.nullable(),
  }),
  theme: z.strictObject({
    color: z.enum(["blue", "navy", "teal", "orange", "red", "green", "charcoal"]),
    font: z.enum(["manrope", "poppins", "inter", "dm-sans", "montserrat", "roboto"]),
  }),
  contact: z.strictObject({
    phone: text,
    emergencyPhone: text.nullable(),
    // Confirmed wording only, for example "24 hours, every day".
    emergencyAvailability: text.nullable(),
    whatsapp: text.nullable(),
    email: z.email(),
    // Optional Google Maps "embed" address. A live site needs consent for it where required.
    mapEmbedUrl: z.url().nullable(),
    address: z.strictObject({ street: text, city: text, postcode: text }).nullable(),
    hours: z.array(z.strictObject({ days: text, time: text })).min(1),
    // The same hours for search engines, for example "Mo-Fr 08:00-18:00".
    openingHoursSchema: z.array(z.string().regex(/^(Mo|Tu|We|Th|Fr|Sa|Su)[A-Za-z,-]* \d{2}:\d{2}-\d{2}:\d{2}$/)),
  }),
  region: z.strictObject({
    locale: text,
    currency: z.string().length(3),
    timezone: text,
    areaName: text,
  }),
  social: z.array(z.strictObject({ label: text, url: z.url() })),
  // Only figures the business can prove. Leave null until then.
  reviews: z.strictObject({
    rating: z.number().min(1).max(5).nullable(),
    count: z.number().int().positive().nullable(),
    link: z.url().nullable(),
  }),
  seo: z.strictObject({ siteUrl: z.url(), allowIndexing: z.boolean() }),
  features: z.strictObject({
    demoToolbar: z.boolean(),
    demoLabels: z.boolean(),
    emergencyBanner: z.boolean(),
    whatsapp: z.boolean(),
    reviews: z.boolean(),
    gallery: z.boolean(),
    darkTheme: z.boolean(),
  }),
});

export const serviceCategorySchema = z.strictObject({ slug, name: text });

export const serviceSchema = z.strictObject({
  slug,
  name: text,
  category: slug,
  benefit: text,
  summary: text,
  popular: z.boolean(),
  image,
  overview: text,
  problems: z.array(text).min(1),
  included: z.array(text).min(1),
  excluded: z.array(text),
  faqs: z.array(z.strictObject({ question: text, answer: text })),
});

export const segmentSchema = z.strictObject({
  slug: z.enum(["emergency-plumbing", "residential-plumbing", "commercial-plumbing"]),
  name: text,
  summary: text,
  cta: text,
  image,
});

export const locationSchema = z.strictObject({
  slug,
  name: text,
  intro: text,
  nearby: z.array(slug),
  heading: text,
  local: text,
  popularServices: z.array(slug),
  faqs: z.array(z.strictObject({ question: text, answer: text })),
});

export const articleSchema = z.strictObject({
  slug,
  title: text,
  category: z.enum(["Plumbing problems", "Maintenance", "Home improvement"]),
  excerpt: text,
  author: text,
  publishedOn: z.iso.date(),
  services: z.array(slug),
  image,
  sections: z
    .array(z.strictObject({ heading: text, paragraphs: z.array(text).min(1), list: z.array(text).optional() }))
    .min(1),
  faqs: z.array(z.strictObject({ question: text, answer: text })),
});

// Proof content must say whether it is a sample, so it is never shown as real by accident.
export const projectSchema = z.strictObject({
  slug,
  title: text,
  sector: z.enum(["residential", "commercial"]),
  service: slug,
  location: slug.optional(),
  problem: text,
  result: text,
  isSample: z.boolean(),
  image: image.optional(),
  /** Shown beside `image` as a before-and-after pair. */
  beforeImage: image.optional(),
});

export const testimonialSchema = z.strictObject({
  author: text,
  quote: text,
  service: slug.optional(),
  isSample: z.boolean(),
});

export const credentialSchema = z.strictObject({
  label: text,
  detail: text,
  isSample: z.boolean(),
});

export const companySchema = z.strictObject({
  heroHeadline: text,
  heroText: text,
  about: z.array(text).min(1),
  story: text,
  mission: text,
  values: z.array(z.strictObject({ title: text, text })).min(1),
  team: z.array(z.strictObject({ title: text, text })),
  standards: z.array(text).min(1),
  differentiators: z.array(z.strictObject({ title: text, text })).min(1),
  process: z.array(z.strictObject({ title: text, text })).min(1),
});

const item = z.strictObject({ title: text, text });

export const segmentPageSchema = z.strictObject({
  headline: text,
  intro: text,
  situationsTitle: text,
  situations: z.array(item).min(1),
  processTitle: text,
  process: z.array(item).min(1),
  offerings: z.array(item),
  industries: z.array(item),
  faqs: z.array(z.strictObject({ question: text, answer: text })),
  services: z.array(slug),
});

export const faqSchema = z.strictObject({
  category: z.enum([
    "General",
    "Appointments",
    "Emergency",
    "Pricing and quotes",
    "Payments",
    "Coverage",
    "Guarantees",
    "Residential and commercial",
  ]),
  question: text,
  answer: text,
  services: z.array(slug).default([]),
});
