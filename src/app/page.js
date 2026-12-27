import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import {
  CoverageLinks, EmergencyCta, FaqAccordion, FinalCta, ProcessSteps, TrustStrip,
} from "@/components/sections/blocks";
import { ProjectCard, SegmentCard, ServiceCard, TestimonialCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  company, faqs, locations, segments, services, visibleProjects, visibleTestimonials,
} from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `Plumbers in ${site.region.areaName} | ${site.brand.name}`,
  absoluteTitle: true,
  description: site.brand.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero
        tall
        eyebrow={`Plumbers in ${site.region.areaName}`}
        title={company.heroHeadline}
        text={company.heroText}
        image={{ src: "/images/hero/homepage-hero.png", alt: "Smiling plumber with a tool bag standing in a bright kitchen" }}
      />

      <TrustStrip />

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Popular services" title="What can we help with?" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter((service) => service.popular).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn btn-outline">View all services</Link>
          </div>
        </div>
      </section>

      <EmergencyCta />

      <section className="section">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="reveal relative aspect-video overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/company/plumbing-team.png"
              alt="Four plumbers in navy workwear standing beside a white van"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="About us" title="Straightforward plumbing help" />
            <div className="space-y-4 text-muted">
              {company.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {site.features.demoLabels && <p className="text-xs">Representative image.</p>}
              <Link href="/about" className="btn btn-outline">More about us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="Who we work with" title="Homes and businesses" />
          <div className="grid gap-6 md:grid-cols-2">
            {segments.filter((segment) => segment.slug !== "emergency-plumbing").map((segment) => (
              <SegmentCard key={segment.slug} segment={segment} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading center eyebrow="Why choose us" title="What you can expect" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {company.differentiators.map((item) => (
              <li key={item.title} className="card reveal space-y-3">
                <span className="icon-tile"><BadgeCheck aria-hidden /></span>
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="How it works" title="From first call to finished job" />
          <ProcessSteps steps={company.process} />
        </div>
      </section>

      {visibleProjects.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading eyebrow="Recent projects" title="The kind of work we do" />
            <div className="grid gap-6 md:grid-cols-3">
              {visibleProjects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}
            </div>
          </div>
        </section>
      )}

      {visibleTestimonials.length > 0 && (
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading center eyebrow="Testimonials" title="What customers say" />
            <div className="grid gap-6 md:grid-cols-3">
              {visibleTestimonials.slice(0, 3).map((item) => <TestimonialCard key={item.author} testimonial={item} />)}
            </div>
          </div>
        </section>
      )}

      {locations.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading center eyebrow="Coverage" title={`Areas we cover in ${site.region.areaName}`} />
            <CoverageLinks />
            <div className="mt-8 text-center">
              <Link href="/service-areas" className="btn btn-outline">All service areas</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="FAQs" title="Common questions" />
          <FaqAccordion faqs={faqs.slice(0, 6)} />
          <div className="mt-8 text-center">
            <Link href="/faq" className="btn btn-outline">All questions</Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
