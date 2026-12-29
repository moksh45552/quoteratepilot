import { published } from "@/data/content";
import { absolute } from "@/config/site";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    `# QuoteRatePilot\n\n> Independent insurance information and referral website. Not an insurer or licensed agency. Calculators are illustrative, not quotes.\n\n${published.map((p) => `- [${p.title}](${absolute(p.path)}): ${p.description}`).join("\n")}`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
