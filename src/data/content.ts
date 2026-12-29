import { site } from "@/config/site";
import type { OfferKey } from "@/config/offers";
import { enrich } from "./editorial";
export type Section = { heading: string; body: string };
export type Source = {
  title: string;
  url: string;
  publisher: string;
  reviewed: string;
  fact: string;
  region: string;
};
export type Page = {
  path: string;
  title: string;
  description: string;
  kind: "hub" | "city" | "state" | "vehicle" | "guide" | "tool" | "policy";
  offer: OfferKey;
  sections: Section[];
  sources: string[];
  status: "published" | "draft";
  tool?: string;
  state?: string;
};
const source = (
  title: string,
  url: string,
  publisher: string,
  fact: string,
  region = "United States",
): Source => ({ title, url, publisher, fact, region, reviewed: site.date });
export const sources: Record<string, Source> = {
  colorado: source(
    "Colorado motorist insurance requirements",
    "https://dmv.colorado.gov/colorado-motorist-insurance-identification-database-miidb",
    "Colorado Division of Motor Vehicles",
    "Minimum liability limits are 25/50/15.",
    "Colorado",
  ),
  texas: source(
    "Auto insurance guide",
    "https://www.tdi.texas.gov/pubs/consumer/cb020.html",
    "Texas Department of Insurance",
    "Texas liability minimums are 30/60/25; PIP and uninsured motorist rejection rules apply.",
    "Texas",
  ),
  kansas: source(
    "Auto Insurance Shopper’s Guide",
    "https://www.insurance.kansas.gov/home/showpublisheddocument/326/638883679873330000",
    "Kansas Department of Insurance",
    "Liability minimums are 25/50/25, with PIP and uninsured/underinsured injury requirements.",
    "Kansas",
  ),
  illinois: source(
    "Auto Insurance Shopping Guide",
    "https://idoi.illinois.gov/consumers/consumerinsurance/auto-insurance-shopping-guide.html",
    "Illinois Department of Insurance",
    "Liability and uninsured bodily injury coverages are required.",
    "Illinois",
  ),
  oklahoma: source(
    "Auto insurance FAQs",
    "https://www.oid.ok.gov/faqs/",
    "Oklahoma Insurance Department",
    "Minimum liability coverage is 25/50/25.",
    "Oklahoma",
  ),
  home: source(
    "Home insurance shopping guide",
    "https://www.tdi.texas.gov/consumer/home-insurance-shopping-guide.html",
    "Texas Department of Insurance",
    "Compare dwelling coverage, deductibles and excluded perils.",
    "Texas",
  ),
  safety: source(
    "Vehicle safety resources",
    "https://www.nhtsa.gov/vehicle-safety-resources",
    "National Highway Traffic Safety Administration",
    "Safety and recall information must be checked for the specific vehicle.",
  ),
  auto: source(
    "Auto insurance guide",
    "https://www.tdi.texas.gov/pubs/consumer/cb020.html",
    "Texas Department of Insurance",
    "Premiums reflect vehicle, use, driving history and location; coverages serve different purposes.",
    "Texas",
  ),
  research: source(
    "How does insurance work?",
    "https://content.naic.org/consumer/how-does-insurance-work",
    "National Association of Insurance Commissioners",
    "Consumer education supports coverage comparison.",
  ),
  nationalHome: source(
    "Consumer homeowners insurance",
    "https://content.naic.org/consumer/homeowners-insurance.htm",
    "National Association of Insurance Commissioners",
    "Replacement cost and actual cash value differ; standard policies require additional flood protection.",
  ),
  iihs: source(
    "Find vehicle ratings",
    "https://www.iihs.org/ratings",
    "Insurance Institute for Highway Safety",
    "Ratings should be checked by make, model and variant.",
  ),
  toyota: source(
    "Toyota Camry model information",
    "https://www.toyota.com/camry/",
    "Toyota",
    "Current Camry features and powertrain details vary by model year and configuration.",
  ),
  honda: source(
    "Honda Civic Sedan model information",
    "https://automobiles.honda.com/civic-sedan",
    "Honda",
    "Civic Sedan powertrain and equipment choices vary by configuration.",
  ),
  ford: source(
    "Ford F-150 model information",
    "https://www.ford.com/trucks/f150/",
    "Ford",
    "F-150 configurations include different equipment, towing and powertrain choices.",
  ),
};
export const toolNames: Record<string, string> = {
  "premium-increase-calculator": "Premium Increase Calculator",
  "monthly-vs-annual-calculator": "Monthly vs. Annual Premium Calculator",
  "deductible-calculator": "Insurance Deductible Calculator",
  "quote-comparison": "Quote Comparison Worksheet",
  "bundle-calculator": "Home and Auto Bundle Calculator",
};
const core: Section[] = [
  {
    heading: "Compare coverage before comparing prices",
    body: "Start with the declarations page of your current policy. Ask every provider to quote the same limits, covered drivers, deductibles and effective date. A lower premium can reflect less protection. Check exclusions, optional benefits and payment fees before making a decision.",
  },
  {
    heading: "What affects your premium?",
    body: "Insurers evaluate information about the driver, the vehicle and how it is used. Keep mileage, garaging location and household driver details consistent between applications. Ask which discounts were included and whether they require a device, another policy or a particular payment method.",
  },
  {
    heading: "Liability and full coverage",
    body: "Liability addresses covered damage or injury you cause to others. Collision and comprehensive address different types of damage to your own vehicle, subject to policy terms. “Full coverage” is informal shorthand, not a standardized policy. Ask for a written list of coverages and limits.",
  },
  {
    heading: "Your comparison checklist",
    body: "Confirm the insurer’s identity, policy period, liability limits, deductibles, exclusions, fees and cancellation terms. Keep written quotes. Ask when coverage begins and whether a quoted premium can change after underwriting. Do not cancel an existing policy before replacement coverage is confirmed.",
  },
];
export const pages: Page[] = [];
function add(
  path: string,
  title: string,
  description: string,
  kind: Page["kind"],
  offer: OfferKey = "auto",
  sections: Section[] = core,
  refs = ["auto"],
  extra: Partial<Page> = {},
) {
  pages.push({
    path,
    title,
    description,
    kind,
    offer,
    sections,
    sources: refs,
    status: "published",
    ...extra,
  });
}
add(
  "/auto-insurance/",
  "Compare Car Insurance Quotes",
  "Understand auto coverage, compare consistent policy details and explore independent quote providers.",
  "hub",
);
add(
  "/home-insurance/",
  "Compare Home Insurance Options",
  "Review dwelling protection, deductibles and exclusions before requesting homeowners insurance quotes.",
  "hub",
  "home",
  [
    {
      heading: "Build a quote around your home",
      body: "Gather your home’s construction details, roof age, occupancy and current declarations page. Compare the cost to rebuild your home rather than treating its market value as the coverage target. Ask the provider how its replacement cost estimate was prepared.",
    },
    {
      heading: "Understand the coverage sections",
      body: "A home quote should clearly identify dwelling, other structures, personal property, liability and loss of use coverage. Ask how property losses are settled and whether roof claims receive replacement cost or a depreciated payment.",
    },
    {
      heading: "Look beyond the headline premium",
      body: "Review separate wind or hail deductibles, exclusions, water damage provisions and optional endorsements. Ask about flood coverage separately. Document the same assumptions for each quote and confirm lender requirements.",
    },
  ],
  ["home"],
);
add(
  "/auto-insurance/by-state/",
  "Car Insurance by State",
  "Find state insurance requirements, practical coverage checklists and completed city guides.",
  "hub",
);
add(
  "/home-insurance/by-state/",
  "Home Insurance by State",
  "Explore homeowners coverage questions and location-specific insurance resources.",
  "hub",
  "home",
  pages[1].sections,
  ["home"],
);
const states = [
  [
    "kansas",
    "Kansas",
    "25/50/25",
    "PIP and uninsured/underinsured bodily injury protection are also required. Review the state guide for benefit details.",
  ],
  [
    "texas",
    "Texas",
    "30/60/25",
    "PIP and uninsured/underinsured motorist coverage are offered with written rejection rules.",
  ],
  [
    "illinois",
    "Illinois",
    "25/50/20",
    "Uninsured motorist bodily injury coverage is also required. Ask how underinsured protection applies at the limits you choose.",
  ],
  [
    "oklahoma",
    "Oklahoma",
    "25/50/25",
    "Ask your provider about uninsured motorist coverage and optional physical damage coverage.",
  ],
] as const;
for (const [slug, name, minimum, note] of states)
  add(
    `/auto-insurance/${slug}/`,
    `${name} Car Insurance: Coverage and Quote Guide`,
    `Compare ${name} auto coverage with a clear explanation of minimum liability limits and policy choices.`,
    "state",
    "auto",
    [
      {
        heading: `${name} minimum coverage`,
        body: `The state’s published minimum liability limits are ${minimum}: bodily injury per person, bodily injury per accident and property damage per accident, in thousands of dollars. ${note} Minimum limits may leave you personally exposed when a loss exceeds coverage.`,
      },
      ...core,
    ],
    [slug],
    { state: slug },
  );
