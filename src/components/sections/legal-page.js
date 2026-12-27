import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { legal } from "@/content/legal";
import { site } from "@/lib/site";

const anchor = (heading) => heading.toLowerCase().replace(/[^a-z]+/g, "-");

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
      <div className="container-page grid items-start gap-10 py-12 lg:grid-cols-[18rem_1fr]">
        <nav aria-label="On this page" className="rounded-2xl bg-primary-soft p-6 lg:sticky lg:top-28">
          <p className="mb-2 font-extrabold">On this page</p>
          <ul className="space-y-1">
            {document.sections.map((section) => (
              <li key={section.heading}>
                <a href={`#${anchor(section.heading)}`} className="text-primary hover:underline">{section.heading}</a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="min-w-0 space-y-6">
          {site.features.demoLabels && (
            <p className="rounded-xl bg-amber-100 p-4 text-sm text-amber-900">
              Template for demonstration. It needs client or legal review before publication.
            </p>
          )}
          <div className="grid gap-6 xl:grid-cols-2">
            {document.sections.map((section) => (
              <section key={section.heading} id={anchor(section.heading)} className="scroll-mt-24 space-y-3 rounded-2xl border border-primary-line p-6">
                <h2 className="text-2xl">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-muted">{fill(paragraph)}</p>)}
              </section>
            ))}
          </div>
        </article>
      </div>
    </>
  );
}
