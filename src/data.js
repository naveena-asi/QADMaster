/* ============================================================
   QADMaster — Quick-Commerce Advertising Intelligence Portal
   Mock data layer. Realistic Indian q-com campaign data.
   ============================================================ */

export const BRAND = {
  name: 'Aurora Naturals',
  category: 'Personal Care · D2C',
  revenue_band: '₹280 Cr (FY25)',
  sku_count: 148,
  active_on: ['Blinkit', 'Zepto', 'Instamart', 'BB Now', 'Flipkart Minutes', 'Amazon Now'],
  workspace_logo: '🜨'
};

export const USER = {
  name: 'Ananya Rao',
  role: 'Head of Retail Media',
  email: 'ananya.rao@auroranaturals.in',
  avatar: 'AR',
  team: 'Growth · Digital Commerce'
};

export const WORKSPACES = [
  { id: 'aurora',  name: 'Aurora Naturals',   category: 'Personal Care',    logo: '🜨', active: true },
  { id: 'wholetruth', name: 'The Whole Truth', category: 'Foods · Protein', logo: '◉', active: false },
  { id: 'slurrp', name: 'SlurrpFarm',         category: 'Baby Food',         logo: '✿', active: false },
  { id: 'plum',   name: 'Plum Goodness',      category: 'Beauty',            logo: '◆', active: false }
];

// ─── Platforms ─────────────────────────────────────
export const PLATFORMS = [
  {
    id: 'blinkit', name: 'Blinkit', parent: 'Eternal (Zomato)', icon: '◼', accent: '#FFC300',
    darkstores: 1489, cities: 42, take_rate: '4.3%', api: 'v2 (GA)',
    freshness: 'T+2h impressions · T+24h sales',
    monthly_spend: 4820000, spend_share: 32.8, roas: 4.6, acos: 21.7, ntb_pct: 38.2,
    impressions: 18_420_000, clicks: 238_400, ctr: 1.29, cvr: 8.4,
    share_of_voice: 18.7, oos_impressions: 142_000, oos_impressions_pct: 0.77,
    top_campaign: 'AN · Face Wash Hero · Q1', status: 'healthy'
  },
  {
    id: 'zepto', name: 'Zepto', parent: 'Kiranakart', icon: '◆', accent: '#E5006E',
    darkstores: 1160, cities: 36, take_rate: '2.8%', api: 'beta (partner)',
    freshness: 'T+6h impressions · T+24h sales',
    monthly_spend: 3180000, spend_share: 21.6, roas: 3.9, acos: 25.6, ntb_pct: 42.1,
    impressions: 12_780_000, clicks: 168_200, ctr: 1.32, cvr: 7.8,
    share_of_voice: 14.2, oos_impressions: 98_400, oos_impressions_pct: 0.77,
    top_campaign: 'AN · Skincare Bundle', status: 'healthy'
  },
  {
    id: 'instamart', name: 'Swiggy Instamart', parent: 'Swiggy', icon: '▲', accent: '#FC8019',
    darkstores: 890, cities: 33, take_rate: '2.1%', api: 'partial (partner)',
    freshness: 'T+24h · hourly managed-only',
    monthly_spend: 2240000, spend_share: 15.2, roas: 3.3, acos: 30.1, ntb_pct: 31.8,
    impressions: 9_840_000, clicks: 112_800, ctr: 1.15, cvr: 6.9,
    share_of_voice: 11.4, oos_impressions: 186_000, oos_impressions_pct: 1.89,
    top_campaign: 'AN · Shampoo Range', status: 'watch'
  },
  {
    id: 'bbnow', name: 'BigBasket Now', parent: 'Tata', icon: '■', accent: '#84C341',
    darkstores: 620, cities: 28, take_rate: '1.6%', api: 'private beta (top-50)',
    freshness: 'T+24h',
    monthly_spend: 1480000, spend_share: 10.1, roas: 5.2, acos: 19.2, ntb_pct: 28.4,
    impressions: 6_420_000, clicks: 71_600, ctr: 1.12, cvr: 9.1,
    share_of_voice: 9.8, oos_impressions: 42_000, oos_impressions_pct: 0.65,
    top_campaign: 'AN · Family Bundle', status: 'healthy'
  },
  {
    id: 'minutes', name: 'Flipkart Minutes', parent: 'Flipkart', icon: '⬢', accent: '#2874F0',
    darkstores: 468, cities: 22, take_rate: '0.9%', api: 'v3 (mature)',
    freshness: 'T+1h',
    monthly_spend: 1180000, spend_share: 8.0, roas: 4.1, acos: 24.4, ntb_pct: 45.8,
    impressions: 5_880_000, clicks: 77_400, ctr: 1.32, cvr: 7.2,
    share_of_voice: 7.6, oos_impressions: 61_800, oos_impressions_pct: 1.05,
    top_campaign: 'AN · New Launch — Clay Mask', status: 'healthy'
  },
  {
    id: 'amazon', name: 'Amazon Now', parent: 'Amazon', icon: '◉', accent: '#FF9900',
    darkstores: 310, cities: 18, take_rate: '2.5%', api: 'Ads API v3 + AMC',
    freshness: 'SP T+1h · NTB final T+14d · AMC T+48h',
    monthly_spend: 1360000, spend_share: 9.3, roas: 4.8, acos: 20.8, ntb_pct: 51.2,
    impressions: 5_210_000, clicks: 68_900, ctr: 1.32, cvr: 9.6,
    share_of_voice: 9.1, oos_impressions: 28_400, oos_impressions_pct: 0.55,
    top_campaign: 'AN · Sponsored Brand — Aurora', status: 'healthy'
  },
  {
    id: 'neu', name: 'Tata Neu', parent: 'Tata Digital', icon: '◈', accent: '#4B2E83',
    darkstores: null, cities: 14, take_rate: 'N/A', api: 'CSV / email (weekly)',
    freshness: 'Weekly',
    monthly_spend: 420000, spend_share: 3.0, roas: 2.9, acos: 34.5, ntb_pct: 22.1,
    impressions: 1_840_000, clicks: 18_400, ctr: 1.00, cvr: 5.4,
    share_of_voice: 3.2, oos_impressions: null, oos_impressions_pct: null,
    top_campaign: 'AN · NeuCoins Combo', status: 'attention'
  }
];

// ─── Overview KPIs (cross-platform) ──────────────
export const OVERVIEW_KPIS = [
  { label: 'Total Ad Spend · 30D',   value: '₹1.47 Cr',  delta: '+12.8% vs prev 30' },
  { label: 'Blended ROAS',           value: '4.3×',      delta: '+0.3 vs prev 30' },
  { label: 'TACOS',                  value: '14.2%',     delta: '-1.1 pp' },
  { label: 'NTB Share',              value: '38.9%',     delta: '+2.4 pp' },
  { label: 'Share of Voice',         value: '16.1%',     delta: '+1.8 pp' },
  { label: 'OOS-Active Spend Leak',  value: '₹18.6 L',   delta: '+₹2.1 L', warning: true }
];

