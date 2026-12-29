export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "QuoteRatePilot",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://quoteratepilots.onrender.com"
  ).replace(/\/$/, ""),
  date: "2026-12-29",
  contact: process.env.CONTACT_EMAIL || "",
};
export const absolute = (path = "/") => `${site.url}${path}`;
