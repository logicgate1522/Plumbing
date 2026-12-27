import { ArrowRight, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { serviceHref } from "@/lib/navigation";
import { site } from "@/lib/site";

const sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export function SampleBadge({ children = "Sample" }) {
  if (!site.features.demoLabels) return null;
  return (
    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
      {children}
    </span>
  );
}

function ImageLinkCard({ href, image, title, text, more, wide = false }) {
  return (
    <Link href={href} className="card reveal group flex flex-col overflow-hidden p-0!">
      <span className={`relative block aspect-3/2 overflow-hidden ${wide ? "xl:aspect-video 2xl:aspect-[21/9]" : ""}`}>
        <Image src={image.src} alt={image.alt} fill sizes={wide ? "(min-width: 768px) 50vw, 100vw" : sizes} className="object-cover transition duration-500 group-hover:scale-105" />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-6">
        <span className="text-xl font-extrabold">{title}</span>
        <span className="flex-1 text-muted">{text}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
          {more} <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-1" />
        </span>
      </span>
    </Link>
  );
}

export function ServiceCard({ service }) {
  return (
    <ImageLinkCard href={serviceHref(service.slug)} image={service.image} title={service.name} text={service.benefit} more="View service" />
  );
}

export function SegmentCard({ segment }) {
  return (
    <ImageLinkCard wide href={`/${segment.slug}`} image={segment.image} title={segment.name} text={segment.summary} more="Find out more" />
  );
}

export function ProjectCard({ project, wide = false }) {
  return (
    <article className={`card reveal overflow-hidden p-0! ${wide ? "lg:grid lg:grid-cols-2 lg:items-center" : ""}`}>
      {project.image && (
        <div className={project.beforeImage ? "grid grid-cols-2 gap-0.5" : ""}>
          {[project.beforeImage, project.image].filter(Boolean).map((image) => (
            <div key={image.src} className="relative aspect-3/2">
              <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
              {project.beforeImage && (
                <span className="absolute bottom-2 left-2 rounded-full bg-slate-950/80 px-2 py-0.5 text-xs font-bold text-white">
                  {image === project.beforeImage ? "Before" : "After"}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      <div className={`space-y-2 p-6 ${wide ? "lg:p-12 lg:text-lg" : ""}`}>
        {project.isSample && <SampleBadge>Sample project, representative image</SampleBadge>}
        <h3 className="text-xl">{project.title}</h3>
        <p className="text-sm text-muted"><strong className="text-ink">Problem:</strong> {project.problem}</p>
        <p className="text-sm text-muted"><strong className="text-ink">Result:</strong> {project.result}</p>
      </div>
    </article>
  );
}

export function TestimonialCard({ testimonial }) {
  return (
    <figure className="card reveal flex flex-col gap-4">
      <Quote aria-hidden className="size-8 text-primary" />
      <blockquote className="flex-1 text-lg">{testimonial.quote}</blockquote>
      <figcaption className="flex items-center justify-between gap-3 font-bold">
        {testimonial.author}
        {testimonial.isSample && <SampleBadge>Sample quote</SampleBadge>}
      </figcaption>
    </figure>
  );
}
