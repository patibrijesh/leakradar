# Operational realities of UK leakage detection and find-and-fix (testing Leak Radar's assumptions)

> Method note (read first): research was done on 2026-12-02 with web search plus page fetches. **Fetching was blocked by this session's network allowlist** for water.org.uk, ofwat.gov.uk, portsmouthwater.co.uk, utilityweek.co.uk, computerweekly.com and thameswater.co.uk. So most findings below come from search-result snippets and summaries of those pages, not full-text reads. Primary documents worth reading in full once those hosts are allowed: the Water UK Leakage Routemap 2050, the PwC report for Ofwat on funding leakage reduction, the Portsmouth Water WRMP24 leakage strategy appendix, and Thames Water's Aug 2026 leakage release. Vendor figures are flagged **[vendor/self-reported]**.

## 1. The UK find-and-fix process, roles and who decides where crews go

### Takeaway
The UK process runs in stages: DMA flow monitoring and night-flow analysis, then narrowing down (step tests, zero-pressure tests, lift-and-shift or fixed acoustic loggers), then pinpointing (correlators, ground mics), then repair by a separate gang, often a contractor. There are distinct roles at each stage: validation technicians, leakage inspectors/technicians (often on night shifts), analysts, and repair crews. This fits Leak Radar's idea of a "specialist triage" step. However, a lead normally goes to a *detection technician to pinpoint* before it goes to a *repair crew to dig*. Two hand-offs, not one.

