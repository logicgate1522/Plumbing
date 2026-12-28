import {
  CoverageLinks, EmergencyCta, FaqAccordion, FinalCta, ProcessSteps,
} from "@/components/sections/blocks";
import { InfoGrid } from "@/components/sections/blocks-extra";
import { ProjectCard, ServiceCard, TestimonialCard } from "@/components/sections/cards";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  getService, locations, segmentPages, visibleCredentials, visibleProjects, visibleTestimonials,
} from "@/lib/content";

function Section({ eyebrow, title, soft, children }) {
  return (
    <section className={`section ${soft ? "bg-primary-soft" : ""}`}>
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} />
        {children}
      </div>
    </section>
  );
}

/** Shared body of the emergency, residential and commercial pages. */
export function SegmentBody({ slug, sector, ctaTitle }) {
  const page = segmentPages[slug];
  const projects = sector ? visibleProjects.filter((project) => project.sector === sector).slice(0, 3) : [];
  const testimonials = sector
    ? visibleTestimonials
        .filter((item) => projects.some((project) => project.service === item.service))
        .slice(0, 3)
    : [];

  return (
    <>
      <Section title={page.situationsTitle}>
        <InfoGrid items={page.situations} />
      </Section>

      <Section eyebrow="Step by step" title={page.processTitle} soft>
        <ProcessSteps steps={page.process} />
      </Section>

      {page.industries.length > 0 && (
        <Section eyebrow="Industries served" title="Who we work with">
          <InfoGrid items={page.industries} />
        </Section>
      )}

      {page.offerings.length > 0 && (
        <Section eyebrow="Benefits" title="What you can expect" soft={page.industries.length === 0 ? false : true}>
          <InfoGrid items={page.offerings} />
        </Section>
      )}

      {slug === "commercial-plumbing" && visibleCredentials.length > 0 && (
        <Section eyebrow="Qualifications" title="Credentials">
          <InfoGrid items={visibleCredentials.map((item) => ({ title: item.label, text: item.detail }))} />
        </Section>
      )}

      <Section eyebrow="Related" title="Services you may need" soft>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {page.services.map((service) => <ServiceCard key={service} service={getService(service)} />)}
        </div>
      </Section>

      {projects.length + testimonials.length > 0 && (
        <Section eyebrow="Examples" title="Work and feedback">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
            {testimonials.map((item) => <TestimonialCard key={item.author} testimonial={item} />)}
          </div>
        </Section>
      )}

      {slug === "emergency-plumbing" && locations.length > 0 && (
        <Section eyebrow="Coverage" title="Areas we cover">
          <CoverageLinks />
        </Section>
      )}

      <Section eyebrow="FAQs" title="Common questions" soft={slug === "emergency-plumbing"}>
        <FaqAccordion faqs={page.faqs} />
      </Section>

      {slug === "emergency-plumbing" ? <EmergencyCta water /> : <FinalCta title={ctaTitle} />}
    </>
  );
}