add(
  "/auto-insurance/colorado/",
  "Colorado Car Insurance Comparison Guide",
  "Prepare consistent Colorado auto quotes and find the state regulator’s coverage guidance.",
  "state",
  "auto",
  [
    {
      heading: "Colorado minimum liability coverage",
      body: "Colorado’s DMV lists minimum liability limits of $25,000 for injury or death to one person, $50,000 for injury or death to all people in an accident, and $15,000 for property damage in an accident. These limits are commonly expressed as 25/50/15. Ask a licensed provider about other coverage options and whether higher limits fit your needs.",
    },
    ...core,
  ],
  ["colorado", "auto"],
  { state: "colorado" },
);
const cities = [
  [
    "kansas",
    "wichita",
    "Wichita, KS",
    "If your vehicle is parked outdoors, ask how comprehensive coverage handles hail and other non-collision losses. Compare the deductible with the cash you could realistically contribute to a repair.",
  ],
  [
    "texas",
    "brownsville",
    "Brownsville, TX",
    "If you plan to drive into Mexico, ask about a separate policy that meets Mexican requirements. Do not assume a US auto policy provides the protection needed across the border.",
  ],
  [
    "texas",
    "laredo",
    "Laredo, TX",
    "For cross-border trips, confirm territory restrictions before traveling. Record business use and commuting accurately, and ask whether a separate Mexican liability policy is needed.",
  ],
  [
    "colorado",
    "fort-collins",
    "Fort Collins, CO",
    "Discuss snow-related collisions, glass damage and outdoor parking with your provider. Confirm that rental reimbursement is included if you would need transportation while a covered vehicle is repaired.",
  ],
  [
    "illinois",
    "peoria",
    "Peoria, IL",
    "Ask how your policy handles ice-related collisions and damage while parked. If your driving changes seasonally, provide a realistic annual mileage estimate instead of guessing a lower figure.",
  ],
  [
    "oklahoma",
    "tulsa",
    "Tulsa, OK",
    "Ask about comprehensive protection for hail and wind damage, and compare the deductible separately from collision. Liability coverage alone does not repair your own vehicle.",
  ],
] as const;
for (const [state, slug, name, local] of cities) {
  const parent = pages.find((p) => p.path === `/auto-insurance/${state}/`)!;
  add(
    `/auto-insurance/${state}/${slug}/`,
    `Car Insurance in ${name}: Compare Coverage and Quotes`,
    `A practical ${name} auto insurance guide covering policy choices, local comparison questions and quote preparation.`,
    "city",
    "auto",
    [
      {
        heading: `Comparing auto insurance in ${name}`,
        body: `Use the same coverage assumptions when requesting quotes in ${name}. There is no single price that applies to every resident. Your garaging address, driving record, vehicle and selected coverage all matter. This guide provides questions to ask rather than an unsupported local average.`,
      },
      { heading: "Local driving and weather questions", body: local },
      parent.sections[0],
      ...core,
    ],
    parent.sources,
    { state },
  );
}
for (const [state, city, name, body] of [
  [
    "texas",
    "spring",
    "Spring, TX",
    "Ask whether flood protection requires a separate policy, and inspect wind and hail deductibles. Verify the property’s actual address and county rather than relying only on a city label.",
  ],
  [
    "colorado",
    "colorado-springs",
    "Colorado Springs, CO",
    "Ask providers to explain roof settlement, hail deductibles and any wildfire-related eligibility questions for the specific property. Do not assume neighboring homes have identical underwriting terms.",
  ],
]) {
  if (!pages.some((p) => p.path === `/home-insurance/${state}/`))
    add(
      `/home-insurance/${state}/`,
      `${state === "texas" ? "Texas" : "Colorado"} Home Insurance Guide`,
      `Compare home coverage and prepare questions for properties in ${state === "texas" ? "Texas" : "Colorado"}.`,
      "state",
      "home",
      pages[1].sections,
      ["home"],
      { state },
    );
  add(
    `/home-insurance/${state}/${city}/`,
    `Home Insurance in ${name}: Coverage Comparison`,
    `Review ${name} homeowners quote details, property-specific questions and deductible choices.`,
    "city",
    "home",
    [
      { heading: `Home coverage questions in ${name}`, body },
      ...pages[1].sections,
    ],
    ["home"],
    { state },
  );
}
add(
  "/auto-insurance/vehicles/",
  "Car Insurance by Vehicle",
  "Find vehicle insurance guides and compare coverage for your exact model year and trim.",
  "hub",
  "vehicle",
  undefined,
  ["safety", "auto"],
);
for (const [make, model, label] of [
  ["toyota", "camry", "Toyota Camry"],
  ["honda", "civic", "Honda Civic"],
  ["ford", "f150", "Ford F-150"],
  ["chevrolet", "silverado", "Chevrolet Silverado"],
  ["nissan", "altima", "Nissan Altima"],
]) {
  add(
    `/auto-insurance/vehicles/${make}/`,
    `${label.split(" ")[0]} Insurance Guides`,
    `Explore ${label.split(" ")[0]} vehicle coverage, model-year considerations and quote preparation.`,
    "hub",
    "vehicle",
    undefined,
    ["safety", "auto"],
  );
  add(
    `/auto-insurance/vehicles/${make}/${model}/`,
    `${label} Insurance Cost and Coverage Guide`,
    `Compare ${label} insurance using your model year, trim, financing terms and coverage needs.`,
    "vehicle",
    "vehicle",
    [
      {
        heading: `What does ${label} insurance cost?`,
        body: `An accurate price requires a quote for your exact ${label}, driver profile and coverage selections. This page does not publish an invented model average. Use the comparison worksheet to normalize real quotes and check their coverage differences.`,
      },
      {
        heading: "Model year, trim and repairs",
        body: `Use the VIN and exact trim when requesting ${label} quotes. Ask whether glass, sensors and calibration work are covered after a loss, and whether repair provisions specify original or alternative parts. A new and used vehicle can require different decisions even when they share a model name.`,
      },
      {
        heading: "Safety features and recalls",
        body: "Check NHTSA resources for the specific model year and VIN. Ratings and recall applicability vary. Do not assume one rating applies to every version or that a safety feature automatically creates an insurance discount.",
      },
      {
        heading: "Financed, leased and owned vehicles",
        body: "Review the lender or lease agreement for required coverages and deductible limits. Ask about gap coverage separately. For an older vehicle owned outright, compare the potential physical damage benefit with the premium and deductible before removing protection.",
      },
      ...core,
    ],
    ["safety", "auto"],
  );
}
add(
  "/tools/",
  "Free Insurance Comparison Tools",
  "Use five private, browser-based tools to understand policy costs and compare your own insurance quotes.",
  "hub",
);
for (const [slug, name] of Object.entries(toolNames))
  add(
    `/tools/${slug}/`,
    name,
    `Use the free ${name.toLowerCase()} with your own figures. See transparent calculations without submitting personal details.`,
    "tool",
    slug === "premium-increase-calculator"
      ? "renewal"
      : slug === "bundle-calculator"
        ? "home"
        : "auto",
    [
      {
        heading: "How to use this tool",
        body: "Enter figures from your own policy or written quote. Results are arithmetic illustrations, not personalized insurance quotes or coverage recommendations. Inputs remain in this browser tab and are not sent to analytics.",
      },
    ],
    ["auto"],
    { tool: slug },
  );
