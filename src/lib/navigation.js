import {
  articles, locations, segments, serviceCategories, services, visibleProjects, visibleTestimonials,
} from "./content";

export const serviceHref = (slug) => `/services/${slug}`;
export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (phone) => `https://wa.me/${phone.replace(/\D/g, "")}`;

export const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", menu: true },
  ...(locations.length ? [{ href: "/service-areas", label: "Service Areas" }] : []),
  ...(visibleProjects.length ? [{ href: "/projects", label: "Projects" }] : []),
  { href: "/contact", label: "Contact" },
];

export const serviceGroups = serviceCategories.map((category) => ({
  name: category.name,
  links: services
    .filter((service) => service.category === category.slug)
    .map((service) => ({ href: serviceHref(service.slug), label: service.name })),
}));

export const segmentLinks = segments.map((segment) => ({
  href: `/${segment.slug}`,
  label: segment.name,
  summary: segment.summary,
}));

export const companyLinks = [
  { href: "/about", label: "About us" },
  ...(locations.length ? [{ href: "/service-areas", label: "Service areas" }] : []),
  ...(visibleProjects.length ? [{ href: "/projects", label: "Projects" }] : []),
  ...(visibleTestimonials.length ? [{ href: "/reviews", label: "Reviews" }] : []),
  ...(articles.length ? [{ href: "/blog", label: "Blog and resources" }] : []),
  { href: "/faq", label: "FAQs" },
  { href: "/get-a-quote", label: "Get a quote" },
  { href: "/contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms and Conditions" },
];
