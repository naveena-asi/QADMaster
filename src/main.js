/* ============================================================
   QADMaster — Q-Commerce Advertising Intelligence Portal
   Single-page app · client-side routing · 14 modules
   ============================================================ */
import * as D from './data.js';
import * as M from './modals.js';
import * as DR from './drills.js';

const $  = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

// ─── State ──────────────────────────────────────
let state = {
  authed: false,
  module: 'overview',
  dateRange: 'Last 7 Days',
  platformFilter: 'all',
  city: 'All Cities',
  modal: null,
  drill: null,
  wizardStep: 1,
  granularity: 'weekly',
  filters: {
    campaigns: { status: 'all' },
    keywords:  { status: 'all' },
    skus:      { profit:  'all' },
    reports:   { cadence: 'all' }
  }
};
window.state = state;

function setState(patch) {
  Object.assign(state, patch);
  window.state = state;
  render();
}
window.setState = setState;

// ─── Toast / Modal ──────────────────────────────
window.toast = function (msg) {
  let host = $('#toast-host');
  if (!host) {
    host = document.createElement('div');
    host.id = 'toast-host';
    host.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px;pointer-events:none;';
    document.body.appendChild(host);
  }
  const t = document.createElement('div');
  t.style.cssText = 'background:#1B1538;color:#F2EEFB;padding:11px 16px;border:1px solid rgba(167,139,250,0.35);border-left:4px solid #7C3AED;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.5);font-size:0.82rem;max-width:420px;pointer-events:auto;animation:toastIn 0.25s ease;';
  t.textContent = msg;
  host.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; }, 2600);
  setTimeout(() => t.remove(), 3000);
};
window.alert = msg => window.toast(msg);

window.showModal = (title, body, actionLabel = 'OK', action = null) => {
  setState({ modal: { title, body, actionLabel, action } });
};
window.hideModal = () => setState({ modal: null });

function renderModal() {
  const m = state.modal;
  return `
  <div class="modal-backdrop">
    <div class="modal">
      <div class="modal-header">
        <h3>${m.title}</h3>
        <button class="btn btn-ghost btn-sm" id="btn-modal-close">✕</button>
      </div>
      <div class="modal-body">${m.body}</div>
      <div class="modal-footer">
        <button class="btn btn-secondary" id="btn-modal-cancel">Cancel</button>
        <button class="btn btn-primary" id="btn-modal-action">${m.actionLabel}</button>
      </div>
    </div>
  </div>`;
}
function bindModal() {
  const c = $('#btn-modal-close'), x = $('#btn-modal-cancel'), a = $('#btn-modal-action');
  if (c) c.onclick = window.hideModal;
  if (x) x.onclick = window.hideModal;
  if (a) a.onclick = () => { if (state.modal.action) state.modal.action(); window.hideModal(); };
}

// ─── Helpers ────────────────────────────────────
const fmt = {
  inr:  n => '₹' + n.toLocaleString('en-IN'),
  inrC: n => (n >= 10000000 ? `₹${(n/10000000).toFixed(2)} Cr`
                : n >= 100000 ? `₹${(n/100000).toFixed(2)} L`
                : n >= 1000 ? `₹${(n/1000).toFixed(1)}k`
                : `₹${n}`),
  int:  n => n.toLocaleString('en-IN'),
  pct:  n => n.toFixed(1) + '%',
  x:    n => n.toFixed(2) + '×',
  kM:   n => n >= 1_000_000 ? `${(n/1_000_000).toFixed(2)}M` : n >= 1000 ? `${(n/1000).toFixed(1)}k` : `${n}`,
  delta: s => {
    if (!s) return '';
    const neg = s.trim().startsWith('-');
    const cls = neg ? 'down' : (s.includes('+') ? 'up' : 'flat');
    return `<span class="kpi-delta ${cls}">${s}</span>`;
  }
};

const pAccent = id => D.platformAccent(id);
const pName = id => D.platformName(id);
function pPill(id) {
  const p = D.platformById(id);
  if (!p) return id;
  return `<span class="p-pill"><span class="sw" style="background:${p.accent}"></span>${p.name}</span>`;
}
function statusBadge(s) {
  const map = {
    active: ['green', 'Active'],
    paused: ['grey',  'Paused'],
    draft:  ['blue',  'Draft'],
    attention: ['amber', 'Attention'],
    healthy: ['green','Healthy'],
    leak: ['amber','Leak'],
    critical: ['red','Critical'],
    watch: ['amber','Watch'],
    delivered: ['green','Delivered'],
    connected: ['green','Connected'],
    'csv-only': ['amber','CSV-only'],
    'email-only': ['red','Email-only'],
    'not-configured': ['grey','Not configured'],
    fatigued: ['red','Fatigued'],
    winning: ['green','Winning'],
    losing: ['red','Losing'],
    holding: ['amber','Holding'],
    branded: ['purple','Branded'],
    running: ['blue','Running'],
    complete: ['green','Complete']
  };
  const [c, label] = map[s] || ['grey', s];
  return `<span class="badge badge-${c}"><span class="badge-dot badge-dot-${c}"></span>${label}</span>`;
}

function kpiCards(items, cols = 4) {
  return `<div class="kpi-grid kpi-grid-${cols}">${items.map(k => `
    <div class="kpi-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value${k.warning ? ' warning' : ''}${k.danger ? ' danger' : ''}${k.good ? ' good' : ''}">${k.value}</div>
      ${k.delta ? fmt.delta(k.delta) : ''}
    </div>`).join('')}</div>`;
}

// ─── ROUTER ─────────────────────────────────────
function render() {
  const app = $('#app');
  if (!state.authed) {
    app.innerHTML = renderLogin();
    bindLogin();
    return;
  }
  const body = state.drill ? DR.renderDrill(state) : renderModule();
  app.innerHTML = `
    ${renderTopBar()}
    <div class="app-layout">
      ${renderSideNav()}
      <div class="main-content">
        <div class="page-content">${body}</div>
      </div>
    </div>
    ${state.modal ? renderModal() : ''}
  `;
  bindShell();
  if (state.drill) bindDrillActions(); else bindModule();
  if (state.modal) bindModal();
}

// ─── LOGIN ──────────────────────────────────────
function renderLogin() {
  return `
  <div class="login-screen">
    <div class="login-container">
      <div class="login-logo">
        <div class="login-logo-mark">◈</div>
        <h1>QADMaster</h1>
        <div class="tag">QUICK-COMMERCE · ADVERTISING INTELLIGENCE</div>
      </div>
      <div class="login-card">
        <h2>Select a workspace</h2>
        <div class="sub">One portal across Blinkit · Zepto · Swiggy Instamart · BigBasket · Flipkart Minutes · Amazon Now · Tata Neu.</div>
        <div class="login-workspaces">
          ${D.WORKSPACES.map(w => `
            <div class="login-ws ${w.active ? 'active' : ''}" data-ws="${w.id}">
              <div class="login-ws-logo">${w.logo}</div>
              <div class="login-ws-info">
                <h4>${w.name}</h4>
                <p>${w.category}</p>
              </div>
              <div style="margin-left:auto;color:var(--text-muted);font-size:1.1rem">→</div>
            </div>`).join('')}
        </div>
        <button class="btn btn-primary" id="btn-enter" style="width:100%;justify-content:center">Enter QADMaster →</button>
        <div style="text-align:center;margin-top:var(--space-md);font-size:0.76rem;color:var(--text-muted)">
          SSO · Okta · Google Workspace
        </div>
      </div>
    </div>
  </div>`;
}
function bindLogin() {
  const enter = $('#btn-enter');
  if (enter) enter.onclick = () => setState({ authed: true });
  $$('.login-ws').forEach(el => el.onclick = () => {
    $$('.login-ws').forEach(e => e.classList.remove('active'));
    el.classList.add('active');
  });
}

// ─── TOP BAR ────────────────────────────────────
function renderTopBar() {
  return `
  <div class="top-bar">
    <div class="top-bar-brand">
      <div class="top-bar-brand-mark">◈</div>
      <div class="top-bar-brand-text">
        <span class="name">QADMaster</span>
        <span class="sub">Ad Intelligence</span>
      </div>
      <div class="top-bar-ws-switch" id="btn-ws-switch">
        <span class="logo">${D.BRAND.workspace_logo}</span>
        <span>${D.BRAND.name}</span>
        <span class="chev">▾</span>
      </div>
    </div>
    <div class="top-bar-center">
      <div class="tb-search">
        <span>◎</span>
        <input type="text" id="tb-search-input" placeholder="Search SKU, campaign, keyword, darkstore…" />
        <kbd>⌘K</kbd>
      </div>
    </div>
    <div class="top-bar-right">
      <div class="tb-chip" id="tb-date"><span class="dot">●</span>${state.dateRange}</div>
      <div class="tb-chip" id="tb-city"><span class="dot">●</span>${state.city}</div>
      <div class="tb-bell" id="tb-bell">
        <span>◬</span>
        <span class="tb-bell-count">5</span>
      </div>
      <div class="tb-user" id="tb-user">
        <div class="tb-user-avatar">${D.USER.avatar}</div>
        <div class="tb-user-meta">
          <span class="name">${D.USER.name}</span>
          <span class="role">${D.USER.role}</span>
        </div>
      </div>
    </div>
  </div>`;
}

// ─── SIDE NAV ───────────────────────────────────
function renderSideNav() {
  return `
  <nav class="side-nav">
    <div class="side-nav-section">Analytics</div>
    ${D.MODULES.slice(0, 6).map(m => navItem(m)).join('')}
    <div class="side-nav-section">Optimisation</div>
    ${D.MODULES.slice(6, 10).map(m => navItem(m)).join('')}
    <div class="side-nav-section">Operations</div>
    ${D.MODULES.slice(10).map(m => navItem(m)).join('')}
    <div class="side-nav-cta">
      <div class="label">AI SUGGESTIONS</div>
      <div class="text">6 bid-optimisation opportunities worth ₹48k / month</div>
      <button class="btn btn-primary btn-sm" style="width:100%;justify-content:center" id="btn-ai-open">View →</button>
    </div>
  </nav>`;
}
function navItem(m) {
  const active = state.module === m.id ? ' active' : '';
  return `
    <div class="side-nav-item${active}" data-mod="${m.id}">
      <span class="side-nav-item-icon">${m.icon}</span>
      <span>${m.label}</span>
      ${m.badge ? `<span class="side-nav-badge">${m.badge}</span>` : ''}
    </div>`;
}