add(
  "/guides/",
  "Insurance Guides and Resources",
  "Learn how to compare policies, prepare for renewal and make informed coverage decisions.",
  "hub",
);
const guides = [
  [
    "switch-car-insurance",
    "How to Switch Car Insurance",
    "renewal",
    "Confirm replacement coverage before canceling",
    "Get the new policy’s effective date and proof of coverage in writing. Then request cancellation of the old policy, keeping records of both confirmations. Ask about any refund or cancellation fee and notify your lender when applicable.",
  ],
  [
    "lower-car-insurance-premiums",
    "Ways to Review Your Car Insurance Premium",
    "renewal",
    "Look for changes you can verify",
    "Ask about eligible discounts, accurate mileage and payment options. Compare the same protection across quotes. A larger deductible may lower a premium but increases the amount you must be ready to pay on a covered loss.",
  ],
  [
    "compare-car-insurance-quotes",
    "How to Compare Car Insurance Quotes",
    "auto",
    "Create a consistent comparison",
    "Request the same drivers, vehicle, limits, deductible and effective date from each provider. Normalize policy terms and include installment fees. Review exclusions and service considerations before selecting a policy.",
  ],
  [
    "car-insurance-renewal",
    "Car Insurance Renewal Checklist",
    "renewal",
    "Review the renewal notice before the due date",
    "Compare your current and renewal declarations. Check premium, drivers, mileage, deductibles and limits. Ask which changes explain the price difference. Allow time to arrange replacement coverage if you decide to switch.",
  ],
  [
    "home-insurance-renewal",
    "Home Insurance Renewal Checklist",
    "home",
    "Review the property and coverage assumptions",
    "Check the dwelling limit, roof settlement provisions, separate deductibles and endorsements. Tell your provider about renovations or occupancy changes. Compare quotes using consistent rebuild estimates and confirm any lender requirements.",
  ],
  [
    "liability-insurance",
    "Auto Liability Insurance Explained",
    "auto",
    "Understand what liability protects",
    "Liability coverage addresses covered injury and property damage to others when you are responsible. It does not replace collision or comprehensive coverage for your own car. Ask a licensed provider which limits fit your circumstances.",
  ],
  [
    "full-coverage-insurance",
    "What Does Full Coverage Insurance Mean?",
    "auto",
    "Ask for actual coverages",
    "Full coverage is not a standardized contract. Compare the policy’s liability limits, collision and comprehensive deductibles, medical protection and uninsured motorist terms individually.",
  ],
  [
    "new-drivers",
    "Car Insurance for New Drivers",
    "renewal",
    "Prepare household and driving details",
    "List drivers accurately and ask how a new driver changes coverage. Compare driver training discounts and any restrictions. Do not omit household drivers to obtain a lower quote.",
  ],
  [
    "first-time-homeowners",
    "Insurance for First-Time Homeowners",
    "home",
    "Prepare before closing",
    "Coordinate coverage start dates with your closing and lender. Ask how the rebuild estimate was calculated, what losses are excluded and whether separate flood protection is appropriate.",
  ],
  [
    "home-insurance-coverage",
    "Home Insurance Coverage Explained",
    "home",
    "Read each coverage section",
    "Review dwelling, personal property, liability and loss of use limits. Confirm deductibles and how claims are settled. Endorsements and exclusions can change the practical protection even when premiums look similar.",
  ],
] as const;
for (const [slug, title, offer, heading, body] of guides)
  add(
    `/guides/${slug}/`,
    title,
    `${title}: practical steps, coverage questions and a clear checklist for comparing insurance options.`,
    "guide",
    offer,
    [{ heading, body }, ...(offer === "home" ? pages[1].sections : core)],
    offer === "home" ? ["home"] : ["auto"],
  );
