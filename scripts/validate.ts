import { published, sources } from "../src/data/content";
import { site, absolute } from "../src/config/site";
import { destination, offers, type OfferKey } from "../src/config/offers";
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
const errors: string[] = [];
const warnings: string[] = [];
for (const field of ["title", "description", "path"] as const) {
  const values = published.map((p) => p[field]);
  if (new Set(values).size !== values.length) errors.push(`Duplicate ${field}`);
}
for (const p of published) {
  if (!p.title || !p.description || !p.path.endsWith("/"))
    errors.push(`Missing metadata or slash: ${p.path}`);
  if (!absolute(p.path).startsWith(site.url + "/"))
    errors.push(`Invalid canonical: ${p.path}`);
  if (p.kind !== "policy" && p.path !== "/sitemap/" && !p.sources.length)
    errors.push(`Missing sources: ${p.path}`);
  for (const ref of p.sources)
    if (!sources[ref]) errors.push(`Unknown source ${ref}`);
  if (
    ["guide", "city", "vehicle"].includes(p.kind) &&
    p.sections.reduce(
      (n, s) => n + s.body.split(/\s+/).length,
      p.path === "/guides/compare-car-insurance-quotes/"
        ? readFileSync("content/guides/comparing-quotes.mdx", "utf8").split(
            /\s+/,
          ).length
        : 0,
    ) < 2500
  )
    warnings.push(
      `Concise guide; further editorial depth recommended: ${p.path}`,
    );
}
for (const [key, s] of Object.entries(sources)) {
  try {
    if (new URL(s.url).protocol !== "https:")
      errors.push(`Insecure source ${key}`);
  } catch {
    errors.push(`Invalid source URL ${key}`);
  }
  if (
    !s.fact ||
    !s.publisher ||
    !s.region ||
    !/^\d{4}-\d{2}-\d{2}$/.test(s.reviewed)
  )
    errors.push(`Incomplete source ${key}`);
}
for (let i = 0; i < published.length; i++)
  for (let j = i + 1; j < published.length; j++) {
    const a = published[i],
      b = published[j];
    if (!["city", "vehicle", "guide"].includes(a.kind) || a.kind !== b.kind)
      continue;
    const text = (p: typeof a) => new Set(p.sections.map((s) => s.body));
    const x = text(a),
      y = text(b);
    const overlap =
      [...x].filter((s) => y.has(s)).length / Math.max(x.size, y.size);
    if (overlap > 0.8)
      warnings.push(`High content overlap: ${a.path} and ${b.path}`);
  }
for (const key of Object.keys(offers) as OfferKey[])
  if (!destination(key)) errors.push(`Invalid offer: ${key}`);
console.log(
  `${published.length + 1} published pages validated. ${errors.length} errors. ${warnings.length} editorial depth warnings.`,
);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
}
mkdirSync("reports", { recursive: true });
writeFileSync(
  "reports/content-validation.json",
  JSON.stringify(
    { published: published.length + 1, errors, warnings },
    null,
    2,
  ),
);
