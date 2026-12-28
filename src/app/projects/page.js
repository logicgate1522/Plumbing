import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JobGallery } from "@/components/projects/job-gallery";
import { PipeRackIntro } from "@/components/projects/pipe-rack-intro";
import { FinalCta } from "@/components/sections/blocks";
import { Hero } from "@/components/sections/hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { getLocation, getService, serviceCategories, visibleProjects } from "@/lib/content";
import { serviceHref } from "@/lib/navigation";
import { site } from "@/lib/site";
import "./projects.css";

export const metadata = pageMetadata({
  title: "Projects and Gallery",
  description: `Examples of residential and commercial plumbing work in ${site.region.areaName}.`,
  path: "/projects",
  image: "/images/projects/finished-bathroom.png",
});

const sectorName = { residential: "Residential", commercial: "Commercial" };

export default function ProjectsPage() {
  if (visibleProjects.length === 0) notFound();

  const jobs = visibleProjects.map(({ slug, title, sector, problem, result, image, isSample, ...project }) => {
    const service = getService(project.service);
    const location = project.location && getLocation(project.location);
    const category = serviceCategories.find((item) => item.slug === service.category).name;
    return {
      slug, title, problem, result, image, isSample,
      sector: sectorName[sector],
      groups: [sectorName[sector], category],
      service: { name: service.name, href: serviceHref(service.slug) },
      location: location ? { name: location.name, href: `/service-areas/${location.slug}` } : null,
    };
  });
  const used = new Set(jobs.flatMap((job) => job.groups));
  const groups = [...Object.values(sectorName), ...serviceCategories.map((item) => item.name)].filter((name) => used.has(name));

  return (
    <div className="projects">
      <div className="projects-hero">
        <Hero
          crumbs={[{ label: "Projects" }]}
          title="Projects and gallery"
          text="The range of work we take on, from household repairs to commercial maintenance."
          image={{ src: "/images/projects/finished-bathroom.png", alt: "Finished bathroom with walk-in shower and basin unit" }}
          actions={<Link href="/get-a-quote" className="btn btn-light">Request a Similar Service</Link>}
        />
        <PipeRackIntro />
      </div>

      <section className="section gallery">
        <div className="container-page">
          <SectionHeading center eyebrow="Job sheets" title="Browse the work" />
          {site.features.demoLabels && (
            <p className="mx-auto mb-8 w-fit rounded-full bg-amber-100 px-5 py-2 text-center text-sm text-amber-900">
              These are sample projects with representative images, not completed client work.
            </p>
          )}
          <JobGallery jobs={jobs} groups={groups} showSample={site.features.demoLabels} />
        </div>
      </section>

      <FinalCta title="Want something similar?" />
    </div>
  );
}
