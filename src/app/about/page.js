import { pageMetadata } from "@/lib/seo";
import { Flood } from "@/components/home/flood";
import { Effect } from "@/components/home/flow";
import { HomeMotion } from "@/components/home/home-motion";
import "../home.css";
import "./about.css";
import Image from "next/image";
import Link from "next/link";
import { CheckList, FinalCta, TrustStrip } from "@/components/sections/blocks";
import { InfoGrid } from "@/components/sections/blocks-extra";
import { ProjectCard, TestimonialCard } from "@/components/sections/cards";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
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
    <div className="home about">
      <HomeMotion />
      <Effect kind="bore">
      <div className="band about-hero">
            <figure className="about-hero-figure">
            <div className="about-hero-photo">
              <Image
                src="/images/company/plumbing-team.png"
                alt="Four plumbers in navy workwear beside a white van"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 64rem) 70vw, 100vw"
                className="object-cover"
              />
            </div>
            {site.features.demoLabels && <figcaption>Representative image.</figcaption>}
          </figure>
        <div className="container-page about-hero-grid">
          <div className="about-hero-text">
            <Breadcrumbs items={[{ label: "About" }]} />
            <h1>
              <span className="about-hero-kicker">About</span>
              <span className="about-hero-name">{site.brand.name}</span>
            </h1>
            <p className="about-hero-lead">{company.mission}</p>
            <div>
              <Link href="/contact" className="btn btn-light">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>
      </Effect>

      <div className="bg-primary-soft pb-6">
        <TrustStrip />
      </div>

      <Flood tone="plain">
      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="Our story" />
            <Effect kind="settle">
              <div className="space-y-4">
                {company.about.map((paragraph) => <p key={paragraph} className="text-muted">{paragraph}</p>)}
                <p className="text-muted">{company.story}</p>
              </div>
            </Effect>
          </div>
          <div>
            <SectionHeading eyebrow="Standards" title="How we work" />
            <Effect kind="test">
              <div className="card"><CheckList items={company.standards} /></div>
            </Effect>
          </div>
        </div>
      </section>
      </Flood>

      {visibleProjects.length + visibleTestimonials.length > 0 && (
        <Flood tone="soft">
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading center eyebrow="Portfolio" title="Work and feedback" />
            <Effect kind="jet">
              <div className="grid gap-6 md:grid-cols-3">
                {visibleProjects.slice(0, 2).map((project) => <ProjectCard key={project.slug} project={project} />)}
                {visibleTestimonials.slice(0, 1).map((item) => <TestimonialCard key={item.author} testimonial={item} />)}
              </div>
            </Effect>
          </div>
        </section>
        </Flood>
      )}

      {company.team.length > 0 && (
        <Flood tone="plain">
        <section className="section">
          <div className="container-page">
            <SectionHeading center eyebrow="Our team" title="The people you deal with" />
            <Effect kind="float"><InfoGrid items={company.team} /></Effect>
          </div>
        </section>
        </Flood>
      )}

      <Flood tone="soft">
      <section className="section bg-primary-soft">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <Effect kind="scan">
            <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/company/service-areas-van.png"
                alt="Plumber carrying a tool bag from a white van to a front door"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Effect>
          <div>
            <SectionHeading eyebrow="Equipment" title="Ready for the job" />
            <p className="text-muted">
              Hand tools, leak and pressure testing kit and drain equipment are chosen to suit the work
              booked. Describing the problem well helps us bring the right parts.
            </p>
          </div>
        </div>
      </section>
      </Flood>

      <Flood tone="plain">
      <section className="section">
        <div className="container-page">
          <SectionHeading center eyebrow="Why choose us" title="What you can expect" />
          <Effect kind="thaw"><InfoGrid items={company.differentiators} columns="lg:grid-cols-4" /></Effect>
        </div>
      </section>
      </Flood>

      <Flood tone="soft">
      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="Values" title="What matters to us" />
          <Effect kind="float"><InfoGrid items={company.values} /></Effect>
        </div>
      </section>
      </Flood>

      <Flood tone="plain">
        <FinalCta />
      </Flood>
    </div>
  );
}
