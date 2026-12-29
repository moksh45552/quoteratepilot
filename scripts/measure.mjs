import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("reports", { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
const accessibility = [];
for (const path of [
  "/",
  "/auto-insurance/kansas/wichita/",
  "/auto-insurance/vehicles/toyota/camry/",
  "/tools/deductible-calculator/",
]) {
  await page.goto("http://127.0.0.1:10000" + path);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  accessibility.push({ path, violations: results.violations });
}
await browser.close();
writeFileSync(
  "reports/accessibility.json",
  JSON.stringify(accessibility, null, 2),
);
console.log(
  "Accessibility violations:",
  accessibility.map((x) => ({
    path: x.path,
    count: x.violations.length,
    issues: x.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.map((n) => n.target),
    })),
  })),
);
const chrome = await chromeLauncher.launch({
  chromePath: chromium.executablePath(),
  chromeFlags: ["--headless", "--no-sandbox"],
});
try {
  const result = await lighthouse("http://127.0.0.1:10000/", {
    port: chrome.port,
    output: "html",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    formFactor: "mobile",
    screenEmulation: {
      mobile: true,
      width: 390,
      height: 844,
      deviceScaleFactor: 1,
      disabled: false,
    },
  });
  writeFileSync("reports/lighthouse-mobile.html", result.report);
  const categories = Object.fromEntries(
    Object.entries(result.lhr.categories).map(([name, c]) => [
      name,
      Math.round(c.score * 100),
    ]),
  );
  const metrics = {
    lcp: result.lhr.audits["largest-contentful-paint"].numericValue,
    cls: result.lhr.audits["cumulative-layout-shift"].numericValue,
    tbt: result.lhr.audits["total-blocking-time"].numericValue,
  };
  writeFileSync(
    "reports/lighthouse-summary.json",
    JSON.stringify(
      {
        categories,
        metrics,
        environment: result.lhr.environment,
        fetchTime: result.lhr.fetchTime,
      },
      null,
      2,
    ),
  );
  console.log({ categories, metrics });
} finally {
  await chrome.kill();
}
