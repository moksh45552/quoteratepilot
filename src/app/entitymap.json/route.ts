import { published } from "@/data/content";
import { site, absolute } from "@/config/site";
export const dynamic = "force-static";
export function GET() {
  return Response.json({
    name: site.name,
    url: absolute("/"),
    role: "Independent insurance education and referrals",
    pages: published.map((p) => ({
      url: absolute(p.path),
      title: p.title,
      type: p.kind,
    })),
  });
}
