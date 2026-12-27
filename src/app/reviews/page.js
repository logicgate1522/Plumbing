import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { FinalCta } from "@/components/sections/blocks";
import { TestimonialCard } from "@/components/sections/cards";
import { Hero } from "@/components/sections/hero";
import { Filterable } from "@/components/ui/filterable";
import { getService, visibleTestimonials } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Customer Reviews",
  description: `Customer feedback for ${site.brand.name}.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  if (visibleTestimonials.length === 0) notFound();

  const { rating, count, link } = site.reviews;
  const items = visibleTestimonials.map((testimonial) => ({
    key: testimonial.author,
    group: testimonial.service ? getService(testimonial.service).name : "General",
    search: testimonial.quote,
    node: <TestimonialCard testimonial={testimonial} />,
  }));

  return (
    <>
      <Hero
        crumbs={[{ label: "Reviews" }]}
        title="Customer reviews"
        text="Feedback about the work, the communication and the finish."
        image={{ src: "/images/hero/residential-plumbing-hero.png", alt: "Plumber talking with a homeowner in a kitchen" }}
        actions={<Link href="/get-a-quote" className="btn btn-light">Request a Service</Link>}
      />
      <div className="section">
        <div className="container-page space-y-8">
          {rating && count && (
            <p className="flex items-center gap-2 text-2xl font-extrabold">
              <Star aria-hidden className="size-7 fill-amber-400 text-amber-500" />
              {rating} out of 5 from {count} reviews
            </p>
          )}
          {site.features.demoLabels && (
            <p className="rounded-xl bg-amber-100 p-4 text-sm text-amber-900">
              These are sample quotes. A client site shows real, permitted feedback, and a rating only when it can be verified.
            </p>
          )}
          <Filterable items={items} groups={[...new Set(items.map((item) => item.group))]} className="grid gap-6 md:grid-cols-3" />
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Leave a review</a>
          )}
        </div>
      </div>
      <FinalCta />
    </>
  );
}
