# UK water utilities: in-house leakage tech stacks, digital twins and innovation projects (fit for "Leak Radar")

Method note: Research done 2 Dec 2026, mainly through web search result summaries. Direct page fetches were blocked in this session for www.thameswater.co.uk and www.computerweekly.com, so claims from those pages are based on search snippets and trade press re-reporting. Some figures come from search-engine summaries of pages that were not opened in full. Before quoting a number externally, check it against the linked primary page. Items older than 2025 are dated.

## 1. Company-by-company leakage technology stacks (loggers, satellite, AI, platforms, control centres, twins; named vendors)

### Takeaway
Every large company now layers several detection streams on top of DMA flow analysis: fixed acoustic loggers, satellite, fibre-optic DAS, drones, smart/AMI meters and AI analytics. Each stream usually comes from a different vendor (Origin/Utilis-style satellite, Suez, Lightsonic/Openreach, FIDO, Honeywell, Netmore/Connexin, Tetra Tech, Qatium). That is direct evidence of the multi-source, multi-portal situation a fusion and worklist layer would sit on top of. Thames, Southern, Affinity and Portsmouth were the most active adopters in 2026. Coverage of the smaller WaSCs/WoCs (SES, Bristol, Wessex, Scottish Water, Welsh Water) is thin.

### Cited Findings

