import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import {
  CoverageLinks, EmergencyCta, FaqAccordion, TrustStrip, FinalCta } from "@/components/sections/blocks";
import { ProjectCard, SegmentCard, ServiceCard, TestimonialCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Gauge, PipeSteps } from "@/components/home/extras";
import { HeroPour } from "@/components/home/hero-pour";
import { HomeMotion } from "@/components/home/home-motion";
import { Feed, JobTag, Run, Effect } from "@/components/home/flow";
import { Flood } from "@/components/home/flood";
import { LeakFinder } from "@/components/home/leak-finder";
import { TestimonialDeck } from "@/components/home/testimonial-deck";
import {
  company, faqs, locations, segments, services, visibleProjects, visibleTestimonials,
} from "@/lib/content";
import { serviceHref, telHref } from "@/lib/navigation";
import { site } from "@/lib/site";
import "./home.css";

export const metadata = pageMetadata({
  title: `Plumbers in ${site.region.areaName} | ${site.brand.name}`,
  absoluteTitle: true,
  description: site.brand.description,
  path: "/",
});

// In the order the cutaways are numbered in fault-shader.js. `mark` is where the fault shows,
// as a percentage across and down the picture.
const leakSpots = [
  {
    id: "bathroom", label: "Weak shower", fault: "Scale inside the supply pipe", slug: "bathroom-plumbing", mark: [53, 52],
    stages: ["Water runs freely", "Scale lines the pipe", "Flow is choked"],
  },
  {
    id: "heater", label: "Hot water", fault: "Limescale in the cylinder", slug: "water-heater", mark: [50, 78],
    stages: ["Tank heats normally", "Scale buries the element", "Hot water runs short"],
  },
  {
    id: "kitchen", label: "Under the sink", fault: "A joint working loose", slug: "kitchen-plumbing", mark: [55, 54],
    stages: ["Seal gives way", "Steady drip", "Water pools below"],
  },
  {
    id: "ceiling", label: "Damp patch", fault: "Pinhole in a hidden pipe", slug: "leak-detection-repair", mark: [50, 58],
    stages: ["Pinhole opens", "Plaster soaks it up", "Damp patch spreads"],
  },
  {
    id: "drain", label: "Blocked drain", fault: "Build-up in the waste pipe", slug: "drain-cleaning", mark: [70, 68],
    stages: ["Waste catches", "Blockage grows", "Water backs up"],
  },
];

