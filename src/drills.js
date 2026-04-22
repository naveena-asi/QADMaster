/* ============================================================
   QADMaster — Drill-down screens
   Full detail views for campaigns, SKUs, darkstores, creatives,
   plus builders (rule, report, campaign wizard, holdout,
   connector catalogue, member invite).
   ============================================================ */
import * as D from './data.js';

// ─── Shared formatting ─────────────────────────
const fmt = {
  inr:  n => '₹' + n.toLocaleString('en-IN'),
  inrC: n => (n >= 10000000 ? `₹${(n/10000000).toFixed(2)} Cr`
          : n >= 100000 ? `₹${(n/100000).toFixed(2)} L`
          : n >= 1000 ? `₹${(n/1000).toFixed(1)}k` : `₹${n}`),
  int:  n => n.toLocaleString('en-IN'),
  pct:  n => n.toFixed(1) + '%',
  x:    n => n.toFixed(2) + '×',
  kM:   n => n >= 1_000_000 ? `${(n/1_000_000).toFixed(2)}M` : n >= 1000 ? `${(n/1000).toFixed(1)}k` : `${n}`
};
const pName = id => D.platformName(id);
const pAcc = id => D.platformAccent(id);
function pPill(id) {
  return `<span class="p-pill"><span class="sw" style="background:${pAcc(id)}"></span>${pName(id)}</span>`;
}
function statusBadge(s) {
  const map = {
    active: ['green','Active'], paused: ['grey','Paused'], draft: ['blue','Draft'],
    attention: ['amber','Attention'], healthy: ['green','Healthy'], leak: ['amber','Leak'],
    critical: ['red','Critical'], fatigued: ['red','Fatigued'], watch: ['amber','Watch'],
    winning: ['green','Winning'], losing: ['red','Losing'], holding: ['amber','Holding'],
    branded: ['purple','Branded'], running: ['blue','Running'], complete: ['green','Complete'],
    connected: ['green','Connected'], available: ['blue','Available'],
    'coming-soon': ['grey','Coming soon'], 'oos-active-spend': ['red','OOS · ads live'],
    'low-cover': ['amber','Low cover']
  };
  const [c, l] = map[s] || ['grey', s];
  return `<span class="badge badge-${c}"><span class="badge-dot badge-dot-${c}"></span>${l}</span>`;
}
function kpis(items, cols = 4) {
  return `<div class="kpi-grid kpi-grid-${cols}">${items.map(k => `
    <div class="kpi-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value${k.warning ? ' warning' : ''}${k.good ? ' good' : ''}${k.danger ? ' danger' : ''}">${k.value}</div>
      ${k.delta ? `<div class="kpi-delta ${k.delta.startsWith('-') ? 'down' : 'up'}">${k.delta}</div>` : ''}
    </div>`).join('')}</div>`;
}
function backCrumb(module, label, extra = '') {
  return `
    <div class="drill-crumb">
      <button class="btn btn-ghost btn-sm" data-drill-back="${module}">← Back to ${label}</button>
      ${extra}
    </div>`;
}
function barChart(data, keyX, keyY, fmtVal) {
  const max = Math.max(...data.map(d => d[keyY]));
  return `
    <div class="bar-chart">
      ${data.map(d => `
        <div class="bar-col">
          <div class="bar" style="height:${(d[keyY] / max * 140).toFixed(0)}px" data-value="${fmtVal(d[keyY])}"></div>
          <div class="bar-label">${d[keyX]}</div>
        </div>`).join('')}
    </div>`;
}

// ════════════════════════════════════════════════
// ROUTER
// ════════════════════════════════════════════════
export function renderDrill(state) {
  const { type, id } = state.drill;
  switch (type) {
    case 'campaign-detail':    return renderCampaignDetail(id);
    case 'sku-detail':         return renderSKUDetail(id);
    case 'darkstore-detail':   return renderDarkstoreDetail(id);
    case 'creative-detail':    return renderCreativeDetail(id);
    case 'rule-builder':       return renderRuleBuilder(id, state);
    case 'report-builder':     return renderReportBuilder(id, state);
    case 'campaign-wizard':    return renderCampaignWizard(state);
    case 'holdout-builder':    return renderHoldoutBuilder(state);
    case 'connector-catalogue':return renderConnectorCatalogue();
    case 'member-invite':      return renderMemberInvite();
    default: return `<div class="page-header"><h1>Not found</h1></div>`;
  }
}

