# QuoteRatePilot Testing Report

Validated against the production build on December 29, 2026.

## Automated checks

| Check | Result |
| --- | --- |
| `npm ci` | Pass |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm test` | 9 unit tests passed |
| `npm run build` | Pass; 68 routes generated |
| `npm run validate` | 57 published pages, 0 errors |
| `node scripts/validate-render.mjs` | Render schema valid |
| `npm run test:e2e` | 11 browser tests passed |
| `npm run audit:site` | 57 pages, 3,225 internal links, 170 JSON-LD blocks, 57 sitemap entries, 0 errors |

## Browser and accessibility coverage

Playwright covered the homepage, selectors, calculators, FAQ interactions, affiliate disclosure, analytics opt-in behavior, health/noindex behavior, unknown-route 404 behavior, direct Open Graph image loading, and responsive screenshots at 375px, 390px, 768px, 1024px, 1440px, and 1920px.

The representative axe checks reported zero violations on the homepage, Wichita auto page, Toyota Camry page, and deductible calculator.

## Lighthouse mobile lab result

The homepage measured 93 performance, 100 accessibility, 100 best-practices, and 100 SEO. LCP was 1,085.7ms, CLS was 0, and TBT was 308.6ms. These are local lab measurements and should be rechecked after deployment from the target region.

## Release notes

- Render blueprint validation is schema-valid. The Render CLI account check requires an authenticated Render account and was not run against a live service.
- Public deployment was not performed.
- Google Analytics and Microsoft Clarity remain disabled until their environment IDs are supplied.
- Affiliate destinations are configured in `src/config/offers.ts` and still require the operator's affiliate approvals.
- Twenty-three concise editorial depth warnings remain in the content validator; they identify pages that are intentionally short and should be expanded before a large SEO campaign.

