import { published } from "@/data/content";
import { absolute, site } from "@/config/site";
const xml = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export const dynamic = "force-static";
export function GET() {
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${xml(site.name)}</title><link>${absolute("/")}</link><description>Independent insurance guides</description>${published
      .filter((p) => p.kind === "guide")
      .map(
        (p) =>
          `<item><title>${xml(p.title)}</title><link>${absolute(p.path)}</link><guid>${absolute(p.path)}</guid><description>${xml(p.description)}</description><pubDate>${new Date(site.date).toUTCString()}</pubDate></item>`,
      )
      .join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml" } },
  );
}
