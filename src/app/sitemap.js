import {
  articles, locations, segments, services, visibleProjects, visibleTestimonials,
} from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

/** Pages that are hidden because they have no content are left out. */
export default function sitemap() {
  const paths = [
    "/", "/about", "/services", "/faq", "/get-a-quote", "/contact", "/privacy-policy", "/terms",
    ...segments.map((item) => `/${item.slug}`),
    ...services.map((item) => `/services/${item.slug}`),
    ...(locations.length ? ["/service-areas", ...locations.map((item) => `/service-areas/${item.slug}`)] : []),
    ...(visibleProjects.length ? ["/projects"] : []),
    ...(visibleTestimonials.length ? ["/reviews"] : []),
    ...(articles.length ? ["/blog"] : []),
  ];

  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map((item) => ({ url: absoluteUrl(`/blog/${item.slug}`), lastModified: item.publishedOn })),
  ];
}
