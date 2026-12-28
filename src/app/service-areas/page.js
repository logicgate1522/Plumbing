import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoverageManifold } from "@/components/areas/coverage-manifold";
import { FlangeIntro } from "@/components/areas/flange-intro";
import { SplashOnSight } from "@/components/areas/splash-on-sight";
import { TownDirectory } from "@/components/areas/town-directory";
import { Effect } from "@/components/home/flow";
import { FinalCta } from "@/components/sections/blocks";
import { ServiceCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { getLocation, getService, locations, services } from "@/lib/content";
import { serviceHref } from "@/lib/navigation";
import { site } from "@/lib/site";
import "../home.css";
import "./areas.css";

export const metadata = pageMetadata({
  title: "Service Areas",
  description: `Towns we cover across ${site.region.areaName}.`,
  path: "/service-areas",
  image: "/images/company/service-areas-van.png",
});

// Where the flanged joints sit along the main under the banner.
const joints = ["12%", "37%", "63%", "88%"];

export default function ServiceAreasPage() {
  if (locations.length === 0) notFound();

  const towns = locations.map(({ slug, name, heading, local, nearby, popularServices }) => ({
    slug,
    name,
    heading,
    local,
    nearby: nearby.map((near) => ({ slug: near, name: getLocation(near).name })),
    services: popularServices.map((service) => ({ name: getService(service).name, href: serviceHref(service) })),
  }));

  const directory = locations.map(({ slug, name, intro, popularServices }) => ({
    slug,
    name,
    intro,
    services: popularServices.map((service) => getService(service).name),
  }));

  return (
    <div className="areas">
      <SplashOnSight />
      <div className="areas-hero">
        <Hero
          crumbs={[{ label: "Service Areas" }]}
          title={`Where we work in ${site.region.areaName}`}
          text="Search for your town, or send your postcode and we will confirm whether we cover it."
          image={{ src: "/images/company/service-areas-van.png", alt: "Plumber carrying a tool bag from a white van to a front door" }}
        />
        <FlangeIntro />
      </div>

      <div aria-hidden className="supply-main">
        <span className="run"><span className="bore" /></span>
        {joints.map((at, index) => (
          <span key={at} className="flange" style={{ "--x": at, "--n": index }}><i /><i /></span>
        ))}
      </div>

      <section className="section plan">
        <div className="container-page">
          <SectionHeading center eyebrow="Coverage network" title="Open the valve for your town" />
          <CoverageManifold towns={towns} />
        </div>
      </section>

      <section className="section register-section">
        <div className="container-page">
          <SectionHeading center eyebrow="All towns" title="Find your local page" />
          <TownDirectory towns={directory} />
        </div>
      </section>

      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading center eyebrow="Available services" title="What we offer locally" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter((service) => service.popular).slice(0, 3).map((service) => (
              <Effect key={service.slug} kind="drain">
                <ServiceCard service={service} />
              </Effect>
            ))}
          </div>
          <p className="mt-8 text-center"><Link href="/services" className="font-bold text-primary hover:underline">See all services</Link></p>
        </div>
      </section>

      <FinalCta title="Not sure if we cover you?" />
    </div>
  );
}
