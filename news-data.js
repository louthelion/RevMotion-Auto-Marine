/* RevMotion Auto & Marine — news data store.
   Rendered by news.js on news.html (served as /news).
   Fleet pattern (same shape as Family First Equity Group's news-data.js
   and Nuvexa IQ's MARKET_NEWS): dated editions of full-story briefings,
   read in full on the page, newest first.

   DATA CONTRACT — one story record:
     id          unique slug, never reused
     lane        "central-florida" | "world" | "coming" | "market"
     headline    the story headline
     dateISO     story date, YYYY-MM-DD
     dateDisplay the same date written out, e.g. "November 19, 2026"
     body        array of paragraph strings — the FULL story, in plain
                 language, written from the source's reporting
     source      the source's name, in plain text
     sourceDate  the source's date, written out

   There is deliberately NO link or URL field in this model: stories
   never link out, so a click-out door is impossible by construction.
   Sources are named in plain text at the end of each story so readers
   can verify the reporting themselves.

   SCOPE: car and boat news, plus the MARKET lane (stock-market
   coverage) added by the owner's ruling of November 20, 2026 —
   every company page carries market talk alongside its own subject.
   The parked-company rule still governs the selling side: news and
   information only — no offers, no listings, no RevMotion prices,
   no buying or selling calls to action, no lead capture. Market
   stories report index moves in percentages and points, in plain
   language, and are information only — never investment advice.

   DAILY EDITOR PASS — how to update:
     1. Set REVMOTION_NEWS_EDITION to the new edition date.
     2. Add each new story as a record at the TOP of REVMOTION_NEWS
        (news.js also sorts newest first, so order is a backstop).
     3. Research each story from a real source first; never invent a
        story, number, date, price or quote. Credit the source in
        the source / sourceDate fields, in plain text.
     4. Keep old stories in the file — they are the archive. */
var REVMOTION_NEWS_EDITION = {
  dateISO: "2026-12-31",
  dateDisplay: "Thursday, December 31, 2026"
};