export default function Home() {
  const spots = leakSpots.flatMap(({ slug, ...spot }) => {
    const service = services.find((item) => item.slug === slug);
    if (!service) return [];
    return [{ ...spot, service: service.name, benefit: service.benefit, signs: service.problems.slice(0, 3), href: serviceHref(slug) }];
  });

  return (
    <div className="home">
      <HomeMotion />
      <div className="pour-stage">
        <Hero
          tall
          eyebrow={`Plumbers in ${site.region.areaName}`}
          title={company.heroHeadline}
          text={company.heroText}
          image={{ src: "/images/hero/homepage-hero.png", alt: "Smiling plumber with a tool bag standing in a bright kitchen" }}
        />
        <HeroPour />
      </div>

      <div className="pb-6">
        <TrustStrip />
      </div>

      <Flood tone="deep">
        <section className="section band blueprint finder">
          <div className="container-page">
            <SectionHeading center eyebrow="Find your problem" title="Where is the water going wrong?" />
            <LeakFinder spots={spots} phone={site.contact.phone} phoneHref={telHref(site.contact.phone)} />
          </div>
        </section>
      </Flood>

      <Flood tone="plain">
        <section className="section popular">
          <div className="container-page">
            <SectionHeading center eyebrow="Popular services" title="What can we help with?" />
            <div className="fills fed-services grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.filter((service) => service.popular).map((service) => (
                <Feed key={service.slug}>
                  <ServiceCard service={service} />
                </Feed>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/services" className="btn btn-outline">View all services</Link>
            </div>
          </div>
        </section>
      </Flood>

      {site.features.emergencyBanner && site.contact.emergencyPhone && (
        <Flood tone="deep">
          <div className="supply" data-job data-start="top 85%" data-end="top 35%">
            <EmergencyCta />
            <Run across className="supply-line" />
          </div>
        </Flood>
      )}

      <Flood tone="plain">
        <section className="section" data-job data-start="top 80%" data-end="bottom 80%">
          <div className="container-page grid items-center gap-10 lg:grid-cols-2" data-stage>
            <div className="reveal about-photo relative aspect-video overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/company/plumbing-team.png"
                alt="Four plumbers in navy workwear standing beside a white van"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="riser">
              <Run className="riser-pipe" />
              <div className="node" style={{ "--at": 0.05 }}>
                <SectionHeading eyebrow="About us" title="Straightforward plumbing help" />
              </div>
              <div className="space-y-4 text-muted">
                {company.about.map((paragraph, index) => (
                  <p key={paragraph} className="node" style={{ "--at": 0.45 + index * 0.3 }}>{paragraph}</p>
                ))}
                {site.features.demoLabels && <p className="text-xs">Representative image.</p>}
                <Link href="/about" className="btn btn-outline">More about us</Link>
              </div>
            </div>
          </div>
        </section>
      </Flood>

      <Flood tone="soft">
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading center eyebrow="Who we work with" title="Homes and businesses" />
            <div className="grid gap-6 md:grid-cols-2">
              {segments.filter((segment) => segment.slug !== "emergency-plumbing").map((segment) => (
                <Effect key={segment.slug} kind="drain">
                  <SegmentCard segment={segment} />
                </Effect>
              ))}
            </div>
          </div>
        </section>
      </Flood>

      <Flood tone="plain">
        <section className="section">
          <div className="container-page">
            <SectionHeading center eyebrow="Why choose us" title="What you can expect" />
            <ul className="fed-four grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {company.differentiators.map((item) => (
                <Feed as="li" key={item.title}>
                  <div className="card space-y-3 text-center [&_svg]:mx-auto">
                    <Gauge />
                    <h3 className="text-lg">{item.title}</h3>
                    <p className="text-muted">{item.text}</p>
                  </div>
                </Feed>
              ))}
            </ul>
          </div>
        </section>
      </Flood>

      <Flood tone="soft">
        <section className="section bg-primary-soft" data-job data-start="top 75%" data-end="bottom 55%">
          <JobTag doing="Soldering the joints" done="Joints sealed" />
          <div className="container-page">
            <SectionHeading center eyebrow="How it works" title="From first call to finished job" />
            <PipeSteps steps={company.process} />
          </div>
        </section>
      </Flood>

      {visibleProjects.length > 0 && (
        <Flood tone="plain">
          <section className="section">
            <div className="container-page">
              <SectionHeading center eyebrow="Recent projects" title="The kind of work we do" />
              <div className="grid gap-6 md:grid-cols-3">
                {visibleProjects.slice(0, 3).map((project) => (
                  <Effect key={project.slug} kind="steam"><ProjectCard project={project} /></Effect>
                ))}
              </div>
            </div>
          </section>
        </Flood>
      )}

      {visibleTestimonials.length > 0 && (
        <Flood tone="soft">
          <section className="section reviews bg-primary-soft">
            <div className="container-page">
              <SectionHeading center eyebrow="Testimonials" title="What customers say" />
              <TestimonialDeck>
                {visibleTestimonials.map((item) => (
                  <Effect key={item.author} kind="ripple"><TestimonialCard testimonial={item} /></Effect>
                ))}
              </TestimonialDeck>
            </div>
          </section>
        </Flood>
      )}

      {locations.length > 0 && (
        <Flood tone="plain">
          <section className="section coverage">
            <div className="container-page">
              <SectionHeading center eyebrow="Coverage" title={`Areas we cover in ${site.region.areaName}`} />
              <div className="towns" data-splash>
                <CoverageLinks />
              </div>
              <div className="mt-8 text-center">
                <Link href="/service-areas" className="btn btn-outline">All service areas</Link>
              </div>
            </div>
          </section>
        </Flood>
      )}

      <Flood tone="soft">
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading center eyebrow="FAQs" title="Common questions" />
            <div className="questions">
              <FaqAccordion faqs={faqs.slice(0, 6)} />
            </div>
            <div className="mt-8 text-center">
              <Link href="/faq" className="btn btn-outline">All questions</Link>
            </div>
          </div>
        </section>
      </Flood>

      <Flood tone="plain">
        <FinalCta />
      </Flood>
    </div>
  );
}
