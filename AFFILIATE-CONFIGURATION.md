# Provider configuration

The user's final configuration controls these exact defaults:

| Key | Provider | Default destination | Context |
| --- | --- | --- | --- |
| auto | GoCarQuotes | https://gocarquotes.com/ | General auto, states, cities, auto quote tools |
| vehicle | AutoQuoteGuide | https://www.autoquoteguide.com/quote/vehicle-make | Manufacturers and vehicle models |
| renewal | AutoQuoteCompass | https://www.autoquotecompass.com | Switching, renewal, savings and premium increase tool |
| home | HomeRatesSaver | https://www.homeratessaver.com/questionnaire/are-you-a-homeowner | Homeowners pages, renewal and bundle tool |

These are destinations provided by the operator, not evidence of an affiliate agreement or approved traffic permissions. Verify provider availability, geographic eligibility, property rules and marketing permissions before launch.

Edit `src/config/offers.ts` to activate/deactivate each offer or restrict supported states, eligible property types and traffic permission. Defaults are active and geographically unrestricted as requested in the final configuration; this does not assert that every visitor qualifies. When a state restriction is configured and the page has no matching state context, the CTA falls back to educational navigation. Page state values use full lowercase names; use those names in the configuration. Matching is case-insensitive.

The URL validator requires HTTPS, no embedded credentials and an exact allowlisted hostname. A replacement tracking domain must first be explicitly reviewed and added to the allowlist. Existing query strings and destination paths are preserved without reconstruction. Public environment variables are not secrets. Do not place private network credentials in them.

No SubID is added. Add only a parameter specifically approved by the network, through a tested centralized URL builder; never attach user inputs or personal information. All placements use the reusable CTA. Navigation remains internal.

For future CPL postbacks, add a server endpoint after the network supplies its signed callback specification. Verify the signature using the network's maintained library, validate the event schema, deduplicate its event ID, reconcile approval/rejection status, and keep secrets server-side. Outbound click events must remain separate from network-approved conversions. No live callback or lead storage exists in this release.
