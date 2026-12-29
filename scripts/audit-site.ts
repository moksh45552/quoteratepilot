import { mkdirSync, writeFileSync } from "node:fs";
import { published } from "../src/data/content";
import { absolute } from "../src/config/site";
const base = process.env.AUDIT_URL || "http://127.0.0.1:10000";
const paths = ["/", ...published.map((p) => p.path)];
const known = new Set(paths);
const errors: string[] = [];
const titles = new Set<string>();
const descriptions = new Set<string>();
const results: unknown[] = [];
let linkCount = 0;
let schemaCount = 0;
for (const path of paths) {
  const res = await fetch(base + path);
  const html = await res.text();
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]*)"/,
  )?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (res.status !== 200) errors.push(`${path}: HTTP ${res.status}`);
  if (!title || titles.has(title))
    errors.push(`${path}: missing or duplicate title`);
  if (!description || descriptions.has(description))
    errors.push(`${path}: missing or duplicate description`);
  if (canonical !== absolute(path))
    errors.push(`${path}: incorrect canonical ${canonical}`);
  const ogImage = html.match(
    /<meta property="og:image" content="([^"]*)"/,
  )?.[1];
  const twitterImage = html.match(
    /<meta name="twitter:image" content="([^"]*)"/,
  )?.[1];
  if (
    ogImage !== absolute("/opengraph-image") ||
    twitterImage !== absolute("/opengraph-image")
  )
    errors.push(`${path}: missing or incorrect social image URL`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html))
    errors.push(`${path}: accidental noindex`);
  if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1)
    errors.push(`${path}: expected one h1`);
  if (title) titles.add(title);
  if (description) descriptions.add(description);
  const ids = new Set<string>();
  for (const match of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )) {
    schemaCount++;
    try {
      const data = JSON.parse(match[1]);
      if (data["@context"] !== "https://schema.org")
        errors.push(`${path}: missing schema context`);
      for (const entity of data["@graph"] || [data]) {
        if (!entity["@type"]) errors.push(`${path}: missing schema type`);
        if (entity["@id"]) {
          if (ids.has(entity["@id"])) errors.push(`${path}: duplicate entity`);
          ids.add(entity["@id"]);
        }
      }
    } catch {
      errors.push(`${path}: invalid JSON-LD`);
    }
  }
  for (const match of html.matchAll(/href="(\/[^"#?]*)[^"]*"/g)) {
    const href = match[1];
    if (href.startsWith("/_next/") || /\.[a-z0-9]+$/i.test(href)) continue;
    linkCount++;
    if (!known.has(href)) errors.push(`${path}: unknown internal link ${href}`);
  }
  for (const match of html.matchAll(/<img\b([^>]+)>/g)) {
    if (!/\balt="/.test(match[1])) errors.push(`${path}: image without alt`);
  }
  results.push({ path, status: res.status, title, canonical });
}
const sitemap = await (await fetch(base + "/sitemap.xml")).text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (
  urls.length !== paths.length ||
  urls.some((u) => !u.startsWith(absolute("/")))
)
  errors.push("Sitemap URL mismatch");
for (const path of paths)
  if (!urls.includes(absolute(path)))
    errors.push(`Missing sitemap entry ${path}`);
for (const path of [
  "/robots.txt",
  "/rss.xml",
  "/llms.txt",
  "/entitymap.json",
  "/manifest.webmanifest",
  "/opengraph-image",
  "/icon.svg",
  "/illustrations/protected-home.svg",
  "/illustrations/vehicle.svg",
])
  if ((await fetch(base + path)).status !== 200)
    errors.push(`Resource unavailable ${path}`);
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/site-audit.json",
  JSON.stringify(
    {
      pages: results,
      linkCount,
      schemaCount,
      sitemapUrls: urls.length,
      errors,
    },
    null,
    2,
  ),
);
console.log(
  `${paths.length} pages, ${linkCount} internal links, ${schemaCount} JSON-LD blocks, ${urls.length} sitemap entries. ${errors.length} errors.`,
);
if (errors.length) {
  console.error([...new Set(errors)].join("\n"));
  process.exitCode = 1;
}
