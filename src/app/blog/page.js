import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { FinalCta } from "@/components/sections/blocks";
import { ArticleCard } from "@/components/sections/blocks-extra";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Filterable } from "@/components/ui/filterable";
import { articles } from "@/lib/content";

export const metadata = pageMetadata({
  title: "Blog and Resources",
  description: "Practical plumbing advice on common problems, maintenance and home improvement.",
  path: "/blog",
});

export default function BlogPage() {
  if (articles.length === 0) notFound();

  const [featured, ...rest] = [...articles].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
  const items = rest.map((article) => ({
    key: article.slug,
    group: article.category,
    search: article.title,
    node: <ArticleCard article={article} />,
  }));

  return (
    <>
      <div className="band">
        <div className="container-page space-y-4 py-14">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="text-4xl sm:text-5xl">Blog and resources</h1>
          <p className="max-w-xl text-lg text-slate-200">Practical advice on problems, maintenance and home improvement.</p>
        </div>
      </div>
      <div className="section">
        <div className="container-page space-y-12">
          <section aria-label="Featured article">
            <ArticleCard article={featured} featured />
          </section>
          {items.length > 0 && (
            <Filterable
              items={items}
              groups={[...new Set(items.map((item) => item.group))]}
              searchLabel="Search articles"
              pageSize={6}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            />
          )}
        </div>
      </div>
      <FinalCta title="Need a hand with a problem?" />
    </>
  );
}
