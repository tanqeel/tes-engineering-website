import { expect, test } from "@playwright/test";

test("homepage enquiry and project paths remain reachable", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /Engineering built on precision/i })
  ).toBeVisible();

  await page
    .getByRole("link", { name: /Request a quote/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(
    page.getByRole("heading", { name: /Bring the scope/i })
  ).toBeVisible();

  await page.goto("/");
  await page
    .getByRole("link", { name: /Explore projects/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("flagship project route exposes a resilient 3D entry or static fallback", async ({
  page,
}) => {
  await page.goto("/projects/paul-mezzanine");
  await expect(page.getByRole("main")).toBeVisible();
  await expect(
    page
      .getByText(/Load 3D derivative|Static drawing|interactive model/i)
      .first()
  ).toBeVisible();
});
