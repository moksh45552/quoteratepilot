import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "QuoteRatePilot",
    short_name: "QuoteRatePilot",
    description: "Independent insurance information and comparison tools",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#087A43",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
