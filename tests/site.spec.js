import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";
import { testimonials } from "../src/content/testimonials";
import { sitemapPaths } from "./pages";

test.setTimeout(240_000);

test("every page, link, anchor and image resolves", async ({ page, request, baseURL }) => {
  const paths = await sitemapPaths(request);
  expect(paths.length).toBe(43);

  const problems = [];
  const links = new Map(); // address -> first page that used it
  const images = new Map();
  const ids = new Map();
  page.on("pageerror", (error) => problems.push(`${page.url()} ${error.message}`));
  page.on("console", (message) => message.type() === "error" && problems.push(`${page.url()} ${message.text()}`));

  for (const path of paths) {
    const response = await page.goto(path);
    if (response.status() !== 200) problems.push(`${path} status ${response.status()}`);
    const found = await page.evaluate(() => ({
      h1: document.querySelectorAll("h1").length,
      ids: [...document.querySelectorAll("[id]")].map((node) => node.id),
      links: [...document.querySelectorAll("a[href]")].map((node) => node.href),
      images: [...document.images].map((node) => node.getAttribute("src")),
    }));
    if (found.h1 !== 1) problems.push(`${path} has ${found.h1} h1 headings`);
    ids.set(path, new Set(found.ids));
    found.links.filter((href) => href.startsWith(baseURL)).forEach((href) => links.has(href) || links.set(href, path));
    found.images.forEach((src) => images.has(src) || images.set(src, path));
  }

  for (const [href, from] of links) {
    const { pathname, hash } = new URL(href);
    if ((await request.get(href)).status() !== 200) problems.push(`${from} links to missing ${pathname}`);
    else if (hash && !ids.get(pathname)?.has(hash.slice(1))) problems.push(`${from} links to missing anchor ${pathname}${hash}`);
  }
  for (const [src, from] of images) {
    if (!(await request.get(src)).ok()) problems.push(`${from} has a broken image ${src}`);
  }
  expect(problems).toEqual([]);
});

test("the demo is not indexed, uses reserved contacts and labels samples", async ({ page, request }) => {
  const problems = [];
  for (const path of await sitemapPaths(request)) {
    await page.goto(path);
    const found = await page.evaluate(
      ({ quotes, titles }) => ({
        robots: document.querySelector('meta[name="robots"]')?.content ?? "",
        contacts: [...document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"], a[href^="https://wa.me/"]')].map((a) => a.getAttribute("href")),
        unlabelled: [
          ...[...document.querySelectorAll("figure")].filter((n) => quotes.some((q) => n.textContent.includes(q))),
          ...[...document.querySelectorAll("article")].filter((n) => titles.includes(n.querySelector("h3")?.textContent)),
        ]
          .filter((n) => !n.textContent.includes("Sample"))
          .map((n) => n.textContent.slice(0, 60)),
      }),
      { quotes: testimonials.map((item) => item.quote), titles: projects.map((item) => item.title) },
    );
    if (!found.robots.includes("noindex")) problems.push(`${path} can be indexed`);
    // Ofcom ranges reserved for fiction (Manchester and mobile), and example.com.
    for (const href of found.contacts) {
      if (!/^(tel:(\+441614960|01614960|\+447700900)\d{3}$|mailto:[^@]+@example\.com|https:\/\/wa\.me\/447700900\d{3})/.test(href)) {
        problems.push(`${path} real-looking contact ${href}`);
      }
    }
    found.unlabelled.forEach((text) => problems.push(`${path} unlabelled sample: ${text}`));
  }
  expect(problems).toEqual([]);
});
