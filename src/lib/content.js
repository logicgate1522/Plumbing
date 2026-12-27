/**
 * The only way pages should read content. A CMS can later replace the imports
 * below without changing any page.
 */
import { articles as rawArticles } from "@/content/articles";
import { company as rawCompany } from "@/content/company";
import { credentials as rawCredentials } from "@/content/credentials";
import { faqs as rawFaqs } from "@/content/faqs";
import { locations as rawLocations } from "@/content/locations";
import { projects as rawProjects } from "@/content/projects";
import {
  segments as rawSegments,
  serviceCategories as rawCategories,
  services as rawServices,
} from "@/content/services";
import { segmentPages as rawSegmentPages } from "@/content/segmentPages";
import { testimonials as rawTestimonials } from "@/content/testimonials";
import * as schema from "./schemas";
import { site } from "./site";
import { assertReferences, assertUniqueSlugs, parse, parseList } from "./validate";

export const serviceCategories = parseList(schema.serviceCategorySchema, rawCategories, "service categories");
export const services = parseList(schema.serviceSchema, rawServices, "services");
export const segments = parseList(schema.segmentSchema, rawSegments, "segments");
export const locations = parseList(schema.locationSchema, rawLocations, "locations");
export const articles = parseList(schema.articleSchema, rawArticles, "articles");
export const segmentPages = Object.fromEntries(
  segments.map(({ slug }) => [slug, parse(schema.segmentPageSchema, rawSegmentPages[slug], `${slug} page content`)]),
);
export const projects = parseList(schema.projectSchema, rawProjects, "projects");
export const testimonials = parseList(schema.testimonialSchema, rawTestimonials, "testimonials");
export const credentials = parseList(schema.credentialSchema, rawCredentials, "credentials");
export const faqs = parseList(schema.faqSchema, rawFaqs, "FAQs");

assertUniqueSlugs(serviceCategories, "service categories");
assertUniqueSlugs(services, "services");
assertUniqueSlugs(locations, "locations");
assertUniqueSlugs(articles, "articles");
assertUniqueSlugs(projects, "projects");

assertReferences(services, (s) => s.category, serviceCategories, "services");
assertReferences(locations, (l) => l.nearby, locations, "locations");
assertReferences(articles, (a) => a.services, services, "articles");
assertReferences(locations, (l) => l.popularServices, services, "locations");
assertReferences(Object.values(segmentPages), (p) => p.services, services, "specialist pages");
assertReferences(projects, (p) => p.service, services, "projects");
assertReferences(projects, (p) => p.location, locations, "projects");
assertReferences(testimonials, (t) => t.service, services, "testimonials");
assertReferences(faqs, (f) => f.services, services, "FAQs");

export const company = parse(schema.companySchema, rawCompany, "company content");

// Sample proof appears only where it is labelled as a sample.
const visible = (records) => records.filter((record) => site.features.demoLabels || !record.isSample);
export const visibleProjects = site.features.gallery ? visible(projects) : [];
export const visibleTestimonials = site.features.reviews ? visible(testimonials) : [];
export const visibleCredentials = visible(credentials);

/**
 * With Cache Components a dynamic route must prerender at least one path.
 * When a client has no records, a placeholder that renders "not found" stands in.
 */
export const staticParams = (records, key) =>
  records.length > 0 ? records.map(({ slug }) => ({ [key]: slug })) : [{ [key]: "none" }];

export const getService = (slug) => services.find((service) => service.slug === slug);
export const getLocation = (slug) => locations.find((location) => location.slug === slug);
export const getArticle = (slug) => articles.find((article) => article.slug === slug);
