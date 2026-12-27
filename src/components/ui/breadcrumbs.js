import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbData } from "@/lib/structured-data";

/** `items` excludes Home; the last item is the current page. */
export function Breadcrumbs({ items }) {
  const trail = [{ href: "/", label: "Home" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-200">
      <JsonLd data={breadcrumbData(trail)} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((item, index) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden className="size-3.5" />}
            {index === trail.length - 1 ? (
              <span aria-current="page" className="font-semibold text-white">
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
