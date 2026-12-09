import { expect, test } from "@playwright/test";

test("head metadata and app icons are configured", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Taisa Properties");
  await expect(
    page.locator('meta[name="description"]'),
  ).toHaveAttribute(
    "content",
    "Land and plots for sale from Taisa Properties.",
  );
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    "#05028d",
  );
  await expect(page.locator('link[rel="icon"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
});

test("app icons are served as PNG files", async ({ request }) => {
  const icon = await request.get("/icon.png");
  const appleIcon = await request.get("/apple-icon.png");

  expect(icon.status()).toBe(200);
  expect(icon.headers()["content-type"]).toContain("image/png");
  expect(appleIcon.status()).toBe(200);
  expect(appleIcon.headers()["content-type"]).toContain("image/png");
});

test("design tokens are applied", async ({ page }) => {
  await page.goto("/");

  const body = page.locator("body");
  await expect(body).toHaveCSS("background-color", "rgb(250, 250, 249)");
  await expect(body).toHaveCSS("color", "rgb(28, 25, 23)");
  await expect(body).toHaveCSS("font-family", /Inter/);
  await expect(page.getByText("Land sales made simple")).toHaveCSS(
    "color",
    "rgb(5, 2, 141)",
  );
});

test("logo loads with accessible alternative text", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("header img")).toHaveAttribute(
    "src",
    /localmark/,
  );
  const logo = page.locator('main img[src*="localmark"]');
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute("alt", "Taisa Properties Limited logo");
  await expect
    .poll(() =>
      logo.evaluate((image) =>
        image instanceof HTMLImageElement ? image.naturalWidth : 0,
      ),
    )
    .toBeGreaterThan(0);
});

test("homepage does not scroll sideways on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");

  const widths = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(widths.scrollWidth).toBeLessThanOrEqual(widths.innerWidth);
});