export const ALERTS_PRIORITY = [
  { sev: 'red', icon: '◆', title: 'OOS-active spend leak spiked on Instamart Bengaluru',
    body: '47 darkstores serving impressions while SKU out-of-stock >48h. ₹4.2 L burnt last 7 days.',
    platform: 'instamart', when: '2h ago', action: 'Auto-Pause 47 Stores' },
  { sev: 'amber', icon: '●', title: 'Creative fatigue — Blinkit hero banner CTR -34%',
    body: 'Banner "AN_facewash_hero_v2" running 11 weeks. CTR decayed 1.68% → 1.11%.',
    platform: 'blinkit', when: '6h ago', action: 'Swap Creative' },
  { sev: 'amber', icon: '●', title: 'Bid-CPC drift on Zepto — "niacinamide serum"',
    body: 'Max bid ₹28 · Winning CPC ₹41. You are on page 2 for 63% of impressions.',
    platform: 'zepto', when: '1d ago', action: 'Raise Bid to ₹44' },
  { sev: 'red', icon: '◆', title: 'Budget pacing — Amazon Now will exhaust by Fri 14:00',
    body: 'Current pace 138% of weekly plan. Evening slot (19–22 IST) will be dark on weekend.',
    platform: 'amazon', when: '3h ago', action: 'Reallocate ₹84k' },
  { sev: 'blue', icon: '▲', title: 'NTB share on Flipkart Minutes reached 45.8% · best-in-class',
    body: 'Keyword "sulphate-free shampoo" driving 62% of new shoppers. Consider 2× budget.',
    platform: 'minutes', when: '1d ago', action: 'Scale Campaign' }
];

export const OVERVIEW_TREND = [
  { d: 'W-8', spend: 2.84, roas: 3.9, sov: 13.2 },
  { d: 'W-7', spend: 3.12, roas: 4.0, sov: 13.8 },
  { d: 'W-6', spend: 3.18, roas: 4.1, sov: 14.1 },
  { d: 'W-5', spend: 3.44, roas: 4.0, sov: 14.6 },
  { d: 'W-4', spend: 3.56, roas: 4.2, sov: 15.1 },
  { d: 'W-3', spend: 3.72, roas: 4.3, sov: 15.4 },
  { d: 'W-2', spend: 3.88, roas: 4.4, sov: 15.9 },
  { d: 'W-1', spend: 4.02, roas: 4.3, sov: 16.1 }
];

// ─── Campaigns ─────────────────────────────────────
export const CAMPAIGNS = [
  { id: 'CMP-0012', name: 'AN · Face Wash Hero · Q1', platform: 'blinkit', type: 'Sponsored Product', status: 'active',
    budget_daily: 28000, spend_7d: 184600, impressions: 2_420_000, clicks: 32_100, cvr: 8.9, roas: 5.1, acos: 19.6, ntb: 41, updated: '2h ago' },
  { id: 'CMP-0013', name: 'AN · Clay Mask Launch',     platform: 'blinkit', type: 'Sponsored Brand',   status: 'active',
    budget_daily: 18000, spend_7d: 112400, impressions: 1_180_000, clicks: 16_800, cvr: 7.2, roas: 3.8, acos: 26.3, ntb: 58, updated: '4h ago' },
  { id: 'CMP-0014', name: 'AN · Homepage Hero Takeover', platform: 'blinkit', type: 'Banner · Homepage', status: 'active',
    budget_daily: 55000, spend_7d: 385000, impressions: 4_200_000, clicks: 28_400, cvr: 3.1, roas: 2.4, acos: 41.6, ntb: 62, updated: '1h ago' },
  { id: 'CMP-0020', name: 'AN · Skincare Bundle',      platform: 'zepto',   type: 'Sponsored Product', status: 'active',
    budget_daily: 22000, spend_7d: 148500, impressions: 1_640_000, clicks: 21_700, cvr: 8.1, roas: 4.2, acos: 23.8, ntb: 44, updated: '2h ago' },
  { id: 'CMP-0021', name: 'AN · Shampoo — Atom Cohort', platform: 'zepto',   type: 'Sponsored Brand',  status: 'active',
    budget_daily: 15000, spend_7d: 98400,  impressions: 1_080_000, clicks: 13_200, cvr: 7.4, roas: 3.6, acos: 27.8, ntb: 39, updated: '5h ago' },
  { id: 'CMP-0030', name: 'AN · Shampoo Range',        platform: 'instamart', type: 'Sponsored Listings', status: 'attention',
    budget_daily: 16000, spend_7d: 104800, impressions: 1_220_000, clicks: 14_100, cvr: 6.4, roas: 2.9, acos: 34.5, ntb: 28, updated: '1h ago' },
  { id: 'CMP-0031', name: 'AN · Smart Nudge · Cart',   platform: 'instamart', type: 'In-Cart Recommendation', status: 'active',
    budget_daily: 8000,  spend_7d: 56400,  impressions: 380_000, clicks: 8_400, cvr: 12.1, roas: 5.8, acos: 17.2, ntb: 18, updated: '3h ago' },
  { id: 'CMP-0040', name: 'AN · Family Bundle',        platform: 'bbnow',   type: 'Sponsored Products',  status: 'active',
    budget_daily: 12000, spend_7d: 78200,  impressions: 720_000, clicks: 8_400, cvr: 9.8, roas: 5.2, acos: 19.2, ntb: 22, updated: '6h ago' },
  { id: 'CMP-0041', name: 'AN · BB Royale Slot-Lock',  platform: 'bbnow',   type: 'Premium Placement',   status: 'active',
    budget_daily: 18000, spend_7d: 126000, impressions: 980_000, clicks: 10_800, cvr: 8.4, roas: 4.8, acos: 20.8, ntb: 24, updated: '1d ago' },
  { id: 'CMP-0050', name: 'AN · New Launch — Clay Mask', platform: 'minutes', type: 'Sponsored Product', status: 'active',
    budget_daily: 14000, spend_7d: 94500,  impressions: 820_000, clicks: 11_400, cvr: 7.6, roas: 4.1, acos: 24.4, ntb: 52, updated: '2h ago' },
  { id: 'CMP-0051', name: 'AN · Shelf Ad — Skincare',  platform: 'minutes', type: 'Shelf Ad',            status: 'active',
    budget_daily: 9000,  spend_7d: 63200,  impressions: 520_000, clicks: 6_800, cvr: 6.9, roas: 3.5, acos: 28.6, ntb: 38, updated: '4h ago' },
  { id: 'CMP-0060', name: 'AN · Sponsored Brand — Aurora', platform: 'amazon', type: 'Sponsored Brand', status: 'active',
    budget_daily: 16000, spend_7d: 112800, impressions: 860_000, clicks: 11_700, cvr: 9.2, roas: 5.3, acos: 18.9, ntb: 54, updated: '1h ago' },
  { id: 'CMP-0061', name: 'AN · AMC Retarget — NTB Prior-30d', platform: 'amazon', type: 'Sponsored Display', status: 'active',
    budget_daily: 8000,  spend_7d: 54600,  impressions: 410_000, clicks: 5_400, cvr: 11.8, roas: 6.1, acos: 16.4, ntb: 12, updated: '3h ago' },
  { id: 'CMP-0070', name: 'AN · NeuCoins Combo',       platform: 'neu',     type: 'Sponsored Listing',   status: 'attention',
    budget_daily: 6000,  spend_7d: 38400,  impressions: 280_000, clicks: 2_800, cvr: 5.1, roas: 2.9, acos: 34.5, ntb: 22, updated: '2d ago' },
  { id: 'CMP-0015', name: 'AN · Hair Oil — Evening Daypart', platform: 'blinkit', type: 'Sponsored Product', status: 'paused',
    budget_daily: 10000, spend_7d: 0, impressions: 0, clicks: 0, cvr: 0, roas: 0, acos: 0, ntb: 0, updated: '3d ago' },
  { id: 'CMP-0022', name: 'AN · Sulphate-Free · Cohort Test', platform: 'zepto', type: 'Sponsored Product', status: 'draft',
    budget_daily: 12000, spend_7d: 0, impressions: 0, clicks: 0, cvr: 0, roas: 0, acos: 0, ntb: 0, updated: '1d ago' }
];

