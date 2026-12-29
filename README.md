# QuoteRatePilot

A Next.js App Router website for independent US auto and home insurance education and transparent provider referrals. Built for a Render Node.js web service at **https://quoteratepilot.onrender.com/**. No public deployment has been performed.

## Run locally

Use Node.js **24 LTS** (the build was verified on 24.24.0).

```sh
npm ci
cp .env.example .env.local
npm run dev
```

PowerShell: use `Copy-Item .env.example .env.local`. For a production run:

```powershell
npm run build
$env:PORT = '10000'
npm start
```

`next start -H 0.0.0.0` reads `PORT`. Render supplies it; no production port is hardcoded.

## What is included

- Original responsive homepage, SVG assets, locally served Inter and Plus Jakarta Sans fonts.
- Server-rendered state, city, manufacturer, model, guide and policy templates.
- Five calculators: premium change, installment comparison, deductible illustration, up to four quote comparisons with printing, and bundle comparison.
- Central, allowlisted destinations with activation, traffic, state and property restrictions.
- Canonicals, social metadata, generated PNG sharing image, JSON-LD, XML/image sitemap, HTML sitemap, RSS, robots, manifest, llms.txt and entity map.
- An optional consent-gated GA adapter and an analytics event interface that excludes calculator data.
- Security headers, explicit 404s and a noindex health endpoint.
- Unit tests, responsive Playwright tests, full-page audit, axe checks and Lighthouse measurement scripts.

The site does not collect applications, generate insurance quotes, sell policies or implement a fake contact submission.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app` | App Router pages, resources and metadata routes |
| `src/data/content.ts` | Typed publication registry and source records |
| `src/data/editorial.ts` | Additional location, vehicle and guide content |
| `content/guides/comparing-quotes.mdx` | Live MDX editorial content |
| `src/config` | Site and offer settings |
| `src/components` | Shared layouts, CTAs, navigation and calculators |
| `src/lib` | Tested arithmetic and safe analytics interface |
| `scripts` | Content audit, HTTP audit, measurements, packaging and optional IndexNow |
| `reports` | Actual audit outputs and measured results |

## Publish content

Add a typed page to `src/data/content.ts`, with a unique trailing-slash path, title, description, kind, offer, sections and source IDs. Add source records with publisher, exact URL, material fact, region and actual review date. Use `status: 'draft'` while researching. Only published entries generate routes, directory links and discovery resources. An unknown or draft URL returns 404. No database is required.

The existing `add()` helper defaults to published for the completed starter collection. For new research use `{status:'draft'}` in its last argument until verified. Editorial sections can be added through the registry without changing templates. For bespoke MDX, follow the live guide import in `src/app/[...slug]/page.tsx`; register the page so it appears in discovery resources. Never import untrusted remote MDX.

Keep publication and research dates truthful. This initial release uses the actual authoring date of December 29, 2026. Before a later release, move dates into per-page fields if pages are reviewed independently. Organization authorship is used; no licensed editor or invented individual is claimed.

## Affiliate settings

See [AFFILIATE-CONFIGURATION.md](AFFILIATE-CONFIGURATION.md). The four supplied destinations work as defaults without invented identifiers. All external commercial links carry `sponsored nofollow noopener` and a nearby referral disclosure. No redirects or query parameters are added.

## Quality commands

```sh
npm run typecheck
npm run lint
npm test
npm run validate
npm run build
npx playwright install chromium
npm run test:e2e
npm run audit:site
npm run measure
```

The HTTP audit and measurement scripts expect the production server on port 10000. Playwright can start it automatically. `npm run measure` runs axe on four representative pages and mobile Lighthouse on the homepage. Local lab metrics are not field INP data or a guarantee of production scores.

## Analytics

Without a GA ID, no third-party analytics loads. Set a valid `NEXT_PUBLIC_GA_ID` and rebuild to enable the consent-gated adapter. Configure the GA property to disable unwanted enhanced measurement and advertising features. Track only the safe fields in `src/lib/analytics.ts`. The `qrp:analytics` custom event can support a future adapter after consent. Consent is stored locally and can be changed in the footer.

`NEXT_PUBLIC_CLARITY_ID` is reserved in the environment example but deliberately has no session-recording adapter in this release: calculator masking and consent behavior must be verified before session recording is enabled. No financial inputs, contact details or quote contents should be sent to an analytics provider. Outbound clicks are not approved CPL conversions.

## Delivery and launch

See [RENDER-DEPLOYMENT.md](RENDER-DEPLOYMENT.md), [SEO-CHECKLIST.md](SEO-CHECKLIST.md), [TESTING-REPORT.md](TESTING-REPORT.md) and [LAUNCH-REQUIREMENTS.md](LAUNCH-REQUIREMENTS.md).

Create the clean source ZIP with `powershell -ExecutionPolicy Bypass -File scripts/package.ps1`. It excludes dependencies, caches, browser traces, private environment files and secrets. It includes `.env.example` and the font licenses.
