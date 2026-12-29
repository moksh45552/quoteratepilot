import { test, expect } from "@playwright/test";
test("homepage selector, accessible navigation and FAQ", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(
    "Compare Auto and Home Insurance Quotes",
  );
  await page
    .getByRole("button", { name: "Home insurance", exact: true })
    .click();
  await expect(
    page
      .getByRole("link", {
        name: "Compare Home Insurance Options",
        exact: true,
      })
      .first(),
  ).toHaveAttribute(
    "href",
    "https://www.homeratessaver.com/questionnaire/are-you-a-homeowner",
  );
  await page
    .getByText("Does QuoteRatePilot sell insurance?", { exact: true })
    .click();
  await expect(
    page.getByText("No. We provide educational resources", { exact: false }),
  ).toBeVisible();
});
test("calculators and comparison work with real inputs", async ({ page }) => {
  await page.goto("/tools/premium-increase-calculator/");
  await page
    .getByLabel("Previous policy premium ($)", { exact: true })
    .fill("600");
  await page
    .getByLabel("Current policy premium ($)", { exact: true })
    .fill("720");
  await page.getByLabel("Policy duration (months)", { exact: true }).fill("6");
  await page.getByRole("button", { name: "Calculate results" }).click();
  await expect(page.getByText("20.00%", { exact: true })).toBeVisible();
  await expect(page.getByText("$240.00", { exact: true })).toBeVisible();
  await page.goto("/tools/quote-comparison/");
  for (const [i, field] of (await page.locator("fieldset").all()).entries()) {
    await field.getByLabel("Provider name").fill(`Provider ${i + 1}`);
    await field.getByLabel("Policy premium ($)").fill("600");
    await field.getByLabel("Deductible ($)").fill("500");
    await field.getByLabel("Coverage limits and notes").fill("100/300/100");
  }
  await page.getByRole("button", { name: "Compare my quotes" }).click();
  await expect(
    page.getByText("$50.00/month · $600.00/year").first(),
  ).toBeVisible();
});
for (const width of [375, 390, 768, 1024, 1440, 1920])
  test(`responsive layout and screenshots at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      "/",
      "/auto-insurance/kansas/wichita/",
      "/auto-insurance/vehicles/toyota/camry/",
      "/tools/deductible-calculator/",
    ]) {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(path);
      await expect(page.locator("h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      expect(errors).toEqual([]);
      await page
        .locator("img")
        .evaluateAll((images) =>
          images.forEach(
            (image) => ((image as HTMLImageElement).loading = "eager"),
          ),
        );
      await page.evaluate(() =>
        Promise.all(
          [...document.images].map((image) =>
            image.decode().catch(() => undefined),
          ),
        ),
      );
      expect(
        await page
          .locator("img")
          .evaluateAll((images) =>
            images.every(
              (image) =>
                (image as HTMLImageElement).complete &&
                (image as HTMLImageElement).naturalWidth > 0,
            ),
          ),
      ).toBe(true);
      if (width === 375 || width === 1440)
        await page.screenshot({
          path: `test-results/screenshots/${width}-${path.replaceAll("/", "_") || "home"}.png`,
          fullPage: true,
        });
    }
    if (width < 1024) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      await expect(
        page.getByRole("navigation", { name: "Main navigation" }),
      ).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(
        page.getByRole("button", { name: "Open navigation" }),
      ).toBeFocused();
    }
  });
test("unknown pages return 404 and health is noindex", async ({ request }) => {
  expect((await request.get("/api/health", { maxRedirects: 0 })).status()).toBe(
    200,
  );
  expect(
    (await request.get("/opengraph-image", { maxRedirects: 0 })).status(),
  ).toBe(200);
  expect((await request.get("/not-a-real-page/")).status()).toBe(404);
  const health = await request.get("/api/health/");
  expect(health.status()).toBe(200);
  expect(health.headers()["x-robots-tag"]).toContain("noindex");
  expect(await health.json()).toEqual({
    status: "ok",
    service: "QuoteRatePilot",
  });
});
test("deductible, annual payment and bundle tools calculate correctly", async ({
  page,
}) => {
  await page.goto("/tools/deductible-calculator/");
  await page
    .getByLabel("Covered claim amount ($)", { exact: true })
    .fill("400");
  await page.getByLabel("Deductible ($)", { exact: true }).fill("500");
  await page.getByRole("button", { name: "Calculate results" }).click();
  await expect(page.getByText("$0.00", { exact: true })).toBeVisible();
  await page.goto("/tools/monthly-vs-annual-calculator/");
  await page.getByLabel("Monthly payment ($)", { exact: true }).fill("100");
  await page
    .getByLabel("Number of payments in one year", { exact: true })
    .fill("12");
  await page.getByLabel("Fee per payment ($)", { exact: true }).fill("3");
  await page
    .getByLabel("Annual payment option ($)", { exact: true })
    .fill("1150");
  await page.getByRole("button", { name: "Calculate results" }).click();
  await expect(page.getByText("$86.00", { exact: true })).toBeVisible();
  await page.goto("/tools/bundle-calculator/");
  await page
    .getByLabel("Separate annual auto premium ($)", { exact: true })
    .fill("1500");
  await page
    .getByLabel("Separate annual home premium ($)", { exact: true })
    .fill("1800");
  await page
    .getByLabel("Combined annual bundle premium ($)", { exact: true })
    .fill("3000");
  await page.getByRole("button", { name: "Calculate results" }).click();
  await expect(page.getByText("$300.00", { exact: true })).toBeVisible();
});
test("provider links are disclosed and analytics starts off", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0);
  for (const path of [
    "/auto-insurance/",
    "/auto-insurance/vehicles/toyota/camry/",
    "/guides/car-insurance-renewal/",
    "/home-insurance/",
  ]) {
    await page.goto(path);
    const link = page.locator('a[rel="sponsored nofollow noopener"]').first();
    await expect(link).toBeVisible();
    await expect(
      page.getByText("an independent provider.", { exact: false }).first(),
    ).toBeVisible();
  }
});
