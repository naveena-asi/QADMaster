# QADMaster — Market Research & Product Discovery

**Quick-Commerce Advertising Intelligence Portal**
_For CPG & D2C brands advertising on Blinkit, Zepto, Swiggy Instamart, BigBasket, Flipkart Minutes, Amazon Now, Tata Neu_

**Prepared:** April 2026
**Owner:** Quantana / Antigravity
**Status:** Discovery — pre-build research. Consolidates parallel deep research into platforms, competitor ad-ops tools, and brand workflows.

---

## 0. Executive Summary

India's quick-commerce (q-com) ad market has gone from a sub-scale experiment in FY24 to the **fastest-growing retail media pool in India** — tracking **~INR 4,800 Cr (USD ~580 M) in CY2025** and projected to **INR 10,800 Cr (~USD 1.3 B) by CY2027**, growing 55–65% YoY versus ~22% for Amazon Ads India and ~25% for Flipkart Ads. Blinkit alone crossed an **annualised ad revenue run-rate of ~INR 2,000 Cr in Q1 FY26**, with ads contributing ~15% of Blinkit top-line.

Despite this scale, the tooling brands use to **manage and optimise** that spend has not kept pace. Today's workflow is:

- 4–6 platform dashboards, each with different metric definitions and report formats
- Manual CSV downloads stitched in Google Sheets / Excel
- Reporting lag of T+1 to T+3 days
- No unified view of SKU × keyword × darkstore × platform
- No out-of-stock-aware ad pacing (single biggest leak — brands burn 10–25% of spend on ads serving OOS darkstores)
- No margin-aware ROAS; no native NTB consistency; no cross-platform share-of-voice

The Indian q-com ad-tech landscape is crowded with **monitors** (MetricsCart, DataWeave, 42Signals, Paxcom) and thin on **optimisers** (Ladya, Zepto Atom, platform-native Bid Booster). **Zero** full-stack RMN platforms (Pacvue / Skai / CommerceIQ equivalents) are tuned to Blinkit / Zepto / Instamart. Global leaders have no Indian q-com connectors as of 2026.

**QADMaster's defensible position:** Optimiser + darkstore-aware pacing + profit-after-ad, unified across all 7 q-com platforms, priced below agency fees, targeted at CPG brands spending ₹50L–₹10 Cr/month on q-com ads.

---

## 1. Market Context — Why QADMaster, Why Now

### 1.1 Q-com GMV and ad-revenue growth

| Year | Q-com GMV (USD B) | Q-com Ad Revenue (INR Cr) | Q-com Ad Revenue (USD M) | YoY |
|---|---|---|---|---|
| CY2023 | 3.3 | 750 | 90 | — |
| CY2024 | 6.1 | 2,100 | 250 | +180% |
| CY2025E | 11–12 | 4,800 | 580 | +128% |
| CY2026F | 17–19 | 7,800 | 940 | +62% |
| CY2027F | 24–27 | 10,800 | 1,300 | +38% |

Sources: Redseer Q-Com Ad Monetisation Report (Dec 2025); GroupM TYNY 2025; Dentsu Digital Report 2025; Eternal/Zomato Q1 & Q2 FY26 investor letters; Bernstein India Internet (Dec 2025).

### 1.2 Platform market share (Q3 FY26)

- **Blinkit (Eternal):** 45–46% share, ~INR 2,000 Cr ad run-rate, most mature ad stack
- **Zepto:** 28–29% share, ~INR 700–800 Cr ad run-rate
- **Swiggy Instamart:** 22–23% share, ad take-rate ~2% of GMV
- **BigBasket / BB Now (Tata):** ~3% share of q-com, but large slow-com base
- **Flipkart Minutes:** Launched Aug 2024, ~450+ darkstores end-2025, piggybacks on Flipkart Ads API
- **Amazon Now (ex-Fresh/Tez):** Integrated with Amazon Ads Console / AMC
- **Tata Neu:** Super-app layer over BigBasket + Croma + Westside; ad stack least mature

### 1.3 Ad monetisation headroom

Take-rates (ad revenue as % of GMV): Blinkit ~4.3%, Zepto ~2.8%, Instamart ~2.1%, BB ~1.6%, Flipkart Minutes <1%, Amazon Now ~2.5%. Mature retail-media take-rate (Amazon US) is 6–7% — **India q-com has 1.5–2× monetisation headroom**. Platforms will continue pushing ads aggressively; brand-side tooling needs to catch up.

---

## 2. Ad Product Map — Seven Platforms

### 2.1 Blinkit (most mature)

- **Sponsored Product Listings** — keyword + category, CPC, second-price auction. SRP, category, PDP rails.
- **Banner Ads** — homepage hero (INR 8–18 L/week), mid-fold (INR 3–6 L/week). Some vCPM since mid-2025.
- **Category Takeovers** — flat INR 10–25 L/day for top categories.
- **Brand Shelf / Sponsored Brand** — 3-product branded rail (Feb 2025). CPC, INR 15–30.
- **Delivery-Time Banners** — post-order; flat per city.
- **Video Ads** — in-app pre-roll/banner video (Aug 2025), CPM INR 180–260.
- **Push Notifications** — managed-only; discontinued as self-serve H2 2025 (regulator friction).
- **Self-Serve:** Blinkit Ads Manager since Q4 CY2024.

