import type { Page, Section } from "./content";
const section = (heading: string, body: string): Section => ({ heading, body });
const locations: Record<string, Section[]> = {
  wichita: [
    section(
      "Outdoor parking, hail and the deductible question",
      "For a Wichita quote, make a separate note of where the vehicle spends the night and whether it is parked outdoors during the workday. Ask how comprehensive coverage would respond to a covered hail loss, what deductible applies and whether glass has different terms. This is a coverage question rather than a prediction that your vehicle will be damaged. If you are comparing a high-deductible option, set aside that amount in your own budget before treating the premium reduction as money available to spend.",
    ),
    section(
      "Keep Kansas injury coverages visible",
      "A Kansas comparison should not stop at the three liability numbers. The state shopper’s guide also describes personal injury protection and uninsured/underinsured bodily injury coverage. Ask each provider to list those coverages and their benefits explicitly. A quote sheet that displays only liability, collision and comprehensive can leave an important comparison incomplete. Check whether optional benefits were included consistently and ask a licensed provider to explain how the applicable protections interact.",
    ),
    section(
      "When your driving routine changes",
      "If you begin working from home, change jobs or add another household driver, update your quote assumptions rather than carrying forward an old mileage estimate. For a student or a vehicle kept at a different address, ask the provider how it should be listed. Keep the answer with your quotes so another provider can work from the same facts. We do not publish a cheapest insurer for Wichita because we have not collected a representative, current set of matched local quotes.",
    ),
  ],
  brownsville: [
    section(
      "Plan border travel separately from a US quote",
      "If your Brownsville driving includes trips to Mexico, describe that plan before buying coverage. The Texas insurance guide explains that Mexico does not recognize American auto policies as meeting its liability requirements. Ask a qualified provider what separate protection you need and when it becomes effective. A policy advertised for travel should be reviewed for territory, dates, drivers and permitted vehicle use. Do not assume that an endorsement with a similar name satisfies every requirement for a particular trip.",
    ),
    section(
      "Ask about flood-related vehicle damage",
      "Discuss comprehensive coverage and its deductible if you want protection for covered non-collision damage. Do not confuse a home flood policy with protection for a car, or liability insurance with coverage for your own vehicle. Ask the provider to identify the coverage that would apply to a particular type of damage. When comparing proposals, record the deductible and exclusions next to the premium. A low price for liability-only coverage is not an equivalent substitute for a policy that also covers physical damage.",
    ),
    section(
      "Keep garaging and use information accurate",
      "Use the address where the car is actually kept and describe commuting, occasional travel and any delivery or business use. If more than one driver uses the vehicle, ask who needs to be listed. Keep those details consistent across quotes, including the effective date. This page does not claim a Brownsville average rate or guaranteed savings; a provider must evaluate the specific driver and vehicle before a meaningful price is available.",
    ),
  ],
  laredo: [
    section(
      "Cross-border trips need an explicit conversation",
      "Before using a Laredo policy for travel into Mexico, ask what territory the contract covers and whether separate Mexican liability insurance is needed. Texas’s regulator cautions that Mexico does not recognize American auto policies for its liability requirements. Confirm the trip dates, drivers and vehicle details with the provider. Keep the documents accessible while traveling. A US premium comparison and an international travel insurance decision are related tasks, but the same quote does not automatically resolve both.",
    ),
    section(
      "Personal use and paid work are different questions",
      "If you use a vehicle to carry tools, make deliveries or perform paid work, describe the actual activity. Ask whether the proposed personal policy allows it or whether an endorsement or another policy is necessary. Do not classify regular business use as commuting merely because the trip starts at home. A written answer is more useful than a lower price built on incomplete assumptions. Compare quotes only after each provider understands the same use of the vehicle.",
    ),
    section(
      "Evaluate transportation after a covered loss",
      "Ask whether rental reimbursement is included, how its limits work and when it can be used. Roadside assistance and rental reimbursement serve different purposes. If your household depends on one vehicle, consider how you would manage a repair period while still meeting your deductible. Review the exact optional coverage instead of assuming that a policy described as full coverage includes every transportation benefit. A matched comparison makes these differences visible before you accept a proposal.",
    ),
  ],
  "fort-collins": [
    section(
      "Seasonal driving should appear in the quote assumptions",
      "When preparing a Fort Collins quote, think through the whole year rather than only your current month of driving. Tell the provider about commuting, student use, changes in garaging address and any seasonal reduction in mileage. Ask how a vehicle kept at school should be listed. Accurate use information matters more than selecting a favorable estimate. Keep a copy of the assumptions you submitted so the next proposal can be compared against the same details.",
    ),
    section(
      "Separate road conditions from policy protection",
      "A weather forecast does not tell you what your policy will pay. Ask a provider to explain collision, comprehensive and glass terms using specific examples, such as a collision on an icy road or a covered loss while parked. Confirm the deductible for each coverage. This guide does not assign a local loss probability or claim that a particular insurer is best for winter driving. Compare the written contract and the cash contribution you would need to make after a loss.",
    ),
    section(
      "Use the state’s requirement as a starting point",
      "Colorado’s DMV publishes minimum liability limits, but those numbers do not describe all protection a driver may want or a lender may require. Ask whether higher limits, uninsured motorist protection or optional benefits are appropriate for your circumstances. If you are moving into Colorado, confirm that the new policy meets the state’s requirements and that the provider has the correct address and effective date. Do not cancel existing protection while waiting for the replacement to be confirmed.",
    ),
  ],
  peoria: [
    section(
      "Keep uninsured motorist terms in the comparison",
      "For Peoria quotes, record uninsured motorist bodily injury coverage alongside liability limits. Illinois’s regulator explains that underinsured motorist protection is required when higher uninsured motorist limits are purchased. Ask how that rule applies to the limits in each proposal. Do not assume two quotes provide the same injury protection because their collision deductibles match. Have the provider explain unfamiliar abbreviations and keep the written answer with the quote.",
    ),
    section(
      "Check winter-related examples without assuming coverage",
      "Ask how the policy would treat a collision on an icy road, damage while the vehicle is parked and a repair that leaves you without transportation. Those examples involve different contract terms. Rental reimbursement is an optional benefit to check separately, and a towing benefit does not necessarily cover a rental car. Keep the discussion specific to your policy rather than relying on the phrase full coverage. This page makes no claim about a local average premium or an individual driver’s chance of a loss.",
    ),
    section(
      "Compare a changed household consistently",
      "If a new driver joins the household or your work schedule changes, request revised quotes using the same updated facts. Ask how students, occasional drivers and cars stored at another address should be listed. For a vehicle with a loan, review the financing agreement before changing physical damage protection. The useful comparison is the one you could actually purchase for the circumstances you disclose, not a price shown for a different driver, deductible or use.",
    ),
  ],
  tulsa: [
    section(
      "Hail protection is a coverage decision",
      "For a Tulsa vehicle kept outdoors, ask what comprehensive coverage would pay for a covered hail loss and which deductible applies. Compare that deductible independently of collision. If the vehicle is older and owned outright, consider the possible benefit, the premium and the amount you would contribute before removing coverage. We do not estimate a local claim frequency or promise that a particular option will save money. Your provider’s written terms establish what is covered.",
    ),
    section(
      "Oklahoma’s minimum does not repair your own car",
      "The Oklahoma Insurance Department identifies 25/50/25 as the minimum liability limits. Liability addresses covered injury and damage to others when you are responsible; it is not a replacement for protection for your own vehicle. Ask about collision, comprehensive and uninsured motorist options separately. When a quote is cheaper, check whether it has removed one of those coverages or changed a deductible. A premium difference is useful only when you understand the protection behind it.",
    ),
    section(
      "Build a realistic repair-period plan",
      "Ask what you would do if the vehicle could not be driven after a covered loss. Review towing and rental reimbursement as separate items, including dollar limits and conditions. If your household has another usable vehicle, your priorities may differ from those of a one-car household. Record those priorities before comparing optional benefits. Provider availability and pricing are individual; this guide does not name a cheapest insurer for all Tulsa drivers.",
    ),
  ],
  spring: [
    section(
      "Start with the actual property",
      "For a Spring home quote, provide the specific address, occupancy, construction details and roof information. A city name alone cannot establish an individual property’s underwriting characteristics. Ask how the provider estimates rebuilding cost and whether the estimate includes the details of your home. Market value and rebuilding cost answer different questions. Keep the same property assumptions across proposals and ask the provider to explain material differences instead of selecting whichever estimate produces the lowest premium.",
    ),
    section(
      "Separate flood questions from the home policy",
      "Texas’s home shopping resources advise consumers to consider flood insurance separately. Ask which losses the proposed home policy excludes and whether another policy is needed for the property. Do not wait until an approaching event to investigate effective dates and any applicable waiting period. We do not assign a flood zone or claim to evaluate the specific property’s flood risk. Use official property information and a qualified provider for that assessment.",
    ),
    section(
      "Read roof settlement and wind deductibles together",
      "Ask whether roof losses are settled at replacement cost or on a depreciated basis, and whether a separate wind or hail deductible applies. When the deductible is a percentage, ask which insured value it is based on and request the dollar amount using your proposed limits. The fixed-dollar deductible tool on this site does not perform that policy interpretation. Keep roof provisions visible in the comparison because a lower premium can accompany a materially different settlement obligation.",
    ),
  ],
  "colorado-springs": [
    section(
      "Review property-specific eligibility questions",
      "For a Colorado Springs home, ask the provider to evaluate the actual address, construction, roof and occupancy. If underwriting asks about wildfire mitigation, access or vegetation, provide accurate information and ask how the answer affects eligibility. This guide does not assign a property hazard score or claim that a neighborhood shares one underwriting outcome. Keep documentation of requested improvements and confirm whether they are conditions of issuing or continuing coverage.",
    ),
    section(
      "Compare roof provisions before the headline price",
      "Have each provider explain the proposed roof settlement method, exclusions and any separate wind or hail deductible. Ask for a dollar illustration if the deductible is stated as a percentage. Do not assume the same roof treatment because two proposals use the same dwelling limit. Record any inspection condition or deadline in your comparison. A general deductible calculation cannot determine how depreciation, an endorsement or a coverage limit affects a real claim.",
    ),
    section(
      "Check rebuilding assumptions at renewal",
      "Ask whether the dwelling estimate has changed and which home details support the updated figure. Tell the provider about renovations, changes in occupancy and improvements that affect the property description. Compare replacement cost and actual cash value terms rather than treating them as interchangeable. Also review personal property and loss of use limits. A bundle can be worth comparing, but the combined price should not distract from a home policy that meets your actual coverage needs.",
    ),
  ],
};
const models: Record<string, Section[]> = {
  camry: [
    section(
      "Camry powertrain and model-year questions",
      "Toyota’s current Camry information describes equipment and powertrain choices for the current model year. That information should not be projected backward onto every used Camry. Use the VIN, model year, trim and drivetrain from the vehicle you are actually insuring. Ask the provider how the specification was identified and whether the quote includes any conditional discount. The manufacturer’s vehicle price and fuel economy are not insurance premiums, and this guide does not convert them into a cost estimate.",
    ),
    section(
      "Before replacing or financing a Camry",
      "Request a quote for the candidate vehicle before completing the purchase, using the same driver and coverage assumptions as your current vehicle. Ask your lender about required physical damage coverages and deductible limits. Review gap protection separately if it is relevant to the financing arrangement. For a used vehicle, check recall information using its VIN and ask the seller for maintenance documentation. Insurance covers specified losses; it is not a substitute for a vehicle inspection or a mechanical warranty.",
    ),
  ],
  civic: [
    section(
      "Civic body style, trim and powertrain",
      "Honda publishes information for the current Civic Sedan, including available hybrid configurations. Your quote should describe the exact vehicle rather than treating every Civic as that current sedan. Verify body style, model year, trim and powertrain using the VIN and vehicle documents. Ask which safety equipment the insurer has recorded and whether any discount is confirmed. A vehicle feature does not automatically establish a particular premium or prove that a policy is less expensive than coverage for another model.",
    ),
    section(
      "A Civic used by a new or student driver",
      "If the Civic will be used by a new driver, describe the household and where the vehicle will be kept. Ask how a student away from home should be listed and which driver is assigned to the vehicle. Keep those facts consistent across proposals. If you are comparing a family policy with a separate policy, review the coverage and total household cost rather than only one payment. Do not omit a regular driver to make one quote look less expensive.",
    ),
  ],
  f150: [
    section(
      "An F-150 configuration needs more than a model name",
      "Ford’s current F-150 information includes multiple equipment and powertrain choices. For an insurance quote, identify the actual model year, cab, trim and installed equipment using the VIN and purchase documents. Disclose modifications and ask how they are insured. Do not assume an advertised towing capability describes the truck you own, and do not use the manufacturer’s purchase price as an insurance rate. Request written quotes for the exact configuration before deciding how its cost fits your budget.",
    ),
    section(
      "Towing, tools and business use",
      "If you tow a trailer, carry tools or use an F-150 for paid work, explain the activity to the provider. Ask how the truck, trailer and property being carried are treated and whether another policy or endorsement is needed. A personal auto contract should not be assumed to cover every work-related loss. Also ask whether roadside assistance can handle the vehicle and any trailer in the circumstances you anticipate. Keep the provider’s response with the policy documents rather than relying on an informal label such as truck coverage.",
    ),
  ],
  silverado: [
    section(
      "Describe your Silverado precisely",
      "Use the VIN, model year, series, cab and trim when requesting a Silverado quote. Different versions and equipment should not be merged into a single assumed vehicle value. If you have added accessories, ask how they are declared and whether the policy limits their coverage. We do not publish unsupported Silverado repair costs, theft statistics or average premiums. The most useful starting price is a written quote for your actual driver profile and chosen protection.",
    ),
    section(
      "Consider how you use the truck",
      "Explain towing, business activity and equipment transport before accepting a proposal. Ask whether the policy covers the activity, how a trailer is treated and whether tools need another form of protection. If the vehicle is financed, confirm lender requirements before removing physical damage coverage. For a truck owned outright, compare the deductible and potential covered benefit with the premium rather than assuming an older vehicle should always have liability-only protection.",
    ),
  ],
  altima: [
    section(
      "Match the Altima to the quote",
      "Check the model year, trim and drivetrain against the vehicle documents and VIN. Do not assume the same equipment or repair needs across every Altima model year. Use NHTSA and IIHS resources to look up the specific vehicle rather than repeating a rating from another generation. We do not claim a model-wide cheapest insurer or publish a cost estimate without a representative set of current, matched quotes.",
    ),
    section(
      "Compare an existing Altima with a replacement",
      "Before changing vehicles, ask for quotes that hold the driver, limits, deductibles and effective date constant. If the new vehicle will be financed, identify any additional coverage or deductible requirement in the financing agreement. For your current vehicle, review optional benefits such as rental reimbursement separately. A car payment and an insurance payment belong in the same budget, but they remain different obligations with different terms and cancellation rules.",
    ),
  ],
};
const guideDetails: Record<string, Section[]> = {
  "switch-car-insurance": [
    section(
      "Choose dates before sending a cancellation request",
      "Put the new policy’s effective date, payment requirement and confirmation method on a short checklist. Ask the new provider what must happen before coverage is bound. Then ask the old insurer how to cancel and whether a fee or refund applies. Avoid treating an application confirmation as proof of active coverage. If the new policy is delayed, resolve the delay before allowing an old policy to end.",
    ),
    section(
      "Keep the lender and household informed",
      "If a lender or leasing company requires proof of insurance, ask how it receives the new documents. Make sure all covered drivers know where to find the insurance card and claims contact. Retain the old policy and cancellation confirmation in case a question arises about a prior period. Switching changes the organization serving you; it does not erase the records you may need from the old policy.",
    ),
  ],
  "lower-car-insurance-premiums": [
    section(
      "Review errors before reducing protection",
      "Check listed drivers, vehicles, address, use and mileage against your actual circumstances. Ask the provider to correct inaccurate information and explain the effect. Then request a comparison of payment options and confirmed discounts. Keep a written record of each proposed change so you can distinguish a pricing adjustment from a reduction in coverage. Do not assume an advertised saving applies to your current premium.",
    ),
    section(
      "Price a deductible change honestly",
      "Ask for the premium with both deductible choices and compare the difference over the same policy period. Consider how you would fund the higher contribution after a covered loss. A smaller recurring payment is only part of the decision. If the premium reduction would be modest relative to the extra cash you must reserve, discuss other options with your provider before changing the contract.",
    ),
  ],
  "car-insurance-renewal": [
    section(
      "Compare the documents line by line",
      "Place the current declarations page beside the renewal proposal. Mark changes in premium, policy period, limits, deductibles, drivers, discounts and optional benefits. Ask for an explanation of each material difference. If a billing plan changed, separate that effect from a change in the underlying premium. Use the premium increase calculator only when the two figures cover equivalent periods.",
    ),
    section(
      "Allow time for an alternative",
      "Begin comparing before the renewal deadline so you can correct quote assumptions and confirm replacement coverage if necessary. Keep required payments current while deciding how to proceed. Ask your existing insurer what happens if you accept the renewal and later cancel. We do not supply a universal cancellation or nonrenewal deadline because the applicable rule and contract depend on the jurisdiction and circumstances.",
    ),
  ],
  "home-insurance-renewal": [
    section(
      "Review more than the new dwelling limit",
      "Check the property description, roof terms, separate deductibles, endorsements and loss of use limits. Ask which changes reflect an updated rebuilding estimate and which reflect a different contract term. Tell the provider about renovations or occupancy changes rather than assuming the previous application remains accurate. Keep replacement cost and actual cash value language visible in your comparison.",
    ),
    section(
      "Treat a bundle as two coverage decisions",
      "Ask for the home and auto terms behind the combined price. Confirm whether a discount depends on keeping both policies and how cancellation of one affects the other. Compare the home protection independently, including roof settlement and excluded losses. A combined bill can be convenient without automatically being the most suitable or least expensive arrangement.",
    ),
  ],
  "liability-insurance": [
    section(
      "Read the three limits in order",
      "When a quote uses three numbers for split liability limits, ask the provider to identify the bodily injury limit per person, bodily injury limit per accident and property damage limit per accident. Understand that the per-person limit and total accident limit serve different roles. Minimum requirements are a legal starting point, not an individualized assessment of the amount that could be needed after a serious loss.",
    ),
    section(
      "Keep your own vehicle protection separate",
      "Liability coverage for harm to others should not be confused with collision or comprehensive protection for your car. Ask the provider to explain the scenario you are concerned about and point to the coverage that would respond. Review uninsured motorist and medical protections independently. A broad phrase such as basic insurance does not give enough detail to compare contracts.",
    ),
  ],
  "full-coverage-insurance": [
    section(
      "Replace the label with a coverage list",
      "Ask the provider to show liability limits, collision and comprehensive deductibles, uninsured motorist terms, medical protection and optional benefits individually. A lender’s required protection may still leave optional decisions for you. Roadside assistance, rental reimbursement and gap coverage should be discussed explicitly rather than assumed to be included.",
    ),
    section(
      "Understand what the label cannot promise",
      "No policy label makes every event covered. Exclusions, territory, driver restrictions and settlement provisions still matter. If you have a specific concern, such as paid delivery work or customized equipment, disclose it and request a written explanation. Compare the resulting terms with other proposals using the same disclosed circumstances.",
    ),
  ],
  "new-drivers": [
    section(
      "Compare the household cost",
      "Ask how adding a new driver changes each vehicle’s policy and whether a separate policy is available. Compare the total cost and protection for the household using the same assumptions. Ask about driver training or student discounts only after confirming eligibility. Keep the provider’s explanation of who must be listed with the quote.",
    ),
    section(
      "Build coverage understanding along with driving experience",
      "Make sure the driver knows where to find proof of coverage, how to contact the insurer and what information to collect safely after an incident. Discuss permitted use of the vehicle and any restrictions. A low initial payment does not replace an understanding of the deductible and the contract. Ask the provider to explain terms in plain language before accepting.",
    ),
  ],
  "first-time-homeowners": [
    section(
      "Coordinate closing and insurance dates",
      "Ask your lender what evidence of coverage is needed, which parties must be listed and when coverage must start. Confirm the property description and rebuilding assumptions with the provider. If an inspection or repair is a condition of coverage, identify the deadline and responsibility before closing. Keep the written binder or policy confirmation with the closing documents.",
    ),
    section(
      "Create a starting home inventory",
      "List major belongings and keep purchase information or photographs in a secure place you can access after a loss. Ask whether the personal property limit and any category sublimits match your needs. Discuss valuables separately and review how property losses are settled. An inventory supports a more informed conversation without requiring you to send personal details to this website.",
    ),
  ],
  "home-insurance-coverage": [
    section(
      "Replacement cost and actual cash value differ",
      "Ask whether a covered loss is settled based on replacement cost or a depreciated amount, and whether the answer changes for the roof or particular belongings. Read any conditions for receiving additional replacement cost payments. Do not assume the same settlement method applies to every section of a policy.",
    ),
    section(
      "Read exclusions before adding endorsements",
      "Start by identifying the risks the policy excludes. Then ask which endorsements or separate policies can address concerns relevant to the property. Flood protection is a separate question to investigate rather than an automatic feature of a standard home contract. Compare the cost, limits and effective date of any additional protection with the rest of the proposal.",
    ),
  ],
};
export function enrich(page: Page) {
  const slug = page.path.split("/").filter(Boolean).at(-1) || "";
  if (page.kind === "city") page.sections.push(...(locations[slug] || []));
  if (page.kind === "vehicle")
    page.sections.splice(1, 0, ...(models[slug] || []));
  if (page.kind === "guide") page.sections.push(...(guideDetails[slug] || []));
  if (page.offer === "home" && !page.sources.includes("nationalHome"))
    page.sources.push("nationalHome");
  if (page.kind === "vehicle") {
    page.sources.push("iihs");
    const make = page.path.split("/")[3];
    if (["toyota", "honda", "ford"].includes(make)) page.sources.push(make);
  }
  return page;
}
