import { expect, test } from "@playwright/test";
import { colorPresets, fontChoices } from "../src/lib/theme";
import { sitemapPaths } from "./pages";

test.setTimeout(600_000);

/** Sideways scrolling, elements off the screen, and text cut off by its box. */
const layoutProblems = () => {
  const width = document.documentElement.clientWidth;
  const found = [];
  if (document.documentElement.scrollWidth > width) found.push("page scrolls sideways");
  for (const node of document.querySelectorAll("h1, h2, h3, p, li, a, button, label, input, select, textarea")) {
    const box = node.getBoundingClientRect();
    if (box.width <= 1 || !node.checkVisibility({ visibilityProperty: true }) || node.closest(".sr-only, .skip-link, dialog")) continue;
    const name = `${node.tagName.toLowerCase()} "${node.textContent.trim().slice(0, 40)}"`;
    if (box.right > width + 1 || box.left < -1) found.push(`${name} is off screen`);
    if (!/INPUT|SELECT|TEXTAREA/.test(node.tagName) && getComputedStyle(node).overflowX !== "visible" && node.scrollWidth > node.clientWidth + 1) {
      found.push(`${name} is clipped`);
    }
  }
  return found;
};

for (const width of [320, 375, 768, 1024, 1280, 1920, 2560]) {
  test(`no overflow or clipping at ${width}px`, async ({ page, request }) => {
    await page.setViewportSize({ width, height: 900 });
    const problems = [];
    for (const path of await sitemapPaths(request)) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      problems.push(...(await page.evaluate(layoutProblems)).map((item) => `${path}: ${item}`));
    }
    expect(problems).toEqual([]);
  });
}

test("desktop content is 1600px wide at most, with 70px inside each edge", async ({ page, request }) => {
  await page.setViewportSize({ width: 1920, height: 900 });
  for (const path of await sitemapPaths(request)) {
    await page.goto(path);
    const wrong = await page.evaluate(() =>
      [...document.querySelectorAll(".container-page")].filter((node) => {
        const box = node.getBoundingClientRect();
        const style = getComputedStyle(node);
        return box.width && (box.width !== 1600 || style.paddingLeft !== "70px" || style.paddingRight !== "70px");
      }).length,
    );
    expect(wrong, path).toBe(0);
  }
});

for (const width of [320, 1024, 1280]) {
  test(`every colour and font combination fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const problems = [];
    for (const path of ["/", "/services/water-heater", "/get-a-quote"]) {
      const response = await page.goto(path);
      expect(response.status(), path).toBe(200);
      await page.waitForLoadState("networkidle");
      const customise = page.getByRole("button", { name: "Customise" });
      if (await customise.isVisible()) await customise.click();
      for (const font of fontChoices) {
        await page.getByLabel("Font").selectOption(font.id);
        await page.evaluate(() => document.fonts.ready);
        for (const color of colorPresets) {
          await page.getByRole("button", { name: `${color.label} theme` }).click();
          const family = await page.locator("h1").evaluate((node) => getComputedStyle(node).fontFamily);
          if (!family.includes(font.label)) problems.push(`${path} ${font.id}: heading uses ${family}`);
          problems.push(...(await page.evaluate(layoutProblems)).map((item) => `${path} ${color.id}/${font.id}: ${item}`));
        }
      }
    }
    expect([...new Set(problems)]).toEqual([]);
  });
}
