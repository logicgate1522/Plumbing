import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";
import { serviceData } from "@/lib/structured-data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { X } from "lucide-react";
import {
  CheckList, CoverageLinks, FaqAccordion, FinalCta, ProcessSteps,
} from "@/components/sections/blocks";
import { ProjectCard, ServiceCard, TestimonialCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  company, getService, locations, services, staticParams, visibleProjects, visibleTestimonials,
} from "@/lib/content";
import { serviceHref } from "@/lib/navigation";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return staticParams(services, "service");
}

export async function generateMetadata({ params }) {
  const service = getService((await params).service);
  if (!service) return {};
  return pageMetadata({
    title: service.name,
    description: `${service.summary} Serving ${site.region.areaName}.`,
    path: serviceHref(service.slug),
    image: service.image.src,
  });
}

/** Same category first, then popular services. */
function relatedTo(service) {
  const others = services.filter((item) => item.slug !== service.slug);
  const score = (item) => (item.category === service.category ? 2 : 0) + (item.popular ? 1 : 0);
  return others.sort((a, b) => score(b) - score(a)).slice(0, 3);
}

export default async function ServicePage({ params }) {
  const service = getService((await params).service);
  if (!service) notFound();

  const projects = visibleProjects.filter((project) => project.service === service.slug);
  const testimonials = visibleTestimonials.filter((item) => item.service === service.slug);

  return (
    <>
      <JsonLd data={serviceData(service)} />
      <Hero
        crumbs={[{ href: "/services", label: "Services" }, { label: service.name }]}
        title={service.name}
        text={service.benefit}
        image={service.image}
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <SectionHeading eyebrow="Overview" title="What the service covers" />
            <p className="text-lg text-muted">{service.overview}</p>
            <div className="card reveal">
              <h2 className="mb-5 text-2xl">Signs you may need help</h2>
              <CheckList items={service.problems} />
            </div>
          </div>
          <div className="reveal relative aspect-3/2 overflow-hidden rounded-3xl shadow-xl lg:aspect-auto lg:min-h-[28rem]">
            <Image src={service.image.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading eyebrow="Scope" title="What is and is not included" />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card reveal">
              <h3 className="mb-5 text-xl">Included</h3>
              <CheckList items={service.included} />
            </div>
            {service.excluded.length > 0 && (
              <div className="card reveal">
                <h3 className="mb-5 text-xl">Not included</h3>
                <ul className="space-y-3 text-muted">
                  {service.excluded.map((item) => (
                    <li key={item} className="flex gap-3">
                      <X aria-hidden className="mt-1 size-5 shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading center eyebrow="Process" title="How the work happens" />
          <ProcessSteps steps={company.process} />
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="Why choose us" title="What you can expect" />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {company.differentiators.map((item) => (
              <li key={item.title} className="card reveal space-y-2">
                <h3 className="text-lg">{item.title}</h3>
                <p className="text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {projects.length + testimonials.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading eyebrow="Evidence" title="Related work and feedback" />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} wide={projects.length + testimonials.length === 1} />
              ))}
              {testimonials.map((item) => <TestimonialCard key={item.author} testimonial={item} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-page">
          <SectionHeading center eyebrow="FAQs" title={`Questions about ${service.name.toLowerCase()}`} />
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading eyebrow="Related" title="Other services you may need" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedTo(service).map((item) => <ServiceCard key={item.slug} service={item} />)}
          </div>
          <p className="mt-8"><Link href="/services" className="font-bold text-primary hover:underline">See all services</Link></p>
        </div>
      </section>

      {locations.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading center eyebrow="Coverage" title={`Where we offer ${service.name.toLowerCase()}`} />
            <CoverageLinks />
          </div>
        </section>
      )}

      <FinalCta title={`Need help with ${service.name.toLowerCase()}?`} />
    </>
  );
}
