import { writeFileSync, readFileSync } from "node:fs";
import { pages, sources } from "../src/data/content";
const mdxWords = readFileSync(
  "content/guides/comparing-quotes.mdx",
  "utf8",
).split(/\s+/).length;
const lines = pages.map(
  (p) =>
    `| ${p.path} | ${p.kind} | ${p.status} | ${p.sections.reduce((n, s) => n + s.body.split(/\s+/).length, 0) + (p.path === "/guides/compare-car-insurance-quotes/" ? mdxWords : 0)} | ${p.offer} |`,
);
writeFileSync(
  "CONTENT-INVENTORY.md",
  `# Content inventory\n\nThe homepage plus ${pages.filter((p) => p.status === "published").length} registry pages are published. Approximate editorial word counts below exclude shared table, FAQ, source, navigation and CTA copy. This makes short editorial pieces visible without inflating counts with repeated layout text. The unregistered publishing-example.mdx file is a draft example only.\n\n| Path | Type | Status | Editorial words | Offer |\n| --- | --- | --- | ---: | --- |\n${lines.join("\n")}\n\n## Source records\n\n${Object.values(
    sources,
  )
    .map(
      (s) =>
        `- ${s.publisher}: [${s.title}](${s.url}) — ${s.region}. Research checked ${s.reviewed}.`,
    )
    .join("\n")}\n`,
);
