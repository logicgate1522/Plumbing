import fs from "node:fs";
import path from "node:path";
import { site } from "./site";

export const absoluteUrl = (pathname) => new URL(pathname, site.seo.siteUrl).href;

const DEFAULT_IMAGE = "/images/hero/homepage-hero.png";

/** Social networks want a small 1200x630 JPEG. Uses public/images/social/<name>.jpg if there is one. */
function socialImage(src = DEFAULT_IMAGE) {
  const small = `/images/social/${path.parse(src).name}.jpg`;
  return fs.existsSync(path.join(process.cwd(), "public", small))
    ? { url: small, width: 1200, height: 630 }
    : { url: src };
}

/** Title, description, canonical address and sharing tags for one page. */
export function pageMetadata({ title, description, path: pathname, image, absoluteTitle = false, article }) {
  const images = [socialImage(image)];
  const fullTitle = absoluteTitle ? title : `${title} | ${site.brand.name}`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title: fullTitle,
      description,
      url: pathname,
      siteName: site.brand.name,
      locale: site.region.locale.replace("-", "_"),
      images,
      ...(article ? { type: "article", publishedTime: article.publishedOn } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
