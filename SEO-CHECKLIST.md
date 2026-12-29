# SEO and publication checks

- All published routes come from one typed registry; drafts are excluded and return 404.
- A consistent trailing slash is applied to content pages; resource files and the health API retain their natural URLs.
- Canonicals, sitemap, social metadata and JSON-LD resolve to `https://quoteratepilots.onrender.com/` by default.
- Educational content is rendered into initial HTML. The calculators and small navigation/selector controls hydrate on the client.
- The root graph declares an Organization and WebSite; pages add breadcrumbs and Article, WebPage or WebApplication entities as appropriate. Organization authorship is transparent. No reviews, ratings, insurer identity, local offices or price offers are invented.
- FAQ schema appears only on the homepage, where the full FAQ is visible. Rich result appearance is not promised.
- XML sitemap includes image references; HTML sitemap links to every published page. RSS includes published editorial guides. Robots includes the requested named crawlers. Health responses are noindex.
- Open Graph uses a generated 1200×630 PNG, with a matching Twitter image.
- No obsolete meta keywords tag, internal search page or indexable quote results exists.
- Sources identify publisher, region, supported fact and research date. Local and model prices are omitted where no reliable dataset exists.
- Keyword targets are in `KEYWORD-MAPPING.csv`; intent variants share a page.

## Before launch

Confirm the actual Render URL, verify business/contact information and review consumer disclosures for the real operator. Review factual content and state requirements again if publication occurs after the recorded research date. Expand substantive guides according to reader needs; many initial guides remain shorter than the requested 2,500–3,000-word editorial target. Do not pad them or publish unsupported averages to reach a count.

Submit the XML sitemap through the operator's Search Console and Bing accounts after authorization. Add verification files only after the operator supplies them. No accounts or verification tokens are fabricated.

IndexNow is optional. Configure `INDEXNOW_KEY` server-side, verify `/indexnow-key.txt`, run the HTTP audit, then run `node scripts/indexnow.mjs` to review a dry run. Only use `--submit` after the public launch is authorized. The script submits only audited URLs on the configured domain. It has not been submitted during development. IndexNow, llms.txt and entitymap.json do not guarantee indexing, citations or rankings.
