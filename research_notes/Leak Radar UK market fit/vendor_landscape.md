# Vendor Landscape: Leak Detection Analytics and Leakage-Operations Software Sold to UK Water Companies (as of Dec 2026)

Method note: research was done through web search result snippets. Direct page fetches failed for most trade-press and vendor domains (wateronline.com, smartwatermagazine.com, suez.com, xylem.com, thameswater.co.uk, find-tender.service.gov.uk, waternet.uk, tenderlake.com were not reachable from the research session's network). So claims below rest on search-engine summaries of those pages, not full reads. Figures from vendors or the utility's own press office are marked **[self-reported]**. Some sources carry dates later than the events they describe, and some disagree with each other. Those conflicts are noted where they occur.

---

## 1. What does each vendor actually offer (hardware vs analytics vs workflow), and which UK water companies use it?

### Takeaway
The UK market is split into single-signal detection vendors: acoustic (Ovarro, FIDO, Gutermann), satellite (Origin Tech, ASTERRA/SUEZ), fibre (Lightsonic), and flow/pressure/DMA analytics (Aquasuite, TaKaDu, Xylem Vue, Siemens). Above them sits a small layer of leakage-management/data platforms (Tetra Tech/RPS WaterNet, Xylem Vue). Several single-signal vendors bundle their own field app or "find and fix" service, but only for their own signal.

### Cited Findings

**Ovarro (EnigmaREACH, LeakNavigator)**: acoustic hardware + analytics + managed service + field app
- LeakNavigator is described as "the UK's first fully-managed, fixed network leakage service". It combines acoustic loggers, cloud software and Ovarro's in-house analysts, and sends points of interest (POIs) directly to the water company's field technicians via a mobile app — [Water Online, Jan 2023](https://www.wateronline.com/doc/fully-managed-fixed-network-leakage-service-launches-0001); [Water Magazine](https://www.watermagazine.co.uk/2023/02/17/fully-managed-fixed-network-leakage-service-launches/)
- EnigmaREACH comprises 32 or 64 acoustic loggers, "an app to guide technicians through logger deployment, retrieval and follow-up", and access to Ovarro's automated analytics platform. Ovarro ran trials with five UK water companies in targeted DMAs — [Water Online, Apr 2025](https://www.wateronline.com/doc/smarter-ways-to-find-more-leaks-faster-0001); [Water Industry Journal](https://www.waterindustryjournal.co.uk/water-company-leak-correlation-trials-deliver-efficiencies)
- EnigmaREACH has reached its fifth UK strategic deployment. Southern Water and Affinity Water were among the first to adopt it in AMP8 — [Water Online, Feb 2026](https://www.wateronline.com/doc/ovarro-expands-enigmareach-uk-roll-out-0001)
- Southern Water: in a 2024 LeakNavigator trial across 40 DMAs, category 1 alerts converted at 80%, and leakage fell in 35 DMAs **[self-reported]**. The work became business-as-usual across 47 DMAs — [Water Online, Nov 2024](https://www.wateronline.com/doc/leaknavigator-delivers-conversion-rate-for-southern-water-0001). Another report gives "up to 78% in April 2024", a conflicting figure probably from a different period — [Smart Water Magazine](https://smartwatermagazine.com/news/wiseonwater/leaknavigator-saves-millions-litres-water)
- Thames Water selected LeakNavigator for a three-year leakage reduction contract. One project installed 3,450 sensors across 106 DMAs — [Water Magazine, Nov 2023](https://www.watermagazine.co.uk/2023/11/23/leaknavigator-saves-millions-of-litres-of-water)
- Northumbrian Water began a LeakNavigator trial in Nov 2023, and the trial hit its nightline target — [Water Online, Sep 2024](https://www.wateronline.com/doc/ovarro-northumbrian-leakage-trial-achieves-nightline-target-0001); [Envirotech Online](https://www.envirotech-online.com/news/water-monitoring/165/ovarro/english-water-utility-firmrsquos-leakage-trial-achieves-nightline-target/63924)
- Ovarro claims a combined 20–25% increase in total leaks found across UK trials and a 30% reduction in field time lost to false positives **[self-reported]** — [Water Online, Apr 2025](https://www.wateronline.com/doc/smarter-ways-to-find-more-leaks-faster-0001)
- Ovarro has also claimed pinpoint leak detection on plastic pipes — [Water Magazine, Aug 2024](https://www.watermagazine.co.uk/2024/08/08/pinpoint-leak-detection-on-plastic-pipes-now-possible)

**Inflowmatix**: the brief lists it as "now Ovarro", but that is **not supported**. SUEZ took a minority stake in 2019 and acquired Inflowmatix in June 2021 — [Imperial College](https://www.imperial.ac.uk/news/231776/imperial-water-technology-startup-inflowmatix-acquired/); [SUEZ press release](https://www.suez.com/en/uk/news/press-releases/210622-with-the-acquisition-of-inflowmatix-suez-continues-to-consolidate-its-portfolio-of-digital-solutions-to-improve-water-infrastructures-performance); [Global Venturing](https://globalventuring.com/university/inflowmatix-slides-into-suez-group). No source found linking Inflowmatix to Ovarro.

**FIDO Tech**: AI acoustic classification (hardware-agnostic) plus its own sensor and a "find and fix" service
- FIDO AI analyses acoustic sensor sounds to separate leaks from background noise and estimate leak size/loss rate. Thames Water says it can "identify the leak location and how much water is being lost, so we can prioritise urgent leaks" — [Thames Water: Finding leaks with AI](https://www.thameswater.co.uk/always-fixing/finding-leaks-with-artificial-intelligence); [Thames Water AI leak detection project](https://www.thameswater.co.uk/about-us/innovation/ai-leak-detection)
- Thames credits AI with improving its follow-up investigation rate by up to 20% **[self-reported]**. This is not a lead-to-repair conversion rate — [Thames Water](https://www.thameswater.co.uk/always-fixing/finding-leaks-with-artificial-intelligence)
- United Utilities: a five-year framework contract with FIDO — [United Utilities newsroom](https://corporate.unitedutilities.com/corporate/newsroom/latest-news/meet-fido---the-ai-weapon-in-the-battle-to-beat-water-leaks); [Aquatech](https://aquatechtrade.com/news/utilities/british-fido-leak-solution-attracts-investment)
- Northumbrian Water: a reported 37% leakage reduction across 15 DMAs **[self-reported]** — [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/northumbrian-water-trials-ai-sensors-listen-underground-leaks)
- "FIDO Direct" was launched as an end-to-end solution, meaning FIDO moved from analytics into a service model — [Water Online, Jan 2023](https://www.wateronline.com/doc/fido-direct-launched-as-end-to-end-solution-to-solve-water-loss-0001)
- Microsoft collaboration on London water losses (2023) — [Water Magazine, May 2023](https://watermagazine.co.uk/2023/05/24/microsoft-and-fido-tech-launch-collaboration-to-drive-down-water-losses); [Microsoft](https://news.microsoft.com/source/features/sustainability/ai-tool-uses-sound-to-pinpoint-leaky-pipes-saving-precious-drinking-water/)
- Claimed accuracy figures vary between sources (>92% and >85%) **[self-reported]** — [Institute of Water](https://instituteofwater.org.uk/?p=15595); [Aquatech](https://aquatechtrade.com/news/utilities/ai-sensor-heralded-as-game-changer-for-leakage)

**Gutermann (ZONESCAN, AQUASCAN)**: acoustic loggers/correlators + cloud correlation
- Southern Water rolled out about 700 ZONESCAN NB-IoT loggers, described as a world-first mass roll-out — [WaterBriefing](https://www.waterbriefing.org/home/technology-focus/item/17361-southern-water-in-world-first-mass-roll-out-of-new-iot-leak-detection-technology)
- Thames Water bought 120 AQUASCAN 610 correlators (AMP6) — [Environmental Expert](https://www.environmental-expert.com/news/gutermann-supplies-120-aquascan-610-correlators-to-thames-water-628108)
- The ZONESCAN cloud compares neighbouring sensors' data daily to find quiet leaks — [Smart Water Magazine](https://smartwatermagazine.com/news/gutermann/gutermann-launches-worlds-first-nb-iot-based-water-leak-detection-technology). ZONESCAN HYDRO is also marketed in the UK — [Water Industry Journal](https://www.waterindustryjournal.co.uk/zonescan-hydro-supporting-water-utilities-in-the-drive-to-reduce-water-loss)

**Origin Tech (Origin Orbit, Origin No Dig, "Find and Fix")**: satellite/AI leak flags + repair service
- Thames Water signed a 13-month contract, the first UK company to "fully integrate" Origin Orbit into day-to-day leakage operations. Its 18/19-week trial found more than 800 leaks and an estimated 8.7 Ml/d **[self-reported]**. The contract is projected to save more than 100 Ml/d **[projection, self-reported]**. Sources give the start as March or May 2026 — [Thames Water, Apr 2026](https://www.thameswater.co.uk/news/2026/apr/thames-water-signs-landmark-leak-detection-contract-with-origin-tech-to-save-over-100-million-litres-of-water-per-day); [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25418-thames-water-signs-landmark-ai-tech-leak-detection-contract-with-origin-tech); [Water Magazine, May 2026](https://www.watermagazine.co.uk/2026/05/29/thames-water-signs-landmark-leak-detection-contract-with-origin-tech-to-save-over-100-million-litres-of-water-per-day/)
- Northumbrian Water uses the combined "Origin Find and Fix" (Orbit + No Dig repair) — [Smart Water Magazine](https://smartwatermagazine.com/news/northumbrian-water/northumbrian-water-taps-space-age-tech-detect-and-repair-leaks)
- NI Water signed a three-year Origin Orbit deal across its mains — [Irish News](https://www.irishnews.com/news/business/ni-water-to-deploy-ai-powered-satellite-system-to-detect-leaks-TZ2X6YGBSVEBDNS6LKYGU44URM/). NI Water separately awarded a satellite-imagery leakage detection contract worth about £7.08m (inc VAT), running 5 Mar 2026 to 4 Mar 2029 with extensions possible to 2033. The award is very likely the same deal, but this was not confirmed — [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25132-ni-water-awards-%C2%A37-million%20-contract-for-satellite-imagery-leakage-detection-services)
- Claimed search radius is 30 m in one source and 50 m in another. Origin says 92% of the leaks it finds are non-visible **[self-reported]**. Its claimed UK client count varies (11, 12 or 14 water companies) — [TechRound](https://techround.co.uk/?p=138855); [International Finance](https://internationalfinance.com/utilities/thames-water-announces-tie-up-with-origin-tech-identify-underground-leaks/)
- Origin is also developing "Origin Aura" with ESA support — [ESA Business Applications](https://business.esa.int/projects/origin-aura)

**ASTERRA (formerly Utilis), sold in UK/Ireland via SUEZ**: L-band SAR satellite leak flags, delivered as a survey service
- SUEZ provides ASTERRA Recover in the UK and Ireland "in conjunction with our technology partner, Utilis" — [SUEZ UK satellite leak detection](https://www.suez.com/en/uk/water-network-management/leakage/satellite-leak-detection)
- Affinity Water (2025): five survey areas covering 9,045 km of mains. ASTERRA delivered 763 likely leak locations across five data releases (Sep–Oct 2025), which crews verified acoustically. The headline result is 902 leaks found and about 1.26 bn litres/year recovered, with crews focused on less than 4% of the network **[self-reported by SUEZ]** — [SUEZ Affinity case study PDF](https://www.suez.com/-/media/suez-global/files/uk-files/case-studies/affinity-water-satellite-case-study.pdf); [SUEZ case study page](https://www.suez.com/en/uk/case-studies/satellite-leak-detection-delivers-results-affinity-water)
- United Utilities awarded a satellite leak detection contract to SUEZ Advanced Solutions UK (Find a Tender, 2025 notice) — [Find a Tender 044909-2025](https://www.find-tender.service.gov.uk/Notice/044909-2025)
- Other SUEZ UK satellite clients include SES Water and Northern Ireland Water — [SUEZ SES case study](https://suez.com/en/uk/case-studies/suez-satellite-leak-detection-transforms-water-management-for-ses-water); [SUEZ NI Water release](https://www.suez.com/en/uk/news/press-releases/northern-ireland-water-adopts-satellite-leak-detection-technology)
- SUEZ claims UK satellite programmes have identified nearly 25,000 leaks and saved more than 400m m³ **[self-reported, marketing]** — [SUEZ UK: How satellites saved...](https://www.suez.com/en/uk/news/how-satellites-saved-60m-of-drinking-water-in-2025); [SUEZ: From niche to normal](https://suez.com/en/uk/news/from-niche-to-normal-suez-satellite-leak-detection)

**Lightsonic (fibre-optic distributed acoustic sensing on Openreach fibre)**: a new signal source not on the brief's list
- Affinity Water awarded a roll-out contract in Aug 2025 — [New Civil Engineer](https://www.newcivilengineer.com/latest/affinity-water-awards-contract-for-roll-out-of-leak-detection-tech-using-fibre-optic-network-11-08-2025/)
- Southern Water is deploying it (Sep 2026) — [The Register](https://www.theregister.com/networks/2026/09/23/southern-water-taps-fiber-network-to-sniff-out-leaky-pipes/5298527); [NCE](https://www.newcivilengineer.com/latest/southern-water-uses-fibre%E2%80%91optic-sensing-to-tackle-leaks-as-drought-impacts-rise-24-09-2026/)
- Portsmouth Water plans a roll-out from Dec 2026 — [Computer Weekly](https://www.computerweekly.com/news/366652757/Portsmouth-Water-turns-tap-on-fibre-broadband-sensing-to-reduce-leaks)
- Lightsonic claims more than 4 Ml/d saved across about 650 km of UK network **[self-reported]** — [The Register](https://www.theregister.com/networks/2026/09/23/southern-water-taps-fiber-network-to-sniff-out-leaky-pipes/5298527)

**Xylem / Idrica (Xylem Vue, GoAigua)**: a vendor-agnostic data/analytics platform, the closest to multi-source fusion
- Xylem Vue is described as "a single, integrated, and vendor agnostic software and analytics platform". Yorkshire Water (Sheffield) used it to integrate and standardise data "regardless of its source", with Leak Detection, Leak Localization and Meter Data Analytics modules. The case-study headline claims a 57% leak reduction plus lower distribution main repairs **[self-reported, vendor case study]** — [Xylem Yorkshire Water case study](https://www.xylem.com/en-us/resources/case-studies/yorkshire-water-reduces-leaks-distribution-main-repairs-by-integrating-and-standardizing-data-into-single-platform/)
- (Pure Technologies, Xylem's pipe-condition business, was not researched; see Gaps.)

**Royal HaskoningDHV (Aquasuite)**: flow/pressure ML anomaly and burst detection
- SES Water describes itself as the first UK company to roll out smart leak-detection technology across its entire network, with sensors feeding Aquasuite for near real-time decisions and a 15% leakage-reduction target over three years — [SES Water](https://www.seswater.co.uk/about-us/news-and-resources/news/ses-is-first-uk-water-company-to-roll-out-smart-technology-across-entire-network-for-detecting-leaks); [Water Industry Journal](https://www.waterindustryjournal.co.uk/ses-water-smart-technology-is-a-first-for-super-fast-leak-detection)
- SES reports a 40% reduction in leak run time **[self-reported, vendor case study]**. The Aquasuite Burst module helped SES prioritise repairs during a cold snap — [Haskoning: run time](https://www.haskoning.com/en/projects/ses-water-achieves-a-reduction-in-leak-run-time); [Haskoning: cold snap](https://www.haskoning.com/en/projects/ses-water-reduces-leakage-related-disruption-during-a-major-cold-snap)
- SES also recruited "three new key technology partners" for leakage — [SES Water](https://www.seswater.co.uk/about-us/news-and-resources/news/ses-water-recruits-three-new-key-technology-partners-to-meet-its-ambitious-leakage-reduction-target)

**TaKaDu (Central Event Management, CEM)**: SCADA/flow/pressure anomaly detection and event management
- CEM is an analytics-based event detection and management system on SCADA data. It declares an "event" typically within 1 hour — [TaKaDu](https://takadu.com/)
- UK: Wessex Water signed a one-year pilot across the southern part of its 11,500 km network (date unclear, likely pre-2023). No follow-on was found — [The Water Network](https://thewaternetwork.com/article-FfV/wessex-water-takadu-sign-contract-4cA7nCPOSz5rEmkFIja_Dw); [Public Works](https://www.publicworks.com/doc/wessex-water-takadu-water-network-management-0001)
- Its main references are in Australia (Sydney Water since 2015, Hunter Water), Romania (Apa Vital) and others — [TaKaDu](https://www.takadu.com/news-and-updates/sydney-water-extends-its-contract-with-takadu-for-central-event-management-cem-for-higher-operational-efficiency/); [Water Online](https://www.wateronline.com/doc/apa-vital-deploys-takadu-s-central-event-cem-water-loss-operational-efficiency-0001)

**Siemens (SIWA LeakFinder)**: flow-data leak detection
- Siemens claims detection of leaks as small as about 0.2–0.25 l/s and leakage reductions of up to 50% **[self-reported]** — [Smart Water Magazine](https://smartwatermagazine.com/news/siemens/ai-powered-water-can-tech-clean-water-industry); [H2O Global News](https://h2oglobalnews.com/smart-solutions-for-a-persistent-problem-reducing-water-loss-with-ai/)
- Siemens is working with Thames Water on a meter data system for millions of smart meters, described as Siemens' largest grid-software implementation in water — [Smart Water Magazine](https://smartwatermagazine.com/news/siemens/ai-powered-water-can-tech-clean-water-industry). No named UK SIWA LeakFinder customer was found.

**Tetra Tech / RPS (WaterNet)**: leakage-management and reporting platform, and the incumbent "system of record"
- United Utilities awarded Tetra Tech a five-year agreement (announced 3 Feb 2026) for WaterNet. The platform "unifies data from across the utility's leak detection solutions" to support pipe-rehab decisions, demand management and compliance reporting. Rollout is planned for Spring/H1 2026, implemented with Cognizant and Accenture — [Tetra Tech investor release](https://investor.tetratech.com/news/news-details/2026/United-Utilities-Selects-Tetra-Tech-to-Provide-Water-Management-Technology-Solution-for-Leakage-Reduction-Program/default.aspx); [Business Wire](https://www.businesswire.com/news/home/20260202652453/en/); [RPS](https://www.rpsgroup.com/about-us/news/tetra-tech-s-waternet-to-power-united-utilities-push-to-make-every-drop-count/)
- WaterNet was developed by RPS (Rural Planning Services), which Tetra Tech acquired in 2023 (reported as US$641m; figure not verified against a primary source). The vendor site says 13 UK water companies use WaterNet for leakage management calculations **[self-reported]** — [Smart Water Magazine](https://smartwatermagazine.com/news/tetra-tech/united-utilities-selects-tetra-tech-leakage-reduction-technology); [WaterNet](https://waternet.uk/)
- RPS also holds an eight-year leak detection services contract with Thames Water, reported as about £70m for the Thames Valley — [RPS](https://www.rpsgroup.com/about-us/news/rps-signs-eight-year-leak-detection-services-contract-with-thames-water/)
- Bluefield Research covered UU's leak-management programme (paywalled) — [Bluefield](https://www.bluefieldresearch.com/research/united-utilities-dials-in-on-leak-management/)

**Syrinix**: pressure transient monitoring. Badger Meter acquired it (reported Jan 2023, about $17.9m; the amount is from a secondary source) — [BDO deal page](https://bdo.co.uk/en-gb/deals/sale-of-syrinix-limited-br-to-badger-meter-inc); [Flippa](https://flippa.com/blog/acquisitions/water-industry-acquisitions/)

**Wint**: commercial-building leak detection and auto shut-off. It is not a utility-network product, so not a direct competitor. It raised a $36m Series D **[self-reported]** — [Wint](https://wint.ai/); [Pulse 2.0](https://pulse2.com/wint-raises-36-million-series-d-to-scale-ai-powered-water-intelligence-platform/)

**Rezatec**: listed as a geospatial (satellite/airborne) data platform for water infrastructure monitoring — [Tracxn](https://tracxn.com/d/trending-business-models/startups-in-water-pipeline-monitoring/__yNF3yDkyCxog5mJiR9nq_E3-TekSed3adJRhykLl8Lc/companies). No current UK contract was found.

**Service contractors (find-and-fix labour)**: M Group's South West Water leakage detection contract was extended to Oct 2026 — [M Group](https://mgroupltd.com/news-insights/m-group-secures-extension-to-leakage-detection-contract-with-south-west-water/). RPS/Thames is listed above.

**Utility digital twins**: Northumbrian Water uses a digital twin built from existing data plus pressure sensors to find anomalies. Portsmouth Water's AMP8 leakage strategy relies on a digital twin. Scottish Water widened access to its network models from 5 users to 92 — [Portsmouth Water WRMP24 App 10C](https://www.portsmouthwater.co.uk/wp-content/uploads/2024/10/10C-fWRMP24-App-Leakage-Strategy_published_final.pdf); [Autodesk One Water blog, Nov 2026](https://www.autodesk.com/blogs/water/2026/11/10/after-ofwat-data-foundation-uk-water/)

### Inferences
- Each detection vendor (Ovarro, FIDO, Origin, ASTERRA/SUEZ, Lightsonic, Gutermann) generates leads from **its own** signal and pushes them to crews through its own app, report or service. Ovarro (POIs to a mobile app), Origin ("Find and Fix" with No Dig repair) and FIDO ("FIDO Direct") have each moved downstream into crew workflow, but only for their own leads.
- Thames Water shows the fragmentation clearly. It runs at least four parallel lead streams: 75k acoustic sensors, FIDO AI, Origin satellite, and Ovarro LeakNavigator. No source found shows those streams being fused or ranked in one vendor product.
- The products closest to Leak Radar's fusion layer are Xylem Vue (vendor-agnostic data integration plus leak detection/localisation modules) and Tetra Tech WaterNet (unifies data from multiple leak detection solutions, with regulatory reporting). Neither is publicly described as producing a cross-source, confidence-scored, ranked worklist with isolation planning and crew job packs.

### Gaps
- No evidence was gathered for: Bentley (OpenFlows/WaterSight), Autodesk Innovyze (Info360/InfoWater), Esri ArcGIS Utility Network, Trimble, AtkinsRéalis, Technolog, HWM/Hydreka, Echologics/Mueller, Aquarius Spectrum, Kamstrup, Itron, Sensus, Arqiva, Vodafone, Wipro/Accenture/Capgemini (beyond Accenture/Cognizant as WaterNet implementers at UU), Wateris, Vanti, Previsico, Aiimi, or Pure Technologies. Searches returned nothing relevant. Their UK leakage positioning remains unverified.
- No source documents isolation planning (valve shut lists, affected properties, critical customers) as a feature of any leakage product above. It may exist inside network-modelling tools (Info360, OpenFlows, Esri UN trace), but this was not verified.
- WaterNet's actual feature set (field workflow, outcome capture, ranking) could not be read because waternet.uk was unreachable.
- Xylem Vue's UK footprint beyond Yorkshire Water (Sheffield) was not established.

---

## 2. Does any vendor already do multi-source fusion + prioritisation + find-and-fix crew workflow + outcome tracking in one product?

### Takeaway
No public evidence was found of a single vendor product doing all four for UK water companies. The partial overlaps are Ovarro LeakNavigator/EnigmaREACH (single source + crew app + follow-up + conversion reporting), Xylem Vue (multi-source data + leak modules), and Tetra Tech WaterNet (multi-solution data unification + reporting, now at UU). This is the strongest evidence for Leak Radar's differentiation, but it rests on absence of evidence and on unread platform feature lists.

### Cited Findings
- Ovarro covers prioritisation (category 1 alerts), a field app for follow-up and conversion tracking (80% category 1 conversion at Southern Water). All of it is based on Ovarro acoustic data only — [Water Online, Nov 2024](https://www.wateronline.com/doc/leaknavigator-delivers-conversion-rate-for-southern-water-0001); [Water Online, Apr 2025](https://www.wateronline.com/doc/smarter-ways-to-find-more-leaks-faster-0001)
- Xylem Vue integrates data "regardless of its source", with leak detection and localisation modules — [Xylem](https://www.xylem.com/en-us/resources/case-studies/yorkshire-water-reduces-leaks-distribution-main-repairs-by-integrating-and-standardizing-data-into-single-platform/)
- WaterNet "unifies data from across the utility's leak detection solutions" for decision making and compliance reporting — [Tetra Tech](https://investor.tetratech.com/news/news-details/2026/United-Utilities-Selects-Tetra-Tech-to-Provide-Water-Management-Technology-Solution-for-Leakage-Reduction-Program/default.aspx)
- Origin couples detection with repair ("Find and Fix"), but only for satellite leads — [Smart Water Magazine](https://smartwatermagazine.com/news/northumbrian-water/northumbrian-water-taps-space-age-tech-detect-and-repair-leaks)
- Demand signal: NI Water is procuring a replacement Leakage Management System (T120) as SaaS + Data-as-a-Service, because its current system expires in Mar 2028. Reported values conflict (£5m, £10m, £14m) and so do the terms (5 years + 3×3-year options). One listing shows a close date of 22 Sep 2026, and award status is unknown — [Find a Tender 033551-2025](https://www.find-tender.service.gov.uk/Notice/033551-2025); [Find a Tender 058585-2025](https://www.find-tender.service.gov.uk/Notice/058585-2025); [Stotles](https://www.stotles.com/explore/notices/45ef3313-75ac-4c69-bbab-515baac848f9/leakage-management-system); [BWL Group](https://bwlgroup.co.uk/tender-search/t120-leakage-management-system-2/)
- Thames Water's £139.8m AMP8 framework for clean-water data logging and leak detection products (initial three years from Oct 2026, up to eight years, award expected by 29 Sep 2026) shows buyers procure hardware/logging as a separate lot — [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25450-thames-water-tenders-%C2%A31398-million-amp8-contract-for-clean-water-network-data-logging--leak-detection-products); [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/thames-water-launches-ps1398m-tender-data-logging-and-leak-detection)

### Inferences
- The competitive threat to Leak Radar is less a direct product clone and more three things: (a) the incumbent leakage-management system (WaterNet at 13 companies **[self-reported]**) adding a lead-ranking/workflow layer; (b) Xylem Vue extending from analytics into field workflow; (c) single-signal vendors (Ovarro, Origin, FIDO) expanding their apps to accept other vendors' leads.
- Formal "Leakage Management System" procurements (NI Water T120, UU/WaterNet) are the most likely route to market. They also mean Leak Radar may face incumbent platforms that already hold the DMA and reporting data.

### Gaps
- The full WaterNet and Xylem Vue feature lists (worklist ranking, job packs, outcome capture) could not be verified.
- Whether NI Water's T120 has been awarded, and to whom, is unknown.

---

## 3. Published UK results (conversion rates, Ml/d saved)

### Takeaway
Published UK metrics are vendor- or utility-reported, measured inconsistently (leaks found, Ml/d, conversion of category-1 alerts, investigation rate, run time) and rarely comparable. That inconsistency itself supports Leak Radar's standardised hit-rate/conversion tracking.

### Cited Findings
- Ovarro/Southern: 80% category-1 conversion, or up to 78% in Apr 2024, depending on the report **[self-reported]** — [Water Online](https://www.wateronline.com/doc/leaknavigator-delivers-conversion-rate-for-southern-water-0001); [Smart Water Magazine](https://smartwatermagazine.com/news/wiseonwater/leaknavigator-saves-millions-litres-water)
- Origin/Thames trial: more than 800 leaks, 8.7 Ml/d. The contract projection is more than 100 Ml/d **[self-reported]** — [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25418-thames-water-signs-landmark-ai-tech-leak-detection-contract-with-origin-tech)
- ASTERRA/SUEZ at Affinity: 763 flagged locations, 902 leaks found, 1.26 bn L/yr **[self-reported]** — [SUEZ PDF](https://www.suez.com/-/media/suez-global/files/uk-files/case-studies/affinity-water-satellite-case-study.pdf)
- FIDO/Thames: up to 20% better follow-up investigation rate. FIDO/Northumbrian: 37% leakage reduction in 15 DMAs **[self-reported]** — [Thames Water](https://www.thameswater.co.uk/always-fixing/finding-leaks-with-artificial-intelligence); [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/northumbrian-water-trials-ai-sensors-listen-underground-leaks)
- Aquasuite/SES: 40% reduction in leak run time **[self-reported]** — [Haskoning](https://www.haskoning.com/en/projects/ses-water-achieves-a-reduction-in-leak-run-time)
- Xylem Vue/Yorkshire: 57% leak reduction **[self-reported]** — [Xylem](https://www.xylem.com/en-us/resources/case-studies/yorkshire-water-reduces-leaks-distribution-main-repairs-by-integrating-and-standardizing-data-into-single-platform/)
- Lightsonic: more than 4 Ml/d across about 650 km **[self-reported]** — [The Register](https://www.theregister.com/networks/2026/09/23/southern-water-taps-fiber-network-to-sniff-out-leaky-pipes/5298527)
- Thames: acoustic sensors grew from 21,000 (2025) to more than 75,000 (2026), which Thames says "nearly doubled" detection accuracy **[self-reported]** — [NCE, Aug 2026](https://www.newcivilengineer.com/latest/thames-water-deploys-ai-satellites-and-75000-acoustic-sensors-to-tackle-leaks-during-extreme-heat-25-08-2026/); [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/thames-water-scales-up-ai-satellites-and-75000-acoustic-sensors-to-cut-leaks-as-drought-bites)
- Context: Environment Act interim leakage targets are -20% by Mar 2027 and -30% by Mar 2032 against 2017–18 — [Water Industry Journal](https://www.waterindustryjournal.co.uk/zonescan-hydro-supporting-water-utilities-in-the-drive-to-reduce-water-loss); [Defra water resources 2025–26](https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance)

### Inferences
- Satellite programmes report "leaks found per flag", acoustic vendors report "category-1 conversion", and analytics vendors report "% leakage reduction" or "run time". A neutral cross-source hit-rate ledger is not offered by anyone found.

### Gaps
- No independent (non-vendor, non-utility-PR) validation of any figure was found.

---

## 4. M&A, funding and partnerships (2021–2026) indicating consolidation

### Takeaway
Consolidation is real: large platform and meter vendors are buying analytics and sensing firms (Xylem–Idrica, Tetra Tech–RPS, Badger–Syrinix, SUEZ–Inflowmatix, SKion–FIDO). The specialist sensing start-ups (Origin, ASTERRA, Lightsonic) remain independent and win contracts one signal at a time.

### Cited Findings
- Xylem bought 25.1% of Idrica in Apr 2023 ($51m) and a further 35.9% at the Dec 10, 2024 close ($154m). Total consideration fair value was $637m. Idrica is folded into Xylem Vue — [Xylem press release](https://www.xylem.com/en-us/about-xylem/newsroom/press-releases/xylem-acquires-majority-stake-in-idrica-to-empower-water-utilities-with-intelligent-solutions/); [SEC 10-Q](https://www.sec.gov/Archives/edgar/data/1524472/000152447225000022/xyl-20250331.htm)
- Tetra Tech acquired RPS (2023), which brought in the WaterNet platform — [Smart Water Magazine](https://smartwatermagazine.com/news/tetra-tech/united-utilities-selects-tetra-tech-leakage-reduction-technology)
- Badger Meter acquired Syrinix (2023) — [BDO](https://bdo.co.uk/en-gb/deals/sale-of-syrinix-limited-br-to-badger-meter-inc)
- SUEZ acquired Inflowmatix (Jun 2021) — [SUEZ](https://www.suez.com/en/uk/news/press-releases/210622-with-the-acquisition-of-inflowmatix-suez-continues-to-consolidate-its-portfolio-of-digital-solutions-to-improve-water-infrastructures-performance)
- FIDO Tech: acquired by SKion Water GmbH with follow-on investment led by Emerald Technology Ventures (Sep 2022). A CRH Ventures-led Series B is also reported (date unclear; about $9.5m raised to date) — [Water Magazine](https://watermagazine.co.uk/2022/09/28/fido-tech-uk-undergoes-acquisition-and-major-investment-to-accelerate-growth-of-pioneering-water-leak-detection-ai); [Emerald](https://emerald.vc/emerald-tackles-water-loss-with-investment-in-ai-platform-fido-tech-ltd/); [Coverager](https://coverager.com/?p=209007). FIDO also partners with Oldcastle Infrastructure (US) — [WaterWorld](https://Www.waterworld.com/drinking-water/distribution/press-release/14297220/oldcastle-infrastructure-partners-with-fido-tech-on-leak-detection)
- ASTERRA (Utilis) rebranded in Aug 2021. Its only confirmed funding is a roughly $6m Series A (2021, Beringea). An "M&A offer" listed in Apr 2025 is unverified — [ASTERRA](https://asterra.io/resources/utilis-rebrands-to-asterra-and-is-presented-with-innovation-award-at-vip-celebration/); [PitchBook](https://pitchbook.com/profiles/company/159281-92); [Tracxn](https://tracxn.com/d/companies/asterra/__-lmTPdfQ6_uF4DRIFaMqqwEa6qmoMNifdg7E2pPqGDU); [Latka](https://getlatka.com/companies/asterra)
- Partnerships: SUEZ–ASTERRA (UK channel); Tetra Tech–Cognizant–Accenture (UU implementation); FIDO–Microsoft; Lightsonic–Openreach (fibre as a sensor) — sources as cited above.

### Inferences
- Two consolidators are positioned to become the UK "leakage operating system": Xylem (Vue/Idrica) and Tetra Tech (WaterNet plus RPS find-and-fix services). Both could plausibly build or buy a cross-source worklist and field layer. This is the main medium-term competitive risk to Leak Radar, and it also creates an exit or partnership logic.

### Gaps
- No 2025–2026 funding round was found for Origin Tech. Searches returned unrelated companies named "Origin".
- No Ovarro M&A activity from 2023–2026 was found.

---

## 5. Pricing models (where public)

### Takeaway
List prices are not public. The commercial models visible are managed service (Ovarro LeakNavigator), survey or data-release services (SUEZ/ASTERRA, Origin), fixed-term SaaS/platform agreements (WaterNet five years; NI Water T120 SaaS+DaaS), hardware frameworks (Thames £139.8m) and labour service contracts (RPS, M Group).

### Cited Findings
- Managed service: LeakNavigator bundles loggers, software and analysts — [Water Magazine](https://www.watermagazine.co.uk/2023/02/17/fully-managed-fixed-network-leakage-service-launches/)
- Satellite as a service: NI Water about £7.08m over three years with extension options; Affinity survey releases — [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25132-ni-water-awards-%C2%A37-million%20-contract-for-satellite-imagery-leakage-detection-services); [SUEZ PDF](https://www.suez.com/-/media/suez-global/files/uk-files/case-studies/affinity-water-satellite-case-study.pdf)
- Time-boxed platform contract: Origin/Thames for 13 months — [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25418-thames-water-signs-landmark-ai-tech-leak-detection-contract-with-origin-tech)
- Platform SaaS: WaterNet/UU for five years (value undisclosed); NI Water LMS SaaS+DaaS at £5–14m (conflicting) — [Tetra Tech](https://investor.tetratech.com/news/news-details/2026/United-Utilities-Selects-Tetra-Tech-to-Provide-Water-Management-Technology-Solution-for-Leakage-Reduction-Program/default.aspx); [BWL](https://bwlgroup.co.uk/tender-search/t120-leakage-management-system-2/)
- Hardware framework: Thames £139.8m data logging and leak detection products — [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25450-thames-water-tenders-%C2%A31398-million-amp8-contract-for-clean-water-network-data-logging--leak-detection-products)
- Services: RPS/Thames for eight years (about £70m reported) — [RPS](https://www.rpsgroup.com/about-us/news/rps-signs-eight-year-leak-detection-services-contract-with-thames-water/)
- Trade press notes a sector shift towards managed-service models to offset labour constraints — [Environmental Protection, Jun 2026](https://eponline.com/articles/2026/06/22/uk-water-utilities-turn-to-smart-tech-to-fight-leaks.aspx)

### Inferences
- No explicit outcome-based pricing (per Ml/d or per leak confirmed) was found in UK contracts, though satellite and managed services are implicitly outcome-oriented. Leak Radar's built-in outcome tracking would make an outcome-linked pricing option credible.

### Gaps
- No per-logger, per-km or per-DMA price points were found.

---

## 6. White spaces: what does no one do well?

### Takeaway
On the public evidence, the unclaimed space is the vendor-neutral layer between many lead sources and the crews: cross-source deduplication and confidence scoring, one ranked worklist, isolation and customer-impact planning, job packs, and closed-loop hit-rate tracking per source.

### Cited Findings
- Utilities run several parallel lead sources, for example Thames with acoustic sensors + FIDO AI + Origin satellite + Ovarro — [NCE, Aug 2026](https://www.newcivilengineer.com/latest/thames-water-deploys-ai-satellites-and-75000-acoustic-sensors-to-tackle-leaks-during-extreme-heat-25-08-2026/); [WaterBriefing](https://www.waterbriefing.org/home/contracts/item/25418-thames-water-signs-landmark-ai-tech-leak-detection-contract-with-origin-tech); [Water Magazine](https://www.watermagazine.co.uk/2023/11/23/leaknavigator-saves-millions-of-litres-of-water)
- Each vendor's crew-facing tool is tied to its own signal (Ovarro POI app; Origin Find and Fix; FIDO Direct) — sources as cited in section 1.
- Satellite leads still require acoustic verification by crews, so cross-signal corroboration is already done manually — [SUEZ Affinity PDF](https://www.suez.com/-/media/suez-global/files/uk-files/case-studies/affinity-water-satellite-case-study.pdf)
- Utilities are building their own digital twins and model access (Northumbrian, Portsmouth, Scottish Water) — [Autodesk blog](https://www.autodesk.com/blogs/water/2026/11/10/after-ofwat-data-foundation-uk-water/); [Portsmouth WRMP](https://www.portsmouthwater.co.uk/wp-content/uploads/2024/10/10C-fWRMP24-App-Leakage-Strategy_published_final.pdf)

### Inferences
- White spaces, ranked by evidence strength:
  1. **Cross-source fusion and confidence scoring** (acoustic + satellite + fibre + DMA flow/pressure + contacts + smart meters). No vendor claims it publicly. Utilities corroborate manually.
  2. **Source-agnostic hit-rate and conversion ledger**. Each vendor reports its own metric. Nobody benchmarks satellite against acoustic against DMA leads per £ or per crew-hour.
  3. **Isolation planning and customer impact inside the leakage workflow**. Not mentioned in any leakage product found. It likely sits in hydraulic-model or GIS tools (unverified).
  4. **AI assistant over leakage data**. No UK leakage vendor claim was found (not exhaustively searched).
- Leak Radar's 3D twin and radar UX is the weakest differentiator. Digital twins are already being built by utilities and by Xylem, Bentley and Autodesk-type vendors.
- Leak Radar overlaps with, and risks displacement by, three groups: WaterNet (the incumbent LMS/reporting layer at a claimed 13 companies), Xylem Vue (vendor-agnostic integration), and Ovarro (crew app plus conversion tracking on acoustic leads). An integration or partner stance towards single-signal vendors (consuming Origin/ASTERRA/FIDO/Ovarro outputs) looks necessary, not optional.

### Gaps
- No analyst (Bluefield or GWI) market-share data was accessible.
- No customer-voice evidence (for example utility leakage managers describing pain in merging lead sources) was found in this pass. It would strengthen the white-space claim.