// ─── Keywords ──────────────────────────────────────
export const KEYWORDS = [
  { term: 'face wash',              platform: 'blinkit',   match: 'exact',  bid: 18, cpc: 16.2, imps: 820_000, clicks: 11_400, cvr: 9.1, spend: 184600, roas: 5.2, sov: 22.4, trend: '+1.2 pp', status: 'winning' },
  { term: 'foaming face wash',      platform: 'blinkit',   match: 'phrase', bid: 22, cpc: 19.8, imps: 310_000, clicks: 4_200, cvr: 8.2, spend: 83160, roas: 4.8, sov: 18.1, trend: '+0.8 pp', status: 'winning' },
  { term: 'sulphate free shampoo',  platform: 'minutes',   match: 'exact',  bid: 26, cpc: 22.4, imps: 180_000, clicks: 2_400, cvr: 10.8, spend: 53760, roas: 6.1, sov: 32.6, trend: '+4.2 pp', status: 'winning' },
  { term: 'niacinamide serum',      platform: 'zepto',     match: 'broad',  bid: 28, cpc: 41.0, imps: 140_000, clicks: 820, cvr: 6.1, spend: 33620, roas: 2.1, sov: 6.4, trend: '-2.8 pp', status: 'losing' },
  { term: 'clay mask',              platform: 'blinkit',   match: 'exact',  bid: 24, cpc: 21.8, imps: 240_000, clicks: 3_200, cvr: 7.8, spend: 69760, roas: 3.9, sov: 41.2, trend: '+6.1 pp', status: 'winning' },
  { term: 'vitamin c serum',        platform: 'amazon',    match: 'exact',  bid: 35, cpc: 32.4, imps: 110_000, clicks: 1_400, cvr: 11.2, spend: 45360, roas: 5.6, sov: 14.8, trend: '+0.4 pp', status: 'holding' },
  { term: 'hair oil',               platform: 'bbnow',     match: 'exact',  bid: 14, cpc: 12.1, imps: 420_000, clicks: 4_800, cvr: 9.4, spend: 58080, roas: 5.4, sov: 19.6, trend: '+1.8 pp', status: 'winning' },
  { term: 'body lotion',            platform: 'blinkit',   match: 'phrase', bid: 19, cpc: 17.2, imps: 280_000, clicks: 3_200, cvr: 6.8, spend: 55040, roas: 3.2, sov: 11.2, trend: '-0.6 pp', status: 'holding' },
  { term: 'anti-dandruff shampoo',  platform: 'instamart', match: 'exact',  bid: 22, cpc: 20.8, imps: 180_000, clicks: 1_800, cvr: 5.4, spend: 37440, roas: 2.4, sov: 8.8, trend: '-1.2 pp', status: 'losing' },
  { term: 'sunscreen spf 50',       platform: 'zepto',     match: 'exact',  bid: 32, cpc: 28.6, imps: 220_000, clicks: 2_800, cvr: 9.6, spend: 80080, roas: 4.4, sov: 17.2, trend: '+2.1 pp', status: 'winning' },
  { term: 'night cream',            platform: 'minutes',   match: 'exact',  bid: 24, cpc: 21.4, imps: 120_000, clicks: 1_400, cvr: 7.8, spend: 29960, roas: 4.1, sov: 12.8, trend: '+0.8 pp', status: 'holding' },
  { term: 'lip balm',               platform: 'blinkit',   match: 'broad',  bid: 12, cpc: 10.8, imps: 340_000, clicks: 4_200, cvr: 7.1, spend: 45360, roas: 4.2, sov: 14.1, trend: '+0.4 pp', status: 'holding' },
  { term: 'toner',                  platform: 'zepto',     match: 'broad',  bid: 18, cpc: 16.4, imps: 160_000, clicks: 1_600, cvr: 5.8, spend: 26240, roas: 2.8, sov: 9.2, trend: '-1.8 pp', status: 'losing' },
  { term: 'aurora face wash',       platform: 'amazon',    match: 'exact',  bid: 8,  cpc: 6.2, imps: 120_000, clicks: 2_400, cvr: 14.8, spend: 14880, roas: 8.9, sov: 68.4, trend: '+0.1 pp', status: 'branded' },
  { term: 'aurora serum',           platform: 'blinkit',   match: 'exact',  bid: 8,  cpc: 5.8, imps: 98_000,  clicks: 1_900, cvr: 15.2, spend: 11020, roas: 9.2, sov: 71.8, trend: '0.0 pp', status: 'branded' }
];

export const NEGATIVE_KEYWORDS = [
  { term: 'dog food',            scope: 'account', added: '2026-04-12', blocked_clicks_30d: 1240, saved_spend: 14880 },
  { term: 'baby',                scope: 'campaign: CMP-0012', added: '2026-04-08', blocked_clicks_30d: 820, saved_spend: 9860 },
  { term: 'for men',             scope: 'campaign: CMP-0020', added: '2026-04-02', blocked_clicks_30d: 640, saved_spend: 7680 },
  { term: 'cheap',               scope: 'account', added: '2026-03-28', blocked_clicks_30d: 380, saved_spend: 4560 },
  { term: 'wholesale',           scope: 'account', added: '2026-03-21', blocked_clicks_30d: 210, saved_spend: 2520 }
];

