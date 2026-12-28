import { expect, test } from "@playwright/test";

let errors;
test.beforeEach(({ page }) => {
  errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
});
test.afterEach(() => expect(errors).toEqual([]));

const isNarrow = (page) => page.viewportSize().width < 1024;

/** Waits until the page's scripts are running, so typing is not lost. */
async function visit(page, path) {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
}

test("sends a quote request and resets the form", async ({ page }) => {
  await visit(page, "/get-a-quote");
  const name = page.getByLabel("Full name");
  await page.getByRole("button", { name: "Request a Quote" }).click();
  await expect(page.getByText("Enter your full name.")).toBeVisible();
  await expect(name).toBeFocused();

  await name.fill("Sam Carter");
  await page.getByLabel("Phone", { exact: true }).fill("0161 496 0123");
  await page.getByLabel("Service", { exact: true }).selectOption("other");
  await page.getByLabel("Location or postcode").fill("M1 1AA");
  await page.getByLabel("Describe the problem").fill("Leak under the sink");
  await page.getByLabel("Add photos").setInputFiles("public/images/social/bathroom-plumbing.jpg");
  await expect(page.getByRole("button", { name: "Remove bathroom-plumbing.jpg" })).toBeVisible();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Request a Quote" }).click();

  await expect(page.locator(".swal2-popup")).toContainText("Sam");
  await page.locator(".swal2-confirm").click();
  await expect(name).toHaveValue("");
  await expect(page.getByRole("button", { name: /^Remove / })).toHaveCount(0);
});

test("keeps what is typed before the scripts arrive", async ({ page }) => {
  let release;
  const held = new Promise((resolve) => (release = resolve));
  await page.route("**/*.js", async (route) => {
    await held;
    await route.continue();
  });
  await page.goto("/get-a-quote", { waitUntil: "commit" });
  const name = page.getByLabel("Full name");
  const send = page.getByRole("button", { name: "Request a Quote" });
  await name.fill("Typed early");
  await expect(send).toBeDisabled();

  release();
  await expect(send).toBeEnabled();
  await expect(name).toHaveValue("Typed early");
});

test("preselects the property type from the link", async ({ page }) => {
  await visit(page, "/get-a-quote?type=commercial");
  await expect(page.getByLabel("Property type")).toHaveValue("commercial");
  await expect(page.getByLabel("Company name")).toBeVisible();
});

test("sends a contact message", async ({ page }) => {
  await visit(page, "/contact");
  await page.getByLabel("Full name").fill("Sam Carter");
  await page.getByLabel("Email", { exact: true }).fill("sam@example.com");
  await page.getByRole("textbox", { name: "Message" }).fill("Please call me");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator(".swal2-popup")).toBeVisible();
});

test("preselects a commercial quote from a link", async ({ page }) => {
  await visit(page, "/get-a-quote?type=commercial");
  await expect(page.getByLabel("Property type")).toHaveValue("commercial");
  await expect(page.getByLabel("Company name")).toBeVisible();
});

test("reaches a service page through the menu and on to a quote", async ({ page }) => {
  await visit(page, "/");
  if (isNarrow(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.locator("summary").click();
    await menu.getByRole("link", { name: "Drain Unblocking & Cleaning" }).click();
  } else {
    await page.getByRole("button", { name: /^Services/ }).click();
    await page.getByRole("navigation").getByRole("link", { name: "Drain Unblocking & Cleaning" }).first().click();
  }
  await expect(page).toHaveURL(/\/services\/drain-/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Drain");
  await page.getByRole("main").getByRole("link", { name: /quote/i }).first().click();
  await expect(page).toHaveURL(/\/get-a-quote/);
});

test("offers working call and WhatsApp links", async ({ page }) => {
  await visit(page, "/");
  await expect(page.locator('a[href^="tel:"]:visible').first()).toBeVisible();
  await expect(page.locator('a[href^="https://wa.me/"]:visible').first()).toBeVisible();
});

test("searches towns and filters articles", async ({ page }) => {
  await visit(page, "/service-areas");
  const towns = page.getByRole("main").locator('a[href^="/service-areas/"]');
  await page.getByRole("searchbox").fill("bolton");
  await expect(towns).toHaveCount(1);
  await page.getByRole("searchbox").fill("zzzz");
  await expect(page.getByText("Nothing matches.")).toBeVisible();

  await visit(page, "/blog");
  const filter = page.getByRole("group", { name: "Filter" });
  await filter.getByRole("button", { name: "Maintenance" }).click();
  await expect(filter.getByRole("button", { name: "Maintenance" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status").filter({ hasText: "result" })).toHaveText(/^[1-5] results?$/);
});

test("keeps the chosen colour and font, and resets them", async ({ page }) => {
  await visit(page, "/");
  const html = page.locator("html");
  const open = async () => {
    const customise = page.getByRole("button", { name: "Customise" });
    if (await customise.isVisible()) await customise.click();
  };
  await open();
  await page.getByRole("button", { name: "Teal theme" }).click();
  await page.getByLabel("Font").selectOption("poppins");
  await expect(html).toHaveAttribute("data-color", "teal");

  await visit(page, "/services");
  await expect(html).toHaveAttribute("data-color", "teal");
  await expect(html).toHaveAttribute("data-font", "poppins");
  await page.reload();
  await page.waitForLoadState("networkidle");
  await expect(html).toHaveAttribute("data-color", "teal");

  await open();
  await page.getByRole("button", { name: "Reset" }).click();
  await expect(html).toHaveAttribute("data-color", "blue");
  await expect(html).toHaveAttribute("data-font", "manrope");
});

test("uncovers the home page hero after the pour, or at once with motion off", async ({ page }) => {
  const veil = page.locator(".pour-veil");
  await visit(page, "/");
  await expect(veil).toBeHidden({ timeout: 20_000 });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(veil).toBeHidden({ timeout: 1_000 });
});

test("returns a real 404 for unknown addresses", async ({ page }) => {
  for (const path of ["/nope", "/services/nope", "/service-areas/nope", "/blog/nope"]) {
    const response = await page.goto(path);
    expect(response.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});