**Thames Water**
- Acoustic sensor estate grew from about 21,000 (2025) to more than 75,000 (Aug 2026). Thames says the technology has "nearly doubled" leak detection accuracy. — [Thames Water news, Aug 2026](https://www.thameswater.co.uk/news/2026/aug/thames-water-uses-satellites-ai-and-thousands-of-acoustic-sensors-to-hunt-down-leaks-as-south-east-drought-pressure-intensifies); [New Civil Engineer, 25 Aug 2026](https://www.newcivilengineer.com/latest/thames-water-deploys-ai-satellites-and-75000-acoustic-sensors-to-tackle-leaks-during-extreme-heat-25-08-2026/); [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/thames-water-scales-up-ai-satellites-and-75000-acoustic-sensors-to-cut-leaks-as-drought-bites)
- Conflicting earlier count: one report said more than 50,000 acoustic loggers installed, with 100,000 expected by mid-2027. — [Geomechanics.io summary](https://www.geomechanics.io/news/article/thames-water-leak-detection-rollout-ai-and-75000-sensors-explained-for-engineers)
- Satellite: signed a 13-month contract with Origin Tech in May 2026. Thames is described as the first British water company to fully integrate "Origin Orbit" into day-to-day leakage operations. A 19-week trial found more than 800 leaks, an estimated 8.7 Ml/d saved. One case study dates the contract to March 2026 instead (dates conflict). — [Water Industry Journal](https://www.waterindustryjournal.co.uk/using-satellites-ai-and-acoustic-sensors-to-hunt-down-leaks-as-south-east-drought-intensifies); [Yahoo News UK](https://uk.news.yahoo.com/thames-water-using-satellites-ai-040000372.html); [Marluc case study](https://marluc.co.uk/case-studies/thames-water-satellite-leak-detection)
- Fixing more than 1,000 leaks a week. Leakage down more than 15% since 2019/20. — [NCE](https://www.newcivilengineer.com/latest/thames-water-deploys-ai-satellites-and-75000-acoustic-sensors-to-tackle-leaks-during-extreme-heat-25-08-2026/)
- About 1.2m smart meters installed over a decade; target of up to 3m by 2035. — [Thames Water hosepipe ban release, Nov 2025](https://www.thameswater.co.uk/news/2025/nov/hosepipe-ban-lifted-for-thames-water-customers) (via search summary)
- Network digital twin: a third-party newsletter (Apr 2026) claims Thames has built a predictive digital twin with up to 20% leakage reduction in trial areas. Not corroborated in Thames releases, so treat as unverified. — [Water Matters](https://www.watermatters.life/p/water-smart-how-ai-is-detecting-leaks-before-they-happen)

**Anglian Water**
- Newmarket "shop window" digital twin (2019): built by Black & Veatch with EMAGIN's HARVI AI, under the "Future Water Company, Today" programme. Goals for Newmarket included zero leakage and bursts. — [Smart Water Magazine (2019)](https://smartwatermagazine.com/news/black-veatch/anglian-water-hires-black-veatch-create-one-worlds-first-water-utility-digital); [New Civil Engineer (Sep 2019)](https://www.newcivilengineer.com/latest/anglian-water-launches-trial-digital-twin-system-27-09-2019/); [Smart Energy](https://www.smart-energy.com/industry-sectors/smart-water/the-worlds-first-water-utility-digital-twins/)
- Anglian uses Qatium, a hydraulic modelling app built on EPANET, so field technicians can use the network model without a control-room modeller. Pressure sensor data still has to be imported into modelling software in the control room. Qatium has sped up leak handling. (Computer Weekly, c.2025; page not fetchable.) — [Computer Weekly](https://www.computerweekly.com/news/366609457/How-digital-models-help-Anglian-Water-manage-leaks)
- Strategic Pipeline Alliance digital twin, with Costain. This covers capital pipeline delivery, not leakage ops. — [Costain](https://www.costain.com/solutions/case-studies/strategic-pipeline-alliance-digital-twin-project/)
- 2019 Ofwat innovation response described a "DMA DNA" idea that analyses usage patterns within a DMA to locate leakage. — [Anglian response to Ofwat (2019)](https://www.ofwat.gov.uk/wp-content/uploads/2019/07/Ofwat-innovation-response-Anglian-Water.pdf)
- No 2025–26 status update on Newmarket was found (gap).

**Severn Trent**
- ML leakage model built with Capgemini that filters "five billion data points" (c.2018, old). — [Computing](https://www.computing.co.uk/news/3067478/severn-trent-uses-machine-learning-to-help-reduce-leaks); [Smart Water Magazine](https://smartwatermagazine.com/news/severn-trent/severn-trent-creates-machine-learning-help-tackle-leakage-filtering-five-billion)
- PR24 plan cites a 16% leakage reduction and use of smart meter data to target active leakage intervention. — [Severn Trent PR24 main plan](https://www.stwater.co.uk/content/dam/stw/about_us/pr24/sve04-main-plan.pdf)
- Trialled drones (including "drone in a box") for thermal leak detection (early 2025). A July 2026 report credits drones and no-dig repair for a record 16% five-year reduction, with a further 15% planned. — [Enlit](https://www.enlit.world/library/severn-trent-trials-drones-for-water-leak-detection)
- Leads an Ofwat-funded "Dark Fibre" project that uses fibre-optic cables beside mains as leak sensors. — [Ofwat leakage page](https://www.ofwat.gov.uk/households/supply-and-standards/leakage/)
- Severn Trent's digital twins are wastewater-side (Siemens STW twin; Xylem Vue for WwTW energy). — [Siemens](https://www.siemens.com/en-us/company/insights/severn-trent-wastewater-digital-twin/); [Xylem](https://www.xylem.com/en-uk/resources/case-studies/xylem-vue-severn-trent-water-digital-twin-to-optimise-energy-and-emissions-in-wwtps/)
- 2023 Asset Intelligence & Innovation strategy prospectus. — [Severn Trent AII prospectus](https://www.severntrent.com/content/dam/stw-plc/innovation/aii-prospectus-1.pdf)
- 2025–26 leakage was 17.1% of DI; met or beat its forecast. — [EA water resources 2025–26](https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance)

**United Utilities**
- Satellite leak scanning with Suez (announced May/June 2025). Trialled in Tameside, then expanded to all five counties. — [UU newsroom](https://corporate.unitedutilities.com/corporate/newsroom/latest-news/taking-to-the-skies-to-detect-water-leaks/); [Water Magazine, Jun 2025](https://www.watermagazine.co.uk/2025/06/20/taking-to-the-skies-to-detect-water-leaks/)
- Nov 2025 Find a Tender notice: "Satellite-Based Leakage Detection and AOI Management", meaning a re-procurement of the satellite service. — [Find a Tender 073171-2025](https://www.find-tender.service.gov.uk/Notice/073171-2025)
- Feb 2026: reported five-year contract with Tetra Tech for its WaterNet platform. WaterNet pulls together data from leak detection tools to support rehab decisions, demand management and compliance reporting. This is a direct fusion/consolidation analogue. (Search-summary claim; primary release not opened.) — [Bluefield Research](https://www.bluefieldresearch.com/research/united-utilities-dials-in-on-leak-management/)
- Dynamic Network Management (DNM) appears in the PR24 supply-demand enhancement case as a way to improve leak detection targeting. UU's innovation pages describe DNM mainly on the wastewater side. — [UUW61 enhancement case (Oct 2023)](https://www.unitedutilities.com/globalassets/z_corporate-site/pr24/supplementary-documents/uuw61r.pdf); [UU Innovation Lab 5](https://www.unitedutilities.com/corporate/about-us/innovation/innovation-lab/innovation-lab-5-categories/)
- Runs an "Innovation Lab" open-call accelerator, now in its fifth round. — [UU Innovation Lab 5](https://www.unitedutilities.com/corporate/about-us/innovation/innovation-lab/innovation-lab-5-categories/)
- Leakage in AMP7 reached its lowest-ever level but was below the regulatory target. In 2025–26 it cut 6.09 Ml/d a year against 7.37 needed. — [UU governance report 2026](https://unitedutilities.annualreport2026.com/media/035pbw4k/governance-report-2026.pdf); [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/englands-leakage-stands-231-ml-d-above-its-2027-target-a-20-cut-on-2017-18)

**Yorkshire Water**
- AI leak-detection trial suggested false alarms could drop by up to 60% while finding more true leaks (dated c.2021–22). — [Water Innovation Fund case study](https://waterinnovation.challenges.org/case-studies/essential-maintenance-leaks/)
- Advanced metering (AMI) framework with Netmore and Connexin, to identify continuous flow and leaks. — [H2O Global News](https://h2oglobalnews.com/yorkshire-water-to-drive-leakage-and-pcc-reductions-with-advanced-metering-framework/)
- Completed a south Yorkshire pressure management programme saving about 0.58 Ml/d. — [WaterBriefing](https://www.waterbriefing.org/home/company-news/item/22989-yorkshire-water-completes-pressure-management-programme-to-reduce-leaks)
- Works with Aiimi, an AI/data firm also linked to Anglian and Northumbrian. — [Consultancy.uk](https://www.consultancy.uk/news/44293/northumbrian-water-partners-with-aiimi-for-ai-transformation)
- Leads PipeUP, a shared leakage data portal (WBC6, 2026); see section 2.
- 2025–26 leakage was 19.8% of DI; met its forecast. — [EA 2025–26](https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance)
- No evidence found for programmes branded "Leakage Labs" or "Mission Zero" (gap).

**Southern Water**
- About 24,000 acoustic sensors on a 15,500 km network, sending data "straight back to the control centre". Weekly leakage cut by more than 15% from Apr 2024 to Apr 2025. — [WaterBriefing](https://www.waterbriefing.org/home/company-news/item/23708-southern-water-reports-record-year-for-finding-and-fixing-leaks)
- Sep–Oct 2026: deploying Lightsonic DAS on Openreach fibre, with ML to separate leak noise from traffic and roadworks. — [The Register, 23 Sep 2026](https://www.theregister.com/networks/2026/09/23/southern-water-taps-fiber-network-to-sniff-out-leaky-pipes/5298527); [Water Magazine, 14 Oct 2026](https://www.watermagazine.co.uk/2026/10/14/southern-water-deploys-lightsonic-technology-to-reduce-leaks-in-fresh-water-supply-and-strengthen-infrastructure-resilience/); [NCE](https://www.newcivilengineer.com/latest/southern-water-uses-fibre%E2%80%91optic-sensing-to-tackle-leaks-as-drought-impacts-rise-24-09-2026/)
- Satellite is listed in its leak toolkit (older document). — [Southern Water PDF](https://www.southernwater.co.uk/media/dx2jr0t4/finding-and-fixing-more-leaks2.pdf)

**Affinity Water**
- Lightsonic/Openreach DAS pilot over about 650 km at five locations (reported Mar 2026). It found more than 100 leaks in three months, saving about 2 Ml/d. — [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/fibre-optic-sensing-trial-detects-more-100-leaks-affinity-waters-network); [The Fast Mode](https://www.thefastmode.com/technology-solutions/47649-lightsonic-openreach-turn-fibre-optics-into-leak-detection-sensors)
- Smart meter coverage about 1.3% of households in one 2026 table (third-party; check against EA). — [AquaIoT stats](https://aquaiot.co.uk/uk-water-leakage-statistics/)

**Portsmouth Water**
- Rolling out Openreach fibre sensing from winter/December 2026. Claims technicians find up to 4x more leaks. — [Computer Weekly](https://www.computerweekly.com/news/366652757/Portsmouth-Water-turns-tap-on-fibre-broadband-sensing-to-reduce-leaks); [Telecoms.com](https://www.telecoms.com/fibre/portsmouth-water-turns-to-fibre-to-sniff-out-leaks); [Sustainable Business Magazine](https://sustainablebusinessmagazine.net/technology/portsmouth-water-deploys-fibre-leak-detection-this-winter/)
- WRMP24 leakage strategy describes a fixed acoustic network covering about 90% of metallic pipes. — [Portsmouth WRMP24 App 10C (2024)](https://www.portsmouthwater.co.uk/wp-content/uploads/2024/10/10C-fWRMP24-App-Leakage-Strategy_published_final.pdf)
- Leakage rose more than 10% in 2025–26, as it also did at SES, Cambridge and Wessex. — [EA 2025–26](https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance)

**South East Water**
- Uses "advanced monitoring and detection tools, Smart Networks and satellite technology" over 9,000 miles of main. No vendors named; page undated. — [South East Water](https://www.southeastwater.co.uk/about/our-work/plans-to-reduce-leaks/)

**SES Water**
- The only item found is an older report of a Vodafone partnership for an "intelligent water network". No 2026 tech announcements found. Leakage rose more than 10% in 2025–26. — [EA 2025–26](https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance)

**Wessex Water (and Bristol Water; no separate data found)**
- Smart metering rollout with Honeywell (Nov 2025) to find leaks faster; a key AMP8 item. Leakage was 22.1% of DI in 2025–26 and rose more than 10%. — [Water Magazine, 27 Nov 2025](https://www.watermagazine.co.uk/2025/11/27/wessex-water-and-honeywell-team-up-on-smart-metering-technology-roll-out/); [EA 2025–26](https://www.gov.uk/government/publications/water-resources-2025-2026-analysis-of-the-water-industrys-annual-water-resources-performance/water-resources-2025-to-2026-analysis-of-the-water-industrys-annual-water-resources-performance)

**South West Water**
- Uses acoustic monitoring, satellite imagery, drones and leak detection dogs. Repaired more than 26,700 leaks in 12 months. — [WaterBriefing](https://www.waterbriefing.org/home/company-news/item/26086-south-west-water-repairs-more-than-26700-leaks-over-last-12-months); [H2O Global News](https://h2oglobalnews.com/south-west-water-26700-leak-repairs/)
- Nov 2026: regulators say leakage is 18.5% above forecast and rising. SWW has six weeks to produce an action plan. This is a strong near-term "pain" signal. — [ITV West Country, 5 Nov 2026](https://www.itv.com/news/westcountry/2026-11-05/water-company-putting-customers-at-risk-of-having-no-supply-regulators-claim)
- SWW's AI work with the University of Exeter is sewer-focused (blockages). — [Water Magazine, Nov 2025](https://www.watermagazine.co.uk/2025/11/27/12000-extra-pairs-of-eyes-how-ai-helps-south-west-water-unblock-the-pipes/)

**Northumbrian Water / Essex & Suffolk**
- Trialling FIDO Tech AI acoustic analysis, about 6.4 Ml/d saved in a six-month pilot. Also uses drones in rural areas and "Origin Find and Fix". — [Water Industry Journal](https://www.waterindustryjournal.co.uk/leak-tech-covers-record-ground-for-northumbrian-water); [Waterindustryhub summary](https://www.waterindustryhub.com/leak-detection-water-sector-uk.html)
- Trialled the "Jellyfish" meter-clip device, with B4T software to find and prioritise leaks, jointly with Welsh Water. — [Smart Energy](https://www.smart-energy.com/regional-news/europe-uk/northumbrian-water-welsh-water-trial-smart-water-leakage-detection/)
- Partnered with Aiimi on an AI/data transformation. Earlier Innovation Festival hackathons gave coders access to its leakage data. — [Consultancy.uk](https://www.consultancy.uk/news/44293/northumbrian-water-partners-with-aiimi-for-ai-transformation); [Utility Week](https://utilityweek.co.uk/strategies-tackling-leakage/)

**Welsh Water (Dŵr Cymru)**
- Leads the Ofwat-funded "Managing Background Leakage" project to redefine the detectable limit of leakage (c.2022). Co-trialled Jellyfish/B4T with NWL. — [Water Innovation Fund case study](https://waterinnovation.challenges.org/case-studies/essential-maintenance-leaks/)

**South Staffs / Cambridge Water**
- Leads "Space Eye" (WBC5, May 2025) with Quub, using micro-satellites to image the UK pipe network continuously, with ML leak detection. Operational satellites targeted for 2026. Award reported as about £1.31m. Cambridge Water leakage rose more than 10% in 2025–26. — [Water Innovation Fund B5 winners](https://waterinnovation.challenges.org/news-updates/b5-winners/); [Ofwat WBC5 decision doc](https://www.ofwat.gov.uk/wp-content/uploads/2025/06/Ofwat-Innovation-Fund-Water-Breakthrough-Challenge-5-innovation-competition-decision-document_1.pdf)

**Scottish Water**
- No relevant 2025–26 leakage-technology sources were returned (gap).

**Industry-level**
- England's leakage is 231 Ml/d above its 2027 target, a 20% cut on 2017–18. — [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/englands-leakage-stands-231-ml-d-above-its-2027-target-a-20-cut-on-2017-18)
- Water UK Leakage Routemap. — [Water UK](https://water.org.uk/news-views-publications/news/leakage-routemap-revolutionise-reduction-leaks)

### Inferences
- The typical 2026 large-company stack is: fixed acoustic loggers (tens of thousands), one or two satellite providers, fibre DAS in some regions, AMI/smart meters, DMA flow/pressure telemetry, a hydraulic model, and a work management system. These come from 4–7 vendors. Leak Radar's pitch, fusing these into one ranked worklist, fits this pattern.
- DAS (Lightsonic/Openreach) has spread quickly from Affinity to Southern and Portsmouth in 2026. Severn Trent runs its own Dark Fibre project. That means a new, high-volume alert stream is being added on top of loggers, which makes deduplication and prioritisation more valuable.
- Companies that are behind target and under regulatory pressure are the most likely near-term buyers: SWW (action plan, Nov 2026); Portsmouth, SES, Wessex and Cambridge (leakage up more than 10%); UU (below target).

### Gaps
- Scottish Water, Bristol Water (now part of Wessex), SES and South East Water: no named 2025–26 vendors found.
- Named acoustic logger vendors per company (e.g. Ovarro/Primayer, Gutermann, Sebalog/Hydreka, Syrinix) were not confirmed company by company in this session.
- No evidence was found for "Leakage Labs", "Mission Zero" (Yorkshire) or "Water for Life" (Southern) as leakage tech programmes.
- Whether Thames's network digital twin exists as claimed is unverified.

## 2. In-house platforms / data programmes and Ofwat Innovation Fund projects (amounts, partners, outcomes)

### Takeaway
The most relevant innovation-fund activity for Leak Radar is PipeUP (Yorkshire-led, WBC6, May 2026, about £1.57m). It is explicitly a cross-company leakage data-sharing portal, and a proof of concept with Tetra Tech already links acoustic data with repair and network records. Alongside it sit UU's Tetra Tech WaterNet contract, Stream (open data, NWL plus 15 companies) and the paused NLRTC test centre. Together these show that companies are funding data-integration plumbing. What is less visible is an operational ranked-worklist and dispatch layer.

### Cited Findings
- **PipeUP (Pipe Universal Portal), WBC6 (May 2026):** led by Yorkshire Water, with an Ofwat award listed at £1,571,565. It is a platform for companies to share leakage, infrastructure and related data securely, initially focused on leakage. Yorkshire's release names partners as Tetra Tech, HAL Group, the Universities of Sheffield and Southampton, Thames Water and United Utilities. Ofwat lists RPS as partner, so the partner lists conflict. A prior Tetra Tech proof of concept showed acoustic data could be linked with repair and network information. — [Yorkshire Water news 2026](https://www.yorkshirewater.com/news-media/news-articles/2026/pipeup-and-ch4nge-are-water-breakthrough-challenge-winners-for-yorkshire-water/); [Water Magazine, 20 May 2026](https://www.watermagazine.co.uk/2026/05/20/pipeup-and-ch4nge-are-water-breakthrough-challenge-winners-for-yorkshire-water/); [Ofwat WBC6 release](https://www.ofwat.gov.uk/water-purifying-mushrooms-3d-printed-infrastructure-and-ai-enabled-microphones-to-monitor-river-life-among-winners-of-58-million-water-breakthrough-challenge/)
- WBC6 total was £58m across 19 projects. — [Ofwat](https://www.ofwat.gov.uk/water-purifying-mushrooms-3d-printed-infrastructure-and-ai-enabled-microphones-to-monitor-river-life-among-winners-of-58-million-water-breakthrough-challenge/)
- **WBC5 (May 2025, about £42m across 16 projects):** includes Space Eye (South Staffs plus Quub, satellites and ML for leaks) and Stream (NWL plus 15 companies, open water data). — [Water Innovation Fund B5](https://waterinnovation.challenges.org/news-updates/b5-winners/); [NCE](https://www.newcivilengineer.com/latest/16-innovations-win-share-of-42-7m-in-ofwats-latest-water-breakthrough-challenge-23-05-2025/); [Ofwat](https://www.ofwat.gov.uk/satellites-robots-drones-and-ai-among-winners-of-ofwats-fifth-water-breakthrough-challenge/)
- **WBC3 (2023):** a leak-detecting broadband cable project, awarded £913,029 (likely related to the Severn Trent "Dark Fibre"/fibre work; lead not confirmed here). — [Ofwat release](https://www.ofwat.gov.uk/ofwat-award-farmland-water-battery-storage-and-leak-detecting-broadband-cables-in-latest-innovation-competition/); [B3 winners](https://waterinnovation.challenges.org/news-updates/announcing-the-b3-winners/)
- **National Leakage Research and Test Centre (WBC2, 2022):** NWL-led, about £5.3m (NWL headline £6m). It is a 5 km buried test network with an offline DMA at HR Wallingford, run with WRc support. 14 water companies are involved, plus the Universities of Sheffield and Southampton, British Water and Isle Utilities. **Status: the NLRTC website says development is "on pause" to confirm financial commitments.** — [NLRTC](https://www.nlrtc.co.uk/); [HR Wallingford](https://www.hrwallingford.com/news/national-leakage-centre-receives-funding); [NWL release (Apr 2022)](https://www.nwg.co.uk/news-and-media/news-releases/water-company-awarded-6m-to-reduce-leakage-and-aid-innovation/); [Pipebots](https://pipebots.ac.uk/new-project-national-leakage-research-and-test-centre-nlrtc/)
- **"Unlocking digital twins" (Thames-led, Breakthrough 1, 2022):** £334,800. — [Thames Water innovation page](https://www.thameswater.co.uk/about-us/innovation/unlocking-digital-twins); [Ofwat PN 12/22](https://www.ofwat.gov.uk/pn-12-22-ofwats-water-breakthrough-challenge-awards-5m-to-accelerate-tech-solutions-to-leaks-pollution-and-water-quality/)
- **Earlier leakage projects:** "Managing Background Leakage" (Welsh Water) and "Designer Liner" (seven companies, Yorkshire involved). — [Water Innovation Fund case study](https://waterinnovation.challenges.org/case-studies/essential-maintenance-leaks/)
- **Water Efficiency Lab 2 (Ofwat):** targets customer-side leakage; entries closed 20 Oct 2026. — [Ofwat competitions page](https://www.ofwat.gov.uk/regulated-companies/innovation-in-the-water-sector/water-innovation-competitions/)
- Ofwat Innovation Fund annual reports (2023, 2024, 2025) are the canonical project lists. — [2025 report](https://www.ofwat.gov.uk/wp-content/uploads/2025/07/Ofwat-Innovation-Fund-Annual-report-2025-v5.pdf); [2024](https://www.ofwat.gov.uk/wp-content/uploads/2024/07/Ofwat-Innovation-Fund-Annual-report-2024.pdf)
- **In-house/vendor platforms:** UU uses Tetra Tech WaterNet (2026) and satellite with Suez. Anglian uses Qatium plus the B&V/EMAGIN twin. Severn Trent built Capgemini ML. Siemens "SIWA Leak Finder" is marketed in the UK. — sources as in section 1; [Kalkine](https://kalkine.co.uk/news/premium/uk-water-companies-criticised-for-failing-to-use-ai-to-tackle-infrastructure-leaks)

### Inferences
- PipeUP is both a potential competitor and a potential integration partner. It is a sector-level data-sharing layer (Tetra Tech-led tech) aimed at leakage. Leak Radar should position itself as the operational layer that ranks, plans isolation, dispatches crews and tracks conversion, and that consumes PipeUP-style feeds rather than duplicating them.
- Tetra Tech appears in both UU (WaterNet) and Yorkshire (PipeUP). It is the incumbent "fusion" vendor to watch.
- The NLRTC pause removes one neutral test bed. Trials will more likely run through individual company innovation teams and Spring brokerage.
- The digital twin programmes found are either old pilots (Anglian Newmarket 2019, Thames 2022) or wastewater-focused (Severn Trent). There is no evidence of a mature, network-wide operational leakage twin at any UK company, which leaves room for a lightweight "3D twin" view.

### Gaps
- "Safe Smart Systems" and "Smarter Water Catchments" (the latter is a Thames catchment programme, not leakage) were not verified as leakage/Innovation Fund projects.
- No published outcomes for Space Eye (did satellites launch in 2026?) or the Stream project's leakage use cases.
- The WBC3 fibre project lead and partners were not confirmed.

## 3. Spaces for new entrants, appetite for an integration/fusion layer, and evidence of fragmentation

### Takeaway
There are several routes in: Spring brokerage and the Spring Leakage Project, UU Innovation Lab, the NWL Innovation Festival, the Ofwat competitions, and procurement notices such as UU's satellite tender. Evidence of fragmentation is mostly implicit: many parallel vendor streams per company, and Anglian control-room data still imported manually. PipeUP and WaterNet are the clearest explicit signals that companies want detection data consolidated.

### Cited Findings
- Spring is the sector's innovation hub. Ofwat points solution providers to Spring's Brokerage Service to introduce an existing solution. — [Ofwat competitions](https://www.ofwat.gov.uk/regulated-companies/innovation-in-the-water-sector/water-innovation-competitions/)
- Spring is preparing a "Leakage Project", presented at the 15th Global Leakage Summit (London, 2–3 Sep 2026). The summit covered detection, smart networks and digital technologies. — [Spring events page](https://spring-innovation.co.uk/events/15th-global-leakage-summit/)
- Spring's Accelerator runs themed challenges; the first was net zero (Siemens and Xylem digital twins reached the collaborative phase). — [H2O Global News](https://h2oglobalnews.com/net-zero-water-challenge-innovations-spring-forward/)
- UU Innovation Lab is in its fifth round, with category-based open calls. — [UU](https://www.unitedutilities.com/corporate/about-us/innovation/innovation-lab/innovation-lab-5-categories/)
- NWL Innovation Festival hackathons opened leakage data to coders. — [Utility Week](https://utilityweek.co.uk/strategies-tackling-leakage/)
- UU satellite leakage and "AOI management" tender (Nov 2025). Buying AOI (area-of-interest) management alongside imagery suggests a need to manage and triage satellite leads. — [Find a Tender](https://www.find-tender.service.gov.uk/Notice/073171-2025)
- Fragmentation example: at Anglian, pressure sensor data must be imported into control-room modelling software; Qatium was adopted to push the model to field staff. — [Computer Weekly](https://www.computerweekly.com/news/366609457/How-digital-models-help-Anglian-Water-manage-leaks)
- Consolidation intent: UU's WaterNet "pulls together data from leak detection tools". PipeUP is meant to link acoustic data with repair and network data across companies. — [Bluefield](https://www.bluefieldresearch.com/research/united-utilities-dials-in-on-leak-management/); [Yorkshire Water](https://www.yorkshirewater.com/news-media/news-articles/2026/pipeup-and-ch4nge-are-water-breakthrough-challenge-winners-for-yorkshire-water/)
- Southern routes acoustic sensor data "straight back to the control centre". This is a single-centre model, but the vendor feeds are separate. — [WaterBriefing](https://www.waterbriefing.org/home/company-news/item/23708-southern-water-reports-record-year-for-finding-and-fixing-leaks)
- Prioritisation signals: Yorkshire's AI trial aimed at cutting false alarms by 60%, and B4T software "prioritises" leaks for NWL and Welsh Water. — [Water Innovation Fund](https://waterinnovation.challenges.org/case-studies/essential-maintenance-leaks/); [Smart Energy](https://www.smart-energy.com/regional-news/europe-uk/northumbrian-water-welsh-water-trial-smart-water-leakage-detection/)
- Criticism that UK water companies are failing to use AI on leaks (press commentary). — [Kalkine](https://kalkine.co.uk/news/premium/uk-water-companies-criticised-for-failing-to-use-ai-to-tackle-infrastructure-leaks)

### Inferences
- Appetite is strongest for (a) false-positive reduction and triage across lead sources, (b) linking detections to repairs and outcomes, which is exactly what the PipeUP proof of concept tested, and (c) field-accessible models (the Qatium adoption).
- Isolation planning, crew dispatch and AI assistant features had no direct UK utility evidence of a published need. Treat them as differentiators to validate in discovery, not as confirmed demand.
- Entry routes ranked by fit: Spring Leakage Project and brokerage; partnering into PipeUP (Yorkshire, Thames, UU); UU Innovation Lab; direct sales to companies under regulatory pressure (SWW, Portsmouth, SES, Wessex, Cambridge).

### Gaps
- Spring's actual published leakage challenge statements were not retrieved; spring-innovation.co.uk content was seen only through search.
- No current Anglian "Shop Window" or Isle Utilities leakage call was found.
- No direct quotes were found from leakage managers about "too many portals". Fragmentation is inferred from vendor multiplicity and the Anglian workflow, not stated outright.
- Fetching was blocked for thameswater.co.uk and computerweekly.com in this session. Those hosts would need to be allowed to verify details directly.