// ─── SKUs ──────────────────────────────────────────
export const SKUS = [
  { sap: 'AN-FW-100', name: 'Vitamin-C Foaming Face Wash 100ml', category: 'Face Care',
    mrp: 349, cogs: 62, platform_fee_pct: 38, margin_pct: 44, units_30d: 18_420,
    spend_30d: 284600, revenue_30d: 1640000, roas: 5.76, acos: 17.4, tacos: 11.2, ntb: 42,
    oos_darkstore_pct: 4.2, live_on: ['blinkit','zepto','instamart','bbnow','minutes','amazon'] },
  { sap: 'AN-FW-150', name: 'Hydrating Face Wash 150ml', category: 'Face Care',
    mrp: 399, cogs: 68, platform_fee_pct: 38, margin_pct: 42, units_30d: 12_100,
    spend_30d: 198400, revenue_30d: 980000, roas: 4.94, acos: 20.2, tacos: 13.1, ntb: 38,
    oos_darkstore_pct: 6.8, live_on: ['blinkit','zepto','instamart','bbnow','amazon'] },
  { sap: 'AN-SE-30',  name: 'Niacinamide 10% Serum 30ml', category: 'Serum',
    mrp: 599, cogs: 94, platform_fee_pct: 40, margin_pct: 47, units_30d: 8_420,
    spend_30d: 186400, revenue_30d: 720000, roas: 3.86, acos: 25.9, tacos: 16.4, ntb: 49,
    oos_darkstore_pct: 11.4, live_on: ['blinkit','zepto','amazon','minutes'], warning: true },
  { sap: 'AN-SM-250', name: 'Sulphate-Free Shampoo 250ml', category: 'Hair Care',
    mrp: 449, cogs: 78, platform_fee_pct: 36, margin_pct: 43, units_30d: 14_640,
    spend_30d: 214200, revenue_30d: 1280000, roas: 5.98, acos: 16.7, tacos: 10.8, ntb: 46,
    oos_darkstore_pct: 2.8, live_on: ['blinkit','zepto','instamart','bbnow','minutes','amazon'] },
  { sap: 'AN-HO-100', name: 'Ayurvedic Hair Oil 100ml', category: 'Hair Care',
    mrp: 299, cogs: 48, platform_fee_pct: 36, margin_pct: 46, units_30d: 22_800,
    spend_30d: 184200, revenue_30d: 1460000, roas: 7.93, acos: 12.6, tacos: 8.4, ntb: 32,
    oos_darkstore_pct: 1.6, live_on: ['blinkit','zepto','instamart','bbnow','amazon'] },
  { sap: 'AN-CM-80',  name: 'Kaolin Clay Mask 80g', category: 'Face Care',
    mrp: 499, cogs: 84, platform_fee_pct: 40, margin_pct: 43, units_30d: 5_820,
    spend_30d: 156200, revenue_30d: 620000, roas: 3.97, acos: 25.2, tacos: 17.8, ntb: 58,
    oos_darkstore_pct: 8.4, live_on: ['blinkit','zepto','minutes'] },
  { sap: 'AN-BL-200', name: 'Body Lotion Shea Butter 200ml', category: 'Body Care',
    mrp: 399, cogs: 72, platform_fee_pct: 36, margin_pct: 42, units_30d: 9_420,
    spend_30d: 148600, revenue_30d: 820000, roas: 5.52, acos: 18.1, tacos: 12.4, ntb: 36,
    oos_darkstore_pct: 3.2, live_on: ['blinkit','zepto','instamart','bbnow','amazon'] },
  { sap: 'AN-SN-60',  name: 'Mineral Sunscreen SPF50 60ml', category: 'Sun Care',
    mrp: 549, cogs: 92, platform_fee_pct: 40, margin_pct: 43, units_30d: 7_240,
    spend_30d: 172400, revenue_30d: 580000, roas: 3.36, acos: 29.7, tacos: 19.2, ntb: 51,
    oos_darkstore_pct: 14.8, live_on: ['blinkit','zepto','amazon','minutes'], warning: true },
  { sap: 'AN-NC-50',  name: 'Retinol Night Cream 50g', category: 'Face Care',
    mrp: 699, cogs: 108, platform_fee_pct: 40, margin_pct: 47, units_30d: 4_120,
    spend_30d: 124800, revenue_30d: 480000, roas: 3.85, acos: 26.0, tacos: 18.4, ntb: 44,
    oos_darkstore_pct: 6.2, live_on: ['blinkit','zepto','amazon'] },
  { sap: 'AN-TN-100', name: 'Glycolic Toner 100ml', category: 'Face Care',
    mrp: 349, cogs: 58, platform_fee_pct: 38, margin_pct: 44, units_30d: 3_820,
    spend_30d: 84200, revenue_30d: 280000, roas: 3.32, acos: 30.1, tacos: 21.4, ntb: 39,
    oos_darkstore_pct: 4.8, live_on: ['blinkit','zepto','amazon'] },
  { sap: 'AN-LB-12',  name: 'Tinted Lip Balm 12ml', category: 'Lip Care',
    mrp: 199, cogs: 32, platform_fee_pct: 36, margin_pct: 48, units_30d: 11_200,
    spend_30d: 98400, revenue_30d: 640000, roas: 6.50, acos: 15.4, tacos: 10.2, ntb: 28,
    oos_darkstore_pct: 2.1, live_on: ['blinkit','zepto','instamart','bbnow','amazon'] },
  { sap: 'AN-DM-50',  name: 'Dandruff Control Shampoo 50ml Sachet', category: 'Hair Care',
    mrp: 49, cogs: 12, platform_fee_pct: 36, margin_pct: 40, units_30d: 28_400,
    spend_30d: 62800, revenue_30d: 480000, roas: 7.64, acos: 13.1, tacos: 8.8, ntb: 62,
    oos_darkstore_pct: 1.2, live_on: ['blinkit','zepto','instamart','bbnow'] }
];

// ─── Darkstores (flagship differentiator module) ───
export const DARKSTORES = [
  { id: 'BLK-BLR-HSR-02', platform: 'blinkit', city: 'Bengaluru', pincode: '560102', area: 'HSR Layout',
    sku_coverage: 138, oos_skus: 4, spend_7d: 42800, sales_7d: 218000, roas: 5.09,
    oos_active_spend: 8420, status: 'leak', flag: '₹8.4k OOS-active' },
  { id: 'BLK-DEL-GGN-07', platform: 'blinkit', city: 'Delhi NCR', pincode: '122018', area: 'Sector 54',
    sku_coverage: 142, oos_skus: 1, spend_7d: 68400, sales_7d: 412000, roas: 6.02,
    oos_active_spend: 1240, status: 'healthy', flag: 'Top performer' },
  { id: 'ZPT-MUM-AND-03', platform: 'zepto', city: 'Mumbai', pincode: '400058', area: 'Andheri West',
    sku_coverage: 129, oos_skus: 6, spend_7d: 38200, sales_7d: 168000, roas: 4.40,
    oos_active_spend: 11_200, status: 'leak', flag: '₹11.2k OOS-active · 48h+' },
  { id: 'ZPT-BLR-IND-01', platform: 'zepto', city: 'Bengaluru', pincode: '560008', area: 'Indiranagar',
    sku_coverage: 136, oos_skus: 2, spend_7d: 46800, sales_7d: 284000, roas: 6.07,
    oos_active_spend: 2180, status: 'healthy', flag: 'Healthy' },
  { id: 'INM-BLR-KOR-04', platform: 'instamart', city: 'Bengaluru', pincode: '560095', area: 'Koramangala',
    sku_coverage: 118, oos_skus: 11, spend_7d: 34200, sales_7d: 98000, roas: 2.86,
    oos_active_spend: 14_800, status: 'critical', flag: '₹14.8k OOS burn · pause now' },
  { id: 'INM-HYD-GAC-02', platform: 'instamart', city: 'Hyderabad', pincode: '500032', area: 'Gachibowli',
    sku_coverage: 124, oos_skus: 7, spend_7d: 28400, sales_7d: 124000, roas: 4.37,
    oos_active_spend: 6820, status: 'leak', flag: '₹6.8k OOS-active' },
  { id: 'BBN-CHE-TNA-01', platform: 'bbnow', city: 'Chennai', pincode: '600020', area: 'T.Nagar',
    sku_coverage: 131, oos_skus: 3, spend_7d: 24200, sales_7d: 152000, roas: 6.28,
    oos_active_spend: 1620, status: 'healthy', flag: 'Healthy' },
  { id: 'BBN-BLR-JAY-05', platform: 'bbnow', city: 'Bengaluru', pincode: '560078', area: 'JP Nagar',
    sku_coverage: 134, oos_skus: 2, spend_7d: 28400, sales_7d: 198000, roas: 6.97,
    oos_active_spend: 1080, status: 'healthy', flag: 'Top performer' },
  { id: 'FKM-DEL-KAR-08', platform: 'minutes', city: 'Delhi NCR', pincode: '110015', area: 'Karol Bagh',
    sku_coverage: 112, oos_skus: 5, spend_7d: 18600, sales_7d: 78000, roas: 4.19,
    oos_active_spend: 3840, status: 'leak', flag: '₹3.8k OOS-active' },
  { id: 'FKM-PUN-BAN-02', platform: 'minutes', city: 'Pune', pincode: '411045', area: 'Baner',
    sku_coverage: 118, oos_skus: 1, spend_7d: 16400, sales_7d: 98000, roas: 5.98,
    oos_active_spend: 620, status: 'healthy', flag: 'Healthy' },
  { id: 'AMZ-BLR-WHT-01', platform: 'amazon', city: 'Bengaluru', pincode: '560066', area: 'Whitefield',
    sku_coverage: 128, oos_skus: 2, spend_7d: 22400, sales_7d: 148000, roas: 6.61,
    oos_active_spend: 840, status: 'healthy', flag: 'Healthy' },
  { id: 'AMZ-MUM-POW-03', platform: 'amazon', city: 'Mumbai', pincode: '400076', area: 'Powai',
    sku_coverage: 124, oos_skus: 4, spend_7d: 24800, sales_7d: 138000, roas: 5.56,
    oos_active_spend: 2640, status: 'leak', flag: '₹2.6k OOS-active' }
];

