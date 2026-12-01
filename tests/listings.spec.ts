import { expect, test, type Page } from "@playwright/test";

// These tests rely on the six sample listings in src/lib/listings/sample-data.ts.
const SAMPLE_COUNT = 6;

// True when the tests run against the live database (E2E_LISTINGS_SOURCE=supabase).
// The database can also hold real listings, so it may contain more than the six samples.
const USING_DATABASE = process.env.E2E_LISTINGS_SOURCE === "supabase";

// Only the cards that carry the "Sample listing" badge. Real listings have no badge,
// so counting just these keeps the tests stable when real listings exist.
function sampleCards(page: Page) {
  return page.getByRole("article").filter({ has: page.getByText("Sample listing", { exact: true }) });
}

test("browse page lists every sample listing with a sample badge", async ({ page }) => {
  await page.goto("/listings");
  await expect(page.getByRole("heading", { level: 1, name: "Browse land" })).toBeVisible();
  await expect(page.getByRole("note")).toContainText("not real inventory");
  await expect(sampleCards(page)).toHaveCount(SAMPLE_COUNT);
  await expect(page.getByText(/\d+ listings? found/)).toBeVisible();

  if (!USING_DATABASE) {
    // Sample mode: the six samples are all there is, so be strict.
    await expect(page.getByText("6 listings found")).toBeVisible();
    await expect(page.getByRole("article")).toHaveCount(SAMPLE_COUNT);
  }
});

test("type filter separates developments from parcels", async ({ page }) => {
  await page.goto("/listings?kind=development");
  await expect(sampleCards(page)).toHaveCount(2);
  await page.goto("/listings?kind=parcel");
  await expect(sampleCards(page)).toHaveCount(4);
});

test("county filter and search narrow the results", async ({ page }) => {
  await page.goto("/listings?county=Kajiado");
  await expect(sampleCards(page)).toHaveCount(2);

  await page.goto("/listings?q=naivasha");
  await expect(sampleCards(page)).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 2, name: "Sample Parcel 1" })).toBeVisible();
  if (!USING_DATABASE) {
    await expect(page.getByText("1 listing found")).toBeVisible();
  }
});

test("price filter works and an empty result explains itself", async ({ page }) => {
  await page.goto("/listings?maxPrice=2000000");
  await expect(sampleCards(page)).toHaveCount(2);

  await page.goto("/listings?maxPrice=1000000");
  await expect(sampleCards(page)).toHaveCount(0);

  // A search nothing can match shows the empty message, whatever real data exists.
  await page.goto("/listings?q=zzzz-no-such-listing");
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(page.getByText("No listings match your filters.")).toBeVisible();
});

test("sorting orders listings by price", async ({ page }) => {
  // Compare the first SAMPLE card, so a real listing at the top cannot break the test.
  await page.goto("/listings?sort=price-desc");
  await expect(sampleCards(page).first().getByRole("heading", { level: 2 })).toHaveText(
    "Sample Parcel 3",
  );
  await page.goto("/listings?sort=price-asc");
  await expect(sampleCards(page).first().getByRole("heading", { level: 2 })).toHaveText(
    "Sample Development A",
  );
});

test("the filter form applies a filter", async ({ page }) => {
  await page.goto("/listings");
  await page.getByLabel("County").selectOption("Kajiado");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/county=Kajiado/);
  await expect(sampleCards(page)).toHaveCount(2);
});

test("development page shows its plots and their status", async ({ page }) => {
  await page.goto("/listings/sample-development-a");
  await expect(page.getByRole("heading", { level: 1, name: "Sample Development A" })).toBeVisible();
  await expect(page.getByRole("note")).toContainText("not real inventory");
  await expect(page.getByText("4 of 6", { exact: true })).toBeVisible();
  await expect(page.getByRole("row")).toHaveCount(7);
  await expect(page.getByRole("row", { name: /A-03/ })).toContainText("Reserved");
});

test("parcel page shows price and size without a plots table", async ({ page }) => {
  await page.goto("/listings/sample-parcel-1");
  await expect(page.getByRole("heading", { level: 1, name: "Sample Parcel 1" })).toBeVisible();
  await expect(page.getByText("KES 7,500,000")).toBeVisible();
  await expect(page.getByText("5 acres (about 20,234 m²)")).toBeVisible();
  await expect(page.getByRole("table")).toHaveCount(0);
});

test("an unknown listing returns a 404 page", async ({ page }) => {
  const response = await page.goto("/listings/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
});

test("navigation highlights Browse land and the home page links to it", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "Main" });

  await page.goto("/listings");
  await expect(nav.getByRole("link", { name: "Browse land" })).toHaveAttribute("aria-current", "page");

  await page.goto("/listings/sample-parcel-1");
  await expect(nav.getByRole("link", { name: "Browse land" })).toHaveAttribute("aria-current", "page");

  await page.goto("/");
  await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("link", { name: "Browse sample listings" }).click();
  await expect(page).toHaveURL(/\/listings$/);
});

test("listing pages fit a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  for (const path of ["/listings", "/listings/sample-development-a"]) {
    await page.goto(path);
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
    expect(fits, `${path} scrolls sideways on a phone`).toBe(true);
  }
});