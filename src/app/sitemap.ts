import type { MetadataRoute } from "next";
import { published } from "@/data/content";
import { absolute, site } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...published.map((p) => p.path)].map((path) => ({
    url: absolute(path),
    lastModified: site.date,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
    images: [absolute("/illustrations/protected-home.svg")],
  }));
}