var REVMOTION_NEWS = [
  {
    id: "fort-lauderdale-small-craft-advisory-new-years-eve-2026-12-31",
    lane: "central-florida",
    headline: "Off Fort Lauderdale, a Small Craft Advisory runs through New Year's Eve evening as seas build to 6 to 9 feet, occasionally 11",
    dateISO: "2026-12-31",
    dateDisplay: "December 31, 2026",
    body: [
      "The National Weather Service in Miami, in its 2:36 a.m. coastal waters forecast on Wednesday, December 30, put a Small Craft Advisory in effect from 3 p.m. that afternoon through Thursday evening for the waters from Deerfield Beach to Ocean Reef, out 20 nautical miles. SFL Today reported that Wednesday ran north winds 10 to 15 knots, becoming northeast 15 to 20 in the afternoon, with seas 4 to 6 feet, occasionally to 8, wave detail north 6 feet at 6 seconds and west 3 feet at 4 seconds, and the Intracoastal Waterway at a moderate chop, with showers likely late in the day.",
      "Wednesday night stepped up: northeast winds 20 to 25 knots, seas 5 to 8 feet, occasionally to 10, wave detail northeast 8 feet at 7 seconds, and the Intracoastal still at a moderate chop. The forecast synopsis put Atlantic seas at 3 to 5 feet for most of Wednesday, rising to 6 to 8 feet by evening and into the night, with Gulf Stream hazards of sustained winds 20 to 25 knots and seas of 6 to 8 feet beginning Wednesday night. The west wall of the Gulf Stream sat 7 nautical miles east of Port Everglades, on the forecast's December 28 fix.",
      "Thursday, December 31 — New Year's Eve — is the peak on this forecast: northeast winds 20 to 25 knots and seas 6 to 9 feet, occasionally to 11, wave detail north 9 feet at 7 seconds, the Intracoastal at a moderate chop and a chance of showers until late afternoon. Thursday night holds the same 6 to 9 feet, occasionally to 11, with the Intracoastal rough in exposed areas. Friday, New Year's Day, eases only a notch, to northeast 15 to 20 knots and seas 5 to 7 feet, occasionally to 9.",
      "The first real window back, on the same forecast, is the weekend: Saturday northeast 10 to 15 knots with seas 2 to 4 feet, occasionally to 5, and Sunday east 10 to 15 knots with seas 2 to 3 feet. This story reports a dated December 30 forecast as information about the New Year's Eve period; it is not a current forecast for December 31, and boaters should check the latest National Weather Service forecast before going out."
    ],
    source: "SFL Today, citing National Weather Service Miami coastal waters forecast, 2:36 a.m. EST, December 30, 2026",
    sourceDate: "December 30, 2026"
  },
  {
    id: "orlando-i4-sr535-ramps-closed-january-8-2026-12-31",
    lane: "central-florida",
    headline: "Orlando drivers: I-4 ramps at SR 535 in Lake Buena Vista stay closed through January 8, and some downtown SR 408 work ends today",
    dateISO: "2026-12-31",
    dateDisplay: "December 31, 2026",
    body: [
      "Holiday-week drivers using Interstate 4 at Lake Buena Vista face a continuous closure of the SR 535 ramps in both directions, posted on the Florida Department of Transportation's CFLRoads lane-closure list for Orange County from December 27, 2026, through January 8, 2027. Orlando Citizen, reporting from the list at its 6:30 a.m. check on Wednesday, December 30, said the listing offers no detour text for the SR 535 ramps. A second I-4 item runs on a daytime clock: a northbound single-lane closure from SR 528 to north of Sand Lake Road, posted December 28 through January 4, from 7 a.m. to 7 p.m.",
      "Downtown, the Central Florida Expressway Authority's SR 408 alerts divide the calendar between work ending December 31 and work running into the new year. Two daytime Carter Street single-lane closures — Tampa Avenue to Rio Grande Avenue, and Orange Blossom Trail to Hicks Avenue — run December 28 to 31, from 7:30 a.m. to 4:30 p.m., alongside a continuous Carter Street single-lane closure from Rio Grande Avenue to Orange Blossom Trail, posted from 7 a.m. December 7 to 7 a.m. December 31, and a Long Street daytime lane closure running December 28 to 31.",
      "Longer work stays in place well past New Year's Day. Eastbound Anderson Street work runs from November 2 to January 31, 2027, and the Long Street road closure runs from October 5, 2026, to January 31, 2027. The Authority's miscellaneous-projects ramp lane closures reached their final posted day on Wednesday, December 30: SR 429 ramp lane closures at CR 437, West Road, Plant Street, New Independence Parkway, Schofield Road and CR 535, and SR 528 ramp lane closures at Dallas Boulevard, Innovation Way, the Goldenrod Road toll plaza, Tradeport Drive and Boggy Creek Road, all listed December 28 to 30, 6:30 a.m. to 6:30 p.m. each day. No SR 417 alert appeared in the lists checked.",
      "Two other project notes round out the picture from the same check. In Sanford, School Street remains under a continuous closure from December 27 to January 3, from North Elder Road to U.S. 17, for the I-4 Truck Parking project, with the project page posting a detour via Orange Boulevard and North Elder Road. On SR 19 at Cherry Lake Road, nightly single-lane paving closures with flagging, 7 p.m. to 7 a.m., ran December 28 through the morning of December 30, and no Wednesday-night closure was listed in that entry. Closure dates and hours can change, so drivers should check the current FDOT and CFX lists before a trip. This story is road information only."
    ],
    source: "Orlando Citizen, citing FDOT District 5 / CFLRoads Orange County lane-closure list and Central Florida Expressway Authority alert lists, read December 30, 2026",
    sourceDate: "December 30, 2026"
  },
  {
    id: "kia-telluride-soul-instrument-panel-recall-2026-12-31",
    lane: "world",
    headline: "Kia recalls 92,940 Telluride and Soul vehicles because the instrument panel can fail to show speed and warning lights",
    dateISO: "2026-12-31",
    dateDisplay: "December 31, 2026",
    body: [
      "Kia is recalling 92,940 vehicles in the United States because a software defect can keep the instrument panel from displaying the speedometer, the tire-pressure warning and other safety warning lights. Citizen reported on December 30 that the recall covers certain 2024 Telluride and 2024–2025 Soul models, and that the combined Kia and Nissan software recalls reported that day totaled 289,557 vehicles. Claims Pages, also reporting December 30 and citing the National Highway Traffic Safety Administration (NHTSA), put the Kia figure at the same 92,940 vehicles, with the same type of instrument-panel defect.",
      "An instrument panel that goes blank takes away the information a driver relies on most: how fast the vehicle is going and whether a safety system is warning about a problem such as low tire pressure. Both reports said dealers will update the instrument panel software free of charge, and that neither Kia nor Nissan had received reports of accidents or injuries tied to these software issues.",
      "Kia owners do not have to wait for a letter to check. Affected Kia vehicle identification numbers are expected to become searchable on January 6, and until then Kia owners can call 1-800-333-4542, Citizen reported. Checking a VIN on NHTSA.gov is the surest way to confirm whether a specific vehicle is included, because a recall covers only certain vehicles of the named model years, not every one built.",
      "This recall was reported in the same week as a separate Nissan recall of 196,617 model-year 2026 Kicks and Sentra vehicles over a rearview camera image problem, covered in yesterday's edition below. The two actions are different defects on different vehicles. This story is safety information only."
    ],
    source: "Citizen and Claims Pages, citing the National Highway Traffic Safety Administration",
    sourceDate: "December 30, 2026"
  },
  {
    id: "porsche-electric-718-boxster-gts-debut-2026-12-31",
    lane: "coming",
    headline: "Porsche sets February 23, 2027 debut for the electric-only 718 Boxster, and confirms the top version will be called GTS",
    dateISO: "2026-12-31",
    dateDisplay: "December 31, 2026",
    body: [
      "Porsche has put a date on its next sports car: the new 718 Boxster will be unveiled on February 23, 2027, and it will be sold as an electric model only. InsideEVs reported on December 30 that the debut comes after several delays and development setbacks, and that Porsche confirmed the sportiest version of the car will wear the GTS badge, a name the brand has traditionally reserved for its go-faster models. That confirmation ends reporting that the top trims might still rely on combustion power.",
      "The GTS name surfaced in a teaser: Porsche showed the rear badging of the 718 GTS in a video about the history of the Boxster, with the lettering on the centrally mounted charging port at the rear. The report said the charging door retracts inside the bumper to reveal a CCS2 port beneath, presumably the connector choice for Europe, with a NACS port expected for the North American market. Those connector details are the report's expectation for North America, not a Porsche announcement.",
      "Under the body, the layout is unusual for an electric car. Instead of a flat skateboard battery under the floor, the 800-volt pack is mounted behind the seats and in front of the rear wheels, where the gasoline engine of the previous-generation car used to sit — an arrangement the report says enables a lower seating position and a weight distribution similar to a mid-engined car. The new 718 will be rear-wheel drive only, will offer rear-wheel steering, and will get an E-Shift mode that simulates gear changes with steering-wheel paddles, paired with synthesized sounds of a six-cylinder boxer engine.",
      "Porsche said the top-spec 718 will sprint from zero to 60 miles per hour in less than three seconds and reach a top speed of over 155 miles per hour. What Porsche has not announced is just as clear: power output, battery capacity, driving range and price are all still unannounced, and no price is stated here. This story is news and information only, ahead of the February 23, 2027 reveal."
    ],
    source: "InsideEVs, reporting Porsche's confirmation",
    sourceDate: "December 30, 2026"
  },
  {
    id: "miami-beach-charter-boat-channel-marker-2026-12-30",
    lane: "central-florida",
    headline: "Miami Beach charter boat hits a channel marker in Biscayne Bay; two people taken to hospitals",
    dateISO: "2026-12-30",
    dateDisplay: "December 30, 2026",
    body: [
      "A charter boat with seven people aboard hit a channel marker in northern Biscayne Bay at about 3:30 p.m. on Monday, December 28, near Normandy Shores, a Miami Beach neighborhood close to the Kennedy Causeway. Hullside reported on December 29 that two of the seven were taken to hospitals, one of them declared a trauma alert, and that everyone who had been on the boat was accounted for, according to Miami Beach Fire officials. The Florida Fish and Wildlife Conservation Commission (FWC) is investigating, and no cause has been reported.",
      "Medics took one person to the Ryder Trauma Center at Jackson Memorial Hospital and the other to Mount Sinai Medical Center, Local 10 reported, and its helicopter filmed emergency crews at a dock with the damaged boat. Miami-Dade Fire Rescue paramedics had responded to reports of injured people, NBC 6 South Florida said, and WSVN also described the boat as a charter. As of early Tuesday, none of the three stations' reports said how badly the two were hurt or whether they were passengers or crew, and the boat and the company that ran the trip were not named.",
      "For context, hitting a fixed object was the most common primary type of reportable boating accident in Florida in 2025. FWC's 2025 Boating Accident Statistical Report counted 243 such collisions out of 694 cases, or 35 percent, with collisions between vessels second at 156 and no other type passing 40. FWC's glossary counts anything fixed above or below the water, so that total is not limited to channel markers and says nothing about what happened on Monday. Miami-Dade County had the second-most reportable accidents of any Florida county, behind Monroe County, which covers the Keys.",
      "A vessel that hits a navigation marker can also owe the Coast Guard a report: a federal rule, 33 CFR 70.05-20, requires one when the marker is a federal aid to navigation or one of the private aids the federal rules cover, and the news reports do not say who maintains this marker. This story is news and information only; the cause of Monday's crash is for the FWC investigation to determine."
    ],
    source: "Hullside, citing Local 10, NBC 6 South Florida, WSVN and the FWC 2025 Boating Accident Statistical Report",
    sourceDate: "December 29, 2026"
  },
  {
    id: "miami-small-craft-advisory-ends-dec-28-2026-12-30",
    lane: "central-florida",
    headline: "Off Miami, a Small Craft Advisory ended at 10 a.m. Monday and Tuesday was the cleanest window before a New Year's Eve build",
    dateISO: "2026-12-30",
    dateDisplay: "December 30, 2026",
    body: [
      "The National Weather Service in Miami, in its 2:41 a.m. coastal waters forecast on Monday, December 28, kept a Small Craft Advisory in effect until 10 a.m. that morning for the waters from Deerfield Beach to Ocean Reef, out 20 nautical miles — the tail of a passing cold front. SFL Today reported that Monday ran north winds 15 to 20 knots, diminishing to 10 to 15 in the afternoon, with seas 3 to 5 feet, occasionally to 6, wave detail north 5 feet at 6 seconds, and the Intracoastal at a moderate chop. The synopsis named strengthening northwesterly winds in the wake of the front, with advisory conditions across the Atlantic waters through the morning and Gulf Stream hazards of a moderate to fresh breeze with seas of 3 to 6 feet, easing to 3 to 5 feet in the afternoon.",
      "Monday night was the first ease: north winds 5 to 10 knots, seas 2 to 4 feet, occasionally to 5, and the Intracoastal down to a light chop. Tuesday, December 29, held that window — northwest winds 10 to 15 knots, seas 2 to 4 feet, occasionally to 5, wave detail north 4 feet at 8 seconds, and a light chop inside — and the synopsis called for marine conditions to improve on Tuesday with seas decreasing to 2 to 4 feet.",
      "The build returns after that, on the same forecast as reported: Tuesday night seas back to 3 to 5 feet, Wednesday northeast 10 to 15 knots and 3 to 5 feet, and Wednesday night — New Year's Eve — northeast 15 to 20 knots with seas 4 to 6 feet, occasionally to 8, choppy in exposed areas on the Intracoastal, with a chance of showers late. Thursday held the same 4 to 6 feet before Friday eased to 3 to 5 feet.",
      "The same report re-verified the South Florida boat-show calendar: the Discover Boating Miami International Boat Show runs February 10–14, 2027, in Miami Beach, the Palm Beach International Boat Show follows March 17–21, 2027, along Flagler Drive in West Palm Beach, and the Fort Lauderdale International Boat Show returns October 27–31, 2027. This story reports a dated December 28 forecast as information about this holiday week; it is not a current forecast for December 30, and boaters should check the latest National Weather Service forecast before going out."
    ],
    source: "SFL Today, citing National Weather Service Miami coastal waters forecast, 2:41 a.m. EST, December 28, 2026",
    sourceDate: "December 28, 2026"
  },
  {
    id: "ford-f-series-50-years-2026-12-30",
    lane: "world",
    headline: "Ford says the F-Series will finish 2026 as America's best-selling truck for a 50th straight year",
    dateISO: "2026-12-30",
    dateDisplay: "December 30, 2026",
    body: [
      "Ford said on December 29 that its F-Series is expected to finish 2026 as America's best-selling truck brand for the 50th consecutive year, a streak the company and its coverage date to 1977, with more than 34 million F-Series trucks sold in that time. CarBuzz reported that Ford called the result with three sales days still left in the year, basing the claim on industry-reported data from 1977 through November 2026, and that a Chevrolet comeback in the final month looked very unlikely on those numbers.",
      "Through November 2026, customers purchased 702,427 F-Series trucks in the United States, Ford said in its statement, quoted by the Detroit Free Press: each one a choice of F-150 or Super Duty, a pickup or a chassis cab. Ford spokesman Said Deep told the Free Press that early estimates show the year finishing with more than 780,000 F-Series sold, and that Ford expects its 2026 lead to extend to about 220,000 trucks over the Chevrolet Silverado and 345,000 over Ram. Ford's statement called 50 years as America's best-selling truck an achievement worth celebrating, but not a finish line, with the company's focus already on the next 50 years.",
      "The title depends on how trucks are counted, and both Detroit rivals claim a version of it. Ford combines all F-Series sales, including the F-250, F-350 and F-450 Super Duty, so the Chevrolet Silverado 1500 alone could still outsell the F-150 by itself. General Motors combines Chevrolet Silverado and GMC Sierra sales and claims the company-level lead. Cox Automotive spokesman Mark Schirmer summed the split up for the Free Press this way: the Ford F-Series is the best-selling pickup in America, and General Motors sells the most full-size pickup trucks in total. Through September 2026, CarBuzz put Ford at 561,508 F-Series sales, against 325,348 pickups for Ram and 413,383 for the Chevrolet Silverado lines combined.",
      "What comes next, on CarBuzz's reporting, is continuity rather than a redesign: changes for 2027 to the F-Series and its Raptor variant were minor, and Ford is expected sometime in 2027 to bring back the Lightning name on an extended-range electric pickup, with a gasoline engine carried to keep a medium-sized battery charged. Those are reported expectations for a future model, not an announcement of a truck on sale today. Final full-year 2026 sales totals have not yet been published; Ford's 50-year claim rests on its estimates and the November lead."
    ],
    source: "Detroit Free Press and CarBuzz, reporting Ford's December 29, 2026 statement",
    sourceDate: "December 29, 2026"
  },
  {
    id: "nissan-kicks-sentra-rearview-camera-recall-2026-12-30",
    lane: "world",
    headline: "Nissan recalls 196,617 Kicks and Sentra cars from 2026 because the rearview camera can go blank or distorted",
    dateISO: "2026-12-30",
    dateDisplay: "December 30, 2026",
    body: [
      "Nissan North America is recalling 196,617 model-year 2026 Kicks and Sentra vehicles in the United States because a software error may cause the rearview camera to intermittently display a blank or distorted image. The National Highway Traffic Safety Administration (NHTSA) acknowledged the recall in a letter dated December 28, 2026, under campaign number 26V833; Nissan's own number for the recall is R26B9. The recall covers 98,967 Kicks and 97,650 Sentra vehicles.",
      "The defect, described in Nissan's Part 573 safety recall report to NHTSA, is a software logic error inside the LG DA2.0 audio display controller. It can disrupt camera signal processing or stop the screen from switching to the rearview camera display after a particular sequence at vehicle start-up, so the image may be unavailable, delayed, distorted or intermittently blank when the vehicle is shifted into Reverse. The component is listed in the federal filing as back-over prevention software, under Federal Motor Vehicle Safety Standard 111.",
      "The affected Kicks were built from May 16, 2025, to July 7, 2026, and the affected Sentras from October 20, 2025, to July 1, 2026, at Nissan's Aguascalientes plants in Mexico, in vehicles equipped with the LG DA2.0 audio display system. Nissan's report logged six technical reports and 37 warranty claims received between October 19, 2025, and November 1, 2026, and reported no accidents or injuries connected with the issue. Nissan decided to conduct the recall on December 15, 2026.",
      "The remedy is a software update, not a parts replacement: dealers will update the AV Controller Assembly software, free of charge, using a USB drive at a dealership visit — the update is not delivered over the air — and Nissan's report estimates the work at less than 30 minutes. Vehicle identification numbers in this recall became searchable on NHTSA.gov on December 18, 2026, and owner notification letters are expected to be mailed starting January 29, 2027. Owners may contact Nissan customer service at 1-800-647-7261. This story is safety information only."
    ],
    source: "National Highway Traffic Safety Administration recall acknowledgement and Nissan Part 573 report, campaign 26V833",
    sourceDate: "December 28, 2026"
  },
  {
    id: "clearwater-seminole-boat-ramp-rebuild-2026-12-29",
    lane: "central-florida",
    headline: "Clearwater to close all eight Seminole Street boat ramp lanes for a rebuild",
    dateISO: "2026-12-29",
    dateDisplay: "December 29, 2026",
    body: [
      "Clearwater is planning to shut all eight launch lanes at its Seminole Street Boat Ramp, at 201 Seminole Street, for up to 45 days while workers replace the underwater concrete ramps. The Walls Report, reporting from Clearwater City Council and city records on December 28, 2026, said the City Council unanimously approved the restoration contract. City staff is aiming for a February start.",
      "The restoration contract, for $1,227,273.23, goes to Florida Solid Solutions LLC, doing business as Florida Seawall Solutions, of High Springs, Florida, after the city received four bids. The city put the total restoration project budget at $6,752,000, including $5 million from Penny for Pinellas and $1,752,000 from the city's General Fund. Those are public project figures reported by the source, not prices for any company service.",
      "City marine and aviation staff estimated that closing all the ramps together would save about $443,000 compared with the lowest bid to build in phases, and the contractor plans to pour concrete in place to speed up the job. The existing submerged concrete has deteriorated and cracked; the work includes replacing it, stabilizing the material beneath the ramps and protecting against erosion. An earlier phase addressed the floating docks and above-water parts of the ramps.",
      "The entire contract allows 180 calendar days from the notice to proceed, and the contractor and the city will set the schedule after that notice. The city plans to alert users before the closure, and staff told council the marinas would remain unaffected. The exact closure date was not yet confirmed in the report, so boaters should watch for the city's own notice before planning a launch there."
    ],
    source: "The Walls Report",
    sourceDate: "December 28, 2026"
  },
  {
    id: "bugatti-w16-mistral-royale-2026-12-29",
    lane: "coming",
    headline: "Bugatti reveals one-off W16 Mistral Royale painted like a Type 41 Royale",
    dateISO: "2026-12-29",
    dateDisplay: "December 29, 2026",
    body: [
      "Bugatti showed the W16 Mistral Royale on December 22, 2026, a one-off roadster built through its Sur Mesure programme. Revline Drive reported that a Bugatti customer was looking around the company's Remise Nord building in Molsheim when he saw the Type 41 Royale Binder Coupé de Ville, liked it enough to order a W16 Mistral in its colours, and that this car is the only one.",
      "The car it copies began as a roadster for Armand Esders, a French textile industrialist, and the Paris coachbuilder Henri Binder later rebodied it as a Coupé de Ville in light silver and deep blue, over a chassis painted red. The Mistral uses all three colours: the body is Argent Silver, the front splitter, sills and rear diffuser are blue-tinted carbon that Bugatti calls Blue Royale Carbon, and the red is in thin lines around the wheels and along the lower front edge. Revline Drive noted that splitting the paint was harder than it sounds, because on a Mistral the C-shaped line along the side is pressed into the bodywork, so the only place to divide the colours is horizontally.",
      "Inside and on the details, the Royale theme continues. The Royale was the first Bugatti to wear Rembrandt Bugatti's Dancing Elephant as a radiator mascot, and here it is milled into the aluminium engine cover and filled in with Royal Blue. The interior blue, named Bleu Roi, came from the exact shade of a presentation case for a book about the Chiron — the leather on the case had changed colour over the years, no existing sample matched, and Bugatti kept making samples until the customer was happy. The door panels and centre tunnel are white woven leather, the gear selector is wood, and the outline of the Binder car is milled into the knee pads and appears again on the armrest.",
      "Under the cover, the engineering is standard Mistral: the 8.0-litre quad-turbo W16 makes 1,600 PS. Bugatti has not announced the price or named the owner, and no price is stated here. This story is news and information only."
    ],
    source: "Revline Drive, citing Bugatti",
    sourceDate: "December 22, 2026"
  },
  {
    id: "miami-gale-warning-christmas-2026-12-29",
    lane: "central-florida",
    headline: "Gale warning off Miami on Christmas Day: seas built to 9 to 13 feet, occasionally 17, that night",
    dateISO: "2026-12-29",
    dateDisplay: "December 29, 2026",
    body: [
      "The National Weather Service in Miami, in its 2:41 a.m. coastal waters forecast on Christmas Day, replaced the previous Gale Watch with a Gale Warning in effect through that evening for the waters from Deerfield Beach to Ocean Reef. SFL Today reported on December 25, 2026, that the day ran north winds 25 to 30 knots, with seas 5 to 7 feet, occasionally to 9, building to 8 to 11 feet, occasionally to 14, that afternoon — and that the night was the peak.",
      "For the Miami zone — Deerfield Beach to Ocean Reef, out 20 nautical miles — the forecast carried northeast winds 25 to 30 knots that night, diminishing to 20 to 25 after midnight, seas 9 to 13 feet, occasionally to 17, subsiding to 8 to 11 feet, occasionally to 14, after midnight, wave detail north 12 feet at 9 seconds, and the Intracoastal very rough in exposed areas. Biscayne Bay was no refuge either: a Small Craft Advisory was in effect through Saturday morning, with north winds 20 to 25 knots and rough conditions that day and night, easing only to choppy on Saturday.",
      "One zone north, Jupiter Inlet to Deerfield Beach also carried the Gale Warning through that evening, with north winds 25 to 30 knots, seas building to 9 to 12 feet, occasionally to 15, that afternoon, and that night northeast 20 to 25 knots with gusts to 30 and seas 8 to 11 feet, occasionally to 14. Even Lake Okeechobee was posted with a Small Craft Advisory through late that night, north winds 20 to 25 knots and rough lake waters. The synopsis described gale conditions in the Atlantic and Gulf waters that day and hazardous marine conditions through at least Saturday, with Gulf Stream hazards of northerly winds 25 to 35 knots and seas 8 to 14 feet.",
      "The lay-down was real but slow, according to the same forecast as reported: Saturday off Miami still ran northeast 20 to 25 knots and seas 7 to 10 feet, occasionally to 13, and the first honest window on the board was Sunday — northeast 10 to 15 knots, seas 2 to 4 feet, occasionally to 5, and a light chop on the Intracoastal, with a chance of showers. This is a dated December 25 forecast, reported here as information about that holiday period; it is not a current forecast for December 29, and boaters should check the latest National Weather Service forecast before going out."
    ],
    source: "SFL Today, citing National Weather Service Miami coastal waters forecast, 2:41 a.m. EST, December 25, 2026",
    sourceDate: "December 25, 2026"
  },
  {
    id: "market-wrap-2026-11-20",
    lane: "market",
    headline: "Wall Street's worst week since April 2025 ends in a rout: S&P 500 and Dow in correction, Nasdaq's 2026 gains gone",
    dateISO: "2026-11-20",
    dateDisplay: "November 20, 2026",
    body: [
      "Friday was the hardest day of a brutal week on Wall Street. The Nasdaq Composite plunged 5.28%, losing 1,261.47 points — the second-largest one-day points drop in the index's history. The S&P 500 fell 3.70%, or 265.44 points, its seventh straight losing session. The Dow Jones Industrial Average dropped 1.93%, or 949.73 points.",
      "Both the S&P 500 and the Dow are now in correction territory, meaning each has fallen more than 10% from its recent record high. The Nasdaq's drop erased every gain it had made in 2026, leaving it down about 2.7% for the year. For the full week, the Dow fell 8%, the S&P 500 fell 8.6%, and the Nasdaq fell 10% — the market's worst week since the first week of April 2025, when tariff announcements sent stocks into a tailspin.",
      "Two forces drove the selling: investors are unwinding the artificial-intelligence trade that led the market for two years, and minutes from the Federal Reserve's October meeting, released Wednesday, pointed to further interest-rate increases ahead. The VIX, Wall Street's fear gauge, jumped 26% on Friday to near 36."
    ],
    source: "Investopedia, Markets News",
    sourceDate: "November 20, 2026"
  },
  {
    id: "ai-trade-unwinds-2026-11-20",
    lane: "market",
    headline: "The AI trade unwinds: Nvidia falls 14% in a day, and even Anthropic's record IPO cannot lift the market",
    dateISO: "2026-11-20",
    dateDisplay: "November 20, 2026",
    body: [
      "The stocks that led the market up led it down. Nvidia, the bellwether of the AI boom, fell 14% on Friday, leading the Dow's decliners; its shares have lost about a third of their value in two weeks. Advanced Micro Devices dropped 13%, and Broadcom, Marvell Technology, and Micron each posted double-digit declines.",
      "Not even the biggest IPO on record could change the mood. Anthropic, the AI lab that debuted on Thursday — its shares jumped to $111.50 from an $83 IPO price and closed that day around $97 — fell nearly 9% on Friday to around $89 in its second session.",
      "The retreat spread well beyond chips: Meta Platforms fell 6%, and Tesla and SpaceX each fell 8%. Away from stocks, bitcoin traded around $59,000, its lowest level since June, gold futures fell 4%, oil futures rose 1.1%, and the yield on the 10-year Treasury note eased to 4.94% from 5.05% the day before."
    ],
    source: "Investopedia, Markets News",
    sourceDate: "November 20, 2026"
  },
  {
    id: "orange-county-boating-hearing-2026-12-01",
    lane: "central-florida",
    headline: "Orange County sets December 1 hearing on new boating speed and wake zones for local lakes",
    dateISO: "2026-11-20",
    dateDisplay: "November 20, 2026",
    body: [
      "Boaters on some of Central Florida's busiest lakes could soon be running under new speed and wake rules. Orange County is proposing changes to Chapter 8 of the county code, its Boats and Water Safety ordinance, and the plan goes to a public hearing before the Board of County Commissioners on Tuesday, December 1, 2026, at 2:00 p.m. in the Commission Chambers at 201 South Rosalind Avenue in Orlando. Residents may attend and comment.",
      "The proposal would designate idle speed, no wake areas and slow speed, minimum wake areas in certain portions of Big Sand Lake, the Butler Chain of Lakes, the Conway Chain of Lakes, Lake Hart, Lake Jessamine, Johns Lake, Lake Mary Jane and Lake Pickett. It would also designate a swim area and vessel-exclusion zone in a portion of Lake Butler. The county has already created a Swim Area and Vessel Exclusion (SAVE) zone at Egret Island, also called Bird Island, on Lake Butler: the swim area is marked by buoys, and no vessel of any kind may operate inside it.",
      "The changes are Phase II of the county's work to bring Chapter 8 up to date with current Florida law on boating safety zones. The county's Environmental Protection Commission held its own public hearing on the proposal on November 17, 2026. If the commissioners adopt the ordinance on December 1, it takes effect after approval by the Florida Fish and Wildlife Conservation Commission. Until then, the posted markers and the existing rules on each lake remain the ones to follow."
    ],
    source: "Orange County Government, Boats & Water Safety Ordinance (ocfl.net)",
    sourceDate: "November 17, 2026"
  },
  {
    id: "hyundai-elantra-2027-reveal",
    lane: "coming",
    headline: "Hyundai reveals the 2027 Elantra: bigger, bolder, with a hybrid to follow",
    dateISO: "2026-11-19",
    dateDisplay: "November 19, 2026",
    body: [
      "Hyundai has officially revealed the new Elantra at the 2026 Los Angeles Auto Show. The Elantra is Hyundai's second-best-selling model in America, and the new car follows the same playbook as the recently revealed Tucson: bigger, bolder styling and more room inside. The car was first shown in June for the Korean market, where it is sold as the Avante.",
      "The new Elantra is 3.4 inches longer overall, with a wheelbase 1.2 inches longer and a body 1.2 inches wider than the car it replaces. Rear-seat passengers gain 1.1 inches of legroom, 0.4 inch of headroom and 0.9 inch of shoulder room, and the trunk grows from 14.2 to 16.9 cubic feet. Hyundai quotes a drag coefficient of 0.26 for the new shape. Inside, a 12.9-inch infotainment screen runs Hyundai's newest Android Automotive-based operating system, with physical controls for climate and audio kept below it, and a 9.9-inch instrument display ahead of the driver.",
      "Standard models use a revised naturally aspirated 2.0-liter four-cylinder with 147 horsepower and 132 pound-feet of torque, paired with a CVT. The hybrid pairs a 1.6-liter four-cylinder with a more powerful electric motor and a slightly larger battery pack, making 155 horsepower in total, and Hyundai estimates 53 mpg combined for the most frugal configuration. The hybrid also gets Stay Mode, which lets owners run the climate and sound systems off the hybrid battery for up to half an hour.",
      "The first of the new Elantras will reach dealers early next year as 2027 models, starting with the non-hybrid cars; the hybrid follows soon after, as a 2028 model. Each version comes in three trim levels: SE, SEL Sport and Limited. Hyundai has not announced pricing. Speaking to media at the show, Hyundai Motor North America CEO Randy Parker noted that sedans account for over 20 percent of Hyundai sales, saying: 'While others have walked away from this segment, we have never left.'"
    ],
    source: "CarBuzz report on the Hyundai reveal",
    sourceDate: "November 19, 2026"
  },
  {
    id: "lamborghini-temerario-spyder-unveil",
    lane: "world",
    headline: "Lamborghini unveils the Temerario Spyder, its first Spyder with a retractable hard top",
    dateISO: "2026-11-19",
    dateDisplay: "November 19, 2026",
    body: [
      "Lamborghini has unveiled the Temerario Spyder in Sant'Agata Bolognese, Italy, and in Los Angeles: an open-top version of its V8 hybrid supercar, and the first Lamborghini Spyder ever fitted with a retractable hard top, where every Spyder before it used a fabric roof. The launch also marks 50 years of open-top series-production Lamborghinis, a line that began with the 1976 Silhouette.",
      "The fully electric hard top stows in a patented vertical position behind the seats, driven by ten electric actuators instead of a traditional electro-hydraulic system. The cycle takes about 17 seconds and can be performed at speeds of up to about 31 mph. Lamborghini says stowing the roof this way lowers the car's center of gravity by 3 mm compared with the closed configuration, without changing its weight distribution. Two hexagonal cowls behind the seats mark the Spyder out from the coupe, and the seats carry a three-stage neck warmer for cooler top-down days.",
      "The powertrain carries over from the coupe unchanged: a twin-turbocharged 4.0-liter V8 paired with three electric motors, producing a combined 907 horsepower and 590 pound-feet of torque. Lamborghini quotes 0 to 62 mph in 2.8 seconds and a top speed of 213 mph, the same as the fixed-roof car. Pricing has not yet been announced."
    ],
    source: "AutoGuide report on the Lamborghini announcement",
    sourceDate: "November 19, 2026"
  },
  {
    id: "rossinavi-seazens-launch",
    lane: "world",
    headline: "Rossinavi launches Seazens, a 47.5-meter adventure yacht built around her tenders",
    dateISO: "2026-11-12",
    dateDisplay: "November 12, 2026",
    body: [
      "Italian shipyard Rossinavi has launched its latest custom superyacht, Seazens, in Viareggio, Italy. The 47.5-meter adventure yacht, previously known as Project Berserk 47, is the shipyard's first purpose-designed adventure yacht, built to combine long-distance cruising with the flexibility to explore remote destinations.",
      "Seazens has a steel hull and an aluminum superstructure, with a gross tonnage below 500 GT. Her exterior design was developed in-house by Rossinavi, naval architecture is by Arrabito Naval Architects, and the interiors by The Touch Studio use organic forms, timber finishes and natural stone. She accommodates up to 11 guests across five cabins, including a full-beam owner's suite on the main deck, and her indoor beach club on the lower deck includes a gym, sauna and shower facilities.",
      "The design is organized around the owner's activities on the water. The main-deck cockpit can carry two large tenders measuring 37 feet and 21 feet, launched and recovered by a concealed crane with an 8.6-meter boom and a lifting capacity of up to 5.5 tonnes; when the tenders are deployed, the same deck converts into an outdoor lounge. Twin Caterpillar C32 ACERT engines are expected to give a maximum speed of about 15 knots and a cruising speed of 12 knots, with a projected range of approximately 4,000 nautical miles at 10 knots. The launch is a construction milestone rather than a delivery: Rossinavi has not confirmed a final delivery date."
    ],
    source: "Rossinavi launch announcement via PressMare",
    sourceDate: "November 12, 2026"
  },
  {
    id: "pearl-100-hybrid-fort-lauderdale-premiere",
    lane: "coming",
    headline: "Pearl 100 Hybrid makes its world debut at Fort Lauderdale, the builder's first hybrid flagship",
    dateISO: "2026-11-11",
    dateDisplay: "November 11, 2026",
    body: [
      "British builder Pearl Yachts used the 2026 Fort Lauderdale International Boat Show to introduce the Pearl 100 Hybrid, a new 30-meter flagship and the first hybrid propulsion installation in the company's range. The show's organizer had listed the model among its 2026 world-debut yachts ahead of the event, which ran October 28 to November 1, and Pearl's announcement of the world premiere notes that the model was also named a finalist in the show's Best of Show Awards.",
      "The hybrid system is an e-Motion installation that connects two MAN V12 diesel engines, each rated at 2,000 horsepower, with two radial-flux permanent-magnet electric motors through a twin-shaft arrangement. The published arrangement is intended to support different operating modes, including periods of electric propulsion and the ability to supply the yacht's hotel loads from an associated power pack. Pearl's release sets out the concept and the equipment; it does not publish independently verified fuel-saving or performance figures.",
      "The raised-pilothouse yacht carries five en-suite guest cabins, including a main-deck owner's suite with a private foredeck terrace and a second full-beam suite amidships on the lower deck, plus separate accommodation for four or five crew. Exterior styling and naval architecture are by Dixon Yacht Design, and the interiors are by Kelly Hoppen Interiors. The Pearl 100 Hybrid extends a range that had already moved into the over-24-meter market with the Pearl 82."
    ],
    source: "Superyacht Guide report on the Pearl Yachts announcement",
    sourceDate: "November 11, 2026"
  }
];
