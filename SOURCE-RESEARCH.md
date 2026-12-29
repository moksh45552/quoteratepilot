# Research record

Research was performed December 29, 2026. The structured source register in `src/data/content.ts` records supported facts and geographic scope. It does not claim to be a proprietary premium dataset.

## Design references inspected

- https://www.compare.com/
- https://www.compare.com/auto-insurance/by-state/kansas
- https://www.compare.com/auto-insurance/by-state/kansas/wichita-car-insurance
- https://www.compare.com/auto-insurance/vehicles/toyota/camry

Navigation hierarchy, conversion placement, coverage organization, source sections, related topics and directory relationships informed the design. No source text, insurer logos, testimonials, premiums or brand assets were copied. The house/car/document scene and vehicle illustration are original SVGs in this repository.

## Primary research

| Publisher | Source | Used for |
| --- | --- | --- |
| Texas Department of Insurance | https://www.tdi.texas.gov/pubs/consumer/cb020.html | Liability minimums, coverage descriptions, quote factors and Mexico travel questions |
| Kansas Department of Insurance | https://www.insurance.kansas.gov/home/showpublisheddocument/326/638883679873330000 | Kansas minimum coverage categories and limits |
| Colorado DMV | https://dmv.colorado.gov/colorado-motorist-insurance-identification-database-miidb | Current published 25/50/15 liability requirement |
| Illinois Department of Insurance | https://idoi.illinois.gov/consumers/consumerinsurance/auto-insurance-shopping-guide.html | Liability, UM/UIM and consumer quote comparisons |
| Oklahoma Insurance Department | https://www.oid.ok.gov/faqs/ | Published 25/50/25 liability minimum |
| Texas Department of Insurance | https://www.tdi.texas.gov/consumer/home-insurance-shopping-guide.html | Home coverage questions, deductibles and excluded perils |
| NAIC | https://content.naic.org/consumer/homeowners-insurance.htm | National home coverage and settlement concepts |
| NAIC | https://content.naic.org/consumer/how-does-insurance-work | General insurance concepts |
| NHTSA | https://www.nhtsa.gov/vehicle-safety-resources | Specific-year/VIN safety and recall research |
| IIHS | https://www.iihs.org/ratings | Vehicle-specific rating lookup and variant distinctions |
| Toyota | https://www.toyota.com/camry/ | Current Camry configuration context |
| Honda | https://automobiles.honda.com/civic-sedan | Civic Sedan configuration context |
| Ford | https://www.ford.com/trucks/f150/ | F-150 equipment and use questions |

No individual safety rating, vehicle repair cost, neighborhood hazard estimate, local average premium, cheapest-insurer ranking or savings claim is inferred from these pages. The city content frames property- and driver-specific questions without pretending to have local rate data. Colorado DOI pages were blocked during retrieval; the state's DMV primary source supplied the published liability requirements instead.

NAIC URLs without the `.htm` suffix returned 404 during research and are not used as live source records. The National Weather Service flood safety resource was inspected for background but no local weather statistic was published from it.

## Engineering references

- https://nextjs.org/docs/app/getting-started/installation
- https://render.com/docs/blueprint-spec.md
- https://render.com/schema/render.yaml.json

Dependencies were resolved from the package registry and locked in `package-lock.json`. Local font copies include their distributed licenses.
