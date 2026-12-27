import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmergencyCta, FaqAccordion, FinalCta } from "@/components/sections/blocks";
import { ProjectCard, SegmentCard, ServiceCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  getLocation, getService, locations, segments, staticParams, visibleProjects,
} from "@/lib/content";

export function generateStaticParams() {
  return staticParams(locations, "location");
}

export async function generateMetadata({ params }) {
  const location = getLocation((await params).location);
  if (!location) return {};
  return pageMetadata({
    title: `Plumber in ${location.name}`,
    description: location.intro,
    path: `/service-areas/${location.slug}`,
    image: "/images/company/service-areas-van.png",
  });
}

export default async function LocationPage({ params }) {
  const location = getLocation((await params).location);
  if (!location) notFound();

  const projects = visibleProjects.filter((project) => project.location === location.slug);

  return (
    <>
      <Hero
        crumbs={[{ href: "/service-areas", label: "Service Areas" }, { label: location.name }]}
        title={`Plumber in ${location.name}`}
        text={location.intro}
        image={{ src: "/images/company/service-areas-van.png", alt: "Plumber arriving at a house with a tool bag" }}
      />

      <section className="section">
        <div className="container-page grid items-center gap-x-10 lg:grid-cols-2">
          <SectionHeading eyebrow={`Local to ${location.name}`} title={location.heading} />
          <p className="text-lg leading-8 text-muted">{location.local}</p>
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading eyebrow="Services" title={`Often requested in ${location.name}`} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {location.popularServices.map((slug) => <ServiceCard key={slug} service={getService(slug)} />)}
          </div>
          <p className="mt-8"><Link href="/services" className="font-bold text-primary hover:underline">See all services</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Homes and businesses" title="Residential and commercial work" />
          <div className="grid gap-6 md:grid-cols-2">
            {segments.filter((s) => s.slug !== "emergency-plumbing").map((s) => <SegmentCard key={s.slug} segment={s} />)}
          </div>
        </div>
      </section>

      <EmergencyCta />

      {projects.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading eyebrow="Projects" title={`Work in ${location.name}`} />
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] gap-6">
              {projects.map((project) => <ProjectCard key={project.slug} project={project} wide={projects.length === 1} />)}
            </div>
          </div>
        </section>
      )}

      {location.faqs.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading center eyebrow="FAQs" title={`Questions from ${location.name}`} />
            <FaqAccordion faqs={location.faqs} />
          </div>
        </section>
      )}

      {location.nearby.length > 0 && (
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading eyebrow="Nearby" title="Areas close by" />
            <ul className="flex flex-wrap gap-3">
              {location.nearby.map((slug) => (
                <li key={slug}>
                  <Link href={`/service-areas/${slug}`} className="btn btn-outline">{getLocation(slug).name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FinalCta title={`Need a plumber in ${location.name}?`} />
    </>
  );
}