export const DARKSTORE_SUMMARY = [
  { label: 'Total Darkstores Served',    value: '4,947' },
  { label: 'Healthy',                    value: '3,824' },
  { label: 'Leaking (>₹1k OOS-active)',  value: '892', warning: true },
  { label: 'Critical (>₹10k OOS-active)',value: '231', warning: true },
  { label: 'OOS-Active Spend · 7D',      value: '₹4.64 L', warning: true },
  { label: 'Auto-Pause Rules Active',    value: '14 / 47 eligible' }
];

// ─── Creatives ─────────────────────────────────────
export const CREATIVES = [
  { id: 'CR-221', name: 'AN_facewash_hero_v2.jpg', type: 'Homepage Banner', platform: 'blinkit',
    live_days: 77, ctr_start: 1.68, ctr_now: 1.11, ctr_delta: -34, spend_lt: 840000, status: 'fatigued' },
  { id: 'CR-222', name: 'AN_claymask_launch_v1.jpg', type: 'Sponsored Brand', platform: 'blinkit',
    live_days: 21, ctr_start: 2.14, ctr_now: 2.08, ctr_delta: -3, spend_lt: 184000, status: 'healthy' },
  { id: 'CR-310', name: 'AN_shampoo_atom_cohort.png', type: 'Banner', platform: 'zepto',
    live_days: 42, ctr_start: 1.92, ctr_now: 1.64, ctr_delta: -15, spend_lt: 412000, status: 'watch' },
  { id: 'CR-311', name: 'AN_serum_niacinamide_v3.jpg', type: 'Sponsored Product', platform: 'zepto',
    live_days: 14, ctr_start: 1.48, ctr_now: 1.52, ctr_delta: +3, spend_lt: 92000, status: 'healthy' },
  { id: 'CR-410', name: 'AN_shampoo_instamart_hero.jpg', type: 'Homepage Banner', platform: 'instamart',
    live_days: 58, ctr_start: 1.34, ctr_now: 0.98, ctr_delta: -27, spend_lt: 328000, status: 'fatigued' },
  { id: 'CR-510', name: 'AN_family_bundle_bb.png', type: 'Banner', platform: 'bbnow',
    live_days: 18, ctr_start: 1.88, ctr_now: 1.96, ctr_delta: +4, spend_lt: 148000, status: 'healthy' },
  { id: 'CR-610', name: 'AN_minutes_claymask_v1.jpg', type: 'Sponsored Product', platform: 'minutes',
    live_days: 8, ctr_start: 2.21, ctr_now: 2.34, ctr_delta: +6, spend_lt: 58000, status: 'healthy' },
  { id: 'CR-710', name: 'AN_amazon_sb_aurora.png', type: 'Sponsored Brand', platform: 'amazon',
    live_days: 24, ctr_start: 1.76, ctr_now: 1.71, ctr_delta: -3, spend_lt: 138000, status: 'healthy' }
];

// ─── Share of Voice ────────────────────────────────
export const SOV_CATEGORIES = [
  { category: 'Face Care', aurora: 18.4, mamaearth: 24.2, plum: 12.8, minimalist: 16.1, dot: 8.2, others: 20.3, trend: '+1.2 pp' },
  { category: 'Hair Care', aurora: 14.1, mamaearth: 28.4, tru_hair: 11.2, wow: 13.6, bbg: 9.8, others: 22.9, trend: '+0.8 pp' },
  { category: 'Body Care', aurora: 9.2,  mamaearth: 19.4, nivea: 18.8, dove: 16.2, bbg: 12.1, others: 24.3, trend: '-0.4 pp' },
  { category: 'Serum',     aurora: 11.8, minimalist: 28.6, plum: 14.2, dot: 11.1, mcaffeine: 8.4, others: 25.9, trend: '+2.1 pp' },
  { category: 'Sun Care',  aurora: 8.4,  mamaearth: 22.1, derma_co: 16.8, ponds: 14.2, lakme: 11.6, others: 26.9, trend: '+0.6 pp' }
];

export const SOV_TOP_KEYWORDS = [
  { term: 'face wash',              aurora_sov: 22.4, leader: 'Mamaearth 28.1', gap: -5.7 },
  { term: 'sulphate free shampoo',  aurora_sov: 32.6, leader: 'Aurora',         gap: 0 },
  { term: 'clay mask',              aurora_sov: 41.2, leader: 'Aurora',         gap: 0 },
  { term: 'niacinamide serum',      aurora_sov: 6.4,  leader: 'Minimalist 38.4', gap: -32.0 },
  { term: 'vitamin c serum',        aurora_sov: 14.8, leader: 'Plum 22.4',      gap: -7.6 },
  { term: 'hair oil',               aurora_sov: 19.6, leader: 'Mamaearth 24.1', gap: -4.5 },
  { term: 'sunscreen spf 50',       aurora_sov: 17.2, leader: 'Derma Co 26.4',  gap: -9.2 },
  { term: 'body lotion',            aurora_sov: 11.2, leader: 'Nivea 21.8',     gap: -10.6 }
];

// ─── Budgets & Pacing ──────────────────────────────
export const BUDGETS = [
  { platform: 'blinkit',   monthly: 5_000_000, spent_mtd: 4_820_000, pacing: 96.4, days_left: 8, projection: '₹5.42 Cr', risk: 'over' },
  { platform: 'zepto',     monthly: 3_200_000, spent_mtd: 3_180_000, pacing: 99.4, days_left: 8, projection: '₹3.58 Cr', risk: 'over' },
  { platform: 'instamart', monthly: 2_400_000, spent_mtd: 2_240_000, pacing: 93.3, days_left: 8, projection: '₹2.52 Cr', risk: 'on-track' },
  { platform: 'bbnow',     monthly: 1_500_000, spent_mtd: 1_480_000, pacing: 98.7, days_left: 8, projection: '₹1.66 Cr', risk: 'over' },
  { platform: 'minutes',   monthly: 1_200_000, spent_mtd: 1_180_000, pacing: 98.3, days_left: 8, projection: '₹1.32 Cr', risk: 'over' },
  { platform: 'amazon',    monthly: 1_400_000, spent_mtd: 1_360_000, pacing: 97.1, days_left: 8, projection: '₹1.53 Cr', risk: 'over' },
  { platform: 'neu',       monthly: 500_000,   spent_mtd: 420_000,   pacing: 84.0, days_left: 8, projection: '₹4.72 L',  risk: 'under' }
];

export const DAYPART_HEATMAP = [
  { hour: '06-09', blinkit: 0.82, zepto: 0.76, instamart: 0.68, bbnow: 1.12, minutes: 0.94, amazon: 0.88 },
  { hour: '09-12', blinkit: 1.04, zepto: 0.98, instamart: 0.92, bbnow: 1.18, minutes: 1.02, amazon: 1.04 },
  { hour: '12-15', blinkit: 0.96, zepto: 0.94, instamart: 1.02, bbnow: 0.88, minutes: 0.98, amazon: 0.96 },
  { hour: '15-18', blinkit: 1.12, zepto: 1.14, instamart: 1.08, bbnow: 0.92, minutes: 1.06, amazon: 1.08 },
  { hour: '18-21', blinkit: 1.48, zepto: 1.52, instamart: 1.44, bbnow: 1.14, minutes: 1.32, amazon: 1.34 },
  { hour: '21-24', blinkit: 1.22, zepto: 1.28, instamart: 1.18, bbnow: 0.84, minutes: 1.08, amazon: 1.12 }
];

// ─── Attribution / Incrementality ──────────────────
export const ATTRIBUTION_SNAPSHOT = [
  { label: 'Platform-Reported ROAS (blended)', value: '4.3×' },
  { label: 'Incrementality-Adjusted ROAS',    value: '3.1×', warning: true },
  { label: 'Cannibalised Organic',            value: '27.8%', warning: true },
  { label: 'True Incremental Revenue · 30D',  value: '₹4.58 Cr' },
  { label: 'MMM Uplift Contribution',         value: '+14.2%' },
  { label: 'Meta CPAS Blend Uplift',          value: '+8.6%' }
];

