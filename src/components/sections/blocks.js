import { BadgeCheck, Check, ChevronDown, MapPin, Phone, Siren } from "lucide-react";
import Link from "next/link";
import { locations, visibleCredentials } from "@/lib/content";
import { telHref } from "@/lib/navigation";
import { site } from "@/lib/site";
import { SampleBadge } from "./cards";

export function TrustStrip() {
  if (visibleCredentials.length === 0) return null;
  return (
    <div className="border-b border-primary-line bg-primary-soft">
      <ul className="container-page grid gap-6 py-8 md:grid-cols-3">
        {visibleCredentials.map((item) => (
          <li key={item.label} className="flex gap-3">
            <BadgeCheck aria-hidden className="size-7 shrink-0 text-primary" />
            <div>
              <p className="flex flex-wrap items-center gap-2 font-extrabold">
                {item.label} {item.isSample && <SampleBadge />}
              </p>
              <p className="text-sm text-muted">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** `water` gives it the closing-panel effect, for pages that end on it. */
export function EmergencyCta({ water = false }) {
  const phone = site.contact.emergencyPhone;
  if (!site.features.emergencyBanner || !phone) return null;
  return (
    <div className={`band ${water ? "cta-water" : ""}`}>
      <div className="container-page reveal flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-4">
          <Siren aria-hidden className="size-10 shrink-0" />
          <div>
            <h2 className="text-2xl sm:text-3xl">Burst pipe or major leak?</h2>
            <p className="text-slate-200">
              Call to check current availability. <Link href="/emergency-plumbing" className="underline">Emergency plumbing</Link>
            </p>
          </div>
        </div>
        <a href={telHref(phone)} className="btn btn-light text-base">
          <Phone aria-hidden className="size-5" /> {phone}
        </a>
      </div>
    </div>
  );
}

export function ProcessSteps({ steps }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="card reveal space-y-3">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-lg font-extrabold text-white">
            {index + 1}
          </span>
          <h3 className="text-lg">{step.title}</h3>
          <p className="text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function CheckList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function FaqAccordion({ faqs }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,30rem),1fr))] items-start gap-3">
      {faqs.map((faq) => (
        <details key={faq.question} className="group rounded-2xl border border-primary-line bg-surface">
          <summary className="flex list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
            {faq.question}
            <ChevronDown aria-hidden className="size-5 shrink-0 text-primary transition group-open:rotate-180" />
          </summary>
          <p className="px-5 pb-5 text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CoverageLinks() {
  if (locations.length === 0) return null;
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {locations.map((location) => (
        <li key={location.slug}>
          <Link href={`/service-areas/${location.slug}`} className="card flex items-center gap-2 p-4! font-bold">
            <MapPin aria-hidden className="size-5 text-primary" /> {location.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function FinalCta({ title = "Ready to get it sorted?", text = "Tell us what is happening and we will talk you through the next step." }) {
  return (
    <div className="section">
      <div className="container-page">
        <div className="band cta-water reveal space-y-5 rounded-3xl px-6 py-14 text-center">
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="mx-auto max-w-xl text-lg text-slate-200">{text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/get-a-quote" className="btn btn-light">Request a Quote</Link>
            <Link href="/contact" className="btn border-white/70 text-white hover:bg-white/10">Contact us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