// ════════════════════════════════════════════════
// CAMPAIGN DETAIL
// ════════════════════════════════════════════════
function renderCampaignDetail(id) {
  const c = D.campaignById(id);
  if (!c) return notFound('campaigns', 'Campaigns');
  const daily = D.campaignDaily(id);
  const adgroups = D.CAMPAIGN_ADGROUPS[id] || [
    { name: 'Default Ad Group', keywords: 8, spend: Math.round(c.spend_7d * 0.6), roas: c.roas, ctr: 1.2 },
    { name: 'Long-tail', keywords: 12, spend: Math.round(c.spend_7d * 0.4), roas: c.roas * 0.85, ctr: 1.0 }
  ];
  const linkedKWs = D.KEYWORDS.filter(k => k.platform === c.platform).slice(0, 6);
  const totalSpend = daily.reduce((s, d) => s + d.spend, 0);
  const totalClicks = daily.reduce((s, d) => s + d.clicks, 0);
  const totalConv = daily.reduce((s, d) => s + d.conv, 0);
  return `
  ${backCrumb('campaigns', 'Campaigns', `<span class="drill-crumb-right">${statusBadge(c.status)}</span>`)}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">${pPill(c.platform)} · ${c.type} · ${c.id}</div>
      <h1>${c.name}</h1>
    </div>
    <div class="page-header-actions">
      ${c.status === 'active' ? '<button class="btn btn-secondary" data-cmp-action="pause">Pause</button>' : '<button class="btn btn-primary" data-cmp-action="resume">Resume</button>'}
      <button class="btn btn-secondary" data-cmp-action="bid">Bulk Bid ±</button>
      <button class="btn btn-secondary" data-cmp-action="duplicate">Duplicate</button>
      <button class="btn btn-ghost" data-cmp-action="archive">Archive</button>
    </div>
  </div>

  ${kpis([
    { label: 'Daily budget',   value: fmt.inr(c.budget_daily) },
    { label: 'Spend · 14D',    value: fmt.inrC(totalSpend) },
    { label: 'Clicks · 14D',   value: fmt.kM(totalClicks) },
    { label: 'Conversions',    value: fmt.int(totalConv) },
    { label: 'ROAS',           value: c.roas ? fmt.x(c.roas) : '—', good: c.roas >= 4 },
    { label: 'NTB share',      value: c.ntb + '%' }
  ], 6)}

  <div class="grid-8-4">
    <div class="panel">
      <div class="panel-head"><h3>Spend × ROAS · daily</h3><span class="faint small">last 14 days</span></div>
      <div class="panel-body">${barChart(daily, 'date', 'spend', v => fmt.inr(v))}</div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Targeting</h3></div>
      <div class="panel-body">
        <div class="info-row"><span class="k">Cities</span><span class="v">All India · 42</span></div>
        <div class="info-row"><span class="k">Pincode targeting</span><span class="v">Coverage-aware</span></div>
        <div class="info-row"><span class="k">Dayparting</span><span class="v">18–22 IST +30%</span></div>
        <div class="info-row"><span class="k">Audience</span><span class="v">Auto · category intent</span></div>
        <div class="info-row"><span class="k">OOS auto-pause</span><span class="v good">Enabled · 48h threshold</span></div>
        <div class="info-row"><span class="k">Launched</span><span class="v">2026-04-01</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <h3>Ad groups</h3>
      <button class="btn btn-secondary btn-sm" data-cmp-action="new-adgroup">+ New ad group</button>
    </div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Ad group</th><th class="num">Keywords</th><th class="num">Spend · 7D</th><th class="num">ROAS</th><th class="num">CTR</th><th></th></tr></thead>
          <tbody>
            ${adgroups.map(g => `
              <tr>
                <td class="strong">${g.name}</td>
                <td class="num">${g.keywords}</td>
                <td class="num">${fmt.inrC(g.spend)}</td>
                <td class="num value-up">${fmt.x(g.roas)}</td>
                <td class="num">${g.ctr}%</td>
                <td><button class="btn btn-xs btn-ghost" data-cmp-action="adgroup-open">Open</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Linked keywords · top 6</h3><button class="btn btn-ghost btn-sm" data-cmp-action="all-kws">See all →</button></div>
      <div class="panel-body flush">
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>Term</th><th class="num">CPC</th><th class="num">SoS</th><th>Status</th></tr></thead>
            <tbody>
              ${linkedKWs.map(k => `
                <tr>
                  <td class="mono">${k.term}</td>
                  <td class="num">₹${k.cpc}</td>
                  <td class="num">${k.sov}%</td>
                  <td>${statusBadge(k.status)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Change log</h3></div>
      <div class="panel-body">
        ${[
          { when: '2h ago', who: 'Ananya Rao', what: 'Raised daily budget from ₹24,000 → ₹28,000' },
          { when: '6h ago', who: 'QADMaster (auto)', what: 'Auto-pause executed on 12 OOS darkstores' },
          { when: '1d ago', who: 'Rohan Malhotra', what: 'Added "foaming face wash" as phrase match · bid ₹22' },
          { when: '3d ago', who: 'QADMaster (auto)', what: 'Creative CR-221 flagged as fatigued · CTR -34%' },
          { when: '5d ago', who: 'Ananya Rao', what: 'Enabled evening daypart modifier +30%' }
        ].map(l => `
          <div class="log-row">
            <div class="log-dot"></div>
            <div class="log-body">
              <div class="small"><b>${l.who}</b> · <span class="muted">${l.when}</span></div>
              <div class="faint small">${l.what}</div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// SKU DETAIL
// ════════════════════════════════════════════════
function renderSKUDetail(sap) {
  const s = D.skuBySap(sap);
  if (!s) return notFound('skus', 'SKUs');
  const perPlat = D.skuPerPlatform(sap);
  const totalRev = s.revenue_30d;
  const totalSpend = s.spend_30d;
  const cogsTotal = s.cogs * s.units_30d;
  const feeTotal = totalRev * (s.platform_fee_pct / 100);
  const profit = totalRev - cogsTotal - feeTotal - totalSpend;
  return `
  ${backCrumb('skus', 'SKUs')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">${s.category} · ${s.sap}</div>
      <h1>${s.name}</h1>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary" data-sku-action="cogs">Update COGS</button>
      <button class="btn btn-secondary" data-sku-action="boost">Boost ad spend</button>
      <button class="btn btn-secondary" data-sku-action="pause">Pause all ads</button>
    </div>
  </div>

  ${kpis([
    { label: 'MRP',             value: fmt.inr(s.mrp) },
    { label: 'COGS',            value: fmt.inr(s.cogs) },
    { label: 'Platform fee',    value: s.platform_fee_pct + '%' },
    { label: 'Units · 30D',     value: fmt.int(s.units_30d) },
    { label: 'Revenue · 30D',   value: fmt.inrC(s.revenue_30d) },
    { label: 'Margin after ad', value: profit > 0 ? fmt.inrC(profit) : '-' + fmt.inrC(-profit), good: profit > 0, danger: profit < 0 }
  ], 6)}

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Margin waterfall · 30 days</h3></div>
      <div class="panel-body">
        <div class="waterfall">
          <div class="wf-row"><span class="k">Revenue (gross)</span><span class="v good">+${fmt.inrC(totalRev)}</span></div>
          <div class="wf-row"><span class="k">− COGS</span><span class="v">${fmt.inrC(-cogsTotal)}</span></div>
          <div class="wf-row"><span class="k">− Platform fees (${s.platform_fee_pct}%)</span><span class="v">${fmt.inrC(-feeTotal)}</span></div>
          <div class="wf-row"><span class="k">− Ad spend</span><span class="v">${fmt.inrC(-totalSpend)}</span></div>
          <div class="wf-row total"><span class="k">Contribution margin after ad</span><span class="v ${profit > 0 ? 'good' : 'danger'}">${profit > 0 ? '+' : ''}${fmt.inrC(profit)}</span></div>
        </div>
        <div class="divider"></div>
        <div class="info-row"><span class="k">ROAS (platform-reported)</span><span class="v">${fmt.x(s.roas)}</span></div>
        <div class="info-row"><span class="k">ACOS</span><span class="v">${fmt.pct(s.acos)}</span></div>
        <div class="info-row"><span class="k">TACOS</span><span class="v">${fmt.pct(s.tacos)}</span></div>
        <div class="info-row"><span class="k">NTB share</span><span class="v">${s.ntb}%</span></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Availability heatmap</h3><span class="faint small">% darkstores with inventory · last 7 days</span></div>
      <div class="panel-body">
        <div style="display:grid;grid-template-columns:repeat(14,1fr);gap:3px">
          ${Array.from({length: 14 * 5}).map((_, i) => {
            const intensity = Math.max(0, 1 - (Math.sin(i * 0.7 + sap.length) + 1) * 0.4 * s.oos_darkstore_pct / 15);
            const bg = intensity > 0.85 ? 'var(--status-green)' : intensity > 0.7 ? 'var(--status-amber)' : 'var(--status-red)';
            return `<div style="height:20px;background:${bg};opacity:${0.3 + intensity * 0.6};border-radius:2px" title="${Math.round(intensity * 100)}%"></div>`;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;font-size:0.7rem;color:var(--text-muted)">
          <span>5 cities × 14 days</span>
          <span>
            <span class="sw" style="background:var(--status-green);display:inline-block;width:8px;height:8px;border-radius:2px"></span> &gt;85%
            <span class="sw" style="background:var(--status-amber);display:inline-block;width:8px;height:8px;border-radius:2px;margin-left:8px"></span> 70-85%
            <span class="sw" style="background:var(--status-red);display:inline-block;width:8px;height:8px;border-radius:2px;margin-left:8px"></span> &lt;70%
          </span>
        </div>
        <div class="divider"></div>
        <div class="info-row"><span class="k">Current OOS · darkstore %</span><span class="v ${s.oos_darkstore_pct > 8 ? 'danger' : ''}">${fmt.pct(s.oos_darkstore_pct)}</span></div>
        <div class="info-row"><span class="k">Darkstores live on</span><span class="v">${s.live_on.length} platforms</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Performance per platform</h3></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Platform</th><th class="num">Rank</th><th class="num">Units</th><th class="num">Revenue</th><th class="num">Spend</th><th class="num">ROAS</th><th class="num">ACOS</th><th class="num">NTB</th><th class="num">OOS %</th></tr></thead>
          <tbody>
            ${perPlat.map(p => `
              <tr>
                <td class="strong">${pPill(p.platform)}</td>
                <td class="num">#${p.rank}</td>
                <td class="num">${fmt.int(p.units)}</td>
                <td class="num">${fmt.inrC(p.revenue)}</td>
                <td class="num">${fmt.inrC(p.spend)}</td>
                <td class="num ${p.roas >= 4 ? 'value-up' : 'value-down'}">${fmt.x(p.roas)}</td>
                <td class="num">${p.acos}%</td>
                <td class="num">${p.ntb}%</td>
                <td class="num ${p.oos_pct > 8 ? 'value-down' : ''}">${p.oos_pct}%</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// DARKSTORE DETAIL
// ════════════════════════════════════════════════
function renderDarkstoreDetail(id) {
  const d = D.darkstoreById(id);
  if (!d) return notFound('darkstores', 'Darkstores');
  const skus = D.darkstoreSKUs(id);
  const oosSkus = skus.filter(s => s.oos);
  const lowCover = skus.filter(s => !s.oos && s.days_cover < 5);
  return `
  ${backCrumb('darkstores', 'Darkstores')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">${pPill(d.platform)} · ${d.id}</div>
      <h1>${d.area}, ${d.city} · ${d.pincode}</h1>
    </div>
    <div class="page-header-actions">
      ${d.status !== 'healthy' ? '<button class="btn btn-primary" data-ds-action="pause">Pause ads here</button>' : ''}
      <button class="btn btn-secondary" data-ds-action="notify">Notify supply chain</button>
      <button class="btn btn-secondary" data-ds-action="schedule">View schedule</button>
    </div>
  </div>

  ${kpis([
    { label: 'SKUs covered',       value: String(d.sku_coverage) },
    { label: 'OOS SKUs',           value: String(d.oos_skus), warning: d.oos_skus > 3 },
    { label: 'Spend · 7D',         value: fmt.inrC(d.spend_7d) },
    { label: 'Sales · 7D',         value: fmt.inrC(d.sales_7d) },
    { label: 'ROAS',               value: fmt.x(d.roas), good: d.roas >= 5 },
    { label: 'OOS-Active spend',   value: fmt.inrC(d.oos_active_spend), danger: d.oos_active_spend > 5000 }
  ], 6)}

  ${oosSkus.length > 0 ? `
  <div class="alert-banner alert-red">
    <span style="font-size:1.3rem">◆</span>
    <div><b>${oosSkus.length} SKU${oosSkus.length === 1 ? '' : 's'} out-of-stock while ads are live.</b>
      <span class="faint"> Burnt ${fmt.inrC(d.oos_active_spend)} in last 7D. Recommend pause + supply ticket.</span></div>
    <button class="btn btn-primary btn-sm" style="margin-left:auto" data-ds-action="pause">Pause now</button>
  </div>` : ''}

  <div class="panel">
    <div class="panel-head"><h3>SKU inventory · this darkstore</h3><span class="faint small">${skus.length} SKUs · refreshed T+24h</span></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>SKU</th><th>Category</th><th class="num">Days cover</th><th class="num">Units · 7D</th><th class="num">Spend · 7D</th><th class="num">ROAS</th><th>Status</th></tr></thead>
          <tbody>
            ${skus.slice(0, 12).map(s => `
              <tr${s.oos ? ' style="background:rgba(255,78,102,0.05)"' : ''}>
                <td class="strong">${s.name}<div class="xs muted mono">${s.sap}</div></td>
                <td class="small">${s.category}</td>
                <td class="num ${s.days_cover < 5 ? 'value-down' : ''}">${s.oos ? '—' : s.days_cover}</td>
                <td class="num">${fmt.int(s.units_7d)}</td>
                <td class="num">${fmt.inrC(s.spend_7d)}</td>
                <td class="num ${s.roas === 0 ? 'value-down' : s.roas >= 4 ? 'value-up' : ''}">${s.roas === 0 ? '—' : fmt.x(s.roas)}</td>
                <td>${statusBadge(s.status)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Critical SKUs · OOS with active spend</h3></div>
      <div class="panel-body">
        ${oosSkus.length === 0 ? '<div class="faint small">No OOS-active SKUs right now — all clear.</div>'
          : oosSkus.slice(0, 6).map(s => `
            <div class="info-row">
              <span class="k">${s.name}<span class="xs muted mono" style="margin-left:6px">${s.sap}</span></span>
              <span class="v" style="color:var(--status-red)">${fmt.inrC(s.spend_7d)} burnt</span>
            </div>`).join('')}
      </div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>Low cover watch · &lt; 5 days</h3></div>
      <div class="panel-body">
        ${lowCover.length === 0 ? '<div class="faint small">No low-cover SKUs — all healthy.</div>'
          : lowCover.slice(0, 6).map(s => `
            <div class="info-row">
              <span class="k">${s.name}<span class="xs muted mono" style="margin-left:6px">${s.sap}</span></span>
              <span class="v" style="color:var(--status-amber)">${s.days_cover} days</span>
            </div>`).join('')}
      </div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// CREATIVE DETAIL
// ════════════════════════════════════════════════
function renderCreativeDetail(id) {
  const c = D.creativeById(id);
  if (!c) return notFound('creatives', 'Creatives');
  const hist = D.creativeHistory(id);
  const variants = D.CREATIVE_VARIANTS[id] || [
    { name: c.name, status: 'live', ctr: c.ctr_now, spend: c.spend_lt }
  ];
  return `
  ${backCrumb('creatives', 'Creatives', `<span class="drill-crumb-right">${statusBadge(c.status)}</span>`)}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">${pPill(c.platform)} · ${c.type} · ${c.id}</div>
      <h1>${c.name}</h1>
    </div>
    <div class="page-header-actions">
      ${c.status === 'fatigued' ? '<button class="btn btn-primary" data-cr-action="swap">Swap now</button>' : ''}
      <button class="btn btn-secondary" data-cr-action="ab">Start A/B test</button>
      <button class="btn btn-secondary" data-cr-action="duplicate">Duplicate</button>
      <button class="btn btn-ghost" data-cr-action="archive">Archive</button>
    </div>
  </div>

  ${kpis([
    { label: 'Days live',        value: String(c.live_days) },
    { label: 'CTR start',        value: c.ctr_start + '%' },
    { label: 'CTR now',          value: c.ctr_now + '%', warning: c.ctr_delta < -20 },
    { label: 'Δ vs start',       value: (c.ctr_delta > 0 ? '+' : '') + c.ctr_delta + '%', danger: c.ctr_delta < -20, good: c.ctr_delta > 0 },
    { label: 'Lifetime spend',   value: fmt.inrC(c.spend_lt) }
  ], 5)}

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Preview</h3><span class="faint small">asset placeholder · ${c.type}</span></div>
      <div class="panel-body">
        <div class="creative-preview" style="background:linear-gradient(135deg, ${pAcc(c.platform)}30, var(--bg-secondary));border:1px solid var(--border-medium);border-radius:10px;aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--text-secondary)">
          <div style="font-size:3rem">▲</div>
          <div class="mono small">${c.name}</div>
          <div class="small faint">${c.type} · ${pName(c.platform)}</div>
        </div>
        <div class="divider"></div>
        <div class="info-row"><span class="k">Asset spec</span><span class="v">1080×1080 · JPEG · 184 KB</span></div>
        <div class="info-row"><span class="k">Uploaded</span><span class="v">${c.live_days} days ago · by Rohan Malhotra</span></div>
        <div class="info-row"><span class="k">Platform QA</span><span class="v good">Passed</span></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>CTR history</h3><span class="faint small">first ${hist.length} days</span></div>
      <div class="panel-body">${barChart(hist, 'day', 'ctr', v => v + '%')}</div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Variants · A/B</h3><button class="btn btn-secondary btn-sm" data-cr-action="ab">Start A/B</button></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Variant</th><th>Status</th><th class="num">CTR</th><th class="num">Spend</th><th></th></tr></thead>
          <tbody>
            ${variants.map(v => `
              <tr>
                <td class="strong mono">${v.name}</td>
                <td>${statusBadge(v.status)}</td>
                <td class="num">${v.ctr != null ? v.ctr + '%' : '—'}</td>
                <td class="num">${fmt.inrC(v.spend)}</td>
                <td>
                  ${v.status === 'proposed'
                    ? '<button class="btn btn-xs btn-primary" data-cr-action="promote">Promote to live</button>'
                    : '<button class="btn btn-xs btn-ghost" data-cr-action="archive">Archive</button>'}
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// RULE BUILDER
// ════════════════════════════════════════════════
function renderRuleBuilder(id, state) {
  const existing = id && id !== 'new' ? D.ruleById(id) : null;
  const isNew = !existing;
  const r = existing || { id: 'RL-NEW', name: '', trigger: '', action: 'Slack alert', scope: 'All platforms', active: true, fired_30d: 0 };
  return `
  ${backCrumb('alerts', 'Alerts & Rules')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">${isNew ? 'New rule' : 'Edit · ' + r.id}</div>
      <h1>${isNew ? 'Create alert rule' : r.name}</h1>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary" data-rb-action="test">Test rule</button>
      <button class="btn btn-primary" data-rb-action="save">${isNew ? 'Create rule' : 'Save changes'}</button>
    </div>
  </div>

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Condition</h3></div>
      <div class="panel-body">
        <div class="form-group">
          <label class="form-label">Rule name</label>
          <input class="form-input" id="rb-name" placeholder="e.g. Pause when OOS > 24h" value="${r.name}" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Metric</label>
            <select class="form-select" id="rb-metric">
              <option>OOS hours</option>
              <option>Winning CPC vs bid</option>
              <option>CTR decay</option>
              <option>Daily budget pacing</option>
              <option>CVR drop (pincode)</option>
              <option>Category rank change</option>
              <option>NTB share WoW</option>
              <option>Margin after ad</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Operator</label>
            <select class="form-select" id="rb-op">
              <option>&gt;</option><option>&gt;=</option><option>&lt;</option><option>&lt;=</option><option>=</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Threshold</label>
          <input class="form-input" id="rb-thr" placeholder="e.g. 24 (hours)" value="24" />
        </div>
        <div class="form-group">
          <label class="form-label">Window</label>
          <select class="form-select" id="rb-window">
            <option>Rolling 1 hour</option>
            <option selected>Rolling 24 hours</option>
            <option>Rolling 7 days</option>
            <option>Week-over-week</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Scope</label>
          <select class="form-select" id="rb-scope">
            <option>All platforms</option>
            ${D.PLATFORMS.map(p => `<option>${p.name}</option>`).join('')}
          </select>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Action</h3></div>
      <div class="panel-body">
        <div class="form-group">
          <label class="form-label">When condition is met</label>
          <select class="form-select" id="rb-action">
            <option>Auto-pause campaign / darkstore</option>
            <option>Adjust bid ±%</option>
            <option>Reallocate daily budget</option>
            <option>Slack alert only</option>
            <option>Email digest entry</option>
            <option>Open supply-chain ticket</option>
          </select>
        </div>
        <label class="check-row"><input type="checkbox" id="rb-slack" checked /> <span>Post to Slack #qcom-ops</span></label>
        <label class="check-row"><input type="checkbox" id="rb-email" checked /> <span>Include in daily email digest</span></label>
        <label class="check-row"><input type="checkbox" id="rb-audit" checked /> <span>Record in audit log</span></label>
        <label class="check-row"><input type="checkbox" id="rb-throttle" /> <span>Throttle: max 5 actions / hour</span></label>
        <div class="divider"></div>
        <div class="info-row"><span class="k">Status</span><span class="v">${r.active ? 'Will arm on save' : 'Disabled'}</span></div>
        <div class="info-row"><span class="k">Owner</span><span class="v">${D.USER.name}</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Live preview · last 30 days</h3><span class="faint small">Estimate based on historical data</span></div>
    <div class="panel-body">
      <div class="kpi-grid kpi-grid-4">
        <div class="kpi-card"><div class="kpi-label">Would have fired</div><div class="kpi-value">${Math.floor(12 + Math.random() * 40)} times</div></div>
        <div class="kpi-card"><div class="kpi-label">Campaigns / darkstores affected</div><div class="kpi-value">${Math.floor(8 + Math.random() * 30)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Spend blocked</div><div class="kpi-value good">₹${Math.floor(40 + Math.random() * 180)}k</div></div>
        <div class="kpi-card"><div class="kpi-label">False-positive rate (est.)</div><div class="kpi-value">${(Math.random() * 6).toFixed(1)}%</div></div>
      </div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// REPORT BUILDER
// ════════════════════════════════════════════════
function renderReportBuilder(id, state) {
  const existing = id && id !== 'new' ? D.reportById(id) : null;
  const isNew = !existing;
  return `
  ${backCrumb('reports', 'Reports')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">${isNew ? 'New report' : 'Edit · ' + existing.id}</div>
      <h1>${isNew ? 'Build a report' : existing.name}</h1>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary" data-rpt-action="preview">Preview</button>
      <button class="btn btn-primary" data-rpt-action="save">${isNew ? 'Create report' : 'Save changes'}</button>
    </div>
  </div>

  <div class="grid-5-7">
    <div class="panel">
      <div class="panel-head"><h3>Settings</h3></div>
      <div class="panel-body">
        <div class="form-group"><label class="form-label">Name</label><input class="form-input" id="rpt-name" value="${existing ? existing.name : ''}" placeholder="e.g. CMO Weekly Deck" /></div>
        <div class="form-group"><label class="form-label">Cadence</label>
          <select class="form-select" id="rpt-cad">
            <option>Daily 07:30 IST</option>
            <option selected>Weekly · Monday 08:00 IST</option>
            <option>Weekly · Friday 17:00 IST</option>
            <option>Monthly · 1st of month 09:00</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Format</label>
          <select class="form-select" id="rpt-fmt">
            <option selected>PDF + XLSX</option><option>PDF only</option><option>XLSX only</option><option>PowerPoint</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Recipients</label>
          <textarea class="form-input" id="rpt-recips" placeholder="one email per line">neha@aurora.in
ananya@aurora.in</textarea>
        </div>
        <label class="check-row"><input type="checkbox" checked /> <span>Include cover page with brand</span></label>
        <label class="check-row"><input type="checkbox" checked /> <span>Attach raw CSV bundle</span></label>
        <label class="check-row"><input type="checkbox" /> <span>Share read-only link with agency</span></label>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <h3>Sections</h3>
        <span class="faint small">Drag to reorder (UI affordance) · click to toggle</span>
      </div>
      <div class="panel-body">
        <div class="rpt-block-grid">
          ${D.REPORT_BUILDER_BLOCKS.map((b, i) => `
            <div class="rpt-block ${i < 6 ? 'on' : ''}" data-block="${b.id}">
              <div class="rpt-block-icon">${b.icon}</div>
              <div class="rpt-block-body">
                <div class="rpt-block-name">${b.name}</div>
                <div class="rpt-block-sub">${b.desc}</div>
              </div>
              <div class="rpt-block-toggle">${i < 6 ? '✓' : '+'}</div>
            </div>`).join('')}
        </div>
        <div class="divider"></div>
        <div class="info-row"><span class="k">Selected sections</span><span class="v">6 of ${D.REPORT_BUILDER_BLOCKS.length}</span></div>
        <div class="info-row"><span class="k">Estimated pages</span><span class="v">~12</span></div>
        <div class="info-row"><span class="k">Estimated gen time</span><span class="v">~30s</span></div>
      </div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// CAMPAIGN WIZARD
// ════════════════════════════════════════════════
function renderCampaignWizard(state) {
  const step = state.wizardStep || 1;
  return `
  ${backCrumb('campaigns', 'Campaigns')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">New campaign · Step ${step} of 4</div>
      <h1>Create campaign</h1>
    </div>
    <div class="page-header-actions">
      ${step > 1 ? `<button class="btn btn-secondary" data-wiz-step="${step - 1}">← Back</button>` : ''}
      ${step < 4 ? `<button class="btn btn-primary" data-wiz-step="${step + 1}">Next →</button>`
              : `<button class="btn btn-primary" data-wiz-action="launch">Launch campaign</button>`}
    </div>
  </div>

  <div class="wizard-steps">
    ${['Template','Platforms & SKUs','Budget & Schedule','Review'].map((l, i) => `
      <div class="wizard-step ${step === i + 1 ? 'active' : ''} ${step > i + 1 ? 'done' : ''}">
        <div class="wizard-step-num">${i + 1}</div>
        <div class="wizard-step-label">${l}</div>
      </div>`).join('')}
  </div>

  ${step === 1 ? `
  <div class="panel">
    <div class="panel-head"><h3>Pick a template</h3><span class="faint small">Or start from scratch</span></div>
    <div class="panel-body">
      <div class="option-grid">
        ${D.CAMPAIGN_TEMPLATES.map((t, i) => `
          <label class="option-card ${i === 1 ? 'selected' : ''}">
            <input type="radio" name="opt-group" value="${t.id}" ${i === 1 ? 'checked' : ''} />
            <div class="option-card-body">
              <div class="option-card-title">${t.name}</div>
              <div class="option-card-sub">${t.desc}</div>
              <div class="option-card-meta">
                <span class="xs muted">Platforms: ${t.platforms.length}</span>
                <span class="xs muted">· Suggested budget: ₹${t.budget.toLocaleString('en-IN')}/day</span>
              </div>
            </div>
          </label>`).join('')}
      </div>
    </div>
  </div>` : ''}

  ${step === 2 ? `
  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Platforms</h3></div>
      <div class="panel-body">
        ${D.PLATFORMS.map((p, i) => `
          <label class="check-row">
            <input type="checkbox" ${i < 4 ? 'checked' : ''} />
            <span><span class="p-pill"><span class="sw" style="background:${p.accent}"></span>${p.name}</span>
            <span class="xs muted" style="margin-left:8px">· ${p.darkstores ?? '—'} darkstores · ${p.cities} cities</span></span>
          </label>`).join('')}
      </div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>SKUs (top 6)</h3><button class="btn btn-ghost btn-sm">+ Add more</button></div>
      <div class="panel-body">
        ${D.SKUS.slice(0, 6).map((s, i) => `
          <label class="check-row">
            <input type="checkbox" ${i < 3 ? 'checked' : ''} />
            <span>${s.name}
            <span class="xs muted mono" style="margin-left:6px">${s.sap}</span>
            <span class="xs muted" style="margin-left:6px">· ROAS ${s.roas.toFixed(1)}×</span></span>
          </label>`).join('')}
      </div>
    </div>
  </div>` : ''}

  ${step === 3 ? `
  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Budget</h3></div>
      <div class="panel-body">
        <div class="form-group"><label class="form-label">Daily budget (₹)</label><input class="form-input" value="25,000" /></div>
        <div class="form-group"><label class="form-label">Lifetime cap (optional)</label><input class="form-input" placeholder="e.g. 800,000" /></div>
        <div class="form-group"><label class="form-label">Bid strategy</label>
          <select class="form-select">
            <option>Auto — maximise conversions</option>
            <option selected>Auto — target ROAS 4.0×</option>
            <option>Manual CPC</option>
            <option>Manual CPC + enhanced</option>
          </select>
        </div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-head"><h3>Schedule</h3></div>
      <div class="panel-body">
        <div class="form-row">
          <div class="form-group"><label class="form-label">Start date</label><input class="form-input" value="2026-04-23" /></div>
          <div class="form-group"><label class="form-label">End date (optional)</label><input class="form-input" placeholder="Ongoing" /></div>
        </div>
        <div class="form-group"><label class="form-label">Dayparting</label>
          <select class="form-select">
            <option>No modifier</option>
            <option selected>Evening +30% (18–22 IST)</option>
            <option>Weekend +50%</option>
            <option>Custom</option>
          </select>
        </div>
        <label class="check-row"><input type="checkbox" checked /> <span>Enable OOS auto-pause (recommended)</span></label>
        <label class="check-row"><input type="checkbox" checked /> <span>Enable creative fatigue watch</span></label>
        <label class="check-row"><input type="checkbox" /> <span>Run as 10% holdout A/B</span></label>
      </div>
    </div>
  </div>` : ''}

  ${step === 4 ? `
  <div class="panel">
    <div class="panel-head"><h3>Review & launch</h3></div>
    <div class="panel-body">
      <div class="info-row"><span class="k">Template</span><span class="v">Sponsored Products · Category Keywords</span></div>
      <div class="info-row"><span class="k">Platforms</span><span class="v">Blinkit · Zepto · Instamart · BigBasket Now</span></div>
      <div class="info-row"><span class="k">SKUs</span><span class="v">3 selected</span></div>
      <div class="info-row"><span class="k">Daily budget</span><span class="v">₹25,000</span></div>
      <div class="info-row"><span class="k">Bid strategy</span><span class="v">Target ROAS 4.0×</span></div>
      <div class="info-row"><span class="k">Start</span><span class="v">2026-04-23 · Evening daypart +30%</span></div>
      <div class="info-row"><span class="k">Auto-pause on OOS</span><span class="v good">Enabled</span></div>
      <div class="divider"></div>
      <div class="alert-banner alert-purple"><span>◬</span><div class="small"><b>Estimated first-week outcome:</b> ₹1.75L spend · ~9,200 clicks · ROAS 3.8–4.2×.</div></div>
    </div>
  </div>` : ''}
  `;
}

// ════════════════════════════════════════════════
// HOLDOUT BUILDER
// ════════════════════════════════════════════════
function renderHoldoutBuilder(state) {
  return `
  ${backCrumb('attribution', 'Attribution')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">New holdout test</div>
      <h1>Design an incrementality test</h1>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary" data-ho-action="preview">Power calc</button>
      <button class="btn btn-primary" data-ho-action="launch">Launch test</button>
    </div>
  </div>

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Design</h3></div>
      <div class="panel-body">
        <div class="form-group"><label class="form-label">Test name</label><input class="form-input" placeholder="e.g. Zepto Serum — Darkstore Holdout" /></div>
        <div class="form-group"><label class="form-label">Hypothesis</label>
          <textarea class="form-input" placeholder="Exposed darkstores will see ≥15% lift vs control over 28 days.">Exposed darkstores will see ≥15% lift vs control over 28 days.</textarea>
        </div>
        <div class="form-row">
          <div class="form-group"><label class="form-label">Split</label>
            <select class="form-select"><option>90/10 exposed/control</option><option selected>80/20 exposed/control</option><option>70/30 exposed/control</option></select>
          </div>
          <div class="form-group"><label class="form-label">Duration</label>
            <select class="form-select"><option>14 days</option><option selected>28 days</option><option>42 days</option></select>
          </div>
        </div>
        <div class="form-group"><label class="form-label">Stratification</label>
          <select class="form-select">
            <option>By city</option>
            <option selected>By darkstore (matched pairs)</option>
            <option>By user cohort (Atom only)</option>
          </select>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Scope</h3></div>
      <div class="panel-body">
        <div class="form-group"><label class="form-label">Platform</label>
          <select class="form-select">
            ${D.PLATFORMS.map(p => `<option>${p.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Campaigns</label>
          <select class="form-select">
            <option>All active</option>
            ${D.CAMPAIGNS.filter(c => c.status === 'active').map(c => `<option>${c.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label class="form-label">Primary metric</label>
          <select class="form-select"><option>Units sold</option><option selected>Ad revenue</option><option>NTB rate</option><option>Category rank</option></select>
        </div>
        <div class="form-group"><label class="form-label">Minimum detectable lift</label>
          <select class="form-select"><option>+5%</option><option selected>+10%</option><option>+15%</option><option>+20%</option></select>
        </div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Power calculation</h3><span class="faint small">statistical significance at p&lt;0.05, 80% power</span></div>
    <div class="panel-body">
      <div class="kpi-grid kpi-grid-4">
        <div class="kpi-card"><div class="kpi-label">Eligible darkstores</div><div class="kpi-value">1,489</div></div>
        <div class="kpi-card"><div class="kpi-label">Control group</div><div class="kpi-value">298</div></div>
        <div class="kpi-card"><div class="kpi-label">Expected orders · control</div><div class="kpi-value">8,420</div></div>
        <div class="kpi-card"><div class="kpi-label">Minimum days for significance</div><div class="kpi-value good">21 days</div></div>
      </div>
      <div class="alert-banner alert-purple" style="margin-top:var(--space-md)"><span>◬</span><div class="small"><b>Recommendation:</b> run for the full 28 days to capture weekly cyclicality. Sales holdout tests often under-detect weekend effects.</div></div>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// CONNECTOR CATALOGUE
// ════════════════════════════════════════════════
function renderConnectorCatalogue() {
  const groups = [
    { name: 'Q-commerce ad platforms', filter: c => c.category.includes('Q-Com') || c.category.includes('Ad Platform · Q-Com') },
    { name: 'Off-platform ad channels', filter: c => c.category.includes('Off-Platform') || c.category.includes('Programmatic') },
    { name: 'ERP · OMS · Inventory', filter: c => c.category.includes('ERP') || c.category.includes('OMS') },
    { name: 'Intelligence & measurement', filter: c => c.category.includes('SoV') }
  ];
  return `
  ${backCrumb('integrations', 'Integrations')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">Connector catalogue</div>
      <h1>Add a data source</h1>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-secondary" data-cat-action="request">Request a connector</button>
    </div>
  </div>

  ${groups.map(g => {
    const items = D.CONNECTOR_CATALOGUE.filter(g.filter);
    if (!items.length) return '';
    return `
    <div class="panel">
      <div class="panel-head"><h3>${g.name}</h3><span class="faint small">${items.length} connector${items.length === 1 ? '' : 's'}</span></div>
      <div class="panel-body">
        <div class="cat-grid">
          ${items.map(c => `
            <div class="cat-card ${c.status}">
              <div class="cat-logo" style="background:${c.accent}">${c.icon}</div>
              <div class="cat-body">
                <div class="cat-name">${c.name}</div>
                <div class="cat-sub">${c.category} · ${c.region}</div>
              </div>
              ${c.status === 'connected'
                ? '<span class="badge badge-green"><span class="badge-dot badge-dot-green"></span>Connected</span>'
                : c.status === 'available'
                  ? `<button class="btn btn-primary btn-sm" data-cat-connect="${c.id}">Connect</button>`
                  : '<span class="badge badge-grey">Coming soon</span>'}
            </div>`).join('')}
        </div>
      </div>
    </div>`;
  }).join('')}

  <div class="panel">
    <div class="panel-head"><h3>Don't see what you need?</h3></div>
    <div class="panel-body">
      <div class="faint small" style="margin-bottom:12px">Request a new connector and our integrations team will scope it within 2 business days.</div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Source / tool name</label><input class="form-input" placeholder="e.g. Pi42 Retail Media" /></div>
        <div class="form-group"><label class="form-label">Category</label>
          <select class="form-select"><option>Ad platform</option><option>OMS / Inventory</option><option>ERP · COGS</option><option>Analytics</option><option>Other</option></select>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Why you need it (optional)</label><textarea class="form-input" placeholder="API docs URL, data you'd pull, priority reason"></textarea></div>
      <button class="btn btn-primary" data-cat-action="request-submit">Send request</button>
    </div>
  </div>
  `;
}

// ════════════════════════════════════════════════
// MEMBER INVITE
// ════════════════════════════════════════════════
function renderMemberInvite() {
  return `
  ${backCrumb('settings', 'Settings & Team')}
  <div class="page-header">
    <div class="page-header-title">
      <div class="crumb">Invite member</div>
      <h1>Invite someone to the workspace</h1>
    </div>
    <div class="page-header-actions">
      <button class="btn btn-primary" data-inv-action="send">Send invite</button>
    </div>
  </div>

  <div class="grid-5-7">
    <div class="panel">
      <div class="panel-head"><h3>Who</h3></div>
      <div class="panel-body">
        <div class="form-group"><label class="form-label">Email address</label><input class="form-input" placeholder="name@company.com" /></div>
        <div class="form-group"><label class="form-label">Full name (optional)</label><input class="form-input" /></div>
        <div class="form-group"><label class="form-label">Role (display)</label><input class="form-input" placeholder="e.g. Retail Media Specialist" /></div>
        <div class="form-group"><label class="form-label">Team</label>
          <select class="form-select"><option>Growth · Digital Commerce</option><option>Brand</option><option>Data & Analytics</option><option>Agency partner</option></select>
        </div>
        <div class="form-group"><label class="form-label">Personal note (appears in invite email)</label><textarea class="form-input" placeholder="Welcome — you'll see the Overview and Campaigns modules first."></textarea></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Access</h3></div>
      <div class="panel-body">
        <div class="option-grid">
          <label class="option-card"><input type="radio" name="opt-group" value="admin" />
            <div class="option-card-body"><div class="option-card-title">Admin</div><div class="option-card-sub">Full access · billing · member management · all rules.</div></div></label>
          <label class="option-card selected"><input type="radio" name="opt-group" value="editor" checked />
            <div class="option-card-body"><div class="option-card-title">Editor</div><div class="option-card-sub">Edit campaigns, keywords, bids, budgets. No billing or team changes.</div></div></label>
          <label class="option-card"><input type="radio" name="opt-group" value="viewer" />
            <div class="option-card-body"><div class="option-card-title">Viewer</div><div class="option-card-sub">Read-only across all modules. Can export reports.</div></div></label>
          <label class="option-card"><input type="radio" name="opt-group" value="agency" />
            <div class="option-card-body"><div class="option-card-title">Agency · bounded</div><div class="option-card-sub">Read + bid writes on assigned campaigns only. No access to settings.</div></div></label>
        </div>
        <div class="divider"></div>
        <div class="section-title">Module access</div>
        <div style="columns:2;gap:var(--space-md)">
          ${D.MODULES.map(m => `
            <label class="check-row"><input type="checkbox" checked /> <span>${m.label}</span></label>`).join('')}
        </div>
      </div>
    </div>
  </div>
  `;
}

// ─── Utility ───
function notFound(module, label) {
  return `
  ${backCrumb(module, label)}
  <div class="page-header"><div class="page-header-title"><h1>Not found</h1><div class="crumb">This item may have been archived.</div></div></div>`;
}
