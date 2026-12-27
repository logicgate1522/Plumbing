import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/sections/blocks";
import { ProjectCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { Filterable } from "@/components/ui/filterable";
import { getLocation, getService, serviceCategories, visibleProjects } from "@/lib/content";
import { serviceHref } from "@/lib/navigation";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Projects and Gallery",
  description: `Examples of residential and commercial plumbing work in ${site.region.areaName}.`,
  path: "/projects",
  image: "/images/projects/finished-bathroom.png",
});

const sectorName = { residential: "Residential", commercial: "Commercial" };

export default function ProjectsPage() {
  if (visibleProjects.length === 0) notFound();

  const items = visibleProjects.map((project) => {
    const service = getService(project.service);
    const location = project.location && getLocation(project.location);
    const category = serviceCategories.find((item) => item.slug === service.category).name;
    return {
      key: project.slug,
      group: [sectorName[project.sector], category],
      search: project.title,
      node: (
        <div className="flex flex-col gap-2">
          <ProjectCard project={project} />
          <p className="px-2 text-sm">
            <Link href={serviceHref(service.slug)} className="font-bold text-primary hover:underline">{service.name}</Link>
            {location && (
              <> · <Link href={`/service-areas/${location.slug}`} className="hover:underline">{location.name}</Link></>
            )}
          </p>
        </div>
      ),
    };
  });
  const used = new Set(items.flatMap((item) => item.group));
  const groups = [...Object.values(sectorName), ...serviceCategories.map((item) => item.name)].filter((name) => used.has(name));

  return (
    <>
      <Hero
        crumbs={[{ label: "Projects" }]}
        title="Projects and gallery"
        text="The range of work we take on, from household repairs to commercial maintenance."
        image={{ src: "/images/projects/finished-bathroom.png", alt: "Finished bathroom with walk-in shower and basin unit" }}
        actions={<Link href="/get-a-quote" className="btn btn-light">Request a Similar Service</Link>}
      />
      <div className="section">
        <div className="container-page">
          {site.features.demoLabels && (
            <p className="mb-8 rounded-xl bg-amber-100 p-4 text-sm text-amber-900">
              These are sample projects with representative images, not completed client work.
            </p>
          )}
          <h2 className="sr-only">All projects</h2>
          <Filterable items={items} groups={groups} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" />
        </div>
      </div>
      <FinalCta title="Want something similar?" />
    </>
  );
}
