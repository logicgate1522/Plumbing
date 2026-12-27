import Link from "next/link";
import { FaqAccordion, FinalCta } from "@/components/sections/blocks";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { faqs, getService } from "@/lib/content";
import { serviceHref } from "@/lib/navigation";

export const metadata = {
  title: "FAQs",
  description: "Answers about appointments, emergencies, quotes, payments, coverage and guarantees.",
};

const anchor = (name) => name.toLowerCase().replace(/[^a-z]+/g, "-");

export default function FaqPage() {
  const categories = [...new Set(faqs.map((faq) => faq.category))];

  return (
    <>
      <div className="band">
        <div className="container-page space-y-4 py-14">
          <Breadcrumbs items={[{ label: "FAQs" }]} />
          <h1 className="text-4xl sm:text-5xl">Frequently asked questions</h1>
          <p className="max-w-xl text-lg text-slate-200">Choose a topic, or contact us if your question is not here.</p>
        </div>
      </div>

      <nav aria-label="FAQ topics" className="border-b border-primary-line bg-primary-soft">
        <ul className="container-page flex flex-wrap gap-3 py-4">
          {categories.map((name) => (
            <li key={name}>
              <a href={`#${anchor(name)}`} className="btn bg-surface text-primary shadow-sm">{name}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page max-w-4xl space-y-12 py-16">
        {categories.map((name) => {
          const group = faqs.filter((faq) => faq.category === name);
          const related = [...new Set(group.flatMap((faq) => faq.services))];
          return (
            <section key={name} id={anchor(name)} className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl sm:text-3xl">{name}</h2>
              <FaqAccordion faqs={group} />
              {related.length > 0 && (
                <p className="text-sm">
                  Related:{" "}
                  {related.map((slug) => (
                    <Link key={slug} href={serviceHref(slug)} className="mr-3 font-bold text-primary hover:underline">
                      {getService(slug).name}
                    </Link>
                  ))}
                </p>
              )}
            </section>
          );
        })}
      </div>

      <FinalCta title="Still have a question?" />
    </>
  );
}
