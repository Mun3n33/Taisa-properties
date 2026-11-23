import { expect, test } from "@playwright/test";

// These tests need no admin password. They check that the add-listing page is locked.
// Using the form as a real admin is checked by hand (see CR-11 testing checklist).

test("the add-listing page sends signed-out visitors to the sign-in page", async ({ page }) => {
  await page.goto("/admin/listings/new");
  await expect(page).toHaveURL(/\/admin\/login$/);
});

test("a signed-out visitor never sees the add-listing form", async ({ page }) => {
  await page.goto("/admin/listings/new");
  await expect(page.getByRole("heading", { level: 1, name: "Add listing" })).toHaveCount(0);
  await expect(page.getByLabel("Title")).toHaveCount(0);
});
