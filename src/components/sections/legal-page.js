import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { legal } from "@/content/legal";
import { site } from "@/lib/site";

export function LegalPage({ slug }) {
  const document = legal[slug];
  const { address, email, phone } = site.contact;
  const values = {
    business: site.brand.name,
    email,
    phone,
    address: address ? `${address.street}, ${address.city} ${address.postcode}` : email,
  };
  const fill = (text) => text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
  const updated = new Intl.DateTimeFormat(site.region.locale, { dateStyle: "long", timeZone: "UTC" })
    .format(Date.parse(document.updated));

  return (
    <>
      <div className="band">
        <div className="container-page space-y-4 py-14">
          <Breadcrumbs items={[{ label: document.title }]} />
          <h1 className="text-4xl sm:text-5xl">{document.title}</h1>
          <p className="text-slate-200">Last updated {updated}</p>
        </div>
      </div>
      <article className="container-page max-w-3xl space-y-8 py-12">
        {site.features.demoLabels && (
          <p className="rounded-xl bg-amber-100 p-4 text-sm text-amber-900">
            Template for demonstration. It needs client or legal review before publication.
          </p>
        )}
        {document.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-2xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-muted">{fill(paragraph)}</p>)}
          </section>
        ))}
      </article>
    </>
  );
}
