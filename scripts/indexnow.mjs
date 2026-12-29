import { readFileSync } from "node:fs";
const site = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://quoteratepilots.onrender.com"
).replace(/\/$/, "");
const audit = JSON.parse(readFileSync("reports/site-audit.json", "utf8"));
const urlList = audit.pages.map((page) => page.canonical);
if (urlList.some((url) => !url.startsWith(site + "/")))
  throw Error("Audit URLs do not match the configured site.");
if (!process.argv.includes("--submit")) {
  console.log(
    `Dry run: ${urlList.length} published URLs for ${site}. Set INDEXNOW_KEY and pass --submit after authorized launch.`,
  );
  process.exit(0);
}
const key = process.env.INDEXNOW_KEY || "";
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key))
  throw Error("Configure a valid INDEXNOW_KEY first.");
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    host: new URL(site).hostname,
    key,
    keyLocation: site + "/indexnow-key.txt",
    urlList,
  }),
});
console.log(
  `IndexNow returned HTTP ${response.status}; submission is not a ranking or indexing guarantee.`,
);
if (!response.ok) process.exitCode = 1;
