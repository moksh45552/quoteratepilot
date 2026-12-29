import { chromium } from "@playwright/test";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 375, height: 900 } });
await page.goto("http://127.0.0.1:10000/");
console.log(
  await page.evaluate(() =>
    [...document.querySelectorAll("body *")]
      .map((e) => ({
        tag: e.tagName,
        class: e.className,
        left: e.getBoundingClientRect().left,
        right: e.getBoundingClientRect().right,
      }))
      .filter((e) => e.right > window.innerWidth + 1 || e.left < -1),
  ),
);
await page.screenshot({ path: "reports/home-mobile.png", fullPage: true });
await browser.close();
