import { expect, test } from "@playwright/test";

// These tests need no admin password. They check that the admin area is locked, hidden and
// well behaved. Signing in as a real admin is checked by hand (see CR-10 Section 7).
// They adapt to the environment: with the Supabase settings (.env.local) the login page shows
// a form; without them (like CI) it explains that sign-in is not set up.

test("admin pages send signed-out visitors to the sign-in page", async ({ page }) => {
  for (const path of [
    "/admin",
    "/admin/listings",
    "/admin/audit",
    "/admin/listings/00000000-0000-0000-0000-000000000000/edit",
    "/admin/listings/not-a-uuid/edit",
    "/admin/listings/00000000-0000-0000-0000-000000000000/delete",
    "/admin/listings/not-a-uuid/delete",
  ]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/admin\/login$/);
  }
});

test("the sign-in page is hidden from search engines and explains its state", async ({ page }) => {
  await page.goto("/admin/login");
  await expect(page.getByRole("heading", { level: 1, name: "Staff sign-in" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);

  const signInButton = page.getByRole("button", { name: "Sign in" });
  if ((await signInButton.count()) === 0) {
    await expect(page.getByRole("note")).toContainText("not set up");
  } else {
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Password")).toBeVisible();
  }
});

test("wrong credentials show a generic error and stay signed out", async ({ page }) => {
  await page.goto("/admin/login");
  const signInButton = page.getByRole("button", { name: "Sign in" });
  test.skip((await signInButton.count()) === 0, "Supabase is not configured in this environment");

  await page.getByLabel("Email").fill("nobody@example.com");
  await page.getByLabel("Password").fill("not-a-real-password");
  await signInButton.click();

  await expect(page).toHaveURL(/\/admin\/login\?error=invalid$/);
  await expect(page.getByText("Invalid email or password.")).toBeVisible();

  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
});

test("the public site never links to the admin area", async ({ page }) => {
  for (const path of ["/", "/listings"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: /admin|staff/i })).toHaveCount(0);
  }
});

test("the sign-in page fits a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/admin/login");
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
  expect(fits, "/admin/login scrolls sideways on a phone").toBe(true);
});