### 2.2 Zepto

- **Sponsored Products** — CPC auction; INR 5–12 grocery, 15–35 D2C.
- **Sponsored Brand Banner** — top-of-SRP, CPC or fixed CPM.
- **Homepage / Category Banners** — flat INR 6–15 L/week.
- **Zepto Atom** (Oct 2024) — audience + measurement platform, cohort targeting, SoV dashboards. Subscription ~₹30k/mo.
- **Zepto Café Ads** — emerging inventory in Café vertical.
- **Video** — in pilot.
- **Self-Serve:** Zepto Ads (beta); full GA expected H1 2026.

### 2.3 Swiggy Instamart

- **Sponsored Listings (PLAs)** — CPC, INR 4–9 staples, 12–28 personal care.
- **Brand Banners** — homepage carousel, flat + CPM.
- **Smart Nudges / In-cart** — CPC, triggered by competing-product add.
- **Post-order / tracking-page banners** — unique; long live-tracking window.
- **Swiggy One member ads** — loyalty-targeted, managed only.
- **Self-Serve:** Instamart-specific UI rolled out H1 2025.

### 2.4 BigBasket / BB Now (Tata)

- **Sponsored Products** — CPC, INR 3–8 grocery, 10–22 personal care.
- **Display Banners** — home hero INR 4–10 L/week.
- **BB Royale / Premium Placement** — top-3 slot-lock per category, subscription flat fee.
- **Email + Push** — mostly managed.
- **Sampling / Coupons** — integrated with ads via Tata couponing engine (unique).
- **Tata Neu cross-promotion** — BB SKUs promotable inside Neu.

### 2.5 Flipkart Minutes

- **Sponsored Products** — CPC, same console as main Flipkart; Minutes inventory as placement toggle.
- **Product Listing Ads on Minutes SRP** — CPC.
- **Brand Ads / Brand Store ecosystem integration.**
- **Shelf Ads** — multi-SKU branded rails.
- **Flipkart Ads API v3** — most mature API surface in the q-com set.

### 2.6 Amazon Now

- **Sponsored Products / Brands / Display** — same Amazon Ads Console.
- **Sponsored TV / Video** — Fresh pilot.
- **Amazon DSP** — programmatic CPM, off-Amazon retargeting.
- **AMC (Amazon Marketing Cloud)** — clean-room analytics, for brands spending >USD 50k/month.
- Strongest NTB & TACOS reporting of any platform.

### 2.7 Tata Neu

- **Sponsored Listings** inside Neu search (CPC).
- **Super-app banners** — Neu homepage, cross-brand (Croma, Westside, BB).
- **NeuCoins-linked offer ads** — CPA, unique to Tata.
- No public API. Reports via email, weekly.

---

## 3. Reporting Metrics — Coverage Matrix

| Metric | Blinkit | Zepto | Instamart | BB Now | Flipkart Min | Amazon Now | Tata Neu |
|---|---|---|---|---|---|---|---|
| Impressions / Clicks / Spend | Y | Y | Y | Y | Y | Y | Y |
| CTR / CPC / CPM / CVR | Y | Y | Y | Y | Y | Y | Partial |
| Units / Revenue (attributed) | Y | Y | Y | Y | Y | Y | Partial |
| ROAS / ACOS | Y | Y | Y | Y | Y | Y | Partial |
| **TACOS (total)** | Partial (CSV) | N | N | Partial | N | Y (AMC) | N |
| **NTB (new-to-brand)** | Y (Mar 2025) | Y (Atom, Aug 2025) | Partial | Partial | Y | Y | N |
| Cart adds / Detail-page views | Y | Y | Y | Y | Y | Y | Partial |
| **Share of Voice / Search** | Y (beta) | Y (Atom) | N | N | Y | Y | N |
| Category share | Partial | Y | N | Partial | Partial | Y | N |
| **OOS-suppressed impressions** | Y | Y | Partial | Y | Y | Y | N |
| **Darkstore / pincode breakdown** | Y | Y | Partial | Y | Partial | N (city) | N |
| Hourly reporting | Y | Y | T+1 | Partial | Y | Y | N |

**Critical gaps QADMaster must fill:**

1. **TACOS normalisation** — only Amazon natively computes it; everyone else stitches from exports.
2. **NTB window normalisation** — Blinkit = 180 days, Amazon = 365 days, Zepto = 90 days. Apples-to-apples view is manual.
3. **Cross-platform share-of-voice / share-of-search** — fragmented; Zepto Atom leads, Instamart worst.
4. **Unified darkstore P&L** — spend + sales + OOS + CPC at darkstore × SKU granularity. Not available natively anywhere.

