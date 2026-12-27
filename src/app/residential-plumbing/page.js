import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Hero } from "@/components/sections/hero";
import { SegmentBody } from "@/components/sections/segment-page";
import { segmentPages, segments } from "@/lib/content";

const page = segmentPages["residential-plumbing"];
const segment = segments.find((item) => item.slug === "residential-plumbing");

export const metadata = pageMetadata({
  title: "Residential Plumbing",
  description: segment.summary,
  path: "/residential-plumbing",
  image: "/images/hero/residential-plumbing-hero.png",
});

export default function ResidentialPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: "Residential Plumbing" }]}
        title={page.headline}
        text={page.intro}
        image={segment.image}
        actions={
          <>
            <Link href="/get-a-quote" className="btn btn-light">Request a Quote</Link>
            <Link href="/contact" className="btn border-white/70 text-white hover:bg-white/10">Contact us</Link>
          </>
        }
      ></Hero>
      <SegmentBody slug="residential-plumbing" sector="residential" ctaTitle="Book a plumber for your home" />
    </>
  );
}
