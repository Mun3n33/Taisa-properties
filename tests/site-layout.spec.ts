import { expect, test } from "@playwright/test";

test("header contains the home link", async ({ page }) => {
  await page.goto("/");

  const banner = page.getByRole("banner");
  await expect(banner).toBeVisible();
  await expect(
    banner.getByRole("link", { name: "Taisa Properties home" }),
  ).toHaveAttribute("href", "/");
});

test("navigation marks Home as active", async ({ page }) => {
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main" });
  await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("mobile navigation opens and closes", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main" });
  const menuButton = navigation.getByRole("button", { name: "Open menu" });
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await menuButton.click();
  await expect(
    navigation.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await expect(navigation.getByRole("link", { name: "Browse land" })).toBeVisible();

  await navigation.getByRole("link", { name: "Browse land" }).click();
  await expect(page).toHaveURL(/\/listings$/);
  await expect(navigation.getByRole("button", { name: "Open menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});

test("desktop navigation stays visible without a menu button", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/");

  const navigation = page.getByRole("navigation", { name: "Main" });
  await expect(navigation.getByRole("link", { name: "Home" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Browse land" })).toBeVisible();
  await expect(navigation.getByRole("button", { name: "Open menu" })).toBeHidden();
});

test("footer contains placeholder contact details", async ({ page }) => {
  await page.goto("/");

  const footer = page.getByRole("contentinfo");
  await expect(footer).toBeVisible();
  await expect(footer).toContainText("Contact details coming soon.");
  await expect(footer).toContainText("© Taisa Properties");
});

test("skip link moves focus to main content", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("page has one main and footer reaches the viewport bottom", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");

  await expect(page.getByRole("main")).toHaveCount(1);
  const footer = page.getByRole("contentinfo");
  const box = await footer.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y + box!.height).toBeGreaterThanOrEqual(719);
});

test("site does not scroll sideways on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");

  const widths = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(widths.scrollWidth).toBeLessThanOrEqual(widths.innerWidth);
});
