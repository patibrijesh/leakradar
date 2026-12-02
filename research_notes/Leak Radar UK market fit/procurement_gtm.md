# How UK Water Companies Procure Software and Digital Services: Go-to-Market Notes for "Leak Radar"

Method note: research done on 2 December 2026, mostly from web search result snippets. Direct page fetches were blocked by the session's network allowlist for www.gov.uk, www.thameswater.co.uk, www.find-tender.service.gov.uk and www.theconstructionindex.co.uk. Most findings below therefore rest on search-engine summaries of the cited pages, not full-text reads. Anything load-bearing, especially thresholds and Ofwat fund rules, should be checked at the source before it goes in a final report. Each item is labelled FACT (from a source), OPINION (a source's view) or INFERENCE (mine).

## 1. Procurement regulations: UCR 2016 to the Procurement Act 2023

### Takeaway
The large investor-owned water companies in England and Wales are "utilities" under the Procurement Act 2023 (PA23). Private utilities are only covered when they hold a special or exclusive right, which statutory water undertakers do. Above the utilities threshold (about £415k including VAT for supplies and services from 1 January 2026), they must run a regulated procurement and advertise it on Find a Tender. Below it, they can buy as they like. A single-company SaaS pilot or a first-year deployment of a leakage-ops tool will often fall under the threshold, which makes the threshold a real GTM lever.

