import type { MetadataRoute } from "next";
import { absolute } from "@/config/site";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      "*",
      "Googlebot",
      "Bingbot",
      "GPTBot",
      "OAI-SearchBot",
      "ClaudeBot",
      "PerplexityBot",
      "Google-Extended",
      "Applebot",
    ].map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: absolute("/sitemap.xml"),
  };
}
