import { absoluteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * Demo sites stay crawlable on purpose: crawlers must be able to read the
 * "noindex" instruction. They are simply not pointed at a sitemap.
 */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(site.seo.allowIndexing && { sitemap: absoluteUrl("/sitemap.xml") }),
  };
}