### Cited Findings
- DMA inflows are measured, and night-time changes flag areas for investigation. Step testing (isolating small parts of a DMA to see the effect on flow) is one of the narrowing methods described. — [Water UK Leakage Routemap 2050](https://www.water.org.uk/sites/default/files/wp/2022/03/Water_UK_A-LEAKAGE-ROUTEMAP-TO-2050_Low-Res_V3.pdf) (via search summary)
- Loggers are "either permanently installed on the network, or moved to different locations on a regular basis" (i.e. fixed vs lift-and-shift). — [Water UK Leakage Routemap](https://www.water.org.uk/sites/default/files/wp/2022/03/Water_UK_A-LEAKAGE-ROUTEMAP-TO-2050_Low-Res_V3.pdf)
- IWA DMA guidance describes a night step test, in which the network is progressively isolated towards the DMA inlet by closing selected valves. Zero-pressure testing is an alternative that near-continuous DMA coverage makes possible. — [IWA DMA Guidance Notes 2024 v2](https://www.leakssuitelibrary.com/wp-content/uploads/2026/01/IWA-DMA-Guidance-Notes-2024.pdf) (international/IWA)
- The UK occupational standard for "Water leakage technician" covers step testing using valves, setting up temporary flow and pressure loggers, and targeted DMA surveys. — [Skills England occupational map OCC1292C](https://occupational-maps.skillsengland.education.gov.uk/maps/occupation/OCC1292C)
- Yorkshire Water's "Night Leakage Inspector" role covers detection with fixed and lift-and-shift acoustic loggers, and step testing in the most problematic DMAs. Its Leakage Inspector role asks for correlating loggers, zero-pressure testing, zone integrity tests and pressure logging. — [Yorkshire Water Night Leakage Inspector advert](https://talents.studysmarter.co.uk/companies/yorkshire-water/night-leakage-inspector-12267075/); [Leakage Inspector advert](https://talents.studysmarter.co.uk/companies/yorkshire-water/leakage-inspector-13969632/)
- A "Lead Validation Technician" team checks DMA operability and meter accuracy *before* leakage reduction technicians move in, then step-tests to narrow down leakage. The role runs 4 × 10-hour night shifts, Monday to Thursday. — [DWP Find a Job listing](https://findajob.dwp.gov.uk/details/15705172)
- Severn Trent / SME Water Dynamo case: permanent pressure loggers localised a burst, but the team still had to schedule night work for a step test. — [SME Water](https://sme-water.co.uk/the-benefits-of-using-dynamo-to-reduce-leakage-detection-time/) [vendor/self-reported]
- Analyst roles exist alongside field roles. A Portsmouth Water Leakage Analyst analyses flow, pressure, acoustic and demand data and improves the leakage reporting software (WaterNet). Hydrosave (a contractor) advertises leakage data analyst roles built around complex spreadsheets. — [Portsmouth Water Leakage Analyst JD](https://www.portsmouthwater.co.uk/wp-content/uploads/2023/12/Leakage-Analyst-Dec-23.pdf); [Hydrosave Data Analyst](https://talents.studysmarter.co.uk/companies/hydrosave-uk-limited/data-analyst-leakage-analytics-reports-fixed-network-27061638/); [Hydrosave Leakage Data Analyst](https://talents.studysmarter.co.uk/companies/hydrosave-uk-ltd/leakage-data-analyst-drive-water-efficiency-campaigns-30618440/)
- Contractors are heavily involved. Anglian Water's link between ClickSoftware scheduling and SAP was said to reduce reliance on "third-party outsourcing partners that deal with work such as leakage detection". — [Oracle customer story, Anglian Water](https://www.oracle.com/customers/anglian-water) [vendor/self-reported]
- Thames Water says field teams are now directed to specific locations by risk scoring rather than broad survey programmes. — [Kurrant on Thames Water/Origin](https://kurrant.com/kurrantly-news/thames-water-deploys-ai-satellite-tech-to-cut-100-million-litres-of-daily-leakage/); [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/thames-water-signs-ai-satellite-deal-plug-100-million-litres-daily-leakage)
- Wessex Water says leak investigation typically happens the same or next working day after a report. — [Wessex Water: How we fix leaks](https://www.wessexwater.co.uk/your-water/how-we-fix-leaks)

### Inferences
- The "triage desk" persona is real in the form of leakage analysts and team leaders. However, the work they send out is often a *survey/pinpoint* task for a detection technician, not a dig for a repair gang. Leak Radar's funnel should model at least: lead → investigation (technician) → confirmed/pinpointed → repair job (gang) → verified. Otherwise "conversion" mixes two different hit rates.
- A lot of narrowing-down work (step tests, zero-pressure tests) is done on night shifts and needs valve operations. Triage outputs therefore feed night-shift planning, not only daytime dispatch.
- Detection and repair are often split between in-house staff and contractors. Dispatch may mean raising a work order in another organisation's system.

### Gaps
- I found no source for typical team sizes (e.g. technicians per 1,000 km of main, or analysts per company). Company annual reports or WRMP leakage appendices (Portsmouth's could not be fetched) may hold headcounts.
- I found no explicit published description of *who* signs off a dig (analyst vs team leader vs technician). Practitioner forum or LinkedIn evidence was not found in the searches run.

## 2. Conversion / dry-hole rates, dry-hole cost, and detection-to-repair time

### Takeaway
No UK company publishes a standard "leads → confirmed leaks" hit rate. The evidence is mostly vendor case studies that use inconsistent definitions (leaks per point of interest (POI), % of POIs with at least one leak, accuracy on alarms). The dry-hole problem is widely acknowledged but not quantified publicly. Repair time is reported as company targets for visible leaks (1–4 days). The supply-interruption measure exists at Ofwat level, but I found no common Ofwat "leak repair time" performance commitment.

### Cited Findings
- Water UK names poor location as the cause of dry holes or resurveys, which push up repair-stage cost: "if the location of the leak is poor then this will cause a dry hole or a resurvey". — [Water UK Leakage Routemap](https://www.water.org.uk/sites/default/files/wp/2022/03/Water_UK_A-LEAKAGE-ROUTEMAP-TO-2050_Low-Res_V3.pdf)
- Equipment suppliers claim that location accuracy lets the utility instruct a repair contractor without the financial risk of digging a "dry hole". — [ScienceDirect topic page: Locating Leak](https://www.sciencedirect.com/topics/engineering/locating-leak)
- Water UK reports that loggers have reduced the number of dry holes dug, but gives no percentage. — [Water UK news: lowest leakage levels](https://www.water.org.uk/news-views-publications/news/water-companies-record-lowest-leakage-levels-pipes)
- **Satellite (ASTERRA/SUEZ):**
  - SES Water: 211 likely leak locations from more than 1,000 km of pipe analysed; 219 leaks confirmed over 59 days of field inspection; reported as 1.1 leaks per POI; 94% of leaks non-surfacing. — [SUEZ SES Water case study](https://www.suez.com/en/uk/case-studies/suez-satellite-leak-detection-transforms-water-management-for-ses-water) [vendor/self-reported]
  - Severn Trent Birmingham first trial: 26% true-positive rate (share of POIs with at least one leak); the second trial was reported as "much better", but no figure was found. — [ASTERRA "Space Technology Beamed Down to Earth, UK"](https://asterra.io/resources/space-technology-beamed-down-to-earth-uk-2/) [vendor/self-reported]
  - Anglian Water: "95 leaks found out of 105". The denominator is undefined in the snippet. — [ASTERRA Anglian case study](https://asterra.io/wp-content/uploads/2023/09/UK-Anglian-Water-Case-study-2023.pdf) [vendor/self-reported]
  - Wastewater trials (not clean water): 80% and 75% hit rates on known leaks. — [Water Industry Journal](https://www.waterindustryjournal.co.uk/satellite-surveillance-turns-the-tide-on-wastewater-woes); [ASTERRA wastewater PDF](https://asterra.io/wp-content/uploads/2023/09/UKUtility-WasteWater-Aug23.pdf) [vendor/self-reported]
  - Thames Water signed a 13-month contract with Origin Tech from March 2026, the first UK company to fully integrate "Origin Orbit" into day-to-day leakage operations. — [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/thames-water-signs-ai-satellite-deal-plug-100-million-litres-daily-leakage)
- **AI on acoustic loggers:**
  - FIDO reprocessing of Thames Water logger records: of the alarms examined, 11 turned out to be misaligned loggers, and 20 were correctly classed as leak or non-leak (including four customer-side leaks), described as more than 92% accuracy. — [UK Water Partnership / FIDO Thames case study](https://www.theukwaterpartnership.org/wp-content/uploads/2022/08/thames-water-case-study.pdf) [vendor/self-reported, small sample]
  - Ovarro at Thames: 788 leaks detected in 20 weeks, saving 5.78 Ml/d. No denominator was given. — [Ovarro](https://ovarro.com/en/global/news/tackling-water-scarcity-with-digital-technologies/2/) [vendor/self-reported]
  - Northumbrian Water ran a 2025–26 winter trial of FIDO AI fixed acoustic sensors, generating "high-confidence points of interest for field investigation". — [SWAN Forum case study](https://swan-forum.com/case-studies/how-northumbrian-uk-water-scaled-early-leak-detection-with-ai/) [vendor/partner]
- **Effect of acoustic logging on time-to-find:** Portsmouth Water says noise loggers on ferrous mains cut find-and-fix time from up to 6 months in some areas to 3 days–1 week. — [Portsmouth Water WRMP24 App 10C Leakage Strategy](https://www.portsmouthwater.co.uk/wp-content/uploads/2024/10/10C-fWRMP24-App-Leakage-Strategy_published_final.pdf) (via search summary)
- **Repair-time targets (company, not Ofwat common PC):**
  - Southern Water: visible leaks within 24–48 h if it has permissions and access. — [Southern Water](https://www.southernwater.co.uk/help-and-support/what-were-doing-to-minimise-leaks/)
  - Wessex: visible leaks by end of next working day; other company-side leaks within 2 working days. — [Wessex Water](https://www.wessexwater.co.uk/your-water/how-we-fix-leaks)
  - Cambridge Water: 90% of visible leaks within 4 days by 2024/25; hidden leaks take longer than customer-reported visible ones. — [Cambridge Water](https://www.cambridge-water.co.uk/environment/saving-water/maintaining-our-leakage-target)
- Permits are a real constraint on repair time. South Staffs Water sought faster leak repairs by improving permit approval rates with one.network. — [Causeway / one.network case study](https://causeway.com/case-studies/south-staffordshire-water-improving-permit-coordination-boosting-customer-service-and-reducing-costs-with-one.network) [vendor/self-reported]
- Thames Water reported fixing more than 1,000 leaks a week (Aug 2026), and finding 88% more leaks in July 2026 than in July 2025. — [Thames Water news, Aug 2026](https://www.thameswater.co.uk/news/2026/aug/thames-water-uses-satellites-ai-and-thousands-of-acoustic-sensors-to-hunt-down-leaks-as-south-east-drought-pressure-intensifies) (via search summary)
- Scale of logger fleets: Southern Water has about 40,000 acoustic loggers and expects 100,000 by mid-2027, yet still missed its Ofwat leakage target (91.1 Ml/d lost). — [Utility Week](https://utilityweek.co.uk/even-our-best-isnt-good-enough-waters-leakage-challenge/) (via search summary). Thames reportedly scaling to about 75,000 acoustic sensors. — [Smart Water Magazine](https://smartwatermagazine.com/news/smart-water-magazine/thames-water-scales-up-ai-satellites-and-75000-acoustic-sensors-to-cut-leaks-as-drought-bites)

### Inferences
- "Hit rate" is a contested metric with no standard definition in the UK. Vendors use leaks-per-POI (which can exceed 1.0), % of POIs with at least one leak, or alarm classification accuracy. If Leak Radar puts conversion at the centre, it must define it precisely and separate investigation hit rate from dig hit rate (dry-hole rate). Otherwise it will clash with vendor-reported numbers.
- Fleets of 40k–100k loggers per company mean alert volume, not lack of leads, is the triage problem. This supports a fused, scored worklist, and false-alarm handling (e.g. misaligned loggers, customer-side noise) is valuable.
- Throughput metrics (leaks found and fixed per week, Ml/d recovered, time to repair) are what companies publish. Leak Radar should show these next to conversion.

### Gaps
- No published UK cost per dry hole or per excavation was found. The PwC report for Ofwat on funding leakage reduction may contain unit costs but could not be fetched.
- No independent (non-vendor) UK dry-hole or conversion rate for acoustic loggers, smart meters or customer reports was found.
- I could not confirm whether Ofwat has an AMP8 common "leak repair time" metric. Searches turned up only company-level targets. The PR24 performance commitment set (leakage, supply interruptions, mains repairs) should be checked directly.

## 3. Data sources and systems; integration and pain points

### Takeaway
UK water companies run separate systems for each function: enterprise work and asset management (SAP, Maximo, Oracle Field Service, ClickSoftware), separate leakage reporting tools (e.g. WaterNet), vendor logger portals, satellite vendor outputs, and smart-meter platforms. Leakage analysis has historically relied on spreadsheets. There is little direct public evidence about "multiple portal" pain, but the circumstantial evidence is strong.

### Cited Findings
- Work management / EAM examples:
  - Scottish Water moved from Ellipse to IBM Maximo with a single-weekend cutover in November 2025, with integration in Azure. — [Capgemini Scottish Water EAM case study](https://www.capgemini.com/gb-en/wp-content/uploads/sites/5/2026/06/Scottish-Water-EAM-Case-Study-PDF.pdf) [vendor]
  - Anglian Water uses Oracle Field Service, with ClickSoftware scheduling linked to SAP. — [Oracle](https://www.oracle.com/customers/anglian-water) [vendor]
  - South Staffs & Cambridge: engineers could only complete jobs in Maximo at the end of the day, so they relied on notes until an upgrade (BPD MaxiCloud). — [BPD Zenith](https://www.bpdzenith.com/smart-work-scheduling-in-water-utilities-ssc-water-bpd-zenith/) [vendor]
  - South East Water added Maximo Scheduler to manage contractors' work schedules. — [Cohesive Solutions](https://www.cohesivesolutions.com/resource/cohesives-ibm-maximo-expertise-helps-south-east-water-untap-improved-customer-satisfaction/) [vendor]
  - Severn Trent tendered for a field services management platform, partly to remove SAP customisations. — [Find a Tender 005002-2022](https://www.find-tender.service.gov.uk/Notice/005002-2022/PDF)
  - Yorkshire Water was an SAP Innovation Awards 2023 entrant. — [SAP](https://www.sap.com/documents/2023/09/10e21ac2-a27e-0010-bca6-c68f7e60039b.html)
  - Thames Water had a bespoke work management system built for smart-meter installation with a "bespoke journey for leakage programs". — [M Group mworks](https://mgroupltd.com/case-studies/mworks-work-management-solution-for-meter-installation/) [vendor]
- Leakage-specific systems: Anglian historically relied on older district metering plus "a set of spreadsheets and databases" for leakage reporting before an integrated Schneider Electric leakage and pressure system (circa 2014). — [WaterWorld](https://www.waterworld.com/home/article/16201829/integrated-leakage-and-pressure-management-system)
- Portsmouth Water's analyst works across flow, pressure, acoustic and demand data and maintains WaterNet leakage reporting software. — [Portsmouth Water JD](https://www.portsmouthwater.co.uk/wp-content/uploads/2023/12/Leakage-Analyst-Dec-23.pdf)
- Thames Water says it has a digital twin combining real-time sensor data, hydraulic modelling and ML to direct field teams. — [Kurrant](https://kurrant.com/kurrantly-news/thames-water-deploys-ai-satellite-tech-to-cut-100-million-litres-of-daily-leakage/)
- Northumbrian (via Morrison Water Services) uses VariSim Delta, which builds a network replica and raises AI alerts for leaks/bursts, consumption changes and malfunctioning assets. — [SWAN Forum](https://swan-forum.com/case-studies/how-northumbrian-uk-water-scaled-early-leak-detection-with-ai/)
- Smart meter data feeds leakage. At Thames, smart meters helped find more than 80,000 customer supply-pipe leaks by Dec 2023 (57 Ml/d saved), up from 28,000 by Apr 2021 and 13,500 in 2019/20. Continuous flow appears at 8–10% of homes (AMP7 analysis) and 28–34% of smart-metered businesses. — [Thames Water smart meter milestone](https://www.thameswater.co.uk/news/thames-water-surpasses-1-million-smart-meter-installations); [Arqiva](https://www.arqiva.com/news-views/views/close-londons-water-gap); [Thames Water Sep 2026](https://www.thameswater.co.uk/news/2026/sep/smart-businesses-and-smarter-water-use) (via search summaries)

### Inferences
- A realistic Leak Radar deployment must *read from* several vendor logger platforms and the satellite vendor, and *write to* SAP/Maximo/Oracle Field Service or a contractor's system. It will not be the system of record for work orders.
- Smart meters already create their own high-volume "lead" stream that is mainly customer-side (continuous flow → letter to customer). These leads go through a different process (customer notification, supply-pipe repair schemes), not a mains dig.

### Gaps
- I found no named GIS platform evidence per company (Esri vs GE Smallworld) or SCADA/telemetry vendor in the searches run.
- I found no practitioner testimony (forums, LinkedIn) describing "too many portals" or spreadsheet triage explicitly. This should be validated through user interviews.
- I found no evidence on Clevest, Kier or Morrison systems specifically.

## 4. Isolation and shut-off planning, supply interruptions, PSR and GSS notification

### Takeaway
Isolation planning carries regulatory weight. Ofwat's supply-interruption performance commitment (average minutes lost per property for interruptions of 3+ hours) has a sector median of about 9–10 minutes. GSS requires 48 hours' notice (24 in Wales) for planned interruptions over 4 hours, with automatic payments when it is missed. The Priority Services Register drives alternative-supply duties. Leak Radar's emphasis on isolation impact and critical customers is well grounded, but it overlaps with existing network control and planning functions.

### Cited Findings
- The supply-interruption PC is measured as average minutes lost per property for interruptions of 3 hours or more. An interruption counts when pressure at the property is 3 m or less. — [Southern Water reporting criteria](https://www.southernwater.co.uk/media/hv3pwoir/reporting-criteria.pdf); [Ofwat PR24 BP table guidance](https://www.ofwat.gov.uk/wp-content/uploads/2023/08/PR24-BP-table-guidance-part-1-OutcomesV5.pdf)
- Sector median was about 10 minutes per property in 2024-25, falling to 8 min 57 s in 2025-26 per Ofwat's operational performance report; five companies had targets adjusted through CMA appeals. — [Water Magazine, 30 Oct 2026](https://www.watermagazine.co.uk/2026/10/30/water-companies-meet-less-than-half-of-performance-targets-in-first-year-of-new-investment-period/)
- South East Water was worst in England and Wales in 2022-23 at 3 h 2 min 21 s per property. — [South East Water statement of case (CMA)](https://assets.publishing.service.gov.uk/media/6813248e0a8696a367e727e3/South_East_Water_s_statement_of_case.pdf)
- GSS: planned interruptions over 4 hours normally require 48 hours' notice (24 hours in Wales), and supply must be restored by the time stated. — [Ofwat planned interruptions](https://ofwat.gov.uk/households/supply-and-standards/supply-interruptions/); [CCW](https://www.ccw.org.uk/faq/what-standards-are-guaranteed-by-water-and-sewerage-companies/); [Citizens Advice](https://www.citizensadvice.org.uk/consumer/water/problems-with-public-water-quality-and-supply-s/)
- Compensation for missed notice is around £50 (Portsmouth, Affinity). Affinity pays £100 if it fails to provide promised core-service help to PSR customers. The government announced higher GSS payments (up to £2,000) in a 2025 update. — [Affinity Water GSS](https://www.affinitywater.co.uk/customerinformation/gss-customers); [Portsmouth Water service standards](https://www.portsmouthwater.co.uk/?p=1911); [GOV.UK](https://www.gov.uk/government/news/customers-to-receive-up-to-2000-for-water-service-failures)
- PSR customers (e.g. those reliant on medical equipment) are entitled to alternative water such as bottled water during interruptions. — [CCW no-water factsheet](https://www.ccw.org.uk/app/uploads/2023/03/Factsheet-No-water-supply.pdf); [Citizens Advice](https://www.citizensadvice.org.uk/consumer/water/problems-with-public-water-quality-and-supply-s/)

### Inferences
- An "isolation impact" preview (properties affected, PSR count, critical sites, notice window) maps directly onto penalties companies pay (minutes-lost PC, GSS payments). This is likely one of Leak Radar's stronger value propositions. It must use authoritative PSR and valve data, and data quality (inoperable or unknown-state valves) will be a constraint.
- Step tests and zero-pressure tests also involve valve operations and possible interruptions, so isolation planning matters before repair as well, during location.

### Gaps
- I found no source describing *how* valve isolation plans are produced today (network control team, GIS trace tools, manual). This should be confirmed through interviews.
- I did not verify the October 2025 GSS regulation changes in detail (amounts and notice terms).

## 5. Plastic pipes, customer-side leakage, background vs bursts, pressure management

### Takeaway
Acoustic detection works poorly on PE/PVC, which is a growing share of UK mains (about 90% of new mains are PE). Customer supply pipes account for a large share of leakage (about 30% at some companies). Both limits mean an acoustic-led worklist will under-cover parts of the problem.

### Cited Findings
- In plastic pipes, much of the leak's acoustic energy moves into the pipe wall and dissipates or radiates into the ground, unlike in metal pipes. Cross-correlation works reasonably on metal but is "problematic on plastic pipes", and wave speed is hard to determine. — [University of Southampton paper](https://www.southampton.ac.uk/assets/imported/transforms/content-block/UsefulDownloads_Download/0994871B7147466F974C6D5A06D5E33C/Water%20Leak%20Detection%20in%20Plastic%20Pipes%5B1%5D.pdf); [The Conversation](https://theconversation.com/the-uks-water-pipe-upgrade-has-made-it-harder-to-detect-leaks-now-the-race-is-on-to-discover-new-ways-to-find-them-209537)
- About 95,000 km of UK drinking water main is polyethylene, and about 90% of new mains are PE. — [The Conversation](https://theconversation.com/the-uks-water-pipe-upgrade-has-made-it-harder-to-detect-leaks-now-the-race-is-on-to-discover-new-ways-to-find-them-209537); [Smart Water Magazine blog](https://smartwatermagazine.com/blogs/jen-muggleton/uks-water-pipe-upgrade-has-made-it-harder-detect-leaks)
- Hydrophones (often at hydrants) are used for plastic. Ovarro claims its hyQ sensors find leaks over long distances, including on plastic. — [Water Online](https://www.wateronline.com/doc/pinpoint-leak-detection-on-plastic-pipes-now-possible-0001) [vendor claim]
- Portsmouth noted logger effectiveness specifically on *ferrous* mains. — [Portsmouth Water WRMP24 leakage strategy](https://www.portsmouthwater.co.uk/wp-content/uploads/2024/10/10C-fWRMP24-App-Leakage-Strategy_published_final.pdf)
- Leakage in England and Wales includes customer supply-pipe losses. — [Ofwat: What is leakage](https://ofwat.gov.uk/nonhouseholds/supply-and-standards/leakage/)
- Customer underground pipe leaks are about 30% of total leakage at Cambridge Water ("could equate to more than 30%"). CIWEM notes the proportion varies between companies. Historically, 1994-95 national leakage was about 30% of distribution input: roughly 23 points from mains, 7 from supply pipes. — [Cambridge Water leakage PDF](https://www.cambridge-water.co.uk/media/1195/leakage.pdf); [CIWEM policy statement](https://www.CIWEM.org/assets/pdf/Policy/Policy%20Position%20Statement/Water-distribution-network-leakage-in-the-UK.pdf); [Hansard 1996](https://api.parliament.uk/historic-hansard/written-answers/1996/jun/13/water-leakages)
- Ofwat: about a fifth of water is still lost to leakage, and zero leakage is not achievable. — [Ofwat leakage](https://www.ofwat.gov.uk/households/supply-and-standards/leakage/)
- Thames tells customers to fix their own supply-pipe leaks within 4 weeks of finding or notification. A Section 75 notice can require faster repair. — [Thames Water arranging leak repair](https://www.thameswater.co.uk/help/water-and-waste-help/leaks/leaks-at-home/arranging-leak-repair); [MJY Utilities (third-party)](https://mjyutilities.uk/section-75-leak-notice-explained/)
- Pressure management and DMAs are part of standard smart-network practice. — [MCBA](https://mcba.co.uk/water-networks-and-assets/smart-water-networks-dma-pressure-management/) (consultancy)

### Inferences
- Leak Radar's lead taxonomy should treat customer-side leaks (smart meter continuous flow, customer contacts) as a separate workflow with a different "crew": customer letter, supply-pipe repair scheme, or S75 enforcement.
- Leak Radar's lead scoring should take pipe material into account. Acoustic silence on PE is not evidence of no leak, and satellite or flow-based leads matter more there.
- Background (undetectable) leakage is addressed by pressure management and mains replacement, not find-and-fix. A find-and-fix worklist tackles only part of total leakage.

### Gaps
- I found no current national split of supply-pipe vs mains leakage (Ofwat's leakage dataset would have it but could not be fetched).
- I found no UK-sourced quantification of background vs burst leakage shares (BABE components) in the material retrieved.
- I found no current pressure management coverage stats.

## 6. Are 3D digital twins useful for day-to-day leakage operations?

### Takeaway
The UK "digital twins" in leakage use are hydraulic and data models (network replicas plus sensor data plus ML) used to score risk and generate alerts, usually shown on 2D maps or in apps. I found no evidence that 3D or cutaway visualisation is used or valued in day-to-day find-and-fix. This is a weakly supported Leak Radar assumption.

### Cited Findings
- Thames Water's digital twin combines real-time sensor data, hydraulic modelling and ML to direct field teams by risk score. — [Kurrant](https://kurrant.com/kurrantly-news/thames-water-deploys-ai-satellite-tech-to-cut-100-million-litres-of-daily-leakage/)
- Northumbrian/Morrison VariSim Delta is a digital replica of the network that generates AI leak/burst alerts. — [SWAN Forum](https://swan-forum.com/case-studies/how-northumbrian-uk-water-scaled-early-leak-detection-with-ai/)
- Anglian Water field engineers access the network model through Qatium (built on EPANET). AI and digital twins are framed as future operational change. — [Computer Weekly](https://www.computerweekly.com/news/366609457/How-digital-models-help-Anglian-Water-manage-leaks) (via search summary)
- Academic work on "digital twins for leak localisation" is probabilistic and hydraulic, not visual. — [PMC: Probabilistic Digital Twin for Leak Localization](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10346374/) (international/academic)

### Inferences
- The practical value lies in the *model* (hydraulic plus sensor fusion, which supports isolation tracing and impact) rather than 3D rendering. A 3D cutaway may help when briefing excavation crews (depth, other utilities' assets) or communicating with stakeholders, but this is unproven.

### Gaps
- I found no practitioner opinion explicitly for or against 3D visualisation in leakage work. This should be tested in user research.

## 7. Use of AI/LLM assistants in UK water operations

### Takeaway
ML for leak detection (acoustic classification, satellite, flow anomaly) is in production. Generative AI and LLM tools are emerging in control rooms (handover summaries, alarm management) and customer service. I found no public UK example of an LLM assistant for leakage triage or field crews.

### Cited Findings
- Anglian Water and Aiimi AI Accelerator: a control-room "Situational Awareness Solution", reported to save about 2 hours per person per day on shift handovers; more than 50 AI use cases identified. — [H2O Global News](https://h2oglobalnews.com/anglian-water-aiimi-ai-accelerator-control-room/); [Consultancy.uk](https://www.consultancy.uk/news/46270/aiimi-helps-anglian-water-identify-50-use-cases-for-ai-driven-innovation) [vendor/self-reported]
- An Ofwat Innovation Fund project (about £1.6m) on AI alarm management for control rooms is led by Northumbrian with Wessex and Anglian. — [Envirotec, Nov 2026](https://envirotecmagazine.com/2026/11/27/ai-tools-save-time-and-improve-pollution-response-says-utility/) (via search summary; attribution of details across sources not fully verified)
- Yorkshire Water reportedly set aside £38m for an AI framework covering triage and chatbots (control room and customer service). — [The Stack](https://www.thestack.technology/water-company-38m-ai-triaging-chat-bots/)
- Welsh Water's ORAI system (with FOILAI) supports control-team incident response. — [Envirotec](https://envirotecmagazine.com/2026/11/27/ai-tools-save-time-and-improve-pollution-response-says-utility/) (via search summary)
- An anonymised UK water utility deployed a GenAI "digital workplace". — [Inovar case study](https://www.inovar-tech.com/case-studies/a-leading-water-utility-company-in-the-uk-streamlines-operations-and-boosts-efficiency-with-a-gen-ai-powered-digital-workplace) [vendor, anonymised]
- A consultancy guide expects AI copilots in control rooms to move from pilot to operational deployment in 2026–27. — [Egremont Group, AI Adoption in Water 2026](https://static1.squarespace.com/static/669957950362a677c7f75383/t/6a9ebb43e126c66d9efc18e3/1788787523127/AI+Adoption+in+Water+-+Egremont+Group+2026.pdf) (opinion/forecast)
- A claim that Ofwat set a June 2026 deadline for responsible AI and Copilot use appeared only on an unreliable aggregator. **Not verified; do not use.** — [windowsnews.ai](https://windowsnews.ai/article/englands-water-regulator-sets-june-2026-deadline-for-responsible-ai-use-including-microsoft-copilot-.428072)

### Inferences
- An LLM assistant for leakage triage (summarising lead evidence, drafting work orders and customer notices) would be early but close to proven control-room use cases (handover summaries, alarm triage). Buyers will likely expect governance and auditability.

### Gaps
- I found no evidence of LLMs used specifically in leakage teams or by repair crews.