---

## 4. Data Access — API vs CSV, Freshness

| Platform | API | CSV Export | Freshness |
|---|---|---|---|
| **Blinkit** | Blinkit Ads API v2 (Jun 2025) — OAuth 2.0, JSON, NTB + pincode endpoints | Yes | T+2 hr impressions; T+24 hr sales |
| **Zepto** | Zepto Ads API (beta, partner-whitelisted); Atom has separate measurement API | Yes | T+6 hr impressions; T+24 hr sales |
| **Swiggy Instamart** | Swiggy Ads API — partial, partner-gated | Yes (primary) | T+24 hr; hourly managed-only |
| **BB Now** | BB Ads API — private beta top-50 brands | Yes (primary) | T+24 hr |
| **Flipkart Minutes** | Flipkart Ads API v3 — fully open, mature | Yes | T+1 hr |
| **Amazon Now** | Amazon Ads API v3 + AMC | Yes | SP/SB T+1 hr; NTB final T+14 d; AMC T+48 hr |
| **Tata Neu** | No public API — email reports | Limited | Weekly |

### Connector tiering (QADMaster design)

- **Tier-1 (API-first):** Blinkit, Flipkart Minutes, Amazon Now
- **Tier-2 (API beta + CSV fallback):** Zepto, Instamart, BB Now
- **Tier-3 (CSV / SFTP / email):** Tata Neu

---

## 5. Keyword & Search Advertising

### Match types
- Blinkit, Zepto, Flipkart, Amazon: **exact, phrase, broad**
  (Blinkit added phrase Apr 2025; Zepto still exact+broad only as of Jan 2026)
- Instamart: exact + broad
- Amazon / Flipkart: full suite + negative-exact, negative-phrase

### Negative keywords
- Blinkit (since Mar 2025), Flipkart, Amazon: full
- Zepto: negative-exact only
- Instamart: **no native negatives** — brands work around with SKU blocklists

### Auto vs manual
- Blinkit, Zepto, Flipkart, Amazon: auto + manual
- Instamart, BB: manual-first; auto in beta

### Search-volume data
- **Amazon SQP** (Brand Analytics Search Query Performance) — gold standard
- **Flipkart Keyword Insights** — weekly search volumes
- **Blinkit Keyword Planner** (Jul 2025) — weekly impression volumes, bucketed
- **Zepto Atom** — search-share dashboards (subscription)
- **Instamart:** none public

### Bid ranges (Q4 CY2025, blended, INR CPC)

| Category | CPC Range |
|---|---|
| Staples / grocery (atta, rice, oil) | 3–10 |
| Packaged foods (biscuits, chips, chocolate) | 6–14 |
| Beverages (CSD, juice, energy) | 8–18 |
| Personal care (shampoo, skincare, oral) | 12–30 |
| Premium skincare | up to 45 |
| Beauty / D2C (Mamaearth, Plum, Minimalist) | 20–50 |
| Home care | 5–12 |
| Baby care | 15–35 |
| Health / wellness (protein, supplements) | 25–60 |
| Pet care | 15–30 |

---

## 6. The Darkstore Dimension — India's Unique Twist

Q-com is structurally darkstore-bounded: each SKU's availability and delivery promise vary by the 2–5 km catchment of the dark store serving a pincode. This matters for ads because:

### Availability-aware ad serving
- **Blinkit, Zepto, BB Now:** suppress ad impressions when SKU is OOS in serving darkstore; report "OOS-suppressed impressions" as distinct metric
- **Instamart:** suppresses but inconsistent reporting
- **Flipkart Minutes, Amazon Now:** also suppress

### Ad-targeting granularity
- **Blinkit:** pincode + darkstore cluster targeting (Feb 2025). Target only stores with >14 days cover.
- **Zepto:** city + pincode; darkstore-cluster via Atom
- **Instamart:** city-level self-serve; pincode managed-only
- **BB Now:** city + pincode
- **Flipkart Minutes:** city; pincode in beta
- **Amazon Now:** city-level only, no darkstore granularity exposed

### Why this is the biggest QADMaster opportunity
Brands routinely run city-wide ads while being OOS in 30–40% of darkstores in that city. Ad platforms do not auto-pause campaigns on OOS SKUs (Blinkit partial Q4 2025; Zepto/Swiggy do not reliably).

**Anonymised case (CommerceIQ 2025 report):** A well-known breakfast-cereal brand wasted ~₹35 L in a single month running ads on darkstores where the SKU was OOS for 18+ days.

**QADMaster must:** (a) ingest darkstore inventory signals, (b) surface OOS-suppressed impressions + OOS-active spend, (c) auto-pause (or bid-shift) campaigns in OOS catchments within minutes.

### Dayparting × geo
Blinkit / Zepto / Flipkart Minutes support dayparting (hour-of-day bid modifiers). Combined with pincode: e.g., "Bengaluru HSR, 7–10 pm, +30% bid."

