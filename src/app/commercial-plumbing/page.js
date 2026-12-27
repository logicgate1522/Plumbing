import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Hero } from "@/components/sections/hero";
import { SegmentBody } from "@/components/sections/segment-page";
import { segmentPages, segments } from "@/lib/content";

const page = segmentPages["commercial-plumbing"];
const segment = segments.find((item) => item.slug === "commercial-plumbing");

export const metadata = pageMetadata({
  title: "Commercial Plumbing",
  description: segment.summary,
  path: "/commercial-plumbing",
  image: "/images/hero/commercial-plumbing-hero.png",
});

export default function CommercialPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: "Commercial Plumbing" }]}
        title={page.headline}
        text={page.intro}
        image={segment.image}
        actions={
          <>
            <Link href="/get-a-quote?type=commercial" className="btn btn-light">Business Enquiry</Link>
            <Link href="/contact" className="btn border-white/70 text-white hover:bg-white/10">Contact us</Link>
          </>
        }
      ></Hero>
      <SegmentBody slug="commercial-plumbing" sector="commercial" ctaTitle="Tell us about your premises" />
    </>
  );
}
