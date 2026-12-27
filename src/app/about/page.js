import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { CheckList, FinalCta, TrustStrip } from "@/components/sections/blocks";
import { InfoGrid } from "@/components/sections/blocks-extra";
import { ProjectCard, TestimonialCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { company, visibleProjects, visibleTestimonials } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us",
  description: `About ${site.brand.name}, plumbers serving ${site.region.areaName}.`,
  path: "/about",
  image: "/images/company/plumbing-team.png",
});

export default function AboutPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: "About" }]}
        title={`About ${site.brand.name}`}
        text={company.mission}
        image={{ src: "/images/company/plumbing-team.png", alt: "Four plumbers in navy workwear beside a white van" }}
        actions={<Link href="/contact" className="btn btn-light">Contact Us</Link>}
      >
        {site.features.demoLabels && <p className="text-xs">Representative image.</p>}
      </Hero>

      <TrustStrip />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <SectionHeading eyebrow="Who we are" title="Our story" />
            {company.about.map((paragraph) => <p key={paragraph} className="text-muted">{paragraph}</p>)}
            <p className="text-muted">{company.story}</p>
          </div>
          <div>
            <SectionHeading eyebrow="Standards" title="How we work" />
            <div className="card reveal"><CheckList items={company.standards} /></div>
          </div>
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="Values" title="What matters to us" />
          <InfoGrid items={company.values} />
        </div>
      </section>

      {company.team.length > 0 && (
        <section className="section">
          <div className="container-page">
            <SectionHeading eyebrow="Our team" title="The people you deal with" />
            <InfoGrid items={company.team} />
          </div>
        </section>
      )}

      <section className="section bg-primary-soft">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div className="reveal relative aspect-video overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/company/service-areas-van.png"
              alt="Plumber carrying a tool bag from a white van to a front door"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Equipment" title="Ready for the job" />
            <p className="text-muted">
              Hand tools, leak and pressure testing kit and drain equipment are chosen to suit the work
              booked. Describing the problem well helps us bring the right parts.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading center eyebrow="Why choose us" title="What you can expect" />
          <InfoGrid items={company.differentiators} columns="lg:grid-cols-4" />
        </div>
      </section>

      {visibleProjects.length + visibleTestimonials.length > 0 && (
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading eyebrow="Portfolio" title="Work and feedback" />
            <div className="grid gap-6 md:grid-cols-3">
              {visibleProjects.slice(0, 2).map((project) => <ProjectCard key={project.slug} project={project} />)}
              {visibleTestimonials.slice(0, 1).map((item) => <TestimonialCard key={item.author} testimonial={item} />)}
            </div>
          </div>
        </section>
      )}

      <FinalCta />
    </>
  );
}
