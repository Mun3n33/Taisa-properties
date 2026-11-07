import { expect, test } from "@playwright/test";

test("homepage presents the Taisa Properties landing page", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Taisa Properties" }),
  ).toBeVisible();
  await expect(page.getByText("Land sales made simple")).toBeVisible();
  await expect(
    page.getByText("A new property experience is taking shape."),
  ).toBeVisible();
});
