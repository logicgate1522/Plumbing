import { NextResponse } from "next/server";
import { articles } from "@/content/articles";
import { locations } from "@/content/locations";
import { services } from "@/content/services";

const known = {
  services: new Set(services.map((item) => item.slug)),
  "service-areas": new Set(locations.map((item) => item.slug)),
  blog: new Set(articles.map((item) => item.slug)),
};

/**
 * Pages stream, so by the time they discover an unknown address the 200 status
 * has been sent. Checking here returns a true 404.
 */
export function proxy(request) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (known[section].has(slug)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/page-not-found", request.url), { status: 404 });
}

export const config = {
  matcher: ["/services/:slug", "/service-areas/:slug", "/blog/:slug"],
};
