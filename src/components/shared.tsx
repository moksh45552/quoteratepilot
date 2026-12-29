import Link from "@/components/link";
import {
  ArrowRight,
  Car,
  House,
  Calculator as CalculatorIcon,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { site, absolute } from "@/config/site";
import { Navigation, Consent, MobileStickyCTA } from "./interactive";
export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="QuoteRatePilot home">
      <span className="logo-icon">
        <ShieldCheck size={25} strokeWidth={2} />
      </span>
      <span>
        QuoteRate<span className="logo-green">Pilot</span>
        <small>CLARITY BEFORE COVERAGE.</small>
      </span>
    </Link>
  );
}
export function Header() {
  return (
    <>
      <div className="topbar">
        Independent insurance information. Informed decisions.
        <Link href="/advertising-disclosure/">
          How we’re funded <ArrowRight size={12} />
        </Link>
      </div>
      <header>
        <div className="header-inner">
          <Logo />
          <Navigation />
        </div>
      </header>
    </>
  );
}
const footGroups = [
  [
    "Insurance",
    ["Auto insurance", "/auto-insurance/"],
    ["Home insurance", "/home-insurance/"],
    ["State guides", "/auto-insurance/by-state/"],
    ["Vehicle guides", "/auto-insurance/vehicles/"],
  ],
  [
    "Tools & resources",
    ["Free calculators", "/tools/"],
    ["Insurance guides", "/guides/"],
    ["Quote worksheet", "/tools/quote-comparison/"],
    ["How we research", "/how-we-research/"],
  ],
  [
    "Our company",
    ["About us", "/about/"],
    ["Contact", "/contact/"],
    ["Editorial policy", "/editorial-policy/"],
    ["Accessibility", "/accessibility/"],
  ],
  [
    "The details",
    ["Privacy policy", "/privacy-policy/"],
    ["Terms & conditions", "/terms-and-conditions/"],
    ["Advertising & affiliates", "/advertising-disclosure/"],
    ["HTML sitemap", "/sitemap/"],
  ],
];
export function Footer() {
  return (
    <>
      <footer>
        <div className="container">
          <div className="footer-top">
            <div>
              <Logo />
              <p>
                Find your bearings.
                <br />
                Choose your coverage with confidence.
              </p>
            </div>
            {footGroups.map(([name, ...links]) => (
              <div key={name as string}>
                <h3>{name as string}</h3>
                {(links as string[][]).map(([label, href]) => (
                  <Link href={href} key={href}>
                    {label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <p>
              QuoteRatePilot is an independent information and referral website,
              not an insurer or licensed insurance agency. We may earn
              compensation from referrals. We do not provide personalized quotes
              or guarantee savings. Providers determine availability,
              eligibility and policy terms.
            </p>
            <div className="row">
              <small>
                © {site.date.slice(0, 4)} {site.name}. All rights reserved.
              </small>
              <Consent />
            </div>
          </div>
        </div>
      </footer>
      <MobileStickyCTA />
    </>
  );
}
export function InsuranceCategoryCard({
  type,
  title,
  body,
  href,
}: {
  type: number;
  title: string;
  body: string;
  href: string;
}) {
  const Icon = [Car, House, CalculatorIcon, RefreshCw][type];
  return (
    <Link href={href} className={`category-card category-${type}`}>
      <span className="icon-box">
        <Icon size={28} />
      </span>
      <h3>{title}</h3>
      <p>{body}</p>
      <span className="text-link">
        Explore <ArrowRight size={17} />
      </span>
    </Link>
  );
}
export const faqs = [
  [
    "Does QuoteRatePilot sell insurance?",
    "No. We provide educational resources and referrals to independent quote providers. A provider handles its own quote process and any policy sale.",
  ],
  [
    "Is it free to use the tools?",
    "Yes. Our calculators and comparison worksheet are free to use without an account.",
  ],
  [
    "Will I get a quote on this website?",
    "No. Follow a clearly labeled provider link to request a quote on that provider’s website. Our tools calculate only the figures you enter.",
  ],
  [
    "How should I compare insurance quotes?",
    "Keep coverage limits, deductibles, drivers, property or vehicle details, and policy dates consistent. Include fees and compare exclusions.",
  ],
  [
    "Do you compare every insurance company?",
    "No. The linked providers do not represent every insurer or every available option. You may also shop directly or through a licensed agent.",
  ],
  [
    "Can you guarantee a lower premium?",
    "No. Prices and eligibility are determined by providers. Changing coverage can change both cost and protection.",
  ],
  [
    "What is an insurance deductible?",
    "It is the portion of a covered loss assigned to you under your policy. The amount and how it applies depend on the coverage and contract.",
  ],
  [
    "What should I prepare for a quote?",
    "Keep your current declarations page and accurate driver, vehicle or property details ready. Submit sensitive information only after reviewing the provider’s terms.",
  ],
  [
    "How does QuoteRatePilot make money?",
    "We may receive compensation for eligible referrals or actions on external websites. This can affect placement. See our advertising disclosure.",
  ],
  [
    "Are calculator inputs saved?",
    "No. Calculator figures remain in the current browser tab and are not sent to our analytics interface. Printing uses your browser’s print function.",
  ],
];
export function FAQ({ items = faqs }: { items?: string[][] }) {
  return (
    <div className="faqs">
      {items.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Breadcrumbs({ path, title }: { path: string; title: string }) {
  const pieces = path.split("/").filter(Boolean);
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {pieces.slice(0, -1).map((x, i) => (
        <span key={x}>
          {" "}
          /{" "}
          <Link href={`/${pieces.slice(0, i + 1).join("/")}/`}>
            {x.replaceAll("-", " ")}
          </Link>
        </span>
      ))}
      <span> / {title}</span>
    </nav>
  );
}
export function breadcrumbSchema(path: string, title: string) {
  const pieces = path.split("/").filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", item: absolute("/") },
      ...pieces.map((piece, i) => ({
        name: i === pieces.length - 1 ? title : piece.replaceAll("-", " "),
        item: absolute(`/${pieces.slice(0, i + 1).join("/")}/`),
      })),
    ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
  };
}
