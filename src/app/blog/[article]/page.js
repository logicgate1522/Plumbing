import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckList, FaqAccordion, FinalCta } from "@/components/sections/blocks";
import { ArticleCard } from "@/components/sections/blocks-extra";
import { SectionHeading } from "@/components/sections/section-heading";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { articles, getArticle, getService, staticParams } from "@/lib/content";
import { serviceHref } from "@/lib/navigation";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return staticParams(articles, "article");
}

export async function generateMetadata({ params }) {
  const article = getArticle((await params).article);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { type: "article", publishedTime: article.publishedOn, images: [article.image.src] },
  };
}

const anchor = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function ArticlePage({ params }) {
  const article = getArticle((await params).article);
  if (!article) notFound();

  const date = new Intl.DateTimeFormat(site.region.locale, { dateStyle: "long", timeZone: "UTC" })
    .format(Date.parse(article.publishedOn));
  const related = articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => (b.category === article.category) - (a.category === article.category))
    .slice(0, 3);

  return (
    <>
      <div className="band">
        <div className="container-page max-w-4xl space-y-4 py-14">
          <Breadcrumbs items={[{ href: "/blog", label: "Blog" }, { label: article.title }]} />
          <p className="text-sm font-bold uppercase tracking-widest">{article.category}</p>
          <h1 className="text-4xl sm:text-5xl">{article.title}</h1>
          <p className="text-slate-200">
            By {article.author} · <time dateTime={article.publishedOn}>{date}</time>
          </p>
        </div>
      </div>

      <article className="container-page max-w-4xl space-y-10 py-12">
        <div className="relative aspect-3/2 overflow-hidden rounded-3xl shadow-xl">
          <Image src={article.image.src} alt={article.image.alt} fill preload sizes="(min-width: 896px) 850px, 100vw" className="object-cover" />
        </div>

        {article.sections.length > 2 && (
          <nav aria-label="In this article" className="rounded-2xl bg-primary-soft p-6">
            <p className="mb-2 font-extrabold">In this article</p>
            <ol className="list-decimal space-y-1 pl-5">
              {article.sections.map((section) => (
                <li key={section.heading}>
                  <a href={`#${anchor(section.heading)}`} className="text-primary hover:underline">{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {article.sections.map((section) => (
          <section key={section.heading} id={anchor(section.heading)} className="scroll-mt-24 space-y-4 text-lg leading-8">
            <h2 className="text-2xl sm:text-3xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.list && <CheckList items={section.list} />}
          </section>
        ))}

        {article.services.length > 0 && (
          <aside className="card space-y-3">
            <h2 className="text-xl">Related services</h2>
            <div className="flex flex-wrap gap-3">
              {article.services.map((slug) => (
                <Link key={slug} href={serviceHref(slug)} className="btn btn-outline">{getService(slug).name}</Link>
              ))}
            </div>
          </aside>
        )}

        {article.faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl">Related questions</h2>
            <FaqAccordion faqs={article.faqs} />
          </section>
        )}
      </article>

      {related.length > 0 && (
        <section className="section bg-primary-soft">
          <div className="container-page">
            <SectionHeading eyebrow="Keep reading" title="Related articles" />
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((item) => <ArticleCard key={item.slug} article={item} />)}
            </div>
          </div>
        </section>
      )}

      <FinalCta />
    </>
  );
}
