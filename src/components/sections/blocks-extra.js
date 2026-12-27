import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function InfoGrid({ items, columns = "lg:grid-cols-3" }) {
  return (
    <ul className={`grid gap-6 sm:grid-cols-2 ${columns}`}>
      {items.map((item) => (
        <li key={item.title} className="card reveal space-y-2">
          <h3 className="text-lg">{item.title}</h3>
          <p className="text-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function ArticleCard({ article, featured = false }) {
  return (
    <Link href={`/blog/${article.slug}`} className={`card group flex flex-col overflow-hidden p-0! ${featured ? "md:flex-row" : ""}`}>
      <span className={`relative block aspect-3/2 overflow-hidden ${featured ? "md:w-1/2" : ""}`}>
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes={featured ? "(min-width: 768px) 600px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </span>
      <span className={`flex flex-1 flex-col justify-center gap-2 p-6 ${featured ? "md:p-10" : ""}`}>
        <span className="eyebrow text-xs">{article.category}</span>
        <span className={featured ? "text-3xl font-extrabold" : "text-xl font-extrabold"}>{article.title}</span>
        <span className="text-muted">{article.excerpt}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
          Read article <ArrowRight aria-hidden className="size-4" />
        </span>
      </span>
    </Link>
  );
}
