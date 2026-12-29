import { notFound } from "next/navigation";
import Link from "@/components/link";
import Image from "next/image";
import type { Metadata } from "next";
import { published, getPage, sources, type Page } from "@/data/content";
import { site, absolute } from "@/config/site";
import { AffiliateCTA, StateDirectory } from "@/components/interactive";
import {
  Breadcrumbs,
  JsonLd,
  breadcrumbSchema,
  FAQ,
  faqs,
} from "@/components/shared";
import { Calculator } from "@/components/calculator";
import ComparingQuotes from "../../../content/guides/comparing-quotes.mdx";
export const dynamicParams = false;
export function generateStaticParams() {
  return published.map((p) => ({ slug: p.path.split("/").filter(Boolean) }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(`/${slug.join("/")}/`);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: absolute(page.path) },
    openGraph: {
      title: page.title,
      description: page.description,
      url: absolute(page.path),
      siteName: site.name,
      images: [
        {
          url: absolute("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: "QuoteRatePilot — clarity before coverage",
        },
      ],
      type:
        page.kind === "guide" || page.kind === "city" || page.kind === "vehicle"
          ? "article"
          : "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [absolute("/opengraph-image")],
    },
  };
}
const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
function Related({ page }: { page: Page }) {
  const parent = page.path.split("/").filter(Boolean).slice(0, -1).join("/");
  const list = published
    .filter(
      (p) =>
        p.path !== page.path &&
        (p.path === `/${parent}/` ||
          (page.kind === "vehicle" && p.kind === "vehicle") ||
          p.kind === "tool" ||
          p.kind === "guide" ||
          (page.state && p.state === page.state)),
    )
    .slice(0, 10);
  return (
    <aside className="sidebar">
      <span className="eyebrow">KEEP EXPLORING</span>
      <h2>Your next useful step</h2>
      {list.map((p) => (
        <Link href={p.path} key={p.path}>
          {p.title}
        </Link>
      ))}
      <Link href="/auto-insurance/">Auto insurance overview</Link>
      <Link href="/home-insurance/">Home insurance overview</Link>
    </aside>
  );
}
function Directory({ page }: { page: Page }) {
  let entries: Page[] = [];
  if (page.path === "/sitemap/")
    entries = published.filter((p) => p.path !== page.path);
  else if (page.kind === "hub" || page.kind === "state") {
    entries = published.filter(
      (p) => p.path !== page.path && p.path.startsWith(page.path),
    );
    if (page.path === "/auto-insurance/by-state/")
      entries = published.filter(
        (p) => (p.kind === "state" || p.kind === "city") && p.offer === "auto",
      );
    if (page.path === "/home-insurance/by-state/")
      entries = published.filter(
        (p) => (p.kind === "state" || p.kind === "city") && p.offer === "home",
      );
  }
  return entries.length ? (
    <div className="directory-grid">
      {entries.map((p) => (
        <Link className="directory-card" href={p.path} key={p.path}>
          <h2>{p.title}</h2>
          <p>{p.description}</p>
        </Link>
      ))}
    </div>
  ) : null;
}
export function CityInsurancePage({ page }: { page: Page }) {
  return <Article page={page} />;
}
export function VehicleInsurancePage({ page }: { page: Page }) {
  return <Article page={page} />;
}
function Article({ page }: { page: Page }) {
  const educational = page.kind !== "policy" && page.path !== "/sitemap/";
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs path={page.path} title={page.title} />
          <span className="eyebrow">
            {page.kind === "tool"
              ? "FREE TOOLS • NO ACCOUNT REQUIRED"
              : page.offer === "home"
                ? "HOME INSURANCE, EXPLAINED"
                : "YOUR GUIDE TO A CLEARER COMPARISON"}
          </span>
          <h1>{page.title}</h1>
          <p>{page.description}</p>
          {educational && (
            <AffiliateCTA
              offer={page.offer}
              state={page.state}
              placement="article_intro"
            />
          )}
          {page.kind !== "policy" && (
            <p className="byline">
              Published by QuoteRatePilot · Research checked December 29, 2026 ·
              General information; no individual licensed review claimed.
            </p>
          )}
        </div>
      </section>
      <div className="container content-layout">
        <article className="article-content">
          {page.kind === "vehicle" && (
            <Image
              className="article-banner"
              src="/illustrations/vehicle.svg"
              alt="Original blue car illustration"
              width={800}
              height={400}
            />
          )}
          {page.kind !== "policy" &&
            page.kind !== "tool" &&
            page.path !== "/sitemap/" && (
              <div className="toc">
                <h2>On this page</h2>
                {page.sections.map((s) => (
                  <a key={s.heading} href={`#${anchor(s.heading)}`}>
                    {s.heading}
                  </a>
                ))}
                {educational && <a href="#sources">Sources and methodology</a>}
              </div>
            )}
          {page.tool && <Calculator type={page.tool} />}
          <Directory page={page} />
          {page.path === "/guides/compare-car-insurance-quotes/" && (
            <ComparingQuotes />
          )}
          {page.path === "/auto-insurance/by-state/" && <StateDirectory />}
          {page.path === "/home-insurance/by-state/" && <StateDirectory home />}
          {page.sections.map((s, i) => (
            <section id={anchor(s.heading)} key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
              {i === 0 && page.kind === "guide" && (
                <AffiliateCTA offer={page.offer} placement="article_context" />
              )}
            </section>
          ))}
          {(page.kind === "city" || page.kind === "vehicle") && (
            <section>
              <h2>Try your own numbers</h2>
              <p>
                Explore a simplified claim deductible before comparing real
                policy terms.
              </p>
              <Calculator type="deductible-calculator" />
            </section>
          )}
          {educational && !page.tool && (
            <section>
              <h2>Compare the details that matter</h2>
              <div className="table-scroll">
                <table>
                  <caption>A checklist for reviewing written quotes</caption>
                  <thead>
                    <tr>
                      <th>Check</th>
                      <th>What to match</th>
                      <th>Why it matters</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [
                        "Coverage limits",
                        "Use the same dollar limits",
                        "Lower limits can reduce protection.",
                      ],
                      [
                        "Deductibles",
                        "Match each applicable deductible",
                        "The premium alone does not show your share of a loss.",
                      ],
                      [
                        "Policy duration",
                        "Compare equivalent periods",
                        "A six-month quote is not an annual price.",
                      ],
                      [
                        "Fees and exclusions",
                        "Request written terms",
                        "These can change the practical cost and coverage.",
                      ],
                    ].map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) =>
                          i === 0 ? (
                            <th key={i}>{cell}</th>
                          ) : (
                            <td key={i}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Link className="text-link" href="/tools/quote-comparison/">
                Use the quote comparison worksheet →
              </Link>
            </section>
          )}
          {educational && (
            <>
              <section>
                <h2>Questions before you continue</h2>
                <FAQ items={faqs.slice(0, 4)} />
              </section>
              <section id="sources">
                <h2>Sources and research methodology</h2>
                <p>
                  We use identifiable consumer resources and distinguish general
                  coverage education from state-specific requirements. We do not
                  collect quotes to calculate local or vehicle averages. Tools
                  use your inputs and simplified assumptions.
                </p>
                <ul className="source-list">
                  {page.sources.map((id) => {
                    const s = sources[id];
                    return (
                      <li key={id}>
                        <a href={s.url} rel="noopener">
                          {s.title}
                        </a>{" "}
                        — {s.publisher}
                        <small>
                          Research checked {s.reviewed} · Applies to: {s.region}
                          <br />
                          Supports: {s.fact}
                        </small>
                      </li>
                    );
                  })}
                </ul>
                <p>
                  Requirements and policy terms can change. Confirm your
                  situation with the relevant regulator and a licensed provider.{" "}
                  <Link href="/how-we-research/">Read how we research</Link>.
                </p>
              </section>
              <section>
                <h2>Ready to explore your options?</h2>
                <p>
                  Continue when you feel prepared. The provider will handle its
                  own application, eligibility and quote process.
                </p>
                <AffiliateCTA
                  offer={page.offer}
                  state={page.state}
                  placement="article_end"
                />
              </section>
            </>
          )}
        </article>
        <Related page={page} />
      </div>
      <JsonLd data={breadcrumbSchema(page.path, page.title)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type":
            page.kind === "tool"
              ? "WebApplication"
              : page.kind === "guide" ||
                  page.kind === "city" ||
                  page.kind === "vehicle"
                ? "Article"
                : "WebPage",
          "@id": absolute(page.path + "#content"),
          url: absolute(page.path),
          name: page.title,
          headline: page.title,
          description: page.description,
          ...(page.kind === "tool"
            ? {
                applicationCategory: "FinanceApplication",
                operatingSystem: "Web browser",
              }
            : {}),
          ...(page.kind === "guide" ||
          page.kind === "city" ||
          page.kind === "vehicle"
            ? {
                datePublished: site.date,
                dateModified: site.date,
                author: {
                  "@type": "Organization",
                  name: site.name,
                  url: absolute("/about/"),
                },
                publisher: { "@id": absolute("/#organization") },
                image: absolute("/opengraph-image"),
              }
            : {}),
          citation: page.sources.map((id) => sources[id].url),
        }}
      />
    </>
  );
}
export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = getPage(`/${slug.join("/")}/`);
  if (!page) notFound();
  if (page.kind === "city") return <CityInsurancePage page={page} />;
  if (page.kind === "vehicle") return <VehicleInsurancePage page={page} />;
  return <Article page={page} />;
}