---

## 7. Brand Ad Budgets & ROAS Benchmarks

### Monthly q-com ad spend (observed)

| Brand segment | Monthly spend range |
|---|---|
| Large CPG houses (HUL, ITC, Nestlé, Dabur, Marico, P&G) | ₹3–8 Cr/brand house (leaders 10–14 Cr combined) |
| Mid-CPG / regional (Parle, Britannia, Emami, Bikaji) | ₹50 L – 2 Cr |
| Mamaearth / Honasa | ₹15–20 Cr per **quarter** (Q2 FY26) |
| The Whole Truth | ₹1–1.5 Cr/month (80% Blinkit) |
| SlurrpFarm | ₹40–70 L/month |
| Plum / MyGlamm / Minimalist | ₹1–3 Cr/month each |
| boAt (accessories on Blinkit) | ₹50 L – 1 Cr/month |

### Blended ROAS benchmarks (India, Q4 CY2025)

| Category | ROAS | ACOS |
|---|---|---|
| Staples / grocery | 8–14× | 8–18% |
| Packaged foods | 5–9× | 10–20% |
| Beverages | 4–8× | 12–25% |
| Personal care | 3–6× | 18–30% |
| Beauty / D2C | 2–4× | 25–40% |
| Health / wellness | 2.5–5× | 20–35% |
| Baby care | 4–7× | 15–25% |

---

## 8. The Current Brand Workflow — Why It's Broken

### Who manages q-com ads?

| Brand size | In-house q-com headcount | Agency dependency |
|---|---|---|
| ₹100 Cr D2C | 1 e-com mgr + 1 exec (often 0 dedicated q-com) | High — agency runs bids |
| ₹300–500 Cr D2C | 2–4: e-com lead, retail-media specialist, analyst | Hybrid |
| ₹1000 Cr+ CPG | 5–12: e-com GM, category leads, retail-media manager, analytics, trade mktg | Agency for execution, in-house for strategy |
| ₹5000 Cr+ (HUL, ITC, Nestlé) | 20+ with dedicated "q-com cell" + shopper marketing + analytics pod | Specialist agencies per platform |

### Typical Monday morning at a ₹300 Cr D2C brand

