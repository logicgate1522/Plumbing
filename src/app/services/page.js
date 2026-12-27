import { pageMetadata } from "@/lib/seo";
import { EmergencyCta, FaqAccordion, FinalCta } from "@/components/sections/blocks";
import { SegmentCard, ServiceCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { faqs, segments, serviceCategories, services } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Plumbing Services",
  description: `Repairs, drainage, installations and maintenance for homes and businesses in ${site.region.areaName}.`,
  path: "/services",
  image: "/images/services/general-plumbing.png",
});

export default function ServicesPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: "Services" }]}
        title="Our plumbing services"
        text="From a dripping tap to a planned maintenance programme, find the service that matches your problem."
        image={{ src: "/images/services/general-plumbing.png", alt: "Plumber working on the pipes beneath a kitchen sink" }}
      />

      <nav aria-label="Service categories" className="border-b border-primary-line bg-primary-soft">
        <ul className="container-page flex flex-wrap gap-3 py-4">
          {serviceCategories.map((category) => (
            <li key={category.slug}>
              <a href={`#${category.slug}`} className="btn bg-surface text-primary shadow-sm">{category.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      {serviceCategories.map((category) => {
        const items = services.filter((service) => service.category === category.slug);
        if (items.length === 0) return null;
        return (
          <section key={category.slug} id={category.slug} className="scroll-mt-20 pt-16 lg:pt-24">
            <div className="container-page">
              <SectionHeading title={category.name} />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => <ServiceCard key={service.slug} service={service} />)}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="By property and urgency" title="Specialist pages" />
          <div className="grid gap-6 md:grid-cols-3">
            {segments.map((segment) => <SegmentCard key={segment.slug} segment={segment} />)}
          </div>
        </div>
      </section>

      <EmergencyCta />

      <section className="section">
        <div className="container-page">
          <SectionHeading center eyebrow="FAQs" title="Before you book" />
          <FaqAccordion faqs={faqs.slice(0, 6)} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
