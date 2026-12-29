"use client";
import { useState, useSyncExternalStore } from "react";
import Link from "@/components/link";
import {
  ArrowUpRight,
  Car,
  House,
  Search,
  Menu,
  X,
  Check,
  ArrowRight,
} from "lucide-react";
import { destination, offers, type OfferKey } from "@/config/offers";
import { track } from "@/lib/analytics";
export function AffiliateCTA({
  offer = "auto",
  label,
  placement = "content",
  state,
}: {
  offer?: OfferKey;
  label?: string;
  placement?: string;
  state?: string;
}) {
  const url = destination(offer, state);
  const text =
    label ||
    {
      auto: "Explore Auto Insurance Quotes",
      home: "Compare Home Insurance Options",
      vehicle: "Check Rates for Your Vehicle",
      renewal: "Compare Your Current Coverage",
    }[offer];
  return (
    <div className="affiliate">
      {url ? (
        <a
          className="button"
          href={url}
          rel="sponsored nofollow noopener"
          onClick={() => {
            track("quote_cta_click", {
              offer_name: offers[offer].name,
              cta_placement: placement,
            });
            if (placement.startsWith("article"))
              track("article_cta_click", {
                offer_name: offers[offer].name,
                cta_placement: placement,
              });
            track("affiliate_click", {
              offer_name: offers[offer].name,
              cta_placement: placement,
            });
            track("outbound_partner_click", {
              offer_name: offers[offer].name,
              cta_placement: placement,
            });
          }}
        >
          {text}
          <ArrowUpRight size={19} />
        </a>
      ) : (
        <Link className="button" href="/guides/">
          Explore coverage guides <ArrowRight size={18} />
        </Link>
      )}
      <small>
        {url
          ? `Continue to ${offers[offer].name}, an independent provider. We may earn compensation. Availability and eligibility vary.`
          : "This provider is currently unavailable. Browse our educational resources."}
      </small>
    </div>
  );
}
export const ArticleCTA = AffiliateCTA;
export const QuoteComparisonCard = AffiliateCTA;
export function InsuranceSelector() {
  const [type, setType] = useState<"auto" | "home">("auto");
  return (
    <div className="selector">
      <p className="selector-label">What would you like to protect?</p>
      <div className="selector-tabs" role="group" aria-label="Insurance type">
        {(["auto", "home"] as const).map((t) => (
          <button
            key={t}
            aria-pressed={type === t}
            onClick={() => {
              setType(t);
              track("insurance_type_selected", { page_category: t });
            }}
            className={type === t ? "selected" : ""}
          >
            {t === "auto" ? <Car size={25} /> : <House size={25} />}
            <span>{t === "auto" ? "Auto insurance" : "Home insurance"}</span>
            {type === t && <Check size={17} />}
          </button>
        ))}
      </div>
      <AffiliateCTA offer={type} placement="hero" />
      <p className="selector-note">
        <Check size={14} /> Free tools. Clear information. Your decision.
      </p>
    </div>
  );
}
const autoLinks = [
  ["Compare Car Insurance", "/auto-insurance/"],
  ["Car Insurance by State", "/auto-insurance/by-state/"],
  ["Car Insurance by Vehicle", "/auto-insurance/vehicles/"],
  ["Liability Insurance", "/guides/liability-insurance/"],
  ["Full Coverage Insurance", "/guides/full-coverage-insurance/"],
  ["New Drivers", "/guides/new-drivers/"],
  ["Insurance Renewal", "/guides/car-insurance-renewal/"],
];
const homeLinks = [
  ["Compare Home Insurance", "/home-insurance/"],
  ["Home Insurance by State", "/home-insurance/by-state/"],
  ["First-Time Homeowners", "/guides/first-time-homeowners/"],
  ["Home Insurance Coverage", "/guides/home-insurance-coverage/"],
  ["Home Insurance Renewal", "/guides/home-insurance-renewal/"],
];
export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="primary-nav"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => {
          setOpen(!open);
          if (!open)
            requestAnimationFrame(() =>
              document
                .querySelector<HTMLAnchorElement>("#primary-nav a")
                ?.focus(),
            );
        }}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="primary-nav"
        className={open ? "nav is-open" : "nav"}
        aria-label="Main navigation"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            (
              e.currentTarget.previousElementSibling as HTMLButtonElement
            )?.focus();
          }
        }}
      >
        <Link href="/" onClick={() => setOpen(false)}>
          Home
        </Link>
        {[
          ["Auto Insurance", autoLinks],
          ["Home Insurance", homeLinks],
        ].map(([name, items]) => (
          <details key={name as string}>
            <summary>{name as string}</summary>
            <div className="dropdown">
              {(items as string[][]).map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={(e) => {
                    setOpen(false);
                    e.currentTarget.closest("details")?.removeAttribute("open");
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          </details>
        ))}
        <Link href="/auto-insurance/by-state/" onClick={() => setOpen(false)}>
          By state
        </Link>
        <Link href="/tools/" onClick={() => setOpen(false)}>
          Free tools
        </Link>
        <Link href="/guides/" onClick={() => setOpen(false)}>
          Resources
        </Link>
        <Link href="/about/" onClick={() => setOpen(false)}>
          About
        </Link>
        <Link
          href="/auto-insurance/"
          className="button nav-cta"
          onClick={() => setOpen(false)}
        >
          Compare options <ArrowUpRight size={16} />
        </Link>
      </nav>
    </>
  );
}
export function StateDirectory({ home = false }: { home?: boolean }) {
  const [search, setSearch] = useState("");
  const states = home
    ? ["Colorado", "Texas"]
    : ["Colorado", "Illinois", "Kansas", "Oklahoma", "Texas"];
  return (
    <div className="state-directory">
      <label className="search">
        <Search size={19} />
        <input
          type="search"
          aria-label="Search published state guides"
          placeholder="Find your state"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div className="state-links">
        {states
          .filter((s) => s.toLowerCase().includes(search.toLowerCase()))
          .map((s) => (
            <Link
              href={`/${home ? "home" : "auto"}-insurance/${s.toLowerCase()}/`}
              key={s}
            >
              {s}
              <ArrowRight size={16} />
            </Link>
          ))}
      </div>
      {!states.some((s) => s.toLowerCase().includes(search.toLowerCase())) && (
        <p>
          No published guide matches. Try another state or browse our{" "}
          <Link href="/auto-insurance/">auto insurance guide</Link>.
        </p>
      )}
      <small>
        Our directory includes completed guides. We’re building it carefully,
        one state at a time.
      </small>
    </div>
  );
}
export function MobileStickyCTA() {
  return (
    <div className="mobile-sticky">
      <Link href="/auto-insurance/">
        Explore insurance options <ArrowRight size={17} />
      </Link>
    </div>
  );
}
export function Consent() {
  const choice = useSyncExternalStore(
    (callback) => {
      window.addEventListener("qrp:consent", callback);
      return () => window.removeEventListener("qrp:consent", callback);
    },
    () => {
      try {
        return localStorage.getItem("qrp-analytics") === "accepted"
          ? "allowed"
          : "off";
      } catch {
        return "off";
      }
    },
    () => "off",
  );
  function choose(accepted: boolean) {
    try {
      localStorage.setItem("qrp-analytics", accepted ? "accepted" : "rejected");
    } catch {
      return;
    }
    const analyticsWindow = window as Window & {
      gtag?: (
        command: string,
        action: string,
        params: Record<string, string>,
      ) => void;
    };
    analyticsWindow.gtag?.("consent", "update", {
      analytics_storage: accepted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    window.dispatchEvent(new Event("qrp:consent"));
  }
  return (
    <div className="consent">
      <span>Optional analytics: {choice || "off by default"}.</span>{" "}
      <button
        onClick={() => {
          choose(true);
        }}
      >
        Allow
      </button>{" "}
      <button
        onClick={() => {
          choose(false);
        }}
      >
        Decline
      </button>
    </div>
  );
}