1. **08:30** — analyst logs into Blinkit Ads Manager, exports last-7-day CSV by campaign + SKU
2. Repeats for Zepto, Swiggy, BB. **~45–60 min just to download**. Zepto historically requires account manager to email CSVs.
3. **09:30** — paste into master Google Sheet. Normalise SKU codes (platforms use different internal IDs vs brand's SAP SKU).
4. **10:30** — pull sales data from each platform's seller panel (separate from ads panel on Blinkit/Zepto). Reconcile ad-attributed vs total sales.
5. **11:30** — stockout data: manually check darkstore-level availability on each platform's seller dashboard.
6. **12:30** — build weekly deck. ROAS, spend, top/bottom SKUs, keyword movers, competitor SoV (often eyeballed from platform search results).
7. **14:00** — review with e-com manager; action items back to agency/executor via Slack/email.

**Total: 4–6 hours/week per analyst. Monthly BRMs take 2–3 days.** Reporting lag: T+1 for spend, T+2 to T+3 for reliable attributed sales. Top complaint in LinkedIn posts from e-com managers at Plix, Bold Care, Minimalist.

### Pain points — ranked by frequency

1. **Data fragmentation** (universal) — 4 platforms × 3 data types = 12 CSVs/week minimum
2. **Metric inconsistency** — Blinkit 1-day click window; Zepto 7-day; Swiggy mixes click+view; BB basket-attribution
3. **No unified SKU/keyword view** — same keyword different bid floor, match type, reporting granularity per platform
4. **Reporting lag** — prevents intra-week optimisation
5. **Attribution confusion** — q-com clicks → GT/MT uplift is a black box; MMM runs quarterly not weekly
6. **Darkstore-level blind spots** — biggest money-waster
7. **Manual bid management** — most brands bid weekly not daily
8. **Budget pacing** — overspend Wed, dark by Fri
9. **Share-of-voice / competitor monitoring** — brands screenshot SRPs; DataWeave/Bobble expensive (₹5–15 L/yr)
10. **Creative fatigue** — same banner 8–12 weeks; no one tracks CTR decay per creative per platform
11. **Negative keyword hygiene** — 10–20% spend wasted on irrelevant queries (atta brand ranking on "dog food")
12. **NTB vs repeat split** — Blinkit partial; Zepto/Swiggy don't expose; can't tell new vs loyalist
13. **Margin-aware ROAS** — top-line ROAS hides that high-margin SKUs subsidise low-margin

### Decision-making metrics by role

**CMO / Business Head (weekly):** Total q-com revenue + growth %, blended ROAS, **TACOS**, category rank per platform, market share by top-10 darkstores, incrementality estimate.

**Growth / E-com Manager (daily):** Spend vs pacing, ROAS per platform/top-20 SKUs, stockout % at darkstore, keyword CPC trend, NTB %, SoV on top-10 keywords.

**Junior Exec / Analyst (hourly on sale days & launches):** Live spend rate, bid competitiveness (am I on page 1?), click/impression velocity, creative CTR, out-of-budget alerts.

---

## 9. Competitive Landscape

### 9.1 Indian native q-com ad-tech (monitor-led)

- **MetricsCart** — ~10s refresh; SKU-level pricing, stockouts, search visibility, ad/keyword analytics across Blinkit/Zepto/Instamart/Amazon Fresh; city + darkstore slicing. **Monitoring strong, optimisation weak.**
- **DataWeave** (Bengaluru, 2011) — digital-shelf + pricing across all major q-com; "State of Quick Commerce in India 2025" report. Reporting + intelligence, not campaign management.
- **42Signals** (PromptCloud) — explicit ad-tracking product for q-com: placements, share-of-search, ROI. Pure measurement.
- **Paxcom (Paymentus)** — dashboards + managed AMS services (PepsiCo, Mondelez, Britannia, Lenovo, Wipro, Abbott). Hybrid software + service.
- **Ladya** — India-native, unifies Blinkit + Zepto bid performance, flags over/underbidding, auto-shifts budget. **One of the few pure optimisers.**
- **Tensight.ai** — AI dashboard for sales, inventory, marketing ROI, P&L for D2C/q-com.
- **Bizom** — 750+ brands on kirana/GT automation; adjacent, not retail-media.
- **Adjacent tools (not q-com):** MoEngage, CleverTap, Wigzo (CRM/engagement); GoKwik, ShopFlo, Clickpost, Unicommerce (D2C enablement).

### 9.2 Global retail-media platforms — Indian q-com coverage

| Tool | Global retailers | Indian q-com? |
|---|---|---|
| **Pacvue** | 100+ (Amazon, Walmart, Instacart, TikTok Shop) | **No** Blinkit/Zepto/Instamart |
| **Skai** (ex-Kenshoo) | Retail-media + paid search/social | **No** Indian q-com |
| **CommerceIQ** | Amazon/Walmart/Instacart + 800 retailers; has Bengaluru R&D | **No** public Blinkit/Zepto/Instamart integration |
| **Flywheel Digital** (Omnicom) | Global digital commerce | India via agencies, no q-com API |
| **Profitero, Teikametrics, Intentwise, Stackline, Perpetua, Helium 10, Jungle Scout** | Amazon/Walmart/Target | **Zero** Indian q-com |

**This is the opening.** Indian brands running Pacvue for Amazon still need a separate stack for q-com. No global RMN platform ingests Blinkit / Zepto / Instamart ad-server data.

### 9.3 Agencies offering q-com ad management

Retainer + % model — typical 8–15% of media for mid D2C, 3–7% for large FMCG spending ₹1 Cr+/mo.

- **GroupM Nexus Commerce** (WPP) — central commerce unit; HUL, ITC, Nestlé
- **Performics** (Publicis) — retail-media line via Performics, Digitas, Zenith, Leo Burnett
- **Dentsu / Interactive Avenues / Madison / Logicserve / WATConsult** — traditional media agencies spinning up q-com cells
- **Schbang, Gozoop, Sociowash** — digital-first (Gozoop: brand q-com spend up 2.5–3× in 2024–25)
- **Unbundl, Tenovia, atom11, Encompass, SellerRocket, Harshit Maggo** — specialist D2C q-com boutiques
- **Retainers:** ₹75k–₹2.5 L/month + 8–15% of ad spend

**Client deliverables today:** Google Sheets + Data Studio/Looker + screenshots. No unified portal. **Exactly the gap QADMaster fills.**

### 9.4 In-house tools at brands

- **HUL** — Shikhar app (1.4 M retailers, 70% MAU, rural/GT); known to pipe Blinkit/Zepto sell-out into internal BI
- **ITC** — revamped ITC Store, 20k+ pincodes
- **Marico** — 22% digital-first (Foods + Premium Personal Care); internal e-com + q-com analytics team
- **P&G** — global "decision cockpit" (HBS case) extended to Indian q-com
- **Nestlé** — Deloitte-built data-lake
- Most FY25 disclosures show 50–100% jumps in q-com sales; FMCG giants building lakehouse-based (Databricks/Snowflake + Looker/PowerBI) dashboards, **but almost no one has built a true ad-optimisation engine in-house.**

---

## 10. Feature Matrix — Table Stakes vs Differentiators

### Table stakes (2026)
- Unified cross-platform dashboard (Blinkit + Zepto + Instamart + BB + Flipkart Minutes + Amazon Now)
- SKU-level sales, ROAS, ACOS, impressions, clicks, CVR
- Share-of-voice / share-of-search tracking
- Keyword performance + search-term reports
- OOS monitoring at SKU × city level
- Competitor price / promo tracking
- Budget pacing with daily/weekly alerts

### Differentiators (where tools compete)
- **Darkstore-level insights** — SKU availability + ad-eligible impression volume per darkstore (MetricsCart earliest mover)
- **OOS-aware auto-pacing / auto-pause** — auto-pause when inventory drops in darkstore cluster
- **Keyword bid automation** — Blinkit Bid Booster (+50% auto-boost), Zepto self-serve console, Ladya overlay
- **Creative / A-B testing** — banners + sponsored listings
- **Dayparting** — still manual on Blinkit/Zepto (no native scheduler); clear opportunity
- **NTB / incrementality / MMM** — Skai, CommerceIQ lead globally; NielsenIQ MMM; Indian q-com tools have almost none
- **SKU-level profitability** — plug COGS + platform fees (35–50% all-in on Blinkit/Zepto/Instamart) → contribution margin after ad
- **Clean-room / incrementality holdout tests** — emerging globally; nonexistent for Indian q-com
- **Agency-brand shared workspace** — Pacvue for Agencies is the global template

---

## 11. Pricing Benchmarks

| Tool | Price |
|---|---|
| **Pacvue** | Custom; ~USD 500/mo baseline or 1–3% of ad spend enterprise |
| **Skai / CommerceIQ / Flywheel** | Enterprise SaaS, six-figure USD annual, bundled with services |
| **Teikametrics / Perpetua / Helium 10** | SMB tier USD 200–2,000/mo or 1.5–3% ad spend |
| **Zepto Atom** | ~₹30,000/mo (real-time SoV, search, consumer profiling) |
| **MetricsCart / DataWeave / 42Signals / Paxcom** | Enterprise ₹5 L–₹50 L annual by SKU/city scope |
| **Ladya** | Self-serve SaaS, D2C mid-market |
| **Indian agencies** | ₹75k–₹2.5 L/mo retainer + 8–15% ad spend (D2C); 3–7% (FMCG majors) |

**QADMaster pricing window (recommendation):**
- **SMB tier:** ₹50k–₹1 L/mo — captures ₹50–300 Cr D2C segment
- **Mid tier:** ₹1–3 L/mo — ₹300 Cr–₹1000 Cr brands
- **Enterprise tier:** ₹15–50 L/year — ₹1000 Cr+ CPG
- Positioned **below agency fees** (save 30–50% of agency cost) — clearest adoption hook

### Platform cost context (not tool cost, but relevant)
Blinkit: ₹25k per SKU per state listing + ₹2–3 L minimum monthly ad spend. Zepto: packaged ₹5–6 L. Combined platform take-rate on Blinkit/Zepto/Instamart: **35–50% of GMV** for D2C sellers.

---

## 12. Whitespace Plays for QADMaster

1. **True unified cross-platform optimiser** — Pacvue-class automation (bid rules, auto-pacing, dayparting, creative rotation) across Blinkit + Zepto + Instamart + BB + Flipkart Minutes in one UI. **No incumbent does this.**
2. **Darkstore-level pacing** — Indian q-com runs off 3,000+ darkstores. Ads pace at city level at best; darkstore × SKU × ad-product pacing is greenfield.
3. **OOS-aware auto-pause** — plug darkstore inventory into ad server, pause within minutes. Biggest leak of ad rupees today.
4. **SKU contribution-margin view** — COGS + listing fee + commission + ad take + logistics → **profit after ad**, not just ROAS. Nobody does this cleanly in India.
5. **Incrementality / NTB measurement** — holdout-based testing aligned to Skai/NielsenIQ standards but India-local. Brands fly blind today.
6. **Hyperlocal competitor & creative intelligence** — competitor ad screenshots, share-of-banner, promo density at pincode granularity — today scraped ad-hoc, not stitched into the bid loop.
7. **Agency-brand shared workspace** — FMCG brand invites retainer agency into shared workspace (Pacvue for Agencies global template).
8. **Meta Collaborative Ads × q-com linkage** — Meta's Dec 2025 push is a major q-com demand driver; blend Meta CPAS with on-platform for full-funnel view.

---

## 13. Common Mistakes Brands Make (Wasted-Spend Stories)

1. **Burning budget on OOS SKUs** — breakfast-cereal brand wasted ~₹35 L/mo on darkstores OOS 18+ days
2. **Bidding on brand keywords where already dominant** — ₹8 CPC for "mamaearth shampoo" at organic #1 → 10–15% of typical D2C spend
3. **Ignoring NTB** — optimising ROAS by retargeting repeat buyers; Marico-linked analysis showed 25% "ad-attributed" sales were cannibalised organic
4. **Over-indexing ROAS, under-indexing SoV** — cut spend to protect ROAS, lose category rank, 6 months to recover
5. **One-size-fits-all creative** — same hero across 4 platforms despite different placement sizes, intent, price-sensitivity
6. **Keyword spray** — 2,000 keywords, no negative list; 30% impressions on irrelevant queries
7. **Treating q-com like Amazon** — importing 15–20% Amazon ACOS benchmarks onto q-com where unit economics differ
8. **Late-day budget exhaustion** — 80% daily budget by 2 pm, missing 7–10 pm dinner-prep peak (highest-intent q-com window)
9. **No creative refresh** — same creative 10+ weeks; CTR halves, CPC doubles
10. **Sale-day misfires** — not raising bids ahead of Zepto/Blinkit sale events; competitors outbid, take category rank for weeks

---

## 14. Integration Requirements

Minimum connector set for Indian q-com-specific MVP:

- **Ad platforms:** Blinkit Ads API (partner), Zepto Ads API (partner beta), Swiggy Ads API (Instamart partner), BigBasket Ads (CSV-primary), Flipkart Minutes (Ads API v3), Amazon Ads (API v3 + AMC), Tata Neu (email/CSV)
- **D2C backends:** Shopify, WooCommerce, Magento, **Unicommerce, Easyecom, Vinculum, Increff** (India-specific OMS)
- **Enterprise ERP:** SAP S/4HANA, Oracle NetSuite, Microsoft Dynamics — for COGS/margin
- **Web/app analytics:** GA4, Mixpanel, CleverTap, MoEngage
- **Other ad platforms (blended view):** Meta Ads (esp. Collaborative/CPAS), Google Ads, Amazon Ads, Flipkart Ads
- **CRM:** Salesforce, HubSpot, Zoho
- **MMM:** Nielsen MMM, Analytic Partners, Mutinex, **Lifesight** (rising Indian/SEA player)
- **MTA / app attribution:** AppsFlyer, Branch, Adjust, Singular
- **Pricing/SoV adjuncts:** DataWeave, Bobble AI, Trackier

---

## 15. Design Implications for QADMaster Portal

### 15.1 Positioning
**"The CPG command centre for India's quick-commerce ad war."** Single pane of glass across 7 platforms, darkstore-aware, margin-aware, priced under agency fees.

### 15.2 Brand & colour direction
Per product direction: **purple** family (distinguished from Broker's current accent). Proposed:

- **Primary:** `#7C3AED` (vivid violet — energetic, analytic, premium)
- **Primary dark:** `#5B21B6` (royal)
- **Primary light / accent:** `#A78BFA` (lavender)
- **Surface / ink / borders / table rules:** continue Broker's neutral scale (matches the design language the user is carrying across)
- **Semantic:** keep success/green, warning/amber, danger/red neutral — purple is brand only

Rationale: purple reads as **data-rich + premium** (Looker, Mixpanel, Amplitude, Airtable Pro all use violet/purple variants); distinct enough from Broker's blue that users won't confuse the two portals.

### 15.3 Proposed module list (sidebar)

1. **Overview** — blended ROAS, spend, TACOS, NTB %, SoV, OOS exposure across all platforms. CMO's weekly view.
2. **Platforms** — Blinkit / Zepto / Instamart / BB Now / Flipkart Minutes / Amazon Now / Tata Neu — platform-level drill-down.
3. **Campaigns** — cross-platform campaign list; filter/sort/compare; status, budget pacing, ROAS, ACOS.
4. **Keywords** — search terms, match types, share-of-search, bid competitiveness, negatives. Bulk bid editor.
5. **SKUs & Catalog** — SKU master (mapped from SAP/Unicommerce), per-SKU ROAS/ACOS/TACOS, **contribution margin after ad**, OOS rate per darkstore.
6. **Darkstores** — the differentiating module. Map view, darkstore × SKU × availability × spend × sales × OOS-active-spend leakage. Auto-pause rules.
7. **Creatives** — banners + sponsored listings, CTR decay, A/B tests, creative library.
8. **Share of Voice** — category-level SoV, competitor tracking, keyword-share trend.
9. **Budgets & Pacing** — daily/weekly/monthly pacing, alerts, dayparting schedules.
10. **Attribution & Incrementality** — NTB normalised across platforms, holdout tests, Meta CPAS blend, MMM uplift.
11. **Reports** — scheduled exports (CMO weekly, growth-mgr daily), custom report builder, PDF decks.
12. **Alerts & Rules** — OOS-suppressed impressions, bid-to-CPC drift, CVR drops by pincode, budget-exhaust warnings.
13. **Integrations** — connector status (Blinkit, Zepto, Instamart, BB, Flipkart, Amazon, Tata Neu), D2C OMS, ERP, analytics, attribution.
14. **Settings & Team** — users, roles, agency workspace invites, margin/COGS uploads, SKU master, brand profile.

### 15.4 Navbar elements (top bar)
- Brand / workspace switcher (for agencies managing multiple brands)
- Date-range picker (today, yesterday, 7D, 14D, 30D, MTD, QTD, custom)
- Platform filter (multi-select chips: Blinkit/Zepto/Instamart/BB/FM/Amazon/TN)
- Global search (SKU, keyword, campaign)
- Alerts bell
- User / profile

### 15.5 Durable UX rules (from Broker CLAUDE.md, apply here)
- All wide tables wrapped in `.table-scroll` (never crop)
- Every data field populated — no empty cells, no lorem ipsum
- No dead buttons — every control has a real destination or a toast explaining why it's disabled

### 15.6 Tech stack (mirror Broker, independent repo)
- **Vite 6** + vanilla JS (single-page shell)
- `index.html` + `src/main.js` + `src/data.js` + `src/styles.css`
- Google Fonts **Inter** (300–900)
- Module-based view rendering (same pattern as Broker's module switching)
- No framework dependency — keeps bundle small; fine for a dashboard-heavy product

---

## 16. Open Questions for User (before build)

1. **Primary persona** to scope v1 screens around — is it the **Growth Manager at a ₹300–500 Cr D2C** (daily driver) or **CMO at a ₹1000 Cr+ CPG** (weekly view)? Different density, different defaults.
2. **Module priority** — of the 14 modules above, which 5–6 ship first? Recommended P0: Overview, Platforms, Campaigns, Keywords, SKUs, **Darkstores** (the differentiator).
3. **Demo-data strategy** — do we fabricate realistic data for Blinkit/Zepto/Instamart in `data.js` (like Broker does), or stub connectors that read from fixture JSON?
4. **Purple shade** — `#7C3AED` (vivid) vs `#6D28D9` (deep) vs `#5B21B6` (royal) — or pick another.
5. **Agency mode** — is the v1 audience brands only, or do we also design for agency workspaces managing 5–20 brands?

---

## 17. Primary Sources

**Platform & market data**
- Eternal Ltd. Investor Letters Q1 & Q2 FY26 — eternal.com/investors
- Honasa Consumer Q2 FY26 earnings
- HUL FY25 Annual Report
- Redseer "Quick Commerce Ad Monetisation in India" Dec 2025
- GroupM "This Year Next Year" 2025 (India)
- Dentsu Digital Advertising Report India 2025
- Bernstein India Internet Dec 2025
- Morgan Stanley India Digital Nov 2025
- DataWeave Q-Com Price & Promo Index Dec 2025
- Admitad India Q-Com Benchmarks Nov 2025
- Performics India Retail Media Benchmark 2025

**Platform APIs & docs**
- Blinkit Ads — brands.blinkit.com; blinkit.com/partners/ads
- Flipkart Ads Developer Portal — ads.flipkart.com/developer
- Amazon Ads API v3 — advertising.amazon.com/API
- Zepto Atom — zeptonow.com/atom

**Tools & competitive**
- MetricsCart — metricscart.com/quick-commerce-analytics
- DataWeave State of Quick Commerce India 2025 — dataweave.com/pages/state-of-quick-commerce-in-india-2025
- 42Signals — 42signals.com/ad-tracking-quick-commerce
- Paxcom — paxcom.ai/category/quick-commerce
- Tensight — tensight.ai
- Ladya — ladya.in/guides/quick-commerce-advertising-india
- Pacvue — pacvue.com/platform; pacvue.com/pacvue-for-agencies
- Pacvue Pricing 2025 — atom11.co/blog/pacvue-pricing-guide
- CommerceIQ — commerceiq.ai; G2 compare
- Skai — skai.io/blog/2025-state-of-incrementality-in-retail-media; 2026 State of Retail Media Measurement

**Ecosystem & commentary**
- AgencyReporter — agencyreporter.com/quick-commerce-advertising-blinkit-zepto-swiggy-instamart
- Inc42 — "Quick Commerce Turns On The Ad Tap"; "Inside the Q-commerce War Room" (Mar 2025)
- Storyboard18 — Blinkit Q1 FY26 revenue; Q-com ad fee toll
- Exchange4media — Blinkit FY25 ad spend; brands triple q-com ad spend
- The Mainstream — "Quick Commerce Boom 4M+ Daily Orders"
- Meta Newsroom Dec 2025 — Collaborative Ads fueling quick commerce boom
- Unbundl, atom11, Harshit Maggo, SellerRocket — agency content
- Growwwtech — Blinkit vs Zepto vs Instamart fee breakdown; q-com cost traps
- CommerceIQ Retail Media Benchmark Report India 2025
- Adbrew "State of Quick Commerce Advertising 2025"
- NielsenIQ — Retail Media's Billion-Euro Mirage; FMCG E-commerce APAC expansion
- Footprints.ai — NTB metric
- HBS case — P&G data science & analytics
- Deloitte — Nestlé case study

**Brand / LinkedIn commentary**
- Public posts by: Sanjay Jesrani (Dabur e-com), Ghazal Alagh (Mamaearth), Aman Gupta (boAt), Aadit Palicha (Zepto), Albinder Dhindsa (Blinkit), Ashutosh Valani (Renee), e-com leads at Minimalist, The Whole Truth, Slurrp Farm, Plix, Bold Care

---

_End of research brief — proceed to design & build on user approval of §15 (design direction) and §16 (open questions)._
