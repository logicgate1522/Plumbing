import { pageMetadata } from "@/lib/seo";
import { Check, Phone } from "lucide-react";
import { QuoteForm } from "@/components/forms/quote-form";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { company, services } from "@/lib/content";
import { telHref } from "@/lib/navigation";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a Quote",
  description: `Request a plumbing quotation in ${site.region.areaName}.`,
  path: "/get-a-quote",
});

export default function QuotePage() {
  return (
    <>
      <div className="band">
        <div className="container-page space-y-4 py-14">
          <Breadcrumbs items={[{ label: "Request a Quote" }]} />
          <h1 className="text-4xl sm:text-5xl">Request a quote</h1>
          <p className="max-w-xl text-lg text-slate-200">
            Tell us about the job. We will reply to talk it through before anything is booked.
          </p>
        </div>
      </div>

      <div className="bg-primary-soft">
        <div className="container-page section grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-3xl bg-surface p-6 shadow-xl sm:p-10">
            <QuoteForm
              demo={site.mode === "demo"}
              phone={site.contact.phone}
              services={services.map((service) => ({ value: service.slug, label: service.name }))}
            />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="band space-y-3 rounded-3xl p-6">
              <h2 className="text-2xl">Urgent problem?</h2>
              <p className="text-slate-200">Do not wait for a reply to a form. Call us.</p>
              <a href={telHref(site.contact.emergencyPhone ?? site.contact.phone)} className="btn btn-light">
                <Phone aria-hidden className="size-4" /> {site.contact.emergencyPhone ?? site.contact.phone}
              </a>
            </div>
            <div className="card hover:translate-y-0!">
              <h2 className="mb-4 text-xl">What happens next</h2>
              <ul className="space-y-3">
                {company.process.map((step) => (
                  <li key={step.title} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
                    <span><strong>{step.title}.</strong> {step.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