export const HOLDOUT_TESTS = [
  { id: 'HO-042', name: 'Blinkit Face Care — 10% Holdout', status: 'running', days: 18,
    control_sales: '₹48.2 L', exposed_sales: '₹64.8 L', lift: '+34.4%', p_value: '0.008', verdict: 'Significant' },
  { id: 'HO-039', name: 'Zepto Serum — Cohort A/B',        status: 'complete', days: 28,
    control_sales: '₹22.4 L', exposed_sales: '₹26.8 L', lift: '+19.6%', p_value: '0.042', verdict: 'Significant' },
  { id: 'HO-044', name: 'Instamart Hair Care — Darkstore Holdout', status: 'running', days: 11,
    control_sales: '₹18.8 L', exposed_sales: '₹21.2 L', lift: '+12.8%', p_value: '0.184', verdict: 'Inconclusive' }
];

// ─── Reports ───────────────────────────────────────
export const SCHEDULED_REPORTS = [
  { id: 'RPT-001', name: 'CMO Weekly · Blended View',     cadence: 'Monday 08:00 IST', format: 'PDF + XLSX', recipients: 4, last_run: 'Mon, Apr 20', status: 'delivered' },
  { id: 'RPT-002', name: 'Growth Daily Pacing',           cadence: 'Daily 07:30 IST',  format: 'XLSX',       recipients: 7, last_run: 'Today 07:30', status: 'delivered' },
  { id: 'RPT-003', name: 'SKU Margin After Ad',           cadence: 'Wed 10:00 IST',    format: 'XLSX',       recipients: 3, last_run: 'Wed, Apr 15', status: 'delivered' },
  { id: 'RPT-004', name: 'Darkstore Leak Report',         cadence: 'Daily 06:00 IST',  format: 'PDF',        recipients: 5, last_run: 'Today 06:00', status: 'delivered' },
  { id: 'RPT-005', name: 'Competitor SoV — Weekly',       cadence: 'Friday 17:00 IST', format: 'PDF',        recipients: 6, last_run: 'Fri, Apr 17', status: 'delivered' },
  { id: 'RPT-006', name: 'Agency BRM · Monthly Deck',     cadence: '1st of month 09:00',format: 'PDF + PPTX',recipients: 8, last_run: 'Apr 1',        status: 'delivered' },
  { id: 'RPT-007', name: 'NTB Split · Platform-Normalised',cadence: 'Monday 09:00 IST',format: 'XLSX',       recipients: 3, last_run: 'Mon, Apr 20', status: 'delivered' },
  { id: 'RPT-008', name: 'Creative Fatigue Watch',        cadence: 'Thu 11:00 IST',    format: 'PDF',        recipients: 4, last_run: 'Thu, Apr 16', status: 'delivered' }
];

// ─── Alerts & Rules ────────────────────────────────
export const ALERT_RULES = [
  { id: 'RL-01', name: 'OOS-Active Spend > ₹1k / darkstore', trigger: 'sku OOS >24h AND spend>₹1k', action: 'Auto-pause + Slack alert', scope: 'All platforms', active: true, fired_30d: 148 },
  { id: 'RL-02', name: 'CPC Drift > 30% above max-bid',     trigger: 'winning_cpc > max_bid * 1.3', action: 'Slack alert + bid suggestion', scope: 'All platforms', active: true, fired_30d: 42 },
  { id: 'RL-03', name: 'Creative CTR Decay > 25%',          trigger: 'ctr_now < ctr_start * 0.75 for 5d', action: 'Email Head of Creative', scope: 'All platforms', active: true, fired_30d: 11 },
  { id: 'RL-04', name: 'Daily Budget > 60% by 14:00',       trigger: 'spent_today > daily_budget * 0.6 AND hour<14', action: 'Throttle bid 15%', scope: 'All platforms', active: true, fired_30d: 22 },
  { id: 'RL-05', name: 'CVR Drop > 30% · Pincode Cluster',  trigger: 'cvr_7d < cvr_prev * 0.7 AND pincode_cluster', action: 'Slack alert', scope: 'Blinkit/Zepto', active: true, fired_30d: 18 },
  { id: 'RL-06', name: 'Category Rank Fall > 3 positions',  trigger: 'rank_change < -3 in 24h', action: 'Slack alert + emergency bid review', scope: 'All platforms', active: true, fired_30d: 7 },
  { id: 'RL-07', name: 'NTB Share Drop > 5pp WoW',          trigger: 'ntb_pct_wow < -5', action: 'Email Growth Manager', scope: 'All platforms', active: true, fired_30d: 4 },
  { id: 'RL-08', name: 'Margin-After-Ad < 8%',              trigger: 'sku_margin_after_ad < 8', action: 'Email CFO weekly digest', scope: 'All platforms', active: false, fired_30d: 0 }
];

// ─── Integrations ──────────────────────────────────
export const INTEGRATIONS = [
  { group: 'Ad Platforms', items: [
    { name: 'Blinkit Ads API',           status: 'connected',  tier: 'API v2',        last_sync: 'T+12 min', health: 'green' },
    { name: 'Zepto Ads (Partner)',       status: 'connected',  tier: 'Beta API + CSV', last_sync: 'T+48 min', health: 'amber' },
    { name: 'Swiggy Instamart',          status: 'connected',  tier: 'Partial API',    last_sync: 'T+2h 18min', health: 'amber' },
    { name: 'BigBasket Now',             status: 'csv-only',   tier: 'CSV + SFTP',     last_sync: 'Today 06:00', health: 'amber' },
    { name: 'Flipkart Minutes',          status: 'connected',  tier: 'API v3',         last_sync: 'T+4 min',  health: 'green' },
    { name: 'Amazon Ads (Now + AMC)',    status: 'connected',  tier: 'API v3 + AMC',   last_sync: 'T+8 min',  health: 'green' },
    { name: 'Tata Neu',                  status: 'email-only', tier: 'Weekly CSV',     last_sync: 'Fri Apr 17', health: 'red' }
  ]},
  { group: 'Commerce / OMS', items: [
    { name: 'Shopify (D2C)',             status: 'connected',  tier: 'REST + Webhooks', last_sync: 'T+2 min', health: 'green' },
    { name: 'Unicommerce',               status: 'connected',  tier: 'API',             last_sync: 'T+14 min',health: 'green' },
    { name: 'SAP S/4HANA (COGS · SKU)',  status: 'connected',  tier: 'OData',           last_sync: 'Daily 05:00', health: 'green' }
  ]},
  { group: 'Analytics & Attribution', items: [
    { name: 'GA4',                       status: 'connected',  tier: 'BigQuery Export', last_sync: 'T+1h',    health: 'green' },
    { name: 'AppsFlyer',                 status: 'connected',  tier: 'Pull API',        last_sync: 'T+22 min',health: 'green' },
    { name: 'Meta Ads · CPAS',           status: 'connected',  tier: 'Marketing API',   last_sync: 'T+18 min',health: 'green' },
    { name: 'Google Ads',                status: 'connected',  tier: 'Reports API',     last_sync: 'T+12 min',health: 'green' },
    { name: 'Lifesight MMM',             status: 'connected',  tier: 'Weekly Model',    last_sync: 'Sun 22:00', health: 'green' }
  ]},
  { group: 'Collaboration', items: [
    { name: 'Slack · #qcom-ops',         status: 'connected',  tier: 'Webhooks',        last_sync: 'Live',    health: 'green' },
    { name: 'Microsoft Teams',           status: 'not-configured', tier: '—',           last_sync: '—',       health: 'grey' },
    { name: 'Email Digest (SendGrid)',   status: 'connected',  tier: 'SMTP',            last_sync: 'Scheduled', health: 'green' }
  ]}
];

