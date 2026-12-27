import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { SegmentBody } from "@/components/sections/segment-page";
import { segmentPages, segments } from "@/lib/content";
import { telHref } from "@/lib/navigation";
import { site } from "@/lib/site";

const page = segmentPages["emergency-plumbing"];
const segment = segments.find((item) => item.slug === "emergency-plumbing");

export const metadata = pageMetadata({
  title: "Emergency Plumbing",
  description: segment.summary,
  path: "/emergency-plumbing",
  image: "/images/hero/emergency-plumbing-hero.png",
});

export default function EmergencyPage() {
  const phone = site.contact.emergencyPhone ?? site.contact.phone;

  return (
    <>
      <Hero
        crumbs={[{ label: "Emergency Plumbing" }]}
        title={page.headline}
        text={page.intro}
        image={segment.image}
        actions={
          <>
            <a href={telHref(phone)} className="btn btn-light text-base">
              <Phone aria-hidden className="size-5" /> Call {phone}
            </a>
            <Link href="/get-a-quote" className="btn border-white/70 text-white hover:bg-white/10">
              Send an enquiry
            </Link>
          </>
        }
      >
        <p className="font-semibold">
          {site.contact.emergencyAvailability ?? "Call to check current availability."}
        </p>
      </Hero>
      <SegmentBody slug="emergency-plumbing" ctaTitle="" />
    </>
  );
}