function bindShell() {
  $$('.side-nav-item').forEach(el => el.onclick = () => setState({ module: el.dataset.mod, drill: null, wizardStep: 1 }));
  const ws = $('#btn-ws-switch'); if (ws) ws.onclick = () => {
    window.showModal(
      'Switch workspace',
      `<div style="display:flex;flex-direction:column;gap:10px">
        ${D.WORKSPACES.map(w => `
        <div style="display:flex;align-items:center;gap:14px;padding:12px;background:var(--bg-card);border-radius:8px;border:1px solid var(--border-subtle)${w.active ? ';border-color:var(--brand)' : ''}">
          <div style="width:36px;height:36px;border-radius:8px;background:var(--brand-gradient);display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.1rem">${w.logo}</div>
          <div style="flex:1">
            <div style="font-weight:600">${w.name}</div>
            <div style="font-size:0.76rem;color:var(--text-muted)">${w.category}</div>
          </div>
          ${w.active ? '<span class="badge badge-purple">Current</span>' : '<span class="badge badge-grey">Agency view</span>'}
        </div>`).join('')}
      </div>`,
      'Close', null
    );
  };
  const search = $('#tb-search-input'); if (search) search.addEventListener('keydown', e => {
    if (e.key === 'Enter') window.toast(`Search: “${search.value}” — 142 matches across SKUs, campaigns, keywords`);
  });
  const date = $('#tb-date'); if (date) date.onclick = () => cycleDateRange();
  const city = $('#tb-city'); if (city) city.onclick = () => cycleCity();
  const bell = $('#tb-bell'); if (bell) bell.onclick = () => setState({ module: 'alerts' });
  const user = $('#tb-user'); if (user) user.onclick = () => setState({ module: 'settings' });
  const ai = $('#btn-ai-open'); if (ai) ai.onclick = () => {
    window.showModal(
      'AI suggestions · 6 opportunities',
      `<div class="faint small" style="margin-bottom:12px">Computed from last 30 days of cross-platform performance + competitive SoV data.</div>
      ${[
        { t: 'Raise bid on "sulphate-free shampoo" (Minutes) · +22%', d: 'You lead at 32.6% SoS. Close vs #2 Mamaearth widens.', v: '+₹18k/mo revenue · ROAS 6.1×' },
        { t: 'Pause 47 Instamart darkstores in Bengaluru', d: 'OOS >48h · burning ad spend.', v: 'Saves ₹4.2 L/mo' },
        { t: 'Swap Blinkit hero banner CR-221', d: 'CTR decayed 34% over 11 weeks.', v: 'Expected CTR lift 1.68% → 2.0%' },
        { t: 'Launch AMC retarget for 30-day NTB prior', d: 'Amazon Now NTB share 51.2% — compound with retargeting.', v: '+14% repeat within 45d' },
        { t: 'Increase Tata Neu monthly from ₹5L → ₹8L', d: 'Underpacing · NeuCoins combo yields steady ROAS 2.9×.', v: '+₹2.4 L incremental revenue' },
        { t: 'Add evening daypart +30% on Zepto hair care', d: '18-22 IST demand intensity 1.52×, you bid flat.', v: '+₹11k/mo revenue' }
      ].map(s => `
        <div style="padding:12px;background:var(--bg-card);border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div style="flex:1"><h4 style="margin-bottom:4px">${s.t}</h4><div class="small faint">${s.d}</div></div>
            <div class="small" style="color:var(--status-green);font-weight:600;white-space:nowrap">${s.v}</div>
          </div>
        </div>`).join('')}`,
      'Apply all · auto',
      () => window.toast('6 AI suggestions applied · monitoring outcomes')
    );
  };
}
function cycleDateRange() {
  const i = D.DATE_RANGES.indexOf(state.dateRange);
  const next = D.DATE_RANGES[(i + 1) % D.DATE_RANGES.length];
  setState({ dateRange: next });
  window.toast(`Date range: ${next}`);
}
function cycleCity() {
  const i = D.CITIES_LIST.indexOf(state.city);
  const next = D.CITIES_LIST[(i + 1) % D.CITIES_LIST.length];
  setState({ city: next });
  window.toast(`City filter: ${next}`);
}