// ─── Team / Workspace ──────────────────────────────
export const TEAM = [
  { name: 'Ananya Rao',     role: 'Head of Retail Media', email: 'ananya@aurora.in',   access: 'Admin',    last_active: 'Now',    avatar: 'AR' },
  { name: 'Rohan Malhotra', role: 'Growth Manager',       email: 'rohan@aurora.in',    access: 'Editor',   last_active: '24 min', avatar: 'RM' },
  { name: 'Priya Venkat',   role: 'Retail Media Spec.',   email: 'priya@aurora.in',    access: 'Editor',   last_active: '1h',     avatar: 'PV' },
  { name: 'Karthik Iyer',   role: 'Data Analyst',         email: 'karthik@aurora.in',  access: 'Viewer',   last_active: '2h',     avatar: 'KI' },
  { name: 'GroupM Nexus',   role: 'Agency (shared WS)',   email: 'aurora@nexus.groupm',access: 'Agency',   last_active: '4h',     avatar: 'GM' },
  { name: 'Neha Bhasin',    role: 'CMO',                  email: 'neha@aurora.in',     access: 'Viewer',   last_active: '1d',     avatar: 'NB' }
];

// ─── Module list (sidebar) ─────────────────────────
export const MODULES = [
  { id: 'overview',    icon: '◈', label: 'Overview'              },
  { id: 'platforms',   icon: '◉', label: 'Platforms'             },
  { id: 'campaigns',   icon: '▦', label: 'Campaigns'             },
  { id: 'keywords',    icon: '◆', label: 'Keywords'              },
  { id: 'skus',        icon: '▣', label: 'SKUs & Catalog'        },
  { id: 'darkstores',  icon: '◼', label: 'Darkstores', badge: 'NEW' },
  { id: 'creatives',   icon: '▲', label: 'Creatives'             },
  { id: 'sov',         icon: '●', label: 'Share of Voice'        },
  { id: 'budgets',     icon: '▰', label: 'Budgets & Pacing'      },
  { id: 'attribution', icon: '⬡', label: 'Attribution'           },
  { id: 'reports',     icon: '▤', label: 'Reports'               },
  { id: 'alerts',      icon: '◬', label: 'Alerts & Rules'        },
  { id: 'integrations',icon: '⬢', label: 'Integrations'          },
  { id: 'settings',    icon: '◇', label: 'Settings & Team'       }
];

export const CITIES_LIST = ['All Cities', 'Bengaluru', 'Delhi NCR', 'Mumbai', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];
export const DATE_RANGES = ['Today', 'Yesterday', 'Last 7 Days', 'Last 14 Days', 'Last 30 Days', 'MTD', 'QTD', 'Custom…'];

// ─── Campaign daily performance (for detail drill) ─
export function campaignDaily(id) {
  const seed = id.split('').reduce((a,c) => a + c.charCodeAt(0), 0);
  const rnd = (i) => { const x = Math.sin(seed + i * 13) * 10000; return x - Math.floor(x); };
  const arr = [];
  const base = 12000 + (seed % 8000);
  for (let i = 13; i >= 0; i--) {
    const d = new Date(2026, 3, 22 - i);
    const spend = Math.round(base * (0.7 + rnd(i) * 0.7));
    const clicks = Math.round(spend / (14 + rnd(i+3) * 6));
    const imps = Math.round(clicks / (0.008 + rnd(i+7) * 0.01));
    const conv = Math.round(clicks * (0.06 + rnd(i+11) * 0.06));
    arr.push({
      date: `Apr ${(d.getDate()).toString().padStart(2,'0')}`,
      spend, imps, clicks, conv,
      roas: +(1.8 + rnd(i+5) * 5).toFixed(2),
      ctr: +(0.8 + rnd(i+2) * 1.2).toFixed(2),
      cvr: +(5 + rnd(i+9) * 6).toFixed(2)
    });
  }
  return arr;
}

// ─── Campaign ad-groups & linked keywords ─────────
export const CAMPAIGN_ADGROUPS = {
  'CMP-0012': [
    { name: 'Face Wash · Generic',       keywords: 14, spend: 98200, roas: 5.4, ctr: 1.34 },
    { name: 'Face Wash · Skin Type',     keywords: 9,  spend: 52400, roas: 4.8, ctr: 1.28 },
    { name: 'Face Wash · Competitor',    keywords: 6,  spend: 34000, roas: 4.1, ctr: 1.14 }
  ],
  'CMP-0013': [
    { name: 'Clay Mask · Launch',        keywords: 11, spend: 68400, roas: 4.1, ctr: 2.08 },
    { name: 'Clay Mask · Acne',          keywords: 7,  spend: 44000, roas: 3.2, ctr: 2.04 }
  ],
  'CMP-0014': [
    { name: 'Hero Banner · Brand',       keywords: 0,  spend: 385000, roas: 2.4, ctr: 0.68 }
  ]
};

// ─── SKU detail — per-platform performance ────────
export function skuPerPlatform(sap) {
  const sku = SKUS.find(s => s.sap === sap);
  if (!sku) return [];
  const seed = sap.split('').reduce((a,c) => a + c.charCodeAt(0), 0);
  const rnd = (i) => { const x = Math.sin(seed + i * 11) * 10000; return x - Math.floor(x); };
  return sku.live_on.map((pid, i) => {
    const p = platformById(pid);
    const split = (sku.spend_30d / sku.live_on.length) * (0.7 + rnd(i) * 0.6);
    const rev = split * (sku.roas * (0.8 + rnd(i+2) * 0.4));
    return {
      platform: pid, name: p.name, accent: p.accent,
      spend: Math.round(split),
      revenue: Math.round(rev),
      units: Math.round(rev / sku.mrp),
      roas: +(rev / split).toFixed(2),
      acos: +(split / rev * 100).toFixed(1),
      ntb: Math.round(sku.ntb * (0.85 + rnd(i+4) * 0.3)),
      oos_pct: +(sku.oos_darkstore_pct * (0.7 + rnd(i+6) * 0.6)).toFixed(1),
      rank: Math.ceil(1 + rnd(i+8) * 5)
    };
  });
}

// ─── Darkstore detail — SKU inventory ──────────────
export function darkstoreSKUs(dsId) {
  const seed = dsId.split('').reduce((a,c) => a + c.charCodeAt(0), 0);
  return SKUS.map((s, i) => {
    const rnd = Math.sin(seed + i * 7) * 10000; const r = rnd - Math.floor(rnd);
    const oos = r > 0.82;
    const days_cover = oos ? 0 : Math.floor(4 + r * 26);
    return {
      sap: s.sap, name: s.name, category: s.category,
      days_cover, oos,
      units_7d: oos ? 0 : Math.floor(20 + r * 180),
      spend_7d: oos ? Math.floor(400 + r * 2400) : Math.floor(800 + r * 3600),
      roas: oos ? 0 : +(2 + r * 6).toFixed(2),
      status: oos ? 'oos-active-spend' : (days_cover < 5 ? 'low-cover' : 'healthy')
    };
  });
}

// ─── Creative — CTR history & variants ─────────────
export function creativeHistory(id) {
  const c = CREATIVES.find(x => x.id === id) || CREATIVES[0];
  const arr = [];
  for (let i = 0; i < Math.min(c.live_days, 14); i++) {
    const frac = i / Math.max(1, Math.min(c.live_days, 14) - 1);
    const v = c.ctr_start + (c.ctr_now - c.ctr_start) * frac + (Math.sin(i * 1.7) * 0.05);
    arr.push({ day: `D${i+1}`, ctr: +v.toFixed(2) });
  }
  return arr;
}

