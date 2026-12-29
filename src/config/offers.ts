export type OfferKey = "auto" | "vehicle" | "renewal" | "home";
export type Offer = {
  name: string;
  url: string;
  active: boolean;
  supportedStates: string[] | "all";
  propertyTypes: string[];
  trafficAllowed: boolean;
};
export const offers: Record<OfferKey, Offer> = {
  auto: {
    name: "GoCarQuotes",
    url: process.env.NEXT_PUBLIC_GOCARQUOTES_URL || "https://gocarquotes.com/",
    active: true,
    supportedStates: "all",
    propertyTypes: [],
    trafficAllowed: true,
  },
  vehicle: {
    name: "AutoQuoteGuide",
    url:
      process.env.NEXT_PUBLIC_AUTOQUOTEGUIDE_URL ||
      "https://www.autoquoteguide.com/quote/vehicle-make",
    active: true,
    supportedStates: "all",
    propertyTypes: [],
    trafficAllowed: true,
  },
  renewal: {
    name: "AutoQuoteCompass",
    url:
      process.env.NEXT_PUBLIC_AUTOQUOTECOMPASS_URL ||
      "https://www.autoquotecompass.com",
    active: true,
    supportedStates: "all",
    propertyTypes: [],
    trafficAllowed: true,
  },
  home: {
    name: "HomeRatesSaver",
    url:
      process.env.NEXT_PUBLIC_HOMERATESSAVER_URL ||
      "https://www.homeratessaver.com/questionnaire/are-you-a-homeowner",
    active: true,
    supportedStates: "all",
    propertyTypes: ["homeowner"],
    trafficAllowed: true,
  },
};
const allowed = [
  "gocarquotes.com",
  "www.autoquoteguide.com",
  "www.autoquotecompass.com",
  "www.homeratessaver.com",
];
export function destination(
  key: OfferKey,
  state?: string,
  propertyType?: string,
) {
  const o = offers[key];
  const requestedProperty =
    propertyType || (key === "home" ? "homeowner" : undefined);
  try {
    const u = new URL(o.url);
    if (
      u.protocol !== "https:" ||
      !allowed.includes(u.hostname) ||
      u.username ||
      u.password ||
      !o.active ||
      !o.trafficAllowed ||
      (o.supportedStates !== "all" &&
        (!state ||
          !o.supportedStates.some(
            (s) => s.toLowerCase() === state.toLowerCase(),
          ))) ||
      (o.propertyTypes.length > 0 &&
        (!requestedProperty || !o.propertyTypes.includes(requestedProperty)))
    )
      return null;
    return o.url;
  } catch {
    return null;
  }
}