const policies: Record<string, [string, Section[]]> = {
  about: [
    "About QuoteRatePilot",
    [
      {
        heading: "Independent information and referrals",
        body: "QuoteRatePilot is an independent insurance information and referral website. It is not an insurance carrier or a licensed insurance agency. We publish educational resources and link to external quote providers. We do not issue policies, bind coverage or provide personalized rates.",
      },
    ],
  ],
  contact: [
    "Contact and Corrections",
    [
      {
        heading: "Get in touch",
        body: site.contact
          ? `For site feedback or source corrections, email ${site.contact}. Do not send policy numbers, financial details or other sensitive information.`
          : "A public support email has not yet been configured. This site cannot currently receive contact requests. For policy service or quote questions, contact the provider shown on your policy or quote directly.",
      },
    ],
  ],
  "editorial-policy": [
    "Editorial Policy",
    [
      {
        heading: "Accuracy before promotion",
        body: "We use regulator and government consumer resources, distinguish arithmetic tools from quotes, and avoid invented rates or credentials. Content is attributed to QuoteRatePilot as publisher; no individual licensed review is claimed. Source review dates refer to research, not an insurance guarantee.",
      },
      {
        heading: "Corrections and updates",
        body: "Review source links before publishing changes. Record the material fact, region and review date in the source register. Correct errors in the page and update the review date only when the content has actually been checked.",
      },
    ],
  ],
  "how-we-research": [
    "How We Research",
    [
      {
        heading: "A traceable source process",
        body: "We prioritize insurance departments and government resources. Each source record identifies its publisher, region, fact supported and review date. We do not infer local insurance prices from national averages. Where verification is unavailable, we omit numeric requirements and direct readers to the regulator.",
      },
    ],
  ],
  "advertising-disclosure": [
    "Advertising and Affiliate Disclosure",
    [
      {
        heading: "How referrals work",
        body: "QuoteRatePilot may earn compensation when visitors use commercial links or complete eligible actions on a provider’s website. Compensation may affect placement. We do not compare every insurer. A link does not guarantee eligibility, a quote, savings or a policy. Outbound clicks are not approved lead conversions.",
      },
    ],
  ],
  "privacy-policy": [
    "Privacy Policy",
    [
      {
        heading: "Information on this website",
        body: "Calculators run in your browser and do not transmit their inputs. We do not operate a quote application or contact form. Hosting may process technical request information such as IP addresses and user agents for delivery and security; retention follows the host’s settings.",
      },
      {
        heading: "Optional analytics and external websites",
        body: "Optional Google Analytics is off by default and loads only when a valid ID is configured and you allow analytics. The interface sends page paths and named interactions without calculator inputs; its URLs omit query strings. Your preference is stored in this browser. Declining stops new site events. Quote providers operate under their own privacy terms after you follow a link. Review their practices before submitting information.",
      },
    ],
  ],
  "terms-and-conditions": [
    "Terms and Conditions",
    [
      {
        heading: "Using the site",
        body: "Educational content and illustrative tools are provided for general information. They do not constitute a policy offer or individualized insurance advice. Only the provider’s written contract establishes coverage. Verify requirements with your regulator and a licensed professional. Availability can change.",
      },
    ],
  ],
  accessibility: [
    "Accessibility",
    [
      {
        heading: "Access for everyone",
        body: "We use semantic headings, labeled controls, keyboard-accessible navigation, visible focus indicators and reduced-motion preferences. Calculator results are announced using a live region. Quote comparison tables support horizontal scrolling on smaller screens. Contact information for reporting barriers will appear when the operator configures it.",
      },
    ],
  ],
};
for (const [slug, [title, sections]] of Object.entries(policies))
  add(
    `/${slug}/`,
    title,
    `${title} — information about QuoteRatePilot’s independent insurance education and referral website.`,
    "policy",
    "auto",
    sections,
    [],
  );
add(
  "/sitemap/",
  "Website Sitemap",
  "Browse every published QuoteRatePilot insurance guide, location page, vehicle resource and calculator.",
  "hub",
  "auto",
  [],
  [],
);
export const published = pages
  .filter((p) => p.status === "published")
  .map(enrich);
export const getPage = (path: string) => published.find((p) => p.path === path);