export const CREATIVE_VARIANTS = {
  'CR-221': [
    { name: 'AN_facewash_hero_v2.jpg',           status: 'live',     ctr: 1.11, spend: 840000 },
    { name: 'AN_facewash_hero_v3_proposed.jpg',  status: 'proposed', ctr: null, spend: 0 }
  ],
  'CR-310': [
    { name: 'AN_shampoo_atom_cohort.png',        status: 'live',     ctr: 1.64, spend: 412000 },
    { name: 'AN_shampoo_atom_cohort_v2.png',     status: 'proposed', ctr: null, spend: 0 }
  ],
  'CR-410': [
    { name: 'AN_shampoo_instamart_hero.jpg',     status: 'live',     ctr: 0.98, spend: 328000 },
    { name: 'AN_shampoo_instamart_hero_v2.jpg',  status: 'proposed', ctr: null, spend: 0 }
  ]
};

// ─── Connector catalogue (for + Add) ──────────────
export const CONNECTOR_CATALOGUE = [
  { id: 'dunzo',       name: 'Dunzo Daily',              category: 'Ad Platform · Q-Com',  region: 'India',  status: 'coming-soon', icon: '◐', accent: '#F7B731' },
  { id: 'dmart-ready', name: 'DMart Ready',              category: 'Ad Platform · Q-Com',  region: 'India',  status: 'coming-soon', icon: '◑', accent: '#2D7A39' },
  { id: 'apna-mart',   name: 'Apna Mart',                category: 'Ad Platform · Q-Com',  region: 'India',  status: 'available',   icon: '◓', accent: '#EB5757' },
  { id: 'meta-cpas',   name: 'Meta Collaborative Ads',   category: 'Off-Platform · CPAS',  region: 'Global', status: 'connected',   icon: '◆', accent: '#1877F2' },
  { id: 'gads-dsa',    name: 'Google Ads · DSA',         category: 'Off-Platform · Search',region: 'Global', status: 'connected',   icon: '◇', accent: '#4285F4' },
  { id: 'ttd-dsp',     name: 'The Trade Desk DSP',       category: 'Programmatic',         region: 'Global', status: 'available',   icon: '◈', accent: '#FF3D00' },
  { id: 'dv360',       name: 'Display & Video 360',      category: 'Programmatic',         region: 'Global', status: 'available',   icon: '◉', accent: '#FBBC04' },
  { id: 'netsuite',    name: 'Oracle NetSuite',          category: 'ERP · COGS',           region: 'Global', status: 'available',   icon: '◊', accent: '#C74634' },
  { id: 'dynamics365', name: 'MS Dynamics 365',          category: 'ERP · COGS',           region: 'Global', status: 'available',   icon: '○', accent: '#0078D4' },
  { id: 'easyecom',    name: 'EasyEcom OMS',             category: 'OMS · Inventory',      region: 'India',  status: 'available',   icon: '□', accent: '#6C5CE7' },
  { id: 'vinculum',    name: 'Vinculum',                 category: 'OMS · Inventory',      region: 'India',  status: 'available',   icon: '△', accent: '#00897B' },
  { id: 'bobble',      name: 'Bobble AI Insights',       category: 'SoV · Intelligence',   region: 'India',  status: 'available',   icon: '▽', accent: '#AD1457' }
];

// ─── Report builder blocks ─────────────────────────
export const REPORT_BUILDER_BLOCKS = [
  { id: 'kpi-grid',        name: 'KPI Strip',              desc: '6 headline metrics',          icon: '▱' },
  { id: 'platform-table',  name: 'Platform Table',         desc: 'Per-platform performance',    icon: '▦' },
  { id: 'spend-trend',     name: 'Spend × ROAS Trend',     desc: '8-week bar chart',            icon: '▰' },
  { id: 'top-skus',        name: 'Top SKUs',               desc: 'Ranked by ROAS or spend',     icon: '▣' },
  { id: 'leak-report',     name: 'Darkstore Leak',         desc: 'OOS-active spend',            icon: '◼' },
  { id: 'keyword-movers',  name: 'Keyword Movers',         desc: 'SoS ± top 10',                icon: '◆' },
  { id: 'sov-categories',  name: 'Category SoV',           desc: 'Competitor split',            icon: '●' },
  { id: 'ntb-split',       name: 'NTB Split',              desc: 'New vs repeat revenue',       icon: '◬' },
  { id: 'incrementality',  name: 'Incrementality',         desc: 'Holdout results',             icon: '⬡' },
  { id: 'creative-fatigue',name: 'Creative Fatigue',       desc: 'CTR decay watch',             icon: '▲' }
];

// ─── Campaign wizard templates ────────────────────
export const CAMPAIGN_TEMPLATES = [
  { id: 'hero-brand',      name: 'Hero Banner · Brand Takeover',         desc: 'Homepage top-of-fold · flat-rate · brand reach.',       platforms: ['blinkit','zepto','bbnow'], budget: 50000 },
  { id: 'sp-generic',      name: 'Sponsored Products · Category Keywords',desc: 'CPC · generic + phrase match on category terms.',      platforms: ['blinkit','zepto','instamart','bbnow','minutes','amazon'], budget: 25000 },
  { id: 'sb-launch',       name: 'Sponsored Brand · New SKU Launch',      desc: 'Branded rail + 3-SKU carousel · NTB-optimised.',       platforms: ['blinkit','zepto','minutes','amazon'], budget: 18000 },
  { id: 'smart-nudge',     name: 'Smart Nudge · In-Cart',                 desc: 'Triggered when competitor added to cart.',             platforms: ['instamart'], budget: 8000 },
  { id: 'daypart-evening', name: 'Evening Daypart · 18-22 IST',           desc: 'Dinner-prep peak · +30% bid modifier.',                platforms: ['blinkit','zepto','instamart'], budget: 22000 },
  { id: 'amc-retarget',    name: 'AMC Retarget · NTB Holdout',            desc: 'Amazon Marketing Cloud · 30-day retarget.',            platforms: ['amazon'], budget: 12000 }
];

export const EXPORT_FORMATS = [
  { id: 'pdf',    label: 'PDF Deck',         desc: 'Branded weekly deck · A4 · ~12 pages',        icon: '▤' },
  { id: 'xlsx',   label: 'Excel Workbook',   desc: '5 sheets · pivot-ready · all data tables',    icon: '▣' },
  { id: 'csv',    label: 'CSV Bundle',       desc: 'Zipped CSVs · one per module',                icon: '▦' },
  { id: 'pptx',   label: 'PowerPoint Deck',  desc: 'Agency BRM deck · editable',                  icon: '◼' },
  { id: 'gsheet', label: 'Google Sheets',    desc: 'Live-connected · auto-refresh',               icon: '◈' }
];

export const SNOOZE_DURATIONS = [
  { id: '1h', label: '1 hour' }, { id: '4h', label: '4 hours' },
  { id: '1d', label: '1 day'  }, { id: '3d', label: '3 days'  },
  { id: '1w', label: '1 week' }, { id: 'resolved', label: 'Until resolved' }
];

export const platformById = id => PLATFORMS.find(p => p.id === id);
export const platformName = id => (platformById(id) || {}).name || id;
export const platformAccent = id => (platformById(id) || {}).accent || '#7C3AED';
export const campaignById   = id => CAMPAIGNS.find(c => c.id === id);
export const skuBySap       = sap => SKUS.find(s => s.sap === sap);
export const darkstoreById  = id => DARKSTORES.find(d => d.id === id);
export const creativeById   = id => CREATIVES.find(c => c.id === id);
export const ruleById       = id => ALERT_RULES.find(r => r.id === id);
export const reportById     = id => SCHEDULED_REPORTS.find(r => r.id === id);
