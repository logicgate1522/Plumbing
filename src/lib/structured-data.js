/**
 * Schema.org records built from the same data the pages show. Ratings, reviews
 * and credentials are deliberately left out: they must not be self-declared.
 */
import { locations } from "./content";
import { absoluteUrl } from "./seo";
import { site } from "./site";

const businessId = () => absoluteUrl("/#business");

export function business() {
  const { contact, brand, region } = site;
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": businessId(),
    name: brand.name,
    description: brand.description,
    url: absoluteUrl("/"),
    image: absoluteUrl("/images/social/homepage-hero.jpg"),
    telephone: contact.phone,
    email: contact.email,
    ...(contact.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address.street,
        addressLocality: contact.address.city,
        postalCode: contact.address.postcode,
      },
    }),
    areaServed: locations.length ? locations.map((item) => item.name) : region.areaName,
    openingHours: contact.openingHoursSchema,
    ...(site.social.length && { sameAs: site.social.map((item) => item.url) }),
  };
}

export const serviceData = (service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.summary,
  url: absoluteUrl(`/services/${service.slug}`),
  areaServed: site.region.areaName,
  provider: { "@id": businessId() },
});

export const articleData = (article) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.excerpt,
  datePublished: article.publishedOn,
  image: absoluteUrl(article.image.src),
  author: { "@type": "Organization", name: article.author },
  publisher: { "@id": businessId() },
  mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
});

export const breadcrumbData = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.label,
    ...(index < trail.length - 1 && { item: absoluteUrl(item.href) }),
  })),
});
