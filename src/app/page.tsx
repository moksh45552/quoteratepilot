import Link from "@/components/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  BookOpen,
  SlidersHorizontal,
  ArrowUpRight,
  Check,
  Car,
} from "lucide-react";
import {
  InsuranceSelector,
  AffiliateCTA,
  StateDirectory,
} from "@/components/interactive";
import { InsuranceCategoryCard, FAQ, JsonLd, faqs } from "@/components/shared";
import { published, toolNames } from "@/data/content";
export const metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Compare Auto & Home Insurance Quotes | QuoteRatePilot",
    description:
      "Explore auto and home insurance quotes, compare coverage options, use free insurance calculators and connect with quote providers across the United States.",
    type: "website" as const,
    siteName: "QuoteRatePilot",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "QuoteRatePilot — clarity before coverage",
      },
    ],
  },
};
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              <span className="little-line" /> A LITTLE CLARITY GOES A LONG WAY
            </div>
            <h1>
              Compare Auto and Home Insurance <span>Quotes</span>
            </h1>
            <p className="hero-intro">
              Big decisions feel better with a clear direction. Understand your
              coverage, explore your options, and take the next step with
              confidence.
            </p>
            <InsuranceSelector />
          </div>
          <div className="hero-art">
            <div className="art-tag">
              <ShieldCheck size={19} />
              <span>
                Your everyday.
                <br />
                <strong>Worth protecting.</strong>
              </span>
            </div>
            <Image
              src="/illustrations/protected-home.svg"
              alt="Original illustration of a house, blue family car and insurance document"
              width={640}
              height={500}
              priority
            />
            <div className="art-caption">
              <span className="green-dot" /> A clearer path to coverage.
            </div>
          </div>
        </div>
      </section>
      <div className="trust-strip">
        <div className="container">
          <span>
            <ShieldCheck /> Independent information
          </span>
          <span>
            <SlidersHorizontal /> Useful, free comparison tools
          </span>
          <span>
            <BookOpen /> Sources you can check
          </span>
          <span>
            <Check /> No account needed
          </span>
        </div>
      </div>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">START WITH WHAT MATTERS</span>
            <h2>Life moves. Keep your coverage in step.</h2>
          </div>
          <p>
            For your daily drive, your place to call home,
            <br className="desktop" /> and the decisions in between.
          </p>
        </div>
        <div className="category-grid">
          {[
            [
              "Car insurance",
              "Find your way through coverage types, limits and quote options.",
              "/auto-insurance/",
            ],
            [
              "Home insurance",
              "Understand protection for your home and the life inside it.",
              "/home-insurance/",
            ],
            [
              "Comparison tools",
              "Turn your policy numbers into a more useful picture.",
              "/tools/",
            ],
            [
              "Time to renew?",
              "Know what to check before your next policy begins.",
              "/guides/car-insurance-renewal/",
            ],
          ].map(([title, body, href], i) => (
            <InsuranceCategoryCard
              key={title}
              type={i}
              title={title}
              body={body}
              href={href}
            />
          ))}
        </div>
      </section>
      <section className="section process-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">A SIMPLE WAY FORWARD</span>
            <h2>Less guesswork. More understanding.</h2>
            <p>We help you get informed before you get a quote.</p>
          </div>
          <div className="steps">
            {[
              [
                "01",
                "Choose what you’re protecting",
                "Start with auto or home insurance. Find the information that fits your situation.",
              ],
              [
                "02",
                "Get clear on your coverage",
                "Use our guides and calculators to understand limits, deductibles and costs.",
              ],
              [
                "03",
                "Explore your quote options",
                "Continue to an independent provider to request a quote on their website.",
              ],
            ].map(([n, title, body]) => (
              <div key={n}>
                <span className="step-number">{n}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container tools-section">
        <div className="tool-intro">
          <span className="eyebrow">DO THE MATH. SEE THE DIFFERENCE.</span>
          <h2>
            A few numbers.
            <br />A lot more clarity.
          </h2>
          <p>
            No spreadsheets to build. No sign-ups to finish. Just practical
            tools that put your own numbers in perspective.
          </p>
          <Link href="/tools/" className="text-link">
            Explore all free tools <ArrowRight size={17} />
          </Link>
          <div className="mini-calculation">
            <span>Understand your renewal</span>
            <div>
              <span>
                Previous premium
                <br />
                <strong>$600</strong>
              </span>
              <ArrowRight />
              <span>
                New premium
                <br />
                <strong>$720</strong>
              </span>
            </div>
            <p>Illustrative example · six-month policies</p>
            <b>
              20% increase <span>That’s $20 more per month.</span>
            </b>
          </div>
        </div>
        <div className="tool-list">
          {Object.entries(toolNames).map(([slug, title], i) => (
            <Link href={`/tools/${slug}/`} key={slug}>
              <span className="tool-index">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>
                  {
                    [
                      "Understand what changed at renewal.",
                      "Compare installments with a yearly payment.",
                      "Explore your share of a covered claim.",
                      "Put up to four real quotes side by side.",
                      "Compare separate policies with a bundle.",
                    ][i]
                  }
                </p>
              </div>
              <ArrowUpRight size={21} />
            </Link>
          ))}
        </div>
      </section>
      <section className="section state-section">
        <div className="container split">
          <div>
            <span className="eyebrow">COVERAGE, CLOSER TO HOME</span>
            <h2>
              Your state.
              <br />
              Your starting point.
            </h2>
            <p>
              Insurance requirements and coverage questions change from place to
              place. Get your bearings with our state and city guides.
            </p>
            <Link className="text-link" href="/auto-insurance/by-state/">
              Browse the state directory <ArrowRight size={17} />
            </Link>
          </div>
          <StateDirectory />
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FOR THE CAR IN YOUR DRIVEWAY</span>
            <h2>Get to know your vehicle’s coverage.</h2>
          </div>
          <Link className="text-link" href="/auto-insurance/vehicles/">
            All vehicle guides <ArrowRight size={17} />
          </Link>
        </div>
        <div className="vehicle-grid">
          {[
            ["Toyota", "camry"],
            ["Honda", "civic"],
            ["Ford", "f150"],
            ["Chevrolet", "silverado"],
            ["Nissan", "altima"],
          ].map(([make, model]) => (
            <Link
              key={make}
              href={`/auto-insurance/vehicles/${make.toLowerCase()}/${model}/`}
            >
              <Image
                src="/illustrations/vehicle.svg"
                alt={`Illustrated car for the ${make} coverage guide`}
                width={400}
                height={200}
              />
              <h3>{make}</h3>
              <span>
                {model === "f150"
                  ? "F-150"
                  : model.charAt(0).toUpperCase() + model.slice(1)}{" "}
                coverage guide <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section knowledge-section">
        <div className="container split">
          <div>
            <span className="eyebrow">KNOW WHAT YOU’RE CHOOSING</span>
            <h2>A better comparison starts with the basics.</h2>
            <p>
              A quote is only one piece of the picture. Understand what you’re
              paying for before you choose a policy.
            </p>
            <Link className="text-link" href="/guides/">
              Visit the resource center <ArrowRight size={17} />
            </Link>
          </div>
          <div className="basics">
            {[
              [
                "How does car insurance work?",
                "Different coverages address different losses. Liability covers harm to others; collision and comprehensive protect your vehicle under their terms.",
                "/auto-insurance/",
              ],
              [
                "What does home insurance cover?",
                "Start with dwelling, personal property, liability and loss of use. Review exclusions and separate deductibles.",
                "/home-insurance/",
              ],
              [
                "What affects the premium?",
                "The details of the driver, vehicle or property, chosen limits and deductible can change the price.",
                "/guides/lower-car-insurance-premiums/",
              ],
              [
                "How do I compare quotes fairly?",
                "Match coverage assumptions, normalize payment periods and include fees. Review the contract beyond the price.",
                "/guides/compare-car-insurance-quotes/",
              ],
            ].map(([title, body, href]) => (
              <div key={title}>
                <Link href={href}>
                  <h3>
                    {title} <ArrowUpRight size={18} />
                  </h3>
                </Link>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A USEFUL NEXT READ</span>
            <h2>Make your next decision an informed one.</h2>
          </div>
          <Link href="/guides/" className="text-link">
            All guides <ArrowRight size={17} />
          </Link>
        </div>
        <div className="article-grid">
          {published
            .filter((p) => p.kind === "guide")
            .slice(0, 3)
            .map((p, i) => (
              <article key={p.path}>
                <Link href={p.path}>
                  <div className={`article-image image-${i}`}>
                    <Image
                      src={
                        i === 1
                          ? "/illustrations/protected-home.svg"
                          : "/illustrations/vehicle.svg"
                      }
                      alt={
                        i === 1
                          ? "House and car illustration"
                          : "Blue vehicle illustration"
                      }
                      width={400}
                      height={200}
                    />
                    <span>
                      {i === 0
                        ? "A fresh start"
                        : i === 1
                          ? "A closer look"
                          : "A fair comparison"}
                    </span>
                  </div>
                  <div className="article-body">
                    <span className="eyebrow">
                      AUTO INSURANCE · DEC 29, 2026
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <span className="text-link">
                      Read the guide <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
        </div>
      </section>
      <section className="editorial container">
        <ShieldCheck size={44} />
        <div>
          <span className="eyebrow">OUR COMPASS IS TRANSPARENCY</span>
          <h2>Clear information. Open about how we work.</h2>
          <p>
            We use identifiable sources, explain our referral model, and leave
            out made-up rates and promises. You deserve to know what’s behind
            the information you read.
          </p>
          <div className="row">
            <Link href="/how-we-research/">
              Our research process <ArrowRight size={15} />
            </Link>
            <Link href="/advertising-disclosure/">
              How referrals work <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container faq-section">
        <div>
          <span className="eyebrow">GOOD QUESTIONS. CLEAR ANSWERS.</span>
          <h2>
            A little more
            <br />
            peace of mind.
          </h2>
          <p>
            Here’s what to know before
            <br />
            you take the next step.
          </p>
        </div>
        <FAQ />
      </section>
      <section className="final-cta">
        <div className="container">
          <span className="eyebrow">YOUR NEXT STEP STARTS HERE</span>
          <h2>
            Find a clearer direction
            <br />
            for your coverage.
          </h2>
          <p>Explore options for the things that matter to you.</p>
          <div className="final-buttons">
            <AffiliateCTA label="Explore Auto Insurance Quotes" />
            <AffiliateCTA offer="home" />
          </div>
          <Car className="cta-car" size={110} strokeWidth={1} />
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }}
      />
    </>
  );
}