// ─── MODULE ROUTER ──────────────────────────────
function renderModule() {
  const map = {
    overview: renderOverview,
    platforms: renderPlatforms,
    campaigns: renderCampaigns,
    keywords: renderKeywords,
    skus: renderSKUs,
    darkstores: renderDarkstores,
    creatives: renderCreatives,
    sov: renderSoV,
    budgets: renderBudgets,
    attribution: renderAttribution,
    reports: renderReports,
    alerts: renderAlerts,
    integrations: renderIntegrations,
    settings: renderSettings
  };
  return (map[state.module] || renderOverview)();
}
function bindModule() {
  // Generic toast fallback (for anything not yet upgraded)
  $$('[data-toast]').forEach(el => el.onclick = () => window.toast(el.dataset.toast));

  // Header / page actions
  $$('[data-act]').forEach(el => el.onclick = () => {
    const fn = HEADER_ACTIONS[el.dataset.act];
    if (fn) fn(); else window.toast(`Action: ${el.dataset.act}`);
  });

  // Module jump links
  $$('[data-goto]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ module: el.dataset.goto, drill: null }); });

  // Granularity toggle (overview chart)
  $$('[data-gran]').forEach(el => el.onclick = () => setState({ granularity: el.dataset.gran }));

  // List filter pills (campaigns / keywords / skus / reports)
  $$('[data-filter]').forEach(el => el.onclick = () => {
    const [module, key, val] = el.dataset.filter.split('|');
    const next = { ...state.filters };
    next[module] = { ...next[module], [key]: val };
    setState({ filters: next });
  });

  // Alert card action button (from Overview / Alerts feed)
  $$('[data-alert-action]').forEach(el => el.onclick = () => {
    const a = D.ALERTS_PRIORITY.find(x => x.title === el.dataset.alertAction);
    if (a) M.openAlertActionModal(a);
  });

  // Row "open" links — drill into detail screens
  $$('[data-cmp-open]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ drill: { type: 'campaign-detail', id: el.dataset.cmpOpen } }); });
  $$('[data-sku-open]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ drill: { type: 'sku-detail', id: el.dataset.skuOpen } }); });
  $$('[data-ds-open]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ drill: { type: 'darkstore-detail', id: el.dataset.dsOpen } }); });
  $$('[data-cr-open]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ drill: { type: 'creative-detail', id: el.dataset.crOpen } }); });
  $$('[data-rl-open]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ drill: { type: 'rule-builder', id: el.dataset.rlOpen } }); });
  $$('[data-rpt-open]').forEach(el => el.onclick = e => { e.preventDefault(); setState({ drill: { type: 'report-builder', id: el.dataset.rptOpen } }); });

  // Module-specific
  const hooks = {
    overview: bindOverview, platforms: bindPlatforms, campaigns: bindCampaigns,
    keywords: bindKeywords, skus: bindSKUs, darkstores: bindDarkstores,
    creatives: bindCreatives, sov: bindSoV, budgets: bindBudgets,
    attribution: bindAttribution, reports: bindReports, alerts: bindAlerts,
    integrations: bindIntegrations, settings: bindSettings
  };
  (hooks[state.module] || (() => {}))();
}

// ══════════════════════════════════════════════
// 1 · OVERVIEW
// ══════════════════════════════════════════════
function renderOverview() {
  const tMax = Math.max(...D.OVERVIEW_TREND.map(t => t.spend));
  return `
  ${pageHeader('Overview', 'Blended performance across all 7 q-commerce platforms', [
    actBtn('Export Weekly Deck', 'primary', 'export-deck'),
    actBtn('Schedule Report', 'secondary', 'schedule-report')
  ])}

  ${kpiCards(D.OVERVIEW_KPIS, 6)}

  <div class="grid-8-4">
    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Spend × ROAS · 8-week trend</h3>
          <div class="sub">Blended across 7 platforms · in ₹ lakh</div>
        </div>
        <div class="panel-head-actions">
          <button class="btn btn-${state.granularity === 'weekly' ? 'secondary' : 'ghost'} btn-sm" data-gran="weekly">Weekly</button>
          <button class="btn btn-${state.granularity === 'daily' ? 'secondary' : 'ghost'} btn-sm" data-gran="daily">Daily</button>
        </div>
      </div>
      <div class="panel-body">
        <div class="bar-chart">
          ${D.OVERVIEW_TREND.map(t => `
            <div class="bar-col">
              <div class="bar" style="height:${(t.spend / tMax * 140).toFixed(0)}px" data-value="₹${t.spend}L · ${t.roas}×"></div>
              <div class="bar-label">${t.d}</div>
            </div>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:var(--space-md);font-size:0.82rem;color:var(--text-muted)">
          <span>Avg ROAS: <b style="color:var(--text-primary)">4.16×</b></span>
          <span>Avg Spend: <b style="color:var(--text-primary)">₹3.47 L / week</b></span>
          <span>SoV Lift: <b style="color:var(--status-green)">+2.9 pp</b></span>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Priority alerts</h3><span class="badge badge-red">${D.ALERTS_PRIORITY.filter(a => a.sev === 'red').length} critical</span></div>
      <div class="panel-body tight">
        ${D.ALERTS_PRIORITY.slice(0, 4).map(a => `
          <div class="alert-card ${a.sev === 'red' ? 'red' : (a.sev === 'amber' ? 'amber' : 'blue')}">
            <div class="alert-card-icon">${a.icon}</div>
            <div class="alert-card-body">
              <h4>${a.title}</h4>
              <p>${a.body}</p>
              <div class="alert-card-meta">
                ${pPill(a.platform)}<span>· ${a.when}</span>
                <button class="btn btn-xs btn-primary" style="margin-left:auto" data-alert-action="${a.title}">${a.action}</button>
              </div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head">
      <div><h3>Platform performance snapshot</h3><div class="sub">${state.dateRange} · ${state.city}</div></div>
      <button class="btn btn-ghost btn-sm" data-goto="platforms">View all →</button>
    </div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>
            <th>Platform</th><th class="num">Spend · 30D</th><th class="num">Share</th>
            <th class="num">ROAS</th><th class="num">ACOS</th><th class="num">NTB %</th>
            <th class="num">SoV</th><th class="num">OOS-Active %</th><th>API</th><th>Status</th>
          </tr></thead>
          <tbody>
            ${D.PLATFORMS.map(p => `
              <tr>
                <td class="strong">${pPill(p.id)}</td>
                <td class="num">${fmt.inrC(p.monthly_spend)}</td>
                <td class="num">${p.spend_share}%</td>
                <td class="num">${fmt.x(p.roas)}</td>
                <td class="num">${fmt.pct(p.acos)}</td>
                <td class="num">${fmt.pct(p.ntb_pct)}</td>
                <td class="num">${fmt.pct(p.share_of_voice)}</td>
                <td class="num ${p.oos_impressions_pct > 1 ? 'value-down' : ''}">${p.oos_impressions_pct != null ? fmt.pct(p.oos_impressions_pct) : '—'}</td>
                <td class="small muted">${p.api}</td>
                <td>${statusBadge(p.status)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Top performing SKUs · 30D</h3><span class="faint small">by ROAS</span></div>
      <div class="panel-body flush">
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>SKU</th><th class="num">ROAS</th><th class="num">Spend</th><th class="num">NTB</th></tr></thead>
            <tbody>
              ${[...D.SKUS].sort((a,b) => b.roas - a.roas).slice(0, 5).map(s => `
                <tr>
                  <td class="strong">${s.name}<div class="xs muted mono">${s.sap}</div></td>
                  <td class="num value-up">${fmt.x(s.roas)}</td>
                  <td class="num">${fmt.inrC(s.spend_30d)}</td>
                  <td class="num">${s.ntb}%</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>SKUs with OOS leak · needs attention</h3><span class="badge badge-amber">${D.SKUS.filter(s => s.oos_darkstore_pct > 5).length} SKUs</span></div>
      <div class="panel-body flush">
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>SKU</th><th class="num">OOS %</th><th class="num">Leak spend</th><th></th></tr></thead>
            <tbody>
              ${D.SKUS.filter(s => s.oos_darkstore_pct > 5).slice(0, 5).map(s => `
                <tr>
                  <td class="strong"><a href="#" data-sku-open="${s.sap}" class="row-link">${s.name}</a><div class="xs muted mono">${s.sap}</div></td>
                  <td class="num value-down">${fmt.pct(s.oos_darkstore_pct)}</td>
                  <td class="num">${fmt.inrC(Math.round(s.spend_30d * s.oos_darkstore_pct / 100))}</td>
                  <td><button class="btn btn-xs btn-danger" data-sku-autopause="${s.sap}">Auto-Pause</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  `;
}
function bindOverview() {
  $$('[data-sku-autopause]').forEach(el => el.onclick = () => {
    const s = D.skuBySap(el.dataset.skuAutopause);
    if (!s) return;
    window.showModal(
      `Auto-pause ads for ${s.sap}?`,
      `<p class="faint">Pauses ad-serving on darkstores where <b>${s.name}</b> is OOS for &gt;24h. Resumes automatically when cover &gt;14 days.</p>
       <div class="info-row"><span class="k">OOS darkstore %</span><span class="v" style="color:var(--status-red)">${s.oos_darkstore_pct.toFixed(1)}%</span></div>
       <div class="info-row"><span class="k">Est. monthly leak</span><span class="v">₹${Math.round(s.spend_30d * s.oos_darkstore_pct / 100).toLocaleString('en-IN')}</span></div>`,
      'Auto-Pause',
      () => window.toast(`${s.sap} · auto-pause armed`)
    );
  });
}

// ══════════════════════════════════════════════
// 2 · PLATFORMS
// ══════════════════════════════════════════════
function renderPlatforms() {
  return `
  ${pageHeader('Platforms', '7 connected q-commerce ad platforms', [
    actBtn('+ Add Platform', 'primary', 'add-platform')
  ])}

  ${renderPlatformFilter()}

  <div class="platform-grid">
    ${D.PLATFORMS.map(p => `
      <div class="platform-card" style="border-top-color:${p.accent}" data-plat="${p.id}">
        <div class="platform-card-head">
          <div class="platform-card-logo" style="background:${p.accent}">${p.icon}</div>
          <div class="platform-card-title">
            <h3>${p.name}</h3>
            <div class="sub">${p.parent} · ${p.cities} cities · ${p.darkstores ?? '—'} darkstores</div>
          </div>
          ${statusBadge(p.status)}
        </div>
        <div class="platform-card-kpis">
          <div class="platform-card-kpi"><div class="k">Spend 30D</div><div class="v">${fmt.inrC(p.monthly_spend)}</div></div>
          <div class="platform-card-kpi"><div class="k">ROAS</div><div class="v">${fmt.x(p.roas)}</div></div>
          <div class="platform-card-kpi"><div class="k">NTB</div><div class="v">${p.ntb_pct}%</div></div>
          <div class="platform-card-kpi"><div class="k">CTR</div><div class="v">${p.ctr}%</div></div>
          <div class="platform-card-kpi"><div class="k">CVR</div><div class="v">${p.cvr}%</div></div>
          <div class="platform-card-kpi"><div class="k">SoV</div><div class="v">${p.share_of_voice}%</div></div>
        </div>
        <div class="platform-card-footer">
          <span>API: <b style="color:var(--text-secondary)">${p.api}</b></span>
          <span>Sync: <b style="color:var(--text-secondary)">${p.freshness.split(' ·')[0]}</b></span>
        </div>
      </div>`).join('')}
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Connector freshness</h3><span class="faint small">Live sync status</span></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>
            <th>Platform</th><th>Access tier</th><th>Freshness SLA</th>
            <th class="num">Impressions · 30D</th><th class="num">Clicks</th><th class="num">OOS-supp.</th>
            <th class="num">Take-rate</th><th>Top campaign</th>
          </tr></thead>
          <tbody>
            ${D.PLATFORMS.map(p => `
              <tr>
                <td class="strong">${pPill(p.id)}</td>
                <td>${p.api}</td>
                <td class="small muted">${p.freshness}</td>
                <td class="num">${fmt.kM(p.impressions)}</td>
                <td class="num">${fmt.kM(p.clicks)}</td>
                <td class="num">${p.oos_impressions != null ? fmt.kM(p.oos_impressions) : '—'}</td>
                <td class="num">${p.take_rate}</td>
                <td class="small">${p.top_campaign}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
function bindPlatforms() {
  $$('.platform-card').forEach(el => el.onclick = () => {
    const p = D.platformById(el.dataset.plat);
    window.showModal(
      `${p.name} — drill-down`,
      `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <div class="info-row"><span class="k">Parent</span><span class="v">${p.parent}</span></div>
        <div class="info-row"><span class="k">Cities</span><span class="v">${p.cities}</span></div>
        <div class="info-row"><span class="k">Darkstores</span><span class="v">${p.darkstores ?? '—'}</span></div>
        <div class="info-row"><span class="k">Take-rate</span><span class="v">${p.take_rate}</span></div>
        <div class="info-row"><span class="k">API tier</span><span class="v">${p.api}</span></div>
        <div class="info-row"><span class="k">Freshness</span><span class="v">${p.freshness}</span></div>
        <div class="info-row"><span class="k">Spend 30D</span><span class="v">${fmt.inrC(p.monthly_spend)}</span></div>
        <div class="info-row"><span class="k">Impressions</span><span class="v">${fmt.kM(p.impressions)}</span></div>
        <div class="info-row"><span class="k">CTR</span><span class="v">${p.ctr}%</span></div>
        <div class="info-row"><span class="k">CVR</span><span class="v">${p.cvr}%</span></div>
        <div class="info-row"><span class="k">ROAS</span><span class="v">${fmt.x(p.roas)}</span></div>
        <div class="info-row"><span class="k">NTB %</span><span class="v">${p.ntb_pct}%</span></div>
       </div>`,
      'Open campaigns →', () => setState({ module: 'campaigns', platformFilter: p.id })
    );
  });
}

// ══════════════════════════════════════════════
// 3 · CAMPAIGNS
// ══════════════════════════════════════════════
function renderCampaigns() {
  const f = state.filters.campaigns;
  let list = state.platformFilter === 'all' ? D.CAMPAIGNS : D.CAMPAIGNS.filter(c => c.platform === state.platformFilter);
  if (f.status !== 'all') list = list.filter(c => c.status === f.status);
  const totals = list.reduce((acc, c) => {
    acc.spend += c.spend_7d; acc.imps += c.impressions; acc.clicks += c.clicks;
    return acc;
  }, { spend: 0, imps: 0, clicks: 0 });
  return `
  ${pageHeader('Campaigns', `${list.length} of ${D.CAMPAIGNS.length} campaigns · ${state.dateRange}`, [
    actBtn('+ New Campaign', 'primary', 'new-campaign'),
    actBtn('Bulk Edit Bids', 'secondary', 'bulk-bids')
  ])}

  ${renderPlatformFilter()}
  ${listFilterBar('campaigns', 'status', [
    ['all','All'], ['active','Active'], ['paused','Paused'], ['draft','Draft'], ['attention','Attention']
  ])}

  ${kpiCards([
    { label: 'Campaigns (Active)', value: String(list.filter(c => c.status === 'active').length) },
    { label: 'Spend · 7D',        value: fmt.inrC(totals.spend) },
    { label: 'Impressions · 7D',  value: fmt.kM(totals.imps) },
    { label: 'Clicks · 7D',       value: fmt.kM(totals.clicks) },
    { label: 'Avg ROAS',          value: list.filter(c => c.status === 'active').length ? fmt.x(list.filter(c => c.status === 'active').reduce((s, c) => s + c.roas, 0) / list.filter(c => c.status === 'active').length) : '—' }
  ], 5)}

  <div class="panel">
    <div class="panel-head">
      <h3>Campaigns</h3>
      <div class="panel-head-actions">
        <button class="btn btn-ghost btn-sm" data-sort="campaigns|roas">Sort: ROAS ↓</button>
        <button class="btn btn-ghost btn-sm" data-act="export-deck">Export</button>
      </div>
    </div>
    <div class="panel-body flush">
      <div class="table-scroll wide">
        <table class="data-table">
          <thead><tr>
            <th>Campaign</th><th>Platform</th><th>Type</th>
            <th class="num">Daily budget</th><th class="num">Spend · 7D</th>
            <th class="num">Imps</th><th class="num">Clicks</th>
            <th class="num">CVR</th><th class="num">ROAS</th><th class="num">ACOS</th>
            <th class="num">NTB %</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            ${list.map(c => `
              <tr>
                <td class="strong"><a href="#" class="row-link" data-cmp-open="${c.id}">${c.name}</a><div class="xs muted mono">${c.id} · upd ${c.updated}</div></td>
                <td>${pPill(c.platform)}</td>
                <td class="small muted">${c.type}</td>
                <td class="num">${fmt.inr(c.budget_daily)}</td>
                <td class="num">${fmt.inrC(c.spend_7d)}</td>
                <td class="num">${fmt.kM(c.impressions)}</td>
                <td class="num">${fmt.kM(c.clicks)}</td>
                <td class="num">${c.cvr}%</td>
                <td class="num value-up">${c.roas ? fmt.x(c.roas) : '—'}</td>
                <td class="num">${c.acos ? fmt.pct(c.acos) : '—'}</td>
                <td class="num">${c.ntb}%</td>
                <td>${statusBadge(c.status)}</td>
                <td><button class="btn btn-xs btn-ghost" data-cmp-open="${c.id}">Open</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
function bindCampaigns() {}

// ══════════════════════════════════════════════
// 4 · KEYWORDS
// ══════════════════════════════════════════════
function renderKeywords() {
  const f = state.filters.keywords;
  let list = state.platformFilter === 'all' ? D.KEYWORDS : D.KEYWORDS.filter(k => k.platform === state.platformFilter);
  if (f.status !== 'all') list = list.filter(k => k.status === f.status);
  const totals = list.reduce((a, k) => { a.spend += k.spend; a.imps += k.imps; return a; }, { spend: 0, imps: 0 });
  return `
  ${pageHeader('Keywords', 'Search terms, match types, bids & share-of-search', [
    actBtn('+ Add Keyword', 'primary', 'add-keyword'),
    actBtn('Bulk Bid Adjust', 'secondary', 'bulk-bid-adjust'),
    actBtn('Import from CSV', 'secondary', 'import-keywords')
  ])}

  ${renderPlatformFilter()}
  ${listFilterBar('keywords', 'status', [
    ['all','All'], ['winning','Winning'], ['holding','Holding'], ['losing','Losing'], ['branded','Branded']
  ])}

  ${kpiCards([
    { label: 'Keywords tracked',     value: String(list.length) },
    { label: 'Winning · > 20% SoS',  value: String(list.filter(k => k.sov >= 20).length), good: true },
    { label: 'Losing · drift>30%',   value: String(list.filter(k => k.status === 'losing').length), warning: true },
    { label: 'Branded',              value: String(list.filter(k => k.status === 'branded').length) },
    { label: 'Total spend',          value: fmt.inrC(totals.spend) }
  ], 5)}

  <div class="panel">
    <div class="panel-head">
      <h3>Keywords</h3>
      <div class="panel-head-actions">
        <button class="btn btn-ghost btn-sm" data-act="export-deck">Export</button>
      </div>
    </div>
    <div class="panel-body flush">
      <div class="table-scroll wide">
        <table class="data-table">
          <thead><tr>
            <th>Keyword</th><th>Platform</th><th>Match</th>
            <th class="num">Max bid</th><th class="num">Winning CPC</th>
            <th class="num">Imps</th><th class="num">Clicks</th><th class="num">CVR</th>
            <th class="num">Spend</th><th class="num">ROAS</th>
            <th class="num">SoS</th><th>Trend</th><th>Status</th><th></th>
          </tr></thead>
          <tbody>
            ${list.map(k => `
              <tr>
                <td class="strong mono">${k.term}</td>
                <td>${pPill(k.platform)}</td>
                <td><span class="badge badge-grey">${k.match}</span></td>
                <td class="num">₹${k.bid}</td>
                <td class="num ${k.cpc > k.bid * 1.2 ? 'value-down' : ''}">₹${k.cpc}</td>
                <td class="num">${fmt.kM(k.imps)}</td>
                <td class="num">${fmt.kM(k.clicks)}</td>
                <td class="num">${k.cvr}%</td>
                <td class="num">${fmt.inrC(k.spend)}</td>
                <td class="num value-up">${fmt.x(k.roas)}</td>
                <td class="num">${fmt.pct(k.sov)}</td>
                <td class="small ${k.trend.startsWith('-') ? 'trend-down' : (k.trend.startsWith('+') ? 'trend-up' : 'trend-flat')}">${k.trend}</td>
                <td>${statusBadge(k.status)}</td>
                <td><button class="btn btn-xs btn-ghost" data-bid-edit="${k.term}">Bid</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Negative keywords</h3><span class="faint small">Protection active across ${D.PLATFORMS.filter(p => ['blinkit','minutes','amazon'].includes(p.id)).length} platforms</span></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Term</th><th>Scope</th><th>Added</th><th class="num">Blocked clicks · 30D</th><th class="num">Saved spend</th><th></th></tr></thead>
          <tbody>
            ${D.NEGATIVE_KEYWORDS.map(n => `
              <tr>
                <td class="strong mono">${n.term}</td>
                <td class="small muted">${n.scope}</td>
                <td class="small">${n.added}</td>
                <td class="num">${fmt.int(n.blocked_clicks_30d)}</td>
                <td class="num value-up">${fmt.inrC(n.saved_spend)}</td>
                <td><button class="btn btn-xs btn-ghost" data-neg-remove="${n.term}">Remove</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
function bindKeywords() {
  $$('[data-bid-edit]').forEach(el => el.onclick = () => {
    const kw = D.KEYWORDS.find(k => k.term === el.dataset.bidEdit);
    if (kw) M.openBidEditModal(kw);
  });
  $$('[data-neg-remove]').forEach(el => el.onclick = () => {
    const n = D.NEGATIVE_KEYWORDS.find(x => x.term === el.dataset.negRemove);
    if (n) M.openRemoveNegativeModal(n);
  });
}

// ══════════════════════════════════════════════
// 5 · SKUs
// ══════════════════════════════════════════════
function renderSKUs() {
  const f = state.filters.skus;
  let list = D.SKUS.slice();
  if (f.profit === 'profitable') list = list.filter(s => s.roas >= 4);
  else if (f.profit === 'loss')  list = list.filter(s => s.roas < 4);
  const totals = list.reduce((a, s) => { a.spend += s.spend_30d; a.rev += s.revenue_30d; a.units += s.units_30d; return a; }, { spend: 0, rev: 0, units: 0 });
  return `
  ${pageHeader('SKUs & Catalog', `${D.SKUS.length} SKUs · synced from SAP & Unicommerce · COGS-aware`, [
    actBtn('Upload COGS', 'primary', 'upload-cogs'),
    actBtn('Map SKU IDs', 'secondary', 'map-skus')
  ])}

  ${kpiCards([
    { label: 'SKUs Live',       value: String(list.length) },
    { label: 'Units · 30D',     value: fmt.int(totals.units) },
    { label: 'Ad Spend · 30D',  value: fmt.inrC(totals.spend) },
    { label: 'Ad Revenue · 30D',value: fmt.inrC(totals.rev) },
    { label: 'Blended ROAS',    value: totals.spend ? fmt.x(totals.rev / totals.spend) : '—' },
    { label: 'TACOS',           value: totals.rev ? fmt.pct(totals.spend / totals.rev * 100 * 1.2) : '—' }
  ], 6)}

  ${listFilterBar('skus', 'profit', [
    ['all','All'], ['profitable','Profitable (ROAS ≥ 4×)'], ['loss','Under-performers']
  ])}

  <div class="panel">
    <div class="panel-head">
      <h3>SKU performance · margin-aware</h3>
      <div class="panel-head-actions">
        <button class="btn btn-ghost btn-sm" data-act="export-deck">Export</button>
      </div>
    </div>
    <div class="panel-body flush">
      <div class="table-scroll wide">
        <table class="data-table">
          <thead><tr>
            <th>SKU</th><th>Category</th><th class="num">MRP</th><th class="num">Margin %</th>
            <th class="num">Units 30D</th><th class="num">Revenue</th><th class="num">Ad Spend</th>
            <th class="num">ROAS</th><th class="num">ACOS</th><th class="num">TACOS</th>
            <th class="num">NTB %</th><th class="num">OOS DS %</th><th>Live on</th><th></th>
          </tr></thead>
          <tbody>
            ${list.map(s => `
              <tr${s.warning ? ' style="background:rgba(245,166,35,0.04)"' : ''}>
                <td class="strong"><a href="#" class="row-link" data-sku-open="${s.sap}">${s.name}</a><div class="xs muted mono">${s.sap}</div></td>
                <td class="small">${s.category}</td>
                <td class="num">₹${s.mrp}</td>
                <td class="num">${s.margin_pct}%</td>
                <td class="num">${fmt.int(s.units_30d)}</td>
                <td class="num">${fmt.inrC(s.revenue_30d)}</td>
                <td class="num">${fmt.inrC(s.spend_30d)}</td>
                <td class="num ${s.roas >= 4 ? 'value-up' : 'value-down'}">${fmt.x(s.roas)}</td>
                <td class="num">${fmt.pct(s.acos)}</td>
                <td class="num">${fmt.pct(s.tacos)}</td>
                <td class="num">${s.ntb}%</td>
                <td class="num ${s.oos_darkstore_pct > 8 ? 'value-down' : (s.oos_darkstore_pct > 4 ? 'trend-flat' : 'value-up')}">${fmt.pct(s.oos_darkstore_pct)}</td>
                <td>
                  <div style="display:flex;gap:3px;flex-wrap:wrap">
                    ${s.live_on.map(id => `<span class="sw" title="${pName(id)}" style="width:8px;height:8px;border-radius:50%;background:${pAccent(id)};display:inline-block"></span>`).join('')}
                    <span class="xs muted" style="margin-left:4px">${s.live_on.length}</span>
                  </div>
                </td>
                <td><button class="btn btn-xs btn-ghost" data-sku-open="${s.sap}">Open</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
function bindSKUs() {}

// ══════════════════════════════════════════════
// 6 · DARKSTORES (flagship)
// ══════════════════════════════════════════════
function renderDarkstores() {
  return `
  ${pageHeader('Darkstores', 'India-specific · hyperlocal pacing · OOS-active spend leak', [
    actBtn('Configure Auto-Pause', 'primary', 'auto-pause-config'),
    actBtn('Export Leak Report', 'secondary', 'export-leak')
  ])}

  <div class="alert-banner alert-red">
    <span style="font-size:1.4rem">◆</span>
    <div>
      <b>₹18.6 L in OOS-active spend last 30 days across 892 leaking darkstores.</b>
      <span class="faint"> Enable auto-pause on rule RL-01 to eliminate ~78% of this leak.</span>
    </div>
    <button class="btn btn-primary btn-sm" style="margin-left:auto" data-act="enable-autopause">Enable Now</button>
  </div>

  ${kpiCards(D.DARKSTORE_SUMMARY, 6)}

  ${renderPlatformFilter()}

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Leak leaderboard · top 12 leaking darkstores</h3><span class="badge badge-red">₹54k / week</span></div>
      <div class="panel-body tight">
        ${D.DARKSTORES.filter(d => state.platformFilter === 'all' || d.platform === state.platformFilter).map(d => `
          <div class="ds-card ${d.status}">
            <div class="ds-card-row">
              <span class="p-pill"><span class="sw" style="background:${pAccent(d.platform)}"></span>${pName(d.platform)}</span>
              <div style="flex:1">
                <div class="strong">${d.area}, ${d.city}</div>
                <div class="xs muted mono">${d.id} · ${d.pincode}</div>
              </div>
              ${d.status === 'critical' ? '<span class="badge badge-red">Critical</span>' : d.status === 'leak' ? '<span class="badge badge-amber">Leak</span>' : '<span class="badge badge-green">Healthy</span>'}
            </div>
            <div class="ds-card-meta">
              <div><div class="k">SKU coverage</div><div class="v">${d.sku_coverage}</div></div>
              <div><div class="k">OOS SKUs</div><div class="v ${d.oos_skus > 5 ? 'value-down' : ''}">${d.oos_skus}</div></div>
              <div><div class="k">Spend 7D</div><div class="v">${fmt.inrC(d.spend_7d)}</div></div>
              <div><div class="k">Sales 7D</div><div class="v">${fmt.inrC(d.sales_7d)}</div></div>
              <div><div class="k">ROAS</div><div class="v ${d.roas >= 5 ? 'value-up' : (d.roas < 3 ? 'value-down' : '')}">${fmt.x(d.roas)}</div></div>
              <div><div class="k">OOS-Active</div><div class="v ${d.oos_active_spend > 5000 ? 'value-down' : ''}">${fmt.inrC(d.oos_active_spend)}</div></div>
            </div>
            ${d.status !== 'healthy' ? `<div style="margin-top:10px;display:flex;gap:8px">
              <button class="btn btn-xs btn-danger" data-ds-pause="${d.id}">Pause Ads</button>
              <button class="btn btn-xs btn-secondary" data-ds-notify="${d.id}">Notify Supply Chain</button>
              <button class="btn btn-xs btn-ghost" data-ds-open="${d.id}">View SKUs</button>
            </div>` : `<div style="margin-top:10px;display:flex;gap:8px">
              <button class="btn btn-xs btn-ghost" data-ds-open="${d.id}">View details</button>
            </div>`}
          </div>`).join('')}
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Pincode heatmap · OOS-active spend %</h3><span class="faint small">Darker = higher leak</span></div>
      <div class="panel-body">
        <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px">
          ${Array.from({length: 48}).map((_, i) => {
            const leak = Math.random() * 4;
            const pin = `4${(100000 + Math.floor(Math.random()*99999))}`.slice(0,6);
            return `<div class="heat-cell" title="${pin} · ${leak.toFixed(1)}% leak"
              style="background:rgba(124,58,237,${0.15 + leak * 0.2});border:1px solid var(--border-subtle)">
              ${leak.toFixed(1)}%</div>`;
          }).join('')}
        </div>
        <div style="margin-top:var(--space-md);display:flex;justify-content:space-between;font-size:0.76rem;color:var(--text-muted)">
          <span>48 pincodes · sample</span>
          <span>&lt; 1%: healthy · &gt; 2%: leak · &gt; 4%: critical</span>
        </div>
      </div>

      <div class="panel-head" style="border-top:1px solid var(--border-subtle)"><h3>Dayparting × platform · multiplier</h3></div>
      <div class="panel-body tight">
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>IST</th>${D.PLATFORMS.slice(0,6).map(p => `<th class="num">${p.name.split(' ')[0]}</th>`).join('')}</tr></thead>
            <tbody>
              ${D.DAYPART_HEATMAP.map(row => `
                <tr>
                  <td class="strong mono">${row.hour}</td>
                  ${['blinkit','zepto','instamart','bbnow','minutes','amazon'].map(id => {
                    const v = row[id];
                    const intensity = Math.min(1, (v - 0.6) / 0.9);
                    const bg = `rgba(124,58,237,${0.08 + intensity * 0.35})`;
                    return `<td class="num" style="background:${bg};color:${intensity > 0.6 ? '#fff' : 'inherit'}">${v.toFixed(2)}×</td>`;
                  }).join('')}
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  `;
}
function bindDarkstores() {
  $$('[data-ds-pause]').forEach(el => el.onclick = () => {
    const d = D.darkstoreById(el.dataset.dsPause);
    if (d) M.openPauseDSModal(d);
  });
  $$('[data-ds-notify]').forEach(el => el.onclick = () => {
    const d = D.darkstoreById(el.dataset.dsNotify);
    if (d) M.openNotifySupplyModal(d);
  });
}

// ══════════════════════════════════════════════
// 7 · CREATIVES
// ══════════════════════════════════════════════
function renderCreatives() {
  return `
  ${pageHeader('Creatives', `${D.CREATIVES.length} assets live · fatigue & A/B watch`, [
    actBtn('+ Upload Creative', 'primary', 'upload-creative'),
    actBtn('Start A/B Test', 'secondary', 'start-ab')
  ])}

  ${kpiCards([
    { label: 'Creatives live',  value: String(D.CREATIVES.length) },
    { label: 'Fatigued',        value: String(D.CREATIVES.filter(c => c.status === 'fatigued').length), warning: true },
    { label: 'Healthy',         value: String(D.CREATIVES.filter(c => c.status === 'healthy').length), good: true },
    { label: 'Watch',           value: String(D.CREATIVES.filter(c => c.status === 'watch').length) },
    { label: 'Avg CTR delta · 30D', value: '-7.2%', warning: true }
  ], 5)}

  <div class="panel">
    <div class="panel-head"><h3>Creative performance</h3><span class="faint small">CTR decay vs day-one baseline</span></div>
    <div class="panel-body flush">
      <div class="table-scroll wide">
        <table class="data-table">
          <thead><tr>
            <th>Creative</th><th>Type</th><th>Platform</th>
            <th class="num">Days live</th><th class="num">CTR start</th><th class="num">CTR now</th><th class="num">Δ</th>
            <th class="num">Spend (LT)</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            ${D.CREATIVES.map(c => `
              <tr>
                <td class="strong mono"><a href="#" class="row-link" data-cr-open="${c.id}">${c.name}</a><div class="xs muted">${c.id}</div></td>
                <td class="small muted">${c.type}</td>
                <td>${pPill(c.platform)}</td>
                <td class="num">${c.live_days}</td>
                <td class="num">${c.ctr_start}%</td>
                <td class="num">${c.ctr_now}%</td>
                <td class="num ${c.ctr_delta < -10 ? 'value-down' : (c.ctr_delta > 0 ? 'value-up' : 'trend-flat')}">${c.ctr_delta > 0 ? '+' : ''}${c.ctr_delta}%</td>
                <td class="num">${fmt.inrC(c.spend_lt)}</td>
                <td>${statusBadge(c.status)}</td>
                <td>
                  <button class="btn btn-xs btn-secondary" data-cr-open="${c.id}">Open</button>
                  ${c.status === 'fatigued' ? `<button class="btn btn-xs btn-primary" data-cr-swap="${c.id}">Swap</button>` : ''}
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
function bindCreatives() {
  $$('[data-cr-swap]').forEach(el => el.onclick = () => {
    const c = D.creativeById(el.dataset.crSwap);
    if (c) M.openCreativeSwapModal(c);
  });
}

// ══════════════════════════════════════════════
// 8 · SHARE OF VOICE
// ══════════════════════════════════════════════
function renderSoV() {
  return `
  ${pageHeader('Share of Voice', 'Category-level positioning vs competitors', [
    actBtn('Weekly Digest', 'primary', 'weekly-digest'),
    actBtn('Track Competitor', 'secondary', 'track-competitor')
  ])}

  ${kpiCards([
    { label: 'Aurora Blended SoV', value: '16.1%', delta: '+1.8 pp' },
    { label: 'Categories tracked', value: String(D.SOV_CATEGORIES.length) },
    { label: 'Keywords · #1 rank', value: '24' },
    { label: 'Competitors tracked', value: '12' }
  ], 4)}

  <div class="panel">
    <div class="panel-head"><h3>Category share of voice</h3><span class="faint small">${state.dateRange}</span></div>
    <div class="panel-body">
      ${D.SOV_CATEGORIES.map(c => {
        const total = c.aurora + (c.mamaearth || 0) + (c.plum || 0) + (c.minimalist || 0) + (c.dot || 0) + (c.tru_hair || 0) + (c.wow || 0) + (c.bbg || 0) + (c.nivea || 0) + (c.dove || 0) + (c.mcaffeine || 0) + (c.derma_co || 0) + (c.ponds || 0) + (c.lakme || 0) + c.others;
        const seg = (pct, cls, name) => pct ? `<div class="seg ${cls}" style="width:${(pct/total*100).toFixed(1)}%" title="${name}: ${pct}%">${pct}%</div>` : '';
        return `
          <div style="margin-bottom:var(--space-lg)">
            <div style="display:flex;justify-content:space-between;margin-bottom:4px">
              <h4>${c.category}</h4>
              <span class="small ${c.trend.startsWith('-') ? 'trend-down' : 'trend-up'}">${c.trend}</span>
            </div>
            <div class="sov-bar">
              ${seg(c.aurora, 'aurora', 'Aurora Naturals')}
              ${seg(c.mamaearth, 'leader', 'Mamaearth')}
              ${seg(c.plum, 'c1', 'Plum')}
              ${seg(c.minimalist, 'c2', 'Minimalist')}
              ${seg(c.dot, 'c3', 'Dot & Key')}
              ${seg(c.tru_hair, 'c1', 'Tru.Hair')}
              ${seg(c.wow, 'c2', 'WOW Skin Sci')}
              ${seg(c.bbg, 'c3', 'Bombay Shaving')}
              ${seg(c.nivea, 'c1', 'Nivea')}
              ${seg(c.dove, 'c2', 'Dove')}
              ${seg(c.mcaffeine, 'c3', 'mCaffeine')}
              ${seg(c.derma_co, 'c1', 'The Derma Co')}
              ${seg(c.ponds, 'c2', 'Ponds')}
              ${seg(c.lakme, 'c3', 'Lakme')}
              ${seg(c.others, 'others', 'Others')}
            </div>
          </div>`;
      }).join('')}
      <div class="sov-legend">
        <span><span class="sw" style="background:var(--brand)"></span>Aurora</span>
        <span><span class="sw" style="background:#E5006E"></span>Category leader</span>
        <span><span class="sw" style="background:#FF9900"></span>Challenger 1</span>
        <span><span class="sw" style="background:#4A9EFF"></span>Challenger 2</span>
        <span><span class="sw" style="background:#10D882"></span>Challenger 3</span>
        <span><span class="sw" style="background:rgba(255,255,255,0.12)"></span>Others</span>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Keyword share of search · top-traffic terms</h3><span class="faint small">Aurora vs category leader</span></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Keyword</th><th class="num">Aurora SoS</th><th>Leader</th><th class="num">Gap</th><th></th></tr></thead>
          <tbody>
            ${D.SOV_TOP_KEYWORDS.map(k => `
              <tr>
                <td class="strong mono">${k.term}</td>
                <td class="num">${fmt.pct(k.aurora_sov)}</td>
                <td>${k.leader}</td>
                <td class="num ${k.gap < 0 ? 'value-down' : 'value-up'}">${k.gap >= 0 ? '+' : ''}${k.gap.toFixed(1)} pp</td>
                <td><button class="btn btn-xs btn-ghost" data-sov-plan="${k.term}">Plan Bid ↑</button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}
function bindSoV() {
  $$('[data-sov-plan]').forEach(el => el.onclick = () => {
    const k = D.SOV_TOP_KEYWORDS.find(x => x.term === el.dataset.sovPlan);
    if (k) M.openBidPlanModal(k);
  });
}

// ══════════════════════════════════════════════
// 9 · BUDGETS & PACING
// ══════════════════════════════════════════════
function renderBudgets() {
  const totalBudget = D.BUDGETS.reduce((s, b) => s + b.monthly, 0);
  const totalSpent = D.BUDGETS.reduce((s, b) => s + b.spent_mtd, 0);
  return `
  ${pageHeader('Budgets & Pacing', 'Cross-platform pacing · dayparting schedules · alerts', [
    actBtn('+ Create Plan', 'primary', 'create-plan'),
    actBtn('Reallocate Budget', 'secondary', 'reallocate')
  ])}

  ${kpiCards([
    { label: 'Monthly Plan',       value: fmt.inrC(totalBudget) },
    { label: 'Spent MTD',          value: fmt.inrC(totalSpent) },
    { label: 'Days left',          value: '8' },
    { label: 'Projected overage',  value: '₹38.4 L', warning: true },
    { label: 'Platforms at risk',  value: String(D.BUDGETS.filter(b => b.risk === 'over').length), warning: true }
  ], 5)}

  <div class="panel">
    <div class="panel-head"><h3>Platform pacing</h3></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>
            <th>Platform</th><th class="num">Monthly plan</th><th class="num">Spent MTD</th>
            <th class="num">Pacing %</th><th>Projection</th><th>Status</th><th>Actions</th>
          </tr></thead>
          <tbody>
            ${D.BUDGETS.map(b => {
              const pacingClass = b.risk === 'over' ? 'over' : (b.risk === 'under' ? 'warn' : 'good');
              return `
              <tr>
                <td class="strong">${pPill(b.platform)}</td>
                <td class="num">${fmt.inrC(b.monthly)}</td>
                <td class="num">${fmt.inrC(b.spent_mtd)}</td>
                <td class="num" style="min-width:140px">
                  ${b.pacing}%
                  <div class="pacing-bar"><div class="fill ${pacingClass}" style="width:${Math.min(100, b.pacing)}%"></div></div>
                </td>
                <td class="strong">${b.projection}</td>
                <td>${b.risk === 'over' ? '<span class="badge badge-red">Overpacing</span>' : b.risk === 'under' ? '<span class="badge badge-amber">Underpacing</span>' : '<span class="badge badge-green">On track</span>'}</td>
                <td>
                  <button class="btn btn-xs btn-secondary" data-bud-cap="${b.platform}">Adjust cap</button>
                  <button class="btn btn-xs btn-ghost" data-bud-dp="${b.platform}">Schedule</button>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Dayparting · hourly bid multiplier</h3><span class="faint small">IST · weekday average</span></div>
    <div class="panel-body tight">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Window (IST)</th>${D.PLATFORMS.slice(0,6).map(p => `<th class="num">${p.name}</th>`).join('')}</tr></thead>
          <tbody>
            ${D.DAYPART_HEATMAP.map(row => `
              <tr>
                <td class="strong mono">${row.hour}</td>
                ${['blinkit','zepto','instamart','bbnow','minutes','amazon'].map(id => {
                  const v = row[id];
                  const intensity = Math.min(1, (v - 0.6) / 0.9);
                  const bg = `rgba(124,58,237,${0.08 + intensity * 0.35})`;
                  return `<td class="num" style="background:${bg};color:${intensity > 0.6 ? '#fff' : 'inherit'};font-weight:600">${v.toFixed(2)}×</td>`;
                }).join('')}
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div style="margin-top:var(--space-md);font-size:0.78rem;color:var(--text-muted)">
        Peak demand window 18–21 IST. Recommend +30% bid modifier on Blinkit/Zepto evening.
      </div>
    </div>
  </div>
  `;
}
function bindBudgets() {
  $$('[data-bud-cap]').forEach(el => el.onclick = () => M.openAdjustCapModal(el.dataset.budCap));
  $$('[data-bud-dp]').forEach(el => el.onclick = () => M.openDaypartScheduleModal(el.dataset.budDp));
}

// ══════════════════════════════════════════════
// 10 · ATTRIBUTION
// ══════════════════════════════════════════════
function renderAttribution() {
  return `
  ${pageHeader('Attribution & Incrementality', 'Platform-reported vs true-incremental · NTB normalised · holdout tests', [
    actBtn('+ New Holdout Test', 'primary', 'new-holdout'),
    actBtn('Link MMM Model', 'secondary', 'link-mmm')
  ])}

  ${kpiCards(D.ATTRIBUTION_SNAPSHOT, 6)}

  <div class="alert-banner alert-amber">
    <span style="font-size:1.4rem">●</span>
    <div>
      <b>Incrementality gap: 27.8% of platform-attributed revenue is cannibalised organic.</b>
      <span class="faint"> True ROAS 3.1× vs reported 4.3×. Factor into CFO view of margin-after-ad.</span>
    </div>
    <button class="btn btn-primary btn-sm" style="margin-left:auto" data-act="recompute">Recompute</button>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Holdout tests</h3><span class="faint small">Significance at p &lt; 0.05</span></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr>
            <th>Test</th><th>Status</th><th class="num">Days</th>
            <th class="num">Control sales</th><th class="num">Exposed sales</th>
            <th class="num">Lift</th><th class="num">p-value</th><th>Verdict</th>
          </tr></thead>
          <tbody>
            ${D.HOLDOUT_TESTS.map(t => `
              <tr>
                <td class="strong">${t.name}<div class="xs muted mono">${t.id}</div></td>
                <td>${statusBadge(t.status)}</td>
                <td class="num">${t.days}</td>
                <td class="num">${t.control_sales}</td>
                <td class="num">${t.exposed_sales}</td>
                <td class="num value-up">${t.lift}</td>
                <td class="num">${t.p_value}</td>
                <td>${t.verdict === 'Significant' ? '<span class="badge badge-green">Significant</span>' : '<span class="badge badge-amber">Inconclusive</span>'}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>NTB window normalisation</h3><span class="faint small">Apples-to-apples</span></div>
      <div class="panel-body">
        <p class="faint small" style="margin-bottom:var(--space-md)">Platforms report NTB on different windows. We normalise to a 180-day brand-level lookback:</p>
        <div class="info-row"><span class="k">Blinkit · 180d (native)</span><span class="v">38.2% NTB</span></div>
        <div class="info-row"><span class="k">Amazon · 365d → normalised to 180d</span><span class="v">51.2% → 44.8%</span></div>
        <div class="info-row"><span class="k">Zepto · 90d → normalised to 180d</span><span class="v">42.1% → 34.6%</span></div>
        <div class="info-row"><span class="k">Flipkart Minutes · 180d (native)</span><span class="v">45.8%</span></div>
        <div class="info-row"><span class="k">Instamart · 180d (partial)</span><span class="v">31.8%</span></div>
        <div class="info-row"><span class="k">BB Now · 180d (partial)</span><span class="v">28.4%</span></div>
        <div class="info-row"><span class="k"><b>Blended NTB · normalised</b></span><span class="v"><b>38.9%</b></span></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>MMM contribution · quarterly</h3><span class="faint small">Lifesight model v4.2</span></div>
      <div class="panel-body">
        <div class="info-row"><span class="k">Base (always-on)</span><span class="v">62.4%</span></div>
        <div class="info-row"><span class="k">Q-com ads (incremental)</span><span class="v value-up">+14.2%</span></div>
        <div class="info-row"><span class="k">Meta CPAS blend</span><span class="v value-up">+8.6%</span></div>
        <div class="info-row"><span class="k">Google Ads</span><span class="v value-up">+6.1%</span></div>
        <div class="info-row"><span class="k">Amazon Ads (offline uplift)</span><span class="v value-up">+4.8%</span></div>
        <div class="info-row"><span class="k">Price promo</span><span class="v">+2.4%</span></div>
        <div class="info-row"><span class="k">Seasonality + macro</span><span class="v">+1.5%</span></div>
        <div class="divider"></div>
        <div class="info-row"><span class="k"><b>True incremental revenue · 30D</b></span><span class="v"><b>₹4.58 Cr</b></span></div>
      </div>
    </div>
  </div>
  `;
}
function bindAttribution() {}

// ══════════════════════════════════════════════
// 11 · REPORTS
// ══════════════════════════════════════════════
function renderReports() {
  return `
  ${pageHeader('Reports', 'Scheduled deliveries · custom builder · agency shares', [
    actBtn('+ New Report', 'primary', 'new-report'),
    actBtn('Send One-Off', 'secondary', 'send-oneoff')
  ])}

  ${kpiCards([
    { label: 'Scheduled reports', value: String(D.SCHEDULED_REPORTS.length) },
    { label: 'Delivered this week', value: '18' },
    { label: 'Recipients reached', value: '42' },
    { label: 'Avg prep time saved', value: '24 hrs / week', good: true }
  ], 4)}

  <div class="panel">
    <div class="panel-head">
      <h3>Scheduled reports</h3>
      <div class="panel-head-actions">
        <button class="btn btn-${state.filters.reports.cadence === 'all' ? 'secondary' : 'ghost'} btn-sm" data-filter="reports|cadence|all">All</button>
        <button class="btn btn-${state.filters.reports.cadence === 'daily' ? 'secondary' : 'ghost'} btn-sm" data-filter="reports|cadence|daily">Daily</button>
        <button class="btn btn-${state.filters.reports.cadence === 'weekly' ? 'secondary' : 'ghost'} btn-sm" data-filter="reports|cadence|weekly">Weekly</button>
        <button class="btn btn-${state.filters.reports.cadence === 'monthly' ? 'secondary' : 'ghost'} btn-sm" data-filter="reports|cadence|monthly">Monthly</button>
      </div>
    </div>
    <div class="panel-body tight">
      ${(state.filters.reports.cadence === 'all' ? D.SCHEDULED_REPORTS
          : D.SCHEDULED_REPORTS.filter(r => r.cadence.toLowerCase().includes(state.filters.reports.cadence))).map(r => `
        <div class="report-row">
          <div>
            <div class="k">Report</div>
            <div class="strong">${r.name}</div>
            <div class="xs muted mono">${r.id}</div>
          </div>
          <div>
            <div class="k">Cadence</div>
            <div>${r.cadence}</div>
          </div>
          <div>
            <div class="k">Format</div>
            <div>${r.format}</div>
          </div>
          <div>
            <div class="k">Recipients</div>
            <div class="strong">${r.recipients}</div>
          </div>
          <div>
            <div class="k">Last run</div>
            <div class="small">${r.last_run}</div>
          </div>
          <div>${statusBadge(r.status)}</div>
          <div style="display:flex;gap:6px">
            <button class="btn btn-xs btn-secondary" data-rpt-download="${r.id}">Download</button>
            <button class="btn btn-xs btn-ghost" data-rpt-open="${r.id}">Edit</button>
          </div>
        </div>`).join('')}
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Report templates</h3><span class="faint small">Click to launch</span></div>
    <div class="panel-body">
      <div class="profile-grid">
        ${[
          { name: 'CMO Weekly Deck', desc: 'Blended ROAS, TACOS, NTB, SoV · PDF auto-generated.', icon: '◈' },
          { name: 'Growth Daily Pacing', desc: 'Daily spend vs plan, top/bottom SKUs, CPC drift alerts.', icon: '▰' },
          { name: 'SKU Margin After Ad', desc: 'Contribution margin after COGS + platform fees + ad spend.', icon: '▣' },
          { name: 'Darkstore Leak Report', desc: 'OOS-active spend by darkstore · auto-pause recommendations.', icon: '◼' },
          { name: 'Competitor SoV Digest', desc: 'Weekly SoV by category · share gained/lost.', icon: '●' },
          { name: 'Agency BRM Monthly Deck', desc: 'Full monthly business review · shareable with agency.', icon: '▤' }
        ].map(t => `
          <div class="profile-card" style="cursor:pointer" data-rpt-template="${t.name}">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
              <div style="width:36px;height:36px;border-radius:8px;background:var(--brand-mist);border:1px solid var(--border-accent);display:flex;align-items:center;justify-content:center;color:var(--brand-soft);font-size:1.1rem">${t.icon}</div>
              <h4>${t.name}</h4>
            </div>
            <div class="small faint">${t.desc}</div>
          </div>`).join('')}
      </div>
    </div>
  </div>
  `;
}
function bindReports() {
  $$('[data-rpt-download]').forEach(el => el.onclick = () => {
    const r = D.reportById(el.dataset.rptDownload);
    if (r) M.openDownloadReportModal(r);
  });
  $$('[data-rpt-template]').forEach(el => el.onclick = () => {
    window.toast(`Launching template · ${el.dataset.rptTemplate}`);
    setState({ drill: { type: 'report-builder', id: 'new' } });
  });
}

// ══════════════════════════════════════════════
// 12 · ALERTS & RULES
// ══════════════════════════════════════════════
function renderAlerts() {
  return `
  ${pageHeader('Alerts & Rules', 'Automated triggers · Slack/Email · auto-pause rules', [
    actBtn('+ New Rule', 'primary', 'new-rule'),
    actBtn('Test Rule', 'secondary', 'test-rule')
  ])}

  ${kpiCards([
    { label: 'Rules active',       value: String(D.ALERT_RULES.filter(r => r.active).length) },
    { label: 'Alerts fired · 30D', value: String(D.ALERT_RULES.reduce((s, r) => s + r.fired_30d, 0)) },
    { label: 'Auto-paused · 30D',  value: '148 campaigns', good: true },
    { label: 'Est. spend saved',   value: '₹14.2 L', good: true }
  ], 4)}

  <div class="panel">
    <div class="panel-head"><h3>Priority feed · last 24h</h3></div>
    <div class="panel-body tight">
      ${D.ALERTS_PRIORITY.map(a => `
        <div class="alert-card ${a.sev === 'red' ? 'red' : (a.sev === 'amber' ? 'amber' : 'blue')}">
          <div class="alert-card-icon">${a.icon}</div>
          <div class="alert-card-body">
            <h4>${a.title}</h4>
            <p>${a.body}</p>
            <div class="alert-card-meta">
              ${pPill(a.platform)}<span>· ${a.when}</span>
              <button class="btn btn-xs btn-primary" style="margin-left:auto" data-alert-action="${a.title}">${a.action}</button>
              <button class="btn btn-xs btn-ghost" data-alert-snooze="${a.title}">Snooze</button>
            </div>
          </div>
        </div>`).join('')}
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Rules engine</h3><span class="faint small">Fire across all connected platforms</span></div>
    <div class="panel-body tight">
      ${D.ALERT_RULES.map(r => `
        <div class="rule-row">
          <div class="rule-row-head">
            <div><h4>${r.name}</h4><div class="xs muted mono">${r.id}</div></div>
            <div style="display:flex;gap:8px;align-items:center">
              ${r.active ? '<span class="badge badge-green">Active</span>' : '<span class="badge badge-grey">Disabled</span>'}
              <button class="btn btn-xs btn-ghost" data-rl-toggle="${r.id}">${r.active ? 'Disable' : 'Enable'}</button>
              <button class="btn btn-xs btn-ghost" data-rl-open="${r.id}">Edit</button>
            </div>
          </div>
          <div class="rule-row-trigger">when: ${r.trigger}</div>
          <div class="rule-row-meta">
            <span>◈ ${r.action}</span>
            <span>● Scope: ${r.scope}</span>
            <span>▲ Fired 30D: <b style="color:var(--text-primary)">${r.fired_30d}</b></span>
          </div>
        </div>`).join('')}
    </div>
  </div>
  `;
}
function bindAlerts() {
  $$('[data-alert-snooze]').forEach(el => el.onclick = () => {
    const a = D.ALERTS_PRIORITY.find(x => x.title === el.dataset.alertSnooze);
    if (a) M.openSnoozeAlertModal(a);
  });
  $$('[data-rl-toggle]').forEach(el => el.onclick = () => {
    const r = D.ruleById(el.dataset.rlToggle);
    if (r) M.openToggleRuleModal(r);
  });
}

// ══════════════════════════════════════════════
// 13 · INTEGRATIONS
// ══════════════════════════════════════════════
function renderIntegrations() {
  const allItems = D.INTEGRATIONS.flatMap(g => g.items);
  return `
  ${pageHeader('Integrations', 'Data connectors · API · CSV · SFTP', [
    actBtn('+ Add Connector', 'primary', 'add-connector'),
    actBtn('Sync All Now', 'secondary', 'sync-all')
  ])}

  ${kpiCards([
    { label: 'Total connectors',      value: String(allItems.length) },
    { label: 'Healthy',               value: String(allItems.filter(i => i.health === 'green').length), good: true },
    { label: 'Degraded',              value: String(allItems.filter(i => i.health === 'amber').length), warning: true },
    { label: 'Needs attention',       value: String(allItems.filter(i => i.health === 'red').length), warning: true }
  ], 4)}

  ${D.INTEGRATIONS.map(g => `
    <div class="panel">
      <div class="panel-head"><h3>${g.group}</h3><span class="faint small">${g.items.length} connectors</span></div>
      <div class="panel-body tight">
        ${g.items.map(i => `
          <div class="integ-card">
            <div class="integ-dot ${i.health}"></div>
            <div class="integ-name">${i.name}</div>
            <div class="integ-tier">${i.tier}</div>
            <div class="integ-sync">⟳ ${i.last_sync}</div>
            ${statusBadge(i.status)}
            <button class="btn btn-xs btn-ghost" data-int-cfg="${i.name}">Configure</button>
            <button class="btn btn-xs btn-secondary" data-int-sync="${i.name}">Sync</button>
          </div>`).join('')}
      </div>
    </div>`).join('')}
  `;
}
function bindIntegrations() {
  const findInteg = name => D.INTEGRATIONS.flatMap(g => g.items).find(i => i.name === name);
  $$('[data-int-cfg]').forEach(el => el.onclick = () => {
    const i = findInteg(el.dataset.intCfg);
    if (i) M.openConfigureConnectorModal(i);
  });
  $$('[data-int-sync]').forEach(el => el.onclick = () => {
    const i = findInteg(el.dataset.intSync);
    if (i) M.openSyncNowModal(i);
  });
}

// ══════════════════════════════════════════════
// 14 · SETTINGS & TEAM
// ══════════════════════════════════════════════
function renderSettings() {
  return `
  ${pageHeader('Settings & Team', 'Workspace · team · SKU master · billing', [
    actBtn('+ Invite Member', 'primary', 'invite-member'),
    actBtn('Upload SKU Master', 'secondary', 'upload-sku-master')
  ])}

  <div class="grid-2">
    <div class="panel">
      <div class="panel-head"><h3>Workspace</h3></div>
      <div class="panel-body">
        <div class="info-row"><span class="k">Name</span><span class="v">${D.BRAND.name}</span></div>
        <div class="info-row"><span class="k">Category</span><span class="v">${D.BRAND.category}</span></div>
        <div class="info-row"><span class="k">Revenue band</span><span class="v">${D.BRAND.revenue_band}</span></div>
        <div class="info-row"><span class="k">SKUs live</span><span class="v">${D.BRAND.sku_count}</span></div>
        <div class="info-row"><span class="k">Active on</span><span class="v">${D.BRAND.active_on.length} platforms</span></div>
        <div class="info-row"><span class="k">Plan</span><span class="v">QADMaster · Mid Tier · ₹1.8 L/mo</span></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Branding</h3></div>
      <div class="panel-body">
        <div class="info-row"><span class="k">Primary colour</span><span class="v" style="display:flex;align-items:center;gap:8px"><span style="width:16px;height:16px;border-radius:4px;background:#7C3AED;display:inline-block"></span>#7C3AED</span></div>
        <div class="info-row"><span class="k">Brand mark</span><span class="v">${D.BRAND.workspace_logo}</span></div>
        <div class="info-row"><span class="k">Report footer</span><span class="v">Aurora Naturals Pvt Ltd</span></div>
        <div class="info-row"><span class="k">Currency</span><span class="v">INR (₹)</span></div>
        <div class="info-row"><span class="k">Time zone</span><span class="v">Asia/Kolkata (IST)</span></div>
        <div class="info-row"><span class="k">Fiscal year</span><span class="v">Apr – Mar (IN)</span></div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Team & access</h3><span class="faint small">${D.TEAM.length} members · incl. 1 agency workspace</span></div>
    <div class="panel-body flush">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Member</th><th>Role</th><th>Email</th><th>Access</th><th>Last active</th><th></th></tr></thead>
          <tbody>
            ${D.TEAM.map(m => `
              <tr>
                <td style="display:flex;align-items:center;gap:10px">
                  <div style="width:32px;height:32px;border-radius:50%;background:var(--brand-gradient);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:0.74rem">${m.avatar}</div>
                  <span class="strong">${m.name}</span>
                </td>
                <td class="small">${m.role}</td>
                <td class="small muted mono">${m.email}</td>
                <td>${m.access === 'Admin' ? '<span class="badge badge-purple">Admin</span>'
                   : m.access === 'Editor' ? '<span class="badge badge-blue">Editor</span>'
                   : m.access === 'Agency' ? '<span class="badge badge-amber">Agency</span>'
                   : '<span class="badge badge-grey">Viewer</span>'}</td>
                <td class="small">${m.last_active}</td>
                <td>
                  <button class="btn btn-xs btn-ghost" data-tm-perm="${m.email}">Permissions</button>
                  <button class="btn btn-xs btn-ghost" data-tm-remove="${m.email}">Remove</button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-head"><h3>Danger zone</h3></div>
    <div class="panel-body">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-md);background:rgba(255,78,102,0.05);border:1px solid rgba(255,78,102,0.25);border-radius:var(--radius-md);margin-bottom:var(--space-sm)">
        <div><h4>Log out of all sessions</h4><div class="small faint">Force re-authentication for every user in this workspace.</div></div>
        <button class="btn btn-danger" data-act="logout-all">Log Out All</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:var(--space-md);background:rgba(255,78,102,0.05);border:1px solid rgba(255,78,102,0.25);border-radius:var(--radius-md)">
        <div><h4>Delete workspace</h4><div class="small faint">Permanently remove all campaigns, data, and reports. Not reversible.</div></div>
        <button class="btn btn-danger" data-act="delete-workspace">Delete Workspace</button>
      </div>
    </div>
  </div>
  `;
}
function bindSettings() {
  $$('[data-tm-perm]').forEach(el => el.onclick = () => {
    const m = D.TEAM.find(x => x.email === el.dataset.tmPerm);
    if (m) M.openPermissionsModal(m);
  });
  $$('[data-tm-remove]').forEach(el => el.onclick = () => {
    const m = D.TEAM.find(x => x.email === el.dataset.tmRemove);
    if (m) M.openRemoveMemberModal(m);
  });
}

// ─── Shared helpers ─────────────────────────────
function pageHeader(title, crumb, actions = []) {
  return `
    <div class="page-header">
      <div class="page-header-title">
        <h1>${title}</h1>
        <div class="crumb">${crumb}</div>
      </div>
      <div class="page-header-actions">${actions.join('')}</div>
    </div>`;
}
function btn(label, kind, toast) {
  return `<button class="btn btn-${kind}" data-toast="${toast}">${label}</button>`;
}
function actBtn(label, kind, action) {
  return `<button class="btn btn-${kind}" data-act="${action}">${label}</button>`;
}
// Global header action router
const HEADER_ACTIONS = {
  'export-deck':       () => M.openExportDeckModal(),
  'schedule-report':   () => M.openScheduleReportModal(),
  'send-oneoff':       () => M.openSendOneOffModal(),
  'add-platform':      () => setState({ drill: { type: 'connector-catalogue' } }),
  'add-connector':     () => setState({ drill: { type: 'connector-catalogue' } }),
  'sync-all':          () => M.openSyncAllModal(),
  'new-campaign':      () => setState({ drill: { type: 'campaign-wizard' }, wizardStep: 1 }),
  'bulk-bids':         () => M.openBulkBidModal(),
  'add-keyword':       () => M.openAddKeywordModal(),
  'bulk-bid-adjust':   () => M.openBulkBidModal(),
  'import-keywords':   () => M.openImportKeywordsModal(),
  'upload-cogs':       () => M.openCOGSUploadModal(),
  'map-skus':          () => M.openSKUMapModal(),
  'upload-sku-master': () => M.openUploadSKUMasterModal(),
  'auto-pause-config': () => M.openAutoPauseConfigModal(),
  'export-leak':       () => M.openLeakExportModal(),
  'enable-autopause':  () => M.openEnableAutoPauseNowModal(),
  'upload-creative':   () => M.openUploadCreativeModal(),
  'start-ab':          () => M.openABTestModal(),
  'weekly-digest':     () => M.openWeeklyDigestModal(),
  'track-competitor':  () => M.openTrackCompetitorModal(),
  'create-plan':       () => M.openCreateBudgetPlanModal(),
  'reallocate':        () => M.openReallocateBudgetModal(),
  'new-holdout':       () => setState({ drill: { type: 'holdout-builder' } }),
  'link-mmm':          () => M.openLinkMMMModal(),
  'recompute':         () => M.openRecomputeModal(),
  'new-report':        () => setState({ drill: { type: 'report-builder', id: 'new' } }),
  'new-rule':          () => setState({ drill: { type: 'rule-builder', id: 'new' } }),
  'test-rule':         () => window.showModal('Test rule', '<div class="faint small" style="margin-bottom:12px">Pick an existing rule to dry-run against the last 30 days.</div>', 'Run test', () => window.toast('Dry-run complete · no live actions taken')),
  'invite-member':     () => setState({ drill: { type: 'member-invite' } }),
  'logout-all':        () => M.openLogOutAllModal(),
  'delete-workspace':  () => M.openDeleteWorkspaceModal()
};
function listFilterBar(module, key, options) {
  const current = state.filters[module][key] || 'all';
  return `
    <div class="filter-bar">
      <span class="label">${key.charAt(0).toUpperCase() + key.slice(1)}</span>
      <div class="filter-chips">
        ${options.map(([v, label]) => `
          <div class="filter-chip ${current === v ? 'active' : ''}" data-filter="${module}|${key}|${v}">
            ${label}
          </div>`).join('')}
      </div>
    </div>`;
}
function renderPlatformFilter() {
  const chips = [{ id: 'all', name: 'All Platforms', accent: '#A78BFA' }, ...D.PLATFORMS];
  return `
  <div class="filter-bar">
    <span class="label">Platform</span>
    <div class="filter-chips">
      ${chips.map(c => `
        <div class="filter-chip ${state.platformFilter === c.id ? 'active' : ''}" data-plat="${c.id}">
          <span class="dot" style="background:${c.accent}"></span>${c.name}
        </div>`).join('')}
    </div>
  </div>`;
}

// Global filter-chip binding (needs to rebind each render)
document.addEventListener('click', e => {
  const chip = e.target.closest('.filter-chip[data-plat]');
  if (chip) setState({ platformFilter: chip.dataset.plat });
  const back = e.target.closest('[data-drill-back]');
  if (back) setState({ drill: null, wizardStep: 1, module: back.dataset.drillBack });
});

// ─── DRILL ACTION DISPATCHER ────────────────────
function bindDrillActions() {
  // Global data-toast fallback
  $$('[data-toast]').forEach(el => el.onclick = () => window.toast(el.dataset.toast));

  // Campaign-detail actions
  $$('[data-cmp-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.cmpAction;
    const c = state.drill && state.drill.id ? D.campaignById(state.drill.id) : null;
    if (a === 'pause')     window.showModal('Pause campaign?', `<p class="faint">${c ? c.name : ''} will stop serving impressions across all platforms immediately.</p>`, 'Pause', () => window.toast(`${c ? c.name : 'Campaign'} paused`));
    else if (a === 'resume') window.showModal('Resume campaign?', `<p class="faint">${c ? c.name : ''} will resume at the current daily budget.</p>`, 'Resume', () => window.toast(`${c ? c.name : 'Campaign'} resumed`));
    else if (a === 'bid')      M.openBulkBidModal();
    else if (a === 'duplicate')window.showModal('Duplicate campaign?', `<p class="faint">Creates a copy with "-COPY" suffix. Budgets, targeting, keywords all preserved.</p>`, 'Duplicate', () => window.toast('Campaign duplicated'));
    else if (a === 'archive')  window.showModal('Archive campaign?', `<p class="faint">Archived campaigns can be restored within 90 days. All historical data is retained.</p>`, 'Archive', () => { window.toast('Campaign archived'); setState({ drill: null, module: 'campaigns' }); });
    else if (a === 'new-adgroup') window.toast('Ad-group creator · opens next');
    else if (a === 'adgroup-open') window.toast('Ad-group detail · coming next');
    else if (a === 'all-kws')   setState({ drill: null, module: 'keywords' });
  });

  // SKU-detail actions
  $$('[data-sku-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.skuAction;
    if      (a === 'cogs')  M.openCOGSUploadModal();
    else if (a === 'boost') M.openBulkBidModal();
    else if (a === 'pause') window.showModal('Pause all ads for this SKU?', '<p class="faint">Pauses across all active platforms. Organic listings remain live.</p>', 'Pause all', () => window.toast('All ad exposure for this SKU paused'));
  });

  // Darkstore-detail actions
  $$('[data-ds-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.dsAction;
    const d = state.drill && state.drill.id ? D.darkstoreById(state.drill.id) : null;
    if      (a === 'pause')    d && M.openPauseDSModal(d);
    else if (a === 'notify')   d && M.openNotifySupplyModal(d);
    else if (a === 'schedule') window.toast('Darkstore schedule opens next');
  });

  // Creative-detail actions
  $$('[data-cr-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.crAction;
    const c = state.drill && state.drill.id ? D.creativeById(state.drill.id) : null;
    if      (a === 'swap')      c && M.openCreativeSwapModal(c);
    else if (a === 'ab')        M.openABTestModal();
    else if (a === 'duplicate') window.showModal('Duplicate creative?', '<p class="faint">Creates a copy tagged "-v2" in your Creative Library.</p>', 'Duplicate', () => window.toast('Creative duplicated'));
    else if (a === 'archive')   window.showModal('Archive creative?', '<p class="faint">Archived assets can be restored anytime from the library.</p>', 'Archive', () => { window.toast('Creative archived'); setState({ drill: null, module: 'creatives' }); });
    else if (a === 'promote')   window.showModal('Promote variant to live?', '<p class="faint">The current live asset will be rotated out and this variant will take over 100% of impressions.</p>', 'Promote', () => window.toast('Variant promoted to live'));
  });

  // Rule-builder actions
  $$('[data-rb-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.rbAction;
    if      (a === 'test') window.showModal('Rule test · dry run', `<p class="faint small">Simulating against last 30 days. No live actions taken.</p>
      <div class="info-row"><span class="k">Would have fired</span><span class="v">28 times</span></div>
      <div class="info-row"><span class="k">Campaigns affected</span><span class="v">14</span></div>
      <div class="info-row"><span class="k">Estimated spend saved</span><span class="v good">₹1.82 L</span></div>`, 'Close', null);
    else if (a === 'save') { window.toast('Rule saved · armed on live data'); setState({ drill: null, module: 'alerts' }); }
  });

  // Report-builder actions
  $$('[data-rpt-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.rptAction;
    if      (a === 'preview') window.toast('Preview opening in new tab…');
    else if (a === 'save')    { window.toast('Report saved · first send scheduled'); setState({ drill: null, module: 'reports' }); }
  });
  $$('.rpt-block').forEach(el => el.onclick = () => {
    el.classList.toggle('on');
    const toggle = el.querySelector('.rpt-block-toggle');
    if (toggle) toggle.textContent = el.classList.contains('on') ? '✓' : '+';
  });

  // Campaign wizard
  $$('[data-wiz-step]').forEach(el => el.onclick = () => setState({ wizardStep: Number(el.dataset.wizStep) }));
  $$('[data-wiz-action]').forEach(el => el.onclick = () => {
    if (el.dataset.wizAction === 'launch') { window.toast('Campaign queued · live in T+12m'); setState({ drill: null, module: 'campaigns', wizardStep: 1 }); }
  });

  // Holdout builder
  $$('[data-ho-action]').forEach(el => el.onclick = () => {
    const a = el.dataset.hoAction;
    if      (a === 'preview') window.toast('Power calc refreshed');
    else if (a === 'launch')  { window.toast('Holdout test launched · first result T+14d'); setState({ drill: null, module: 'attribution' }); }
  });

  // Connector catalogue
  $$('[data-cat-connect]').forEach(el => el.onclick = () => {
    const c = D.CONNECTOR_CATALOGUE.find(x => x.id === el.dataset.catConnect);
    if (!c) return;
    window.showModal(
      `Connect · ${c.name}`,
      `<div class="faint small" style="margin-bottom:12px">You will be redirected to the provider's OAuth flow.</div>
       <div class="info-row"><span class="k">Category</span><span class="v">${c.category}</span></div>
       <div class="info-row"><span class="k">Region</span><span class="v">${c.region}</span></div>
       <div class="info-row"><span class="k">Data pulled</span><span class="v">Campaigns · Spend · Conversions</span></div>
       <div class="info-row"><span class="k">Sync cadence</span><span class="v">Hourly (default)</span></div>`,
      'Continue to OAuth →',
      () => window.toast(`${c.name} · OAuth completed · first sync in T+2m`)
    );
  });
  $$('[data-cat-action]').forEach(el => el.onclick = () => {
    if      (el.dataset.catAction === 'request-submit') window.toast('Connector request sent to Integrations team');
    else if (el.dataset.catAction === 'request')       window.toast('Request form below ↓');
  });

  // Invite member
  $$('[data-inv-action]').forEach(el => el.onclick = () => {
    if (el.dataset.invAction === 'send') { window.toast('Invite sent · magic link valid for 7 days'); setState({ drill: null, module: 'settings' }); }
  });
}

// ─── BOOT ───────────────────────────────────────
const urlParams = new URLSearchParams(location.search);
if (urlParams.get('auth') === '1') state.authed = true;
if (urlParams.get('module')) state.module = urlParams.get('module');
if (urlParams.get('drill')) {
  state.drill = { type: urlParams.get('drill'), id: urlParams.get('drillId') || null };
}
render();