### Cited Findings
- FACT: Under PA23, "utilities" are public authorities, public undertakings or other entities ("private utilities") that carry out utility activities in energy, water and transport. Private utilities are covered only where they have been granted a special or exclusive right to carry out a utility activity. — [GOV.UK Utilities Contracts guidance](https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-plan-phase/guidance-utilities-contracts-html); [Cabinet Office factsheet: utilities and private utilities](https://assets.publishing.service.gov.uk/media/6569fcf41104cf0013fa73b6/20231127-factsheet-utilities-and-private-utilities.pdf)
- FACT: Schedule 4 of the Act lists water among the utility activities. It carves out drinking-water supply where the operator produces water mainly for a non-specified activity and supplies 30% or less of its output. — [Procurement Act 2023, Schedule 4](https://www.legislation.gov.uk/ukpga/2023/54/schedule/4)
- FACT: The thresholds were revised by PPN 023 for procurements starting on or after 1 January 2026. Figures including VAT: "other" utilities contracts (supplies and services) fell from £429,809 to £415,440; utilities works fell from £5,372,609 to £5,193,000; light-touch utilities stayed at £884,720. — [PPN 023: 2026 Threshold Amounts](https://www.gov.uk/government/publications/ppn-023-2026-threshold-amounts/ppn-023-2026-threshold-amounts-html); [Blake Morgan summary](https://www.blakemorgan.co.uk/new-public-procurement-thresholds-from-1-january-2026/); [DAC Beachcroft](https://www.dacbeachcroft.com/es/what-we-think/new-act-and-new-thresholds-procurement-update)
- FACT: Scotland has its own regime. The Utilities Contracts (Scotland) Regulations 2016 and SPPN 4/2025 cover Scottish Water. Wales issued its own threshold note (WPPN 017). — [SPPN 4/2025](https://www.gov.scot/publications/public-procurement-updates-to-thresholds-derived-from-the-gpa-sppn-4-2025/); [WPPN 017](https://www.gov.wales/wppn-017-new-thresholds-html)
- FACT: Private utilities are exempt from several PA23 duties: publishing pipeline notices, publishing preliminary market engagement notices, publishing contract-details modifications, and setting, assessing and publishing KPIs. — [Cabinet Office factsheet](https://assets.publishing.service.gov.uk/media/6569fcf41104cf0013fa73b6/20231127-factsheet-utilities-and-private-utilities.pdf)
- FACT: Implied payment terms (the 30-day payment rules) do not apply to private-utility contracts. — [CMS Law-Now, Jan 2025](https://cms.law/en/media/law-now/files/application-of-the-procurement-act-2023-to-the-energy-updated-16-january-2025)
- FACT: Direct award in special cases is under s.41, and switching to direct award is under s.43. Grounds include prototypes and development, additional or repeat goods and services, and single supplier for technical reasons. For private utilities, the standstill period does not apply to a s.41 direct award. — [Cabinet Office factsheet](https://assets.publishing.service.gov.uk/media/6569fcf41104cf0013fa73b6/20231127-factsheet-utilities-and-private-utilities.pdf); [PA23 full text](https://www.legislation.gov.uk/ukpga/2023/54/pdfs/ukpga_20230054_en.pdf)
- FACT: A UK water company has already used a direct award ("Single supplier – technical reasons", with no existing framework covering the service) for a satellite leak-detection service. — [Find a Tender notice 044909-2025](https://www.find-tender.service.gov.uk/Notice/044909-2025) (supplier name not visible in the snippet)
- FACT: A "utilities dynamic market" (s.40) replaces the UCR 2016 "qualification systems". A buyer can publish a qualifying utilities dynamic market notice, then send tender notices for individual call-offs only to market members instead of advertising each one. — [Cabinet Office factsheet](https://assets.publishing.service.gov.uk/media/6569fcf41104cf0013fa73b6/20231127-factsheet-utilities-and-private-utilities.pdf); [GOV.UK Utilities Contracts guidance v2 PDF](https://assets.publishing.service.gov.uk/media/6826f332b2527e8de9b0153b/Guidance_-_Utilities_Contracts_v2_FINAL_pdf_links_.pdf); [PA23 e-learning Module 5: frameworks and dynamic markets](https://gov.uk/government/publications/the-official-procurement-act-2023-e-learning/module-5-frameworks-and-dynamic-markets)
- FACT: Achilles markets UVDB registration "under PA23 or UCR 2016", which fits UVDB being run as the sector's qualification system and dynamic market. — [Achilles UVDB for suppliers](https://www.achilles.com/uvdb-powered-by-achilles-for-suppliers/)

### Inferences
- INFERENCE: PA23 commenced on 24 February 2025. This date comes from background knowledge, not from a page fetched in this session. Procurements started before that date stay under UCR 2016, so some long-running water frameworks advertised in 2023–24 still run under the old rules.
- INFERENCE: For a startup, the practical route is a sub-£415k first contract, such as a single-region or limited-DMA SaaS deployment. That avoids a full competitive tender. Larger enterprise-wide rollouts will need either a competitive (flexible) procedure, a call-off from an existing framework or dynamic market, or a justified direct award. The "prototype/development" and "single supplier – technical reasons" grounds are the most plausible for novel software.
- INFERENCE: Private utilities don't have to publish pipeline or preliminary market engagement notices. Startups therefore can't rely on Find a Tender to see opportunities early, and relationship-led discovery (innovation teams, events, TAG, Spring) matters more.
- INFERENCE: Private utilities are exempt from implied 30-day payment terms, so payment terms need negotiating. Cash-flow risk for a small vendor is real.

### Gaps
- I could not fetch the full GOV.UK utilities guidance to confirm the maximum utilities framework term (believed to be 8 years for utilities vs 4 years for others) or detail on the competitive flexible procedure as an innovation-partnership substitute. Verify at the source.
- I did not confirm which water companies have published utilities dynamic market notices under PA23, or whether each one uses Achilles UVDB as its dynamic market.
- I did not check how threshold aggregation (estimated whole-life contract value) applies to multi-year SaaS. A 3-year SaaS at £150k a year could exceed the threshold.

## 2. Frameworks, Achilles UVDB and leakage contractors (is software bought via contractors?)

### Takeaway
Achilles UVDB registration is the de facto entry ticket to UK utility supply chains, and it is cheap for micro-suppliers. Leakage find-and-fix is mostly outsourced to service contractors on multi-year regional contracts. Leak-detection tech is bought both directly by utilities (FIDO, Syrinix, Origin Tech) and bundled into contractor and service offerings. There is no single "digital framework" for leakage software; utilities frequently procure tech one supplier at a time.

### Cited Findings
- FACT: UVDB pricing tiers listed by Achilles include "UVDB Silver Small Supplier" at £360 and Silver+ Tier 1 and Tier 2 at £1,565 and £2,530. The billing period is not clear in the snippet, but these are believed to be annual. — [Achilles UVDB membership pricing](https://achilles.com/features/uvdb-membership-pricing-and-features)
- FACT: The small-supplier tier applies to companies with fewer than 10 employees and turnover under £1m, and allows up to 3 product codes. — [Achilles UVDB membership pricing](https://achilles.com/features/uvdb-membership-pricing-and-features)
- FACT: The registration process is: create an account, pay, then complete an online pre-qualification questionnaire. High-risk works and services suppliers must also complete a UVDB Verify audit. — [Achilles UVDB for suppliers](https://www.achilles.com/uvdb-powered-by-achilles-for-suppliers/); [UVDB Verify audit](https://pages.achilles.com/uvdb_verify_audit)
- FACT: In 2019, Thames Water signed 8-year leakage contracts worth about £200m in total, split by region. Hydrosave took North London, PN Daly took South London and RPS took Thames Valley, each with a reserve supplier. Methods included sound tests, acoustic logging and desktop modelling, to cut leakage by 15% by 2025. Morrison Utility Services and Teccura were reported as part of the leakage partner group. — [The Water Report](https://www.thewaterreport.co.uk/single-post/2019/03/24/thames-forges-ahead-on-plans-for-fixing-leaks-with-deals-totalling-200m-1); [Environment Analyst](https://environment-analyst.com/75422/thames-water-reveals-200m-leakage-detection-contract-winners); [Smart Water Magazine](https://smartwatermagazine.com/news/thames-water/thames-water-signs-ps200m-contract-hit-ambitious-leakage-reduction-targets)
- FACT: Under the Crown Commercial Service RM6306 "Water, Wastewater and Ancillary Services" framework, Aqualogic (WC) Ltd and Ovarro LD Ltd appear in the role "Leakage Detection & Repair". This is a public-sector framework for estates, not the water companies' own. — [Contracts Finder attachment](https://www.contractsfinder.service.gov.uk/Notice/Attachment/b204401a-1b79-4109-84ab-513a0e113bbd); [Contracts Finder attachment 2](https://www.contractsfinder.service.gov.uk/Notice/Attachment/09ff988c-bc1d-4014-87f7-9c30f56320cc)
- FACT: Recent leakage-related notices include:
  - United Utilities: satellite leak detection award (2025) and an acoustic and hydrophone logger framework (2022).
  - Wessex Water: Leakage Detection Services framework (2022) and a non-household demand-reduction delivery partner framework that includes "identification and fix... of plumbing leaks" (concluded 10 July 2025).
  - Northumbrian/Essex & Suffolk: "Leaky Loos" lot (concluded 11 February 2025).
  - NI Water: leakage detection contractors to supplement in-house resources (2024).
  - Sources: [FTS 014581-2025](https://www.find-tender.service.gov.uk/Notice/014581-2025); [FTS 039831-2025](https://www.find-tender.service.gov.uk/Notice/039831-2025); [FTS 004543-2022](https://www.find-tender.service.gov.uk/Notice/004543-2022); [FTS 022018-2022](https://www.find-tender.service.gov.uk/Notice/022018-2022)
- FACT: A Thames Water notice (2026) seeks providers to improve detection of leakage and bursts on trunk mains, with an initial 3-year term. — [FTS 011563-2026](https://www.find-tender.service.gov.uk/Notice/011563-2026)
- FACT: Syrinix signed a 3-year framework agreement with Thames Water for permanent trunk-main monitoring (TrunkMinder). The date was not visible in the snippet. — [The Water Network](https://thewaternetwork.com/article-FfV/syrinix-thames-sign-deal-for-trunk-main-monitoring-9zmpHTLXjanHpyTER7cgRw)
- FACT: FIDO Tech has a five-year framework contract with United Utilities. — [Aquatech](https://aquatechtrade.com/news/utilities/british-fido-leak-solution-attracts-investment); [United Utilities newsroom](https://corporate.unitedutilities.com/corporate/newsroom/latest-news/meet-fido---the-ai-weapon-in-the-battle-to-beat-water-leaks)
- FACT: FIDO launched "FIDO Direct" as an end-to-end service. This is a service bundle, not software-only. — [Water Online](https://www.wateronline.com/doc/fido-direct-launched-as-end-to-end-solution-to-solve-water-loss-0001)

### Inferences
- INFERENCE: There are two routes for a workflow and worklist product like Leak Radar:
  - Direct to the utility's leakage or network-operations team, procured by the utility.
  - As a tool embedded in a find-and-fix contractor's delivery. Contractors hold the multi-year leakage contracts, and many are rewarded on leakage-reduction outcomes, so ranked worklists and crew workflow address their productivity directly.
  - The contractor route may avoid utility procurement entirely, but it ties revenue to one contractor's contract cycle.
- INFERENCE: Competitors in the "fused signals and leak worklist" space include FIDO and Origin, which bundle detection with services, and established platforms such as Ovarro. Leak Radar's positioning as a signal-agnostic layer has to be argued against these.
- OPINION/INFERENCE: The named find-and-fix contractors (Kier, Clancy, MWS/Morrison, Enerveo, Murphy, Cappagh, Amey, Barhale) were not confirmed as current leakage framework holders in this research.

### Gaps
- I found no current (AMP8, 2025–30) award notices naming Kier, Clancy, MWS, Enerveo, Murphy, Cappagh, Amey or Barhale as leakage framework holders. The Find a Tender pages could not be fetched.
- I found no source on Anglian's @one Alliance, Severn Trent, Yorkshire or United Utilities digital/IT frameworks specifically.
- I found no evidence of whether contractors resell or license third-party software into utility contracts.

## 3. Sales cycles, pilots, pricing models, contract sizes

### Takeaway
Paid trials of 3–6 months, followed by a 1–3-year contract (sometimes a framework), are the visible pattern. Origin Tech's path at Thames was an 18-week trial, then a 13-month contract. Sector commentators describe long sales cycles with multiple proof points. Public data on pricing and contract values for leakage software is almost nonexistent.

### Cited Findings
- FACT: Thames Water signed a contract with Origin Tech (Gateshead/Newcastle start-up, founded 2019) for AI satellite leak detection. It followed an 18-week trial in which Origin Orbit located more than 800 leaks. The project launched in March 2026 for 13 months and is expected to cut leakage by about 100 Ml/d. — [Thames Water news, Apr 2026](https://www.thameswater.co.uk/news/2026/apr/thames-water-signs-landmark-leak-detection-contract-with-origin-tech-to-save-over-100-million-litres-of-water-per-day); [Smart Water Magazine](https://smartwatermagazine.com/news/thames-water/thames-water-signs-ai-satellite-deal-plug-100-million-litres-daily-leaks)
- FACT: NI Water signed a three-year deal with Origin Tech. — [Irish News](https://www.irishnews.com/news/business/ni-water-to-deploy-ai-powered-satellite-system-to-detect-leaks-TZ2X6YGBSVEBDNS6LKYGU44URM/)
- FACT: Origin is reported to work with 11 or 12 UK water companies; the sources conflict. — [TechRound](https://techround.co.uk/?p=138855); [TechRound earlier list](https://techround.co.uk/?p=126126)
- FACT: Northumbrian Water used Origin's "No Dig" approach from 2023 and later rolled out the combined satellite plus No Dig "Find and Fix". — [NWG news](https://www.nwg.co.uk/news-and-media/news-releases/invisible-leak-repair-is-out-of-this-world/); [Kurrant, Aug 2025](https://kurrant.com/kurrantly-news/northumbrian-water-deploys-satellite-based-leak-detection-and-repair/)
- FACT: The Origin Orbit and Origin Aura projects received European Space Agency business-applications support. — [ESA Origin Orbit](https://business.esa.int/projects/origin-orbittm); [ESA Origin Aura](https://business.esa.int/projects/origin-aura)
- FACT: FIDO had been working with Thames Water since 2021. A 2023 Thames–Microsoft–FIDO "replenishment" collaboration deployed FIDO across the Thames region. — [Smart Water Magazine](https://smartwatermagazine.com/news/fido-tech/microsoft-and-fido-tech-launch-collaboration-drive-down-water-losses); [Water Magazine](https://watermagazine.co.uk/2023/05/24/microsoft-and-fido-tech-launch-collaboration-to-drive-down-water-losses)
- FACT: FIDO was acquired in 2022 by SKion Water, with follow-on investment led by Emerald Technology Ventures. It also raised a reported £1.5m. — [Aquatech](https://aquatechtrade.com/news/utilities/british-fido-leak-solution-attracts-investment)
- OPINION: "Risk taking is not readily embraced by the water industry" because of public-health safeguarding. Customers "require long testing periods with lots of proof points and pilot tests", and sales channels are "difficult to understand and to penetrate". — [inkl / "Commercialising water: the challenges of making technology pay"](https://www.inkl.com/news/commercialising-water-the-challenges-of-making-technology-pay)
- OPINION: Information asymmetry between tech sellers and utility buyers makes communicating value hard. — [GSMA / Imagine H2O](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/blog/piloting-digital-innovations-in-the-water-sector-overcoming-hurdles-with-imagine-h2o-and-the-gsma/)
- OPINION: A water-focused VC advised founders to plan for slow sales cycles, which can act as a moat. The speaker is unnamed in the transcript snippet. — [Clean Techies podcast transcript](https://www.buzzsprout.com/1675960/15073071/transcript)

### Inferences
- INFERENCE: Base-case timeline is 12–24 months from first conversation to the first paid production contract:
  - 3–9 months to secure trial sponsorship and data access.
  - A 3–6-month trial (Origin's was 18 weeks).
  - 2–6 months of contracting and security onboarding.
  - This is inferred from the Origin and FIDO trajectories, not from a sourced statistic.
- INFERENCE: Outcome framing in Ml/d leakage saved is how UK utilities announce wins (Thames: "100 million litres per day"). Leak Radar's value case and any outcome-linked pricing should be stated in Ml/d and in contribution to the utility's AMP8 leakage performance commitment.

### Gaps
- I found no public pricing for leakage software in the UK (per DMA, per logger, per connection or outcome-based), and no contract values for the Origin/Thames, FIDO/UU or Syrinix/Thames deals.
- I found no founder interview giving explicit "time to first contract" figures for FIDO, Syrinix, Utilis, Rezatec, Previsico, Aiimi, Vanti, Datatecnics or Wellnr.

## 4. Security and compliance requirements

### Takeaway
Water companies are Operators of Essential Services (OES) under the NIS Regulations 2018. The DWI acts for Defra as competent authority in England (DWQR in Scotland). The DWI assesses each company against the NCSC Cyber Assessment Framework (CAF) every year, and that assurance cascades to suppliers. For a SaaS vendor, Cyber Essentials Plus is the realistic minimum and ISO 27001 (or the IASME equivalent) is strongly advantageous. Expect detailed supplier security questionnaires. Any connection into OT/SCADA will draw much stricter scrutiny than IT-only data feeds.

### Cited Findings
- FACT: In England, delivery of the NIS Regulations for drinking water is delegated to the Drinking Water Inspectorate, which also acts as Technical Authority. In Scotland the competent authority is the DWQR. — [DWI: NIS Regulations 2018](https://www.dwi.gov.uk/the-network-and-information-systems-nis-regulations-2018/); [DWQR NIS guidance](https://dwqr.scot/media/etqj0juy/dwqr-nis-guidance-for-scottish-water-on-nis-incident-reporting-may-2024-v2-0.pdf)
- FACT: Since 2018 the DWI has received an annual CAF return from each company in scope. Every water company had a DWI cyber resilience audit in 2023–24 to verify its self-assessed CAF. — [DWI Chief Inspector's report 2024, NIS section](https://www.dwi.gov.uk/what-we-do/annual-report/drinking-water-2024/drinking-water-2024-summary-of-the-chief-inspectors-report-for-drinking-water-in-england/network-information-systems-nis)
- FACT: The NIS threshold for water is companies serving 200,000 or more people, and incidents must be reported to the DWI within 72 hours. — [DWI NIS page](https://www.dwi.gov.uk/the-network-and-information-systems-nis-regulations-2018/); [DWI 2025 Wales report, NIS](https://www.dwi.gov.uk/what-we-do/annual-report/drinking-water-2025/drinking-water-2025-summary-of-the-chief-inspectors-report-for-drinking-water-in-wales/network-and-information-systems-nis/)
- FACT: The NCSC CAF includes supply-chain principles. NCSC guidance recommends tiering supplier requirements by risk, with Cyber Essentials as a low-impact baseline and higher tiers adding controls. Buyers that use ISO 27001 may want suppliers to show the same or equivalent. — [NCSC: assess supply chain cyber security](https://www.ncsc.gov.uk/collection/assess-supply-chain-cyber-security/stage-2-develop-an-approach/stage-2b-create-key-components-for-your-approach); [NCSC CAF](https://www.ncsc.gov.uk/collection/cyber-assessment-framework/caf-supplementary-information); [NCSC Cyber Essentials supply chain playbook](https://www.ncsc.gov.uk/files/cyber-essentials-supply-chain-playbook.pdf)
- FACT: Cyber Essentials Plus uses the same five controls as Cyber Essentials, plus independent technical testing. The IASME Cyber Assurance scheme is positioned as an SME-affordable alternative to ISO 27001. — [IASME case study (Rescue2)](https://iasme.co.uk/?p=36135); [Scottish public sector supplier cyber guidance](https://gov.scot/publications/scottish-public-sector-supplier-cyber-security-guidance-note-2/pages/3)
- FACT: Rescue2, a supplier to the utility sector, had to achieve Cyber Essentials Plus at its customer's demand. The customer was a gas distributor, not a water company. — [IASME](https://iasme.co.uk/?p=36135)
- FACT: Researchers have published policy critiques of NIS implementation and of digitisation risk in critical infrastructure, including water. — [UCL policy report on NIS](https://www.ucl.ac.uk/engineering/steapp/collaborate/policy-impact-unit/projects-and-impacts/policy-report-network-and-information-systems-improving-implementation); [PolicyBristol briefing](https://bristol.ac.uk/media-library/sites/policybristol/briefings-and-reports-pdfs/2022/PolicyBristol_PolicyBriefing120_digitisation-critical-infrastructures_Michalec.pdf)

### Inferences
- INFERENCE: Leak Radar should get Cyber Essentials Plus before the first enterprise conversation and plan for ISO 27001 within 12–18 months.
- INFERENCE: Leak Radar should host in UK regions and design for read-only, one-way ingestion: data exports or historian/API pulls rather than inbound access to SCADA. That keeps it out of OT scope, which shortens security review considerably.
- INFERENCE: The Cyber Security and Resilience Bill (the UK's NIS reform) may extend duties to managed service providers and critical suppliers. Its status in December 2026 was not verified in this session.

### Gaps
- I found no water-company-specific supplier security requirements, such as a published Thames, Severn Trent or UU supplier security standard.
- SEMD (Security and Emergency Measures Direction 2022) obligations on supplier data and personnel vetting were not researched or confirmed.
- I did not confirm data-residency stances (UK-only vs EU acceptable).

## 5. Innovation routes

### Takeaway
The Ofwat Innovation Fund is the biggest route, but a regulated water company must lead the bid, so startups enter as partners. In 2026 Ofwat added an "Implementation" stream (Early Adopter / Fast Follower) for scaling already-trialled innovations, administered by Isle Utilities. Spring, Isle's TAG and Northumbrian's Innovation Festival are the main convening and matchmaking routes.

### Cited Findings
- FACT: The Water Breakthrough Challenge Catalyst stream requires the lead entrant to be a licensed regional water-only or water-and-wastewater company, or a NAV, in England and Wales. Partnerships and consortia are "strongly encouraged". — [Water Breakthrough Challenge 5 Catalyst](https://waterinnovation.challenges.org/?p=5833); [Ofwat 2022 headline decision](https://www.ofwat.gov.uk/wp-content/uploads/2022/07/Innovation-consultation-headline-decision-document-FINAL.pdf)
- FACT: There are conflicting figures on fund size. Ofwat's 2025–30 consultation describes a fund of at least £300m, while a Breakthrough 6 handbook refers to a £600m Innovation Fund. — [Ofwat consultation 2025–30](https://www.ofwat.gov.uk/wp-content/uploads/2024/03/Ofwat-Innovation-fund-consultation-approach-for-2025-30.pdf); [B6 Catalyst handbook](https://waterinnovation.challenges.org/wp-content/uploads/sites/3/2025/09/B6-Catalyst-handbook-v1.pdf)
- FACT: The Water Innovation Implementation Programme (Early Adopter / Fast Follower) is:
  - A trial running January 2026 to March 2027, with rolling applications from 26 January 2026.
  - For implementing already-trialled innovations, and not for extending existing Innovation Fund projects.
  - Restricted to an appointed water company as applicant.
  - Assessed by Isle Utilities under Ofwat oversight.
  - Two Fast Follower places per project are reserved for companies with fewer than 3 million customers.
  - Sources: [Implementation Programme FAQs](https://waterinnovation.challenges.org/wp-content/uploads/sites/3/2026/03/Water-Innovation-Implementation-Programme-FAQs.pdf); [Early Adopter Fast Follower Applicant Handbook v1.2](https://waterinnovation.challenges.org/wp-content/uploads/sites/3/2026/03/Early-Adopter-Fast-Follower-Applicant-Handbook-V1.2.pdf); [Launch webinar slides](https://waterinnovation.challenges.org/wp-content/uploads/sites/3/2026/03/Ofwat-Implementation-Launch-Webinar-Slides-Final.pdf)
- FACT: Discovery 2 opened 20 January 2026 and closed 8 April 2026, with up to 20 finalists announced in July 2026. Some entrants needed a water-company partner or sponsor. — [Discovery 2 FAQs](https://waterinnovation.challenges.org/wp-content/uploads/sites/3/2026/02/Discovery-2-FAQs-3.pdf); [Water Online, Jul 2026 finalists](https://www.wateronline.com/doc/water-cleaning-insects-smart-sewage-batteries-and-chemical-busting-bubbles-among-finalists-of-m-water-discovery-challenge-0001)
- FACT: Spring is the water sector's innovation centre of excellence. It was proposed in the Water Innovation 2050 strategy, funded with £250k from the first Innovation in Water Challenge matched by companies via UKWIR, and runs an innovation accelerator to speed trials. It has collaborated with Microsoft and Impact X on start-up tools and funding. — [Smart Water Magazine: Spring](https://smartwatermagazine.com/spring); [Water UK](https://water.org.uk/news-views-publications/views/innovation-action-bright-ideas-shaping-future-water)
- FACT: Isle Utilities' Technology Approval Group (TAG) connects high-TRL technology developers with utilities and end users. Isle also offers repayable grants to de-risk trials and is Ofwat's lead delivery partner for the Implementation Programme. — [WIS living database: implementation and adoption support](https://sites.google.com/view/wis-living-database/home/implementation-adoption-support)
- FACT: Northumbrian Water's Innovation Festival is an annual design-sprint event that reached its tenth edition in July 2026. — [Water Magazine, Jun 2026](https://www.watermagazine.co.uk/2026/06/30/the-power-of-ten-celebrating-a-landmark-year-for-northumbrian-waters-innovation-festival/); [NWG Innovation Festival](https://nwg.co.uk/our-purpose/expect-the-unexpected/innovation-festival); [NWG 2025 recap](https://www.nwg.co.uk/news-and-media/news-releases/ideas-flowing-following-innovation-festival-2025/)
- FACT: Thames Water publishes its Ofwat Innovation Fund projects, including an AI leak-detection project. — [Thames Water: Ofwat Innovation Fund projects](https://www.thameswater.co.uk/about-us/innovation/ofwat-innovation-fund); [Thames AI leak detection](https://www.thameswater.co.uk/about-us/innovation/ai-leak-detection)
- FACT: Innovate UK Business Connect has published case studies of water-conservation SMEs (e.g. Artesia) that it supported. — [IUK Business Connect: Artesia](https://iuk-business-connect.org.uk/casestudy/artesia-makes-big-splash-water-conservation-our-growth-support)

### Inferences
- INFERENCE: The best innovation-fund play for Leak Radar has two steps:
  - Join a water company as a partner in a Catalyst or Discovery bid.
  - Once trialled, get that company or a smaller Fast Follower to fund rollout through the Implementation stream. This stream is new and explicitly targets the "pilot-to-scale" gap.
- INFERENCE: TAG membership and Spring events give efficient one-to-many access to utility innovation leads. The Northumbrian Innovation Festival is a low-cost way to get noticed by NWG, which has a track record of adopting local startups such as Origin.

### Gaps
- I found no source for an Anglian Water "Shop Window" programme.
- British Water, the Water Innovation Network, UKWIR's role for small suppliers, and WaterStart/Seedcamp-type accelerators were not researched.
- I found no list of leakage-themed Ofwat Innovation Fund winners. The winners page was not retrieved: https://waterinnovation.challenges.org/winners/
- I found no current Innovate UK grant calls relevant to water leakage software (December 2026).

## 6. Data access realities

### Takeaway
Water companies hold leakage-relevant data in GIS, SCADA/telemetry, logger platforms and work-management systems, and sharing it with a startup normally needs an NDA, a data-sharing agreement and security review. The sector open-data platform Stream covers 16 major water companies, but it mostly publishes aggregate and non-sensitive datasets, not operational network or SCADA data.

### Cited Findings
- FACT: Stream:
  - Is a water-sector open-data platform led by Northumbrian Water and developed with the Open Data Institute from 2022.
  - Received £4m from Ofwat's Water Breakthrough Challenge 3 in May 2023.
  - Aims to give innovators insight and make it easier to publish and share data safely.
  - Starts with open publishing and is intended to expand to data sharing.
  - Sources: [ODI](https://theodi.org/article/enabling-innovation-across-the-water-sector-with-stream/); [data.europa.eu](https://data.europa.eu/en/news-events/news/enabling-innovation-across-water-sector-open-data); [Ofwat](https://www.ofwat.gov.uk/ofwat-calls-on-water-companies-to-act-now-on-open-data/)
- FACT: Sources differ on the participant count ("16 of 18" major companies vs "16"). The platform is at streamwaterdata.co.uk and launched in beta. — [Challenges.org](https://waterinnovation.challenges.org/?p=5778); [Stream infographic](https://waterinnovation.challenges.org/wp-content/uploads/sites/3/2024/10/Stream-Positioning-Infographic-1.pdf); [Enlit](https://www.enlit.world/library/open-water-data-platform-launched-in-britain); [Ofwat](https://www.ofwat.gov.uk/?p=35786)
- FACT: Ofwat found water companies had made little progress opening datasets and called on them to "act now on open data". A PwC assessment for Ofwat examined sector open-data maturity. — [Ofwat](https://www.ofwat.gov.uk/ofwat-calls-on-water-companies-to-act-now-on-open-data/); [PwC Open Data Assessment executive summary](https://www.ofwat.gov.uk/wp-content/uploads/2023/06/PwC-Open-Data-Assessment-Report-Executive-Summary.pdf)
- FACT: NWG has published a Water Open Data roadmap, and Wessex Water runs an open-data portal. — [NWG roadmap](https://www.nwg.co.uk/globalassets/open-data/water-open-data-roadmap-iteration-1.pdf); [Wessex Water open data](https://corporate.wessexwater.co.uk/our-performance/open-data)
- FACT: Yorkshire Water received funding to accelerate data transparency. — [Yorkshire Water](https://www.yorkshirewater.com/news-media/news-articles/2022/yorkshire-water-receives-funding-to-accelerate-data-transparency/)

### Inferences
- INFERENCE: Leak Radar cannot rely on open data for the core product. DMA flows and pressures, logger alerts, GIS asset data and job histories will need a trial-specific data-sharing agreement with a sponsoring company. Trials that use exports or batch files avoid OT and security complexity and speed up approval.
- INFERENCE: Being signal-agnostic, ingesting from existing logger vendors and platforms, reduces the utility's integration burden. Partnerships with logger and detection vendors (FIDO, Origin, Syrinix, acoustic logger suppliers) could unlock data faster than going utility-by-utility.

### Gaps
- I found no published template data-sharing agreements from water companies, and no evidence on how long data-access approval typically takes.
- Whether Stream has expanded into restricted or shared (non-open) operational data by December 2026 was not confirmed.
