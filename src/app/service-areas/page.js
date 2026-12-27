import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { FinalCta } from "@/components/sections/blocks";
import { ServiceCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { Filterable } from "@/components/ui/filterable";
import { locations, services } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Service Areas",
  description: `Towns we cover across ${site.region.areaName}.`,
  path: "/service-areas",
  image: "/images/company/service-areas-van.png",
});

export default function ServiceAreasPage() {
  if (locations.length === 0) notFound();

  const items = locations.map((location) => ({
    key: location.slug,
    search: location.name,
    node: (
      <Link href={`/service-areas/${location.slug}`} className="card flex flex-col gap-2">
        <span className="flex items-center gap-2 text-xl font-extrabold">
          <MapPin aria-hidden className="size-5 text-primary" /> {location.name}
        </span>
        <span className="text-muted">{location.intro}</span>
      </Link>
    ),
  }));

  return (
    <>
      <Hero
        crumbs={[{ label: "Service Areas" }]}
        title={`Where we work in ${site.region.areaName}`}
        text="Search for your town, or send your postcode and we will confirm whether we cover it."
        image={{ src: "/images/company/service-areas-van.png", alt: "Plumber carrying a tool bag from a white van to a front door" }}
      />
      <div className="section">
        <div className="container-page">
          <Filterable items={items} searchLabel="Search towns" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" />
        </div>
      </div>
      <section className="section bg-primary-soft">
        <div className="container-page">
          <SectionHeading eyebrow="Available services" title="What we offer locally" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter((service) => service.popular).slice(0, 3).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <p className="mt-8"><Link href="/services" className="font-bold text-primary hover:underline">See all services</Link></p>
        </div>
      </section>
      <FinalCta title="Not sure if we cover you?" />
    </>
  );
}
