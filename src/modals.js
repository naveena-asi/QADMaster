/* ============================================================
   QADMaster — Modal factories
   Each function opens a real modal with form / confirm content.
   ============================================================ */
import * as D from './data.js';

const inr  = n => '₹' + n.toLocaleString('en-IN');
const inrC = n => (n >= 10000000 ? `₹${(n/10000000).toFixed(2)} Cr`
              : n >= 100000 ? `₹${(n/100000).toFixed(2)} L`
              : n >= 1000 ? `₹${(n/1000).toFixed(1)}k` : `₹${n}`);

// ─── Helpers to build form HTML ─────────────────
const labelRow = (label, input) => `
  <div class="form-group">
    <label class="form-label">${label}</label>
    ${input}
  </div>`;
const input = (id, ph = '', val = '') => `<input class="form-input" id="${id}" placeholder="${ph}" value="${val}" />`;
const select = (id, opts, selected) => `
  <select class="form-select" id="${id}">
    ${opts.map(o => {
      const [v, label] = Array.isArray(o) ? o : [o, o];
      return `<option value="${v}" ${v === selected ? 'selected' : ''}>${label}</option>`;
    }).join('')}
  </select>`;
const textarea = (id, ph = '', val = '') => `<textarea class="form-input" id="${id}" placeholder="${ph}">${val}</textarea>`;
const checkRow = (id, label, checked = false) => `
  <label class="check-row">
    <input type="checkbox" id="${id}" ${checked ? 'checked' : ''} />
    <span>${label}</span>
  </label>`;
const optionCard = (id, title, sub, selected = false) => `
  <label class="option-card ${selected ? 'selected' : ''}">
    <input type="radio" name="opt-group" value="${id}" ${selected ? 'checked' : ''} />
    <div class="option-card-body">
      <div class="option-card-title">${title}</div>
      <div class="option-card-sub">${sub}</div>
    </div>
  </label>`;

// Confirm / form read helpers
const readInput = id => { const el = document.getElementById(id); return el ? el.value : ''; };
const readChecked = name => [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(e => e.value);

// ════════════════════════════════════════════════
// EXPORTS / REPORTS
// ════════════════════════════════════════════════
export function openExportDeckModal() {
  window.showModal(
    'Export · Weekly Deck',
    `
    <div class="faint small" style="margin-bottom:12px">Choose a delivery format. File will generate in ~30 seconds and download automatically.</div>
    <div class="option-grid">
      ${D.EXPORT_FORMATS.map((f, i) => `
        <label class="option-card ${i === 0 ? 'selected' : ''}">
          <input type="radio" name="opt-group" value="${f.id}" ${i === 0 ? 'checked' : ''} />
          <div class="option-card-icon">${f.icon}</div>
          <div class="option-card-body">
            <div class="option-card-title">${f.label}</div>
            <div class="option-card-sub">${f.desc}</div>
          </div>
        </label>`).join('')}
    </div>
    <div class="divider"></div>
    ${labelRow('Include sections',
      `<div class="check-group" style="flex-direction:column;gap:6px">
        ${['KPI strip','Platform performance','Top/bottom SKUs','Keyword movers','Darkstore leak','SoV vs competitors','NTB split','Budget pacing'].map((s, i) =>
          checkRow(`sec-${i}`, s, i < 6)).join('')}
      </div>`
    )}
    ${labelRow('Recipients (comma-separated)', input('export-recipients', 'cmo@aurora.in, growth@aurora.in', 'neha@aurora.in, ananya@aurora.in'))}
    `,
    'Generate & Download',
    () => {
      const fmt = readChecked('opt-group')[0] || 'pdf';
      const recips = readInput('export-recipients').split(',').length;
      window.toast(`Deck queued · ${fmt.toUpperCase()} · ${recips} recipient${recips === 1 ? '' : 's'} · ETA 30s`);
    }
  );
}

export function openScheduleReportModal() {
  window.showModal(
    'Schedule a report',
    `
    ${labelRow('Report name', input('rpt-name', 'e.g. CMO Weekly Deck'))}
    ${labelRow('Type', select('rpt-type', [
      ['cmo-weekly','CMO Weekly · blended'],
      ['growth-daily','Growth Daily Pacing'],
      ['sku-margin','SKU Margin After Ad'],
      ['darkstore-leak','Darkstore Leak'],
      ['sov-digest','Competitor SoV Digest'],
      ['agency-brm','Agency BRM Monthly']
    ], 'cmo-weekly'))}
    <div class="form-row">
      ${labelRow('Cadence', select('rpt-cadence', ['Daily','Weekly · Mon','Weekly · Fri','Monthly · 1st','Quarterly'], 'Weekly · Mon'))}
      ${labelRow('Time (IST)', input('rpt-time', 'HH:MM', '08:00'))}
    </div>
    <div class="form-row">
      ${labelRow('Format', select('rpt-fmt', ['PDF','XLSX','PDF + XLSX','PPTX'], 'PDF + XLSX'))}
      ${labelRow('Time zone', select('rpt-tz', ['Asia/Kolkata (IST)','UTC','America/New_York'], 'Asia/Kolkata (IST)'))}
    </div>
    ${labelRow('Recipients', textarea('rpt-recips', 'one email per line', 'neha@aurora.in\nananya@aurora.in'))}
    ${checkRow('rpt-agency', 'Share with GroupM Nexus agency workspace', true)}
    `,
    'Schedule',
    () => {
      const name = readInput('rpt-name') || 'Untitled report';
      const cad = readInput('rpt-cadence');
      window.toast(`Scheduled “${name}” · ${cad}`);
    }
  );
}

export function openSendOneOffModal() {
  window.showModal(
    'Send one-off report',
    `
    ${labelRow('Pick a report', select('rpt-pick', D.SCHEDULED_REPORTS.map(r => [r.id, r.name]), D.SCHEDULED_REPORTS[0].id))}
    ${labelRow('Date range', select('rpt-range', D.DATE_RANGES, 'Last 7 Days'))}
    ${labelRow('Recipients', input('rpt-recips', 'comma-separated emails', 'cmo@aurora.in'))}
    ${labelRow('Note (optional)', textarea('rpt-note', 'Added context for this send'))}
    `,
    'Send now',
    () => {
      const name = (D.SCHEDULED_REPORTS.find(r => r.id === readInput('rpt-pick')) || {}).name || 'Report';
      window.toast(`Sent “${name}” · delivery confirmed`);
    }
  );
}

export function openDownloadReportModal(report) {
  window.showModal(
    `Download · ${report.name}`,
    `
    <div class="faint small" style="margin-bottom:12px">Last run: <b>${report.last_run}</b> · Recipients: <b>${report.recipients}</b> · Format: <b>${report.format}</b></div>
    <div class="option-grid">
      ${D.EXPORT_FORMATS.slice(0,4).map((f, i) => `
        <label class="option-card ${i === 0 ? 'selected' : ''}">
          <input type="radio" name="opt-group" value="${f.id}" ${i === 0 ? 'checked' : ''} />
          <div class="option-card-icon">${f.icon}</div>
          <div class="option-card-body">
            <div class="option-card-title">${f.label}</div>
            <div class="option-card-sub">${f.desc}</div>
          </div>
        </label>`).join('')}
    </div>
    `,
    'Download',
    () => window.toast(`Downloading ${report.name}`)
  );
}

// ════════════════════════════════════════════════
// KEYWORDS & BIDS
// ════════════════════════════════════════════════
export function openBidEditModal(kw) {
  window.showModal(
    `Adjust bid · ${kw.term}`,
    `
    <div class="faint small" style="margin-bottom:12px">Platform: <b>${D.platformName(kw.platform)}</b> · Match: <b>${kw.match}</b></div>
    <div class="info-row"><span class="k">Current max bid</span><span class="v mono">₹${kw.bid}</span></div>
    <div class="info-row"><span class="k">Winning CPC (p50)</span><span class="v mono">₹${kw.cpc}</span></div>
    <div class="info-row"><span class="k">Page-1 threshold (est.)</span><span class="v mono">₹${Math.round(kw.cpc * 1.15)}</span></div>
    <div class="info-row"><span class="k">7D impressions</span><span class="v">${kw.imps.toLocaleString('en-IN')}</span></div>
    <div class="info-row"><span class="k">Share-of-search</span><span class="v">${kw.sov}%</span></div>
    <div class="divider"></div>
    ${labelRow('New max bid (₹)', input('bid-new', '', String(Math.max(kw.bid, Math.round(kw.cpc * 1.15)))))}
    ${labelRow('Dayparting', select('bid-dp', ['No modifier','+30% evening 18–22','+50% weekend','Custom schedule'], 'No modifier'))}
    ${checkRow('bid-neg', 'Add irrelevant queries to negative list automatically', true)}
    `,
    'Apply bid',
    () => {
      const v = readInput('bid-new');
      window.toast(`Bid for “${kw.term}” set to ₹${v} · sync in T+30s`);
    }
  );
}

export function openAddKeywordModal() {
  window.showModal(
    'Add keyword',
    `
    ${labelRow('Keyword term', input('kw-term', 'e.g. vitamin c serum'))}
    <div class="form-row">
      ${labelRow('Platform', select('kw-plat', D.PLATFORMS.map(p => [p.id, p.name]), 'blinkit'))}
      ${labelRow('Match type', select('kw-match', ['exact','phrase','broad'], 'exact'))}
    </div>
    <div class="form-row">
      ${labelRow('Max bid (₹)', input('kw-bid', '', '18'))}
      ${labelRow('Campaign', select('kw-cmp', D.CAMPAIGNS.map(c => [c.id, c.name]), D.CAMPAIGNS[0].id))}
    </div>
    ${checkRow('kw-track-sov', 'Track share-of-search for this term', true)}
    ${checkRow('kw-alert-cpc', 'Alert me if winning CPC exceeds bid by 30%', true)}
    `,
    'Add keyword',
    () => window.toast(`“${readInput('kw-term')}” added · live in T+12m`)
  );
}

export function openBulkBidModal() {
  window.showModal(
    'Bulk bid adjust',
    `
    <div class="faint small" style="margin-bottom:12px">Apply rule to all keywords matching the filter. Live preview shows estimated impact.</div>
    ${labelRow('Filter', select('blk-filter', [
      ['losing','Losing keywords (drift > 30%)'],
      ['page2','Keywords losing page-1'],
      ['branded','Branded keywords (protect rank)'],
      ['all','All keywords · current filters']
    ], 'losing'))}
    ${labelRow('Adjustment', select('blk-action', [
      ['+15','Increase bid by 15%'],
      ['+25','Increase bid by 25%'],
      ['+to-p1','Raise to page-1 threshold'],
      ['-10','Decrease bid by 10%'],
      ['set','Set to fixed value']
    ], '+to-p1'))}
    ${labelRow('Daily budget cap (₹)', input('blk-cap', '', '50000'))}
    <div class="alert-banner alert-purple" style="margin-top:12px">
      <span>◬</span>
      <div class="small"><b>Preview:</b> 18 keywords affected · est. spend +₹24,800/week · est. SoS +6.8pp.</div>
    </div>
    `,
    'Apply to 18 keywords',
    () => window.toast('Bulk bid adjust applied · 18 keywords · sync T+60s')
  );
}

export function openImportKeywordsModal() {
  window.showModal(
    'Import keywords from CSV',
    `
    <div class="dropzone">
      <div class="dropzone-icon">▤</div>
      <div class="dropzone-title">Drop CSV here or click to browse</div>
      <div class="dropzone-sub">Required columns: term, platform, match, bid · max 5,000 rows</div>
    </div>
    <div class="divider"></div>
    ${labelRow('Target campaign', select('imp-cmp', [['new','+ Create new campaign'], ...D.CAMPAIGNS.map(c => [c.id, c.name])], 'new'))}
    ${checkRow('imp-dedupe', 'De-duplicate against existing keywords', true)}
    ${checkRow('imp-validate', 'Validate bids against platform minimums', true)}
    `,
    'Import',
    () => window.toast('CSV validated · 142 keywords ready · committing in T+30s')
  );
}

export function openRemoveNegativeModal(neg) {
  window.showModal(
    `Remove “${neg.term}” from negatives?`,
    `
    <p class="faint">This will re-allow impressions for queries containing “<b>${neg.term}</b>”.</p>
    <div class="info-row"><span class="k">Scope</span><span class="v">${neg.scope}</span></div>
    <div class="info-row"><span class="k">Added</span><span class="v">${neg.added}</span></div>
    <div class="info-row"><span class="k">Blocked clicks · 30D</span><span class="v">${neg.blocked_clicks_30d.toLocaleString('en-IN')}</span></div>
    <div class="info-row"><span class="k">Spend saved</span><span class="v">${inrC(neg.saved_spend)}</span></div>
    <div class="alert-banner alert-amber" style="margin-top:12px">
      <span>●</span>
      <div class="small">Removing this negative will likely increase irrelevant impressions and reduce CVR. You can always re-add it.</div>
    </div>
    `,
    'Remove negative',
    () => window.toast(`Negative “${neg.term}” removed`)
  );
}

// ════════════════════════════════════════════════
// SKU / COGS / MAPPING
// ════════════════════════════════════════════════
export function openCOGSUploadModal() {
  window.showModal(
    'Upload COGS · bulk',
    `
    <div class="dropzone">
      <div class="dropzone-icon">▣</div>
      <div class="dropzone-title">Drop XLSX here or click to browse</div>
      <div class="dropzone-sub">Columns: sap_code, cogs, platform_fee_pct, effective_date</div>
    </div>
    <div class="small faint" style="margin-top:12px">
      <b>Tip:</b> Or sync directly from SAP / NetSuite via the Integrations module. COGS will refresh daily at 05:00 IST.
    </div>
    ${labelRow('Effective date', input('cogs-date', '', '2026-04-01'))}
    ${checkRow('cogs-overwrite', 'Overwrite existing COGS values', false)}
    `,
    'Upload & validate',
    () => window.toast('COGS sheet received · 148 SKUs · validating')
  );
}

export function openSKUMapModal() {
  window.showModal(
    'Map SKU IDs across platforms',
    `
    <div class="faint small" style="margin-bottom:12px">Each platform uses its own internal ID. Map them to your SAP master to unify reporting.</div>
    <div class="data-table-wrapper" style="margin-bottom:0">
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>SAP</th><th>Name</th><th>Blinkit ID</th><th>Zepto ID</th><th>Instamart ID</th><th>BB ID</th></tr></thead>
          <tbody>
            ${D.SKUS.slice(0, 6).map(s => `
              <tr>
                <td class="strong mono">${s.sap}</td>
                <td class="small">${s.name}</td>
                <td class="mono xs">BLK-${s.sap.slice(-5)}</td>
                <td class="mono xs">zp_${s.sap.slice(-5).toLowerCase()}</td>
                <td class="mono xs">IM${s.sap.slice(-4)}</td>
                <td class="mono xs">bb_${s.sap.slice(-4).toLowerCase()}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
    <div class="small faint" style="margin-top:8px">Showing 6 of ${D.SKUS.length} · download full mapping as XLSX for editing.</div>
    `,
    'Download mapping XLSX',
    () => window.toast('Mapping template · 148 SKUs · download started')
  );
}

export function openUploadSKUMasterModal() {
  window.showModal(
    'Upload SKU master',
    `
    <div class="dropzone">
      <div class="dropzone-icon">▦</div>
      <div class="dropzone-title">Drop XLSX here or click to browse</div>
      <div class="dropzone-sub">Columns: sap, name, category, mrp, cogs, uom, barcode · max 50,000 SKUs</div>
    </div>
    ${checkRow('skum-diff', 'Show me a diff before applying', true)}
    ${checkRow('skum-nuke', 'Replace entire SKU master (dangerous)', false)}
    `,
    'Upload',
    () => window.toast('SKU master queued · diff ready in T+45s')
  );
}

// ════════════════════════════════════════════════
// DARKSTORES / OOS
// ════════════════════════════════════════════════
export function openAutoPauseConfigModal() {
  window.showModal(
    'Configure darkstore auto-pause',
    `
    <div class="faint small" style="margin-bottom:12px">Automatically pause ad-serving in any darkstore where a SKU is out-of-stock for longer than the threshold you set.</div>
    <div class="form-row">
      ${labelRow('OOS threshold', select('ap-threshold', ['> 12h','> 24h','> 48h','> 72h'], '> 24h'))}
      ${labelRow('Minimum spend', select('ap-min', ['Any','> ₹500','> ₹1,000','> ₹5,000'], '> ₹1,000'))}
    </div>
    ${labelRow('Scope', select('ap-scope', [
      ['all','All platforms'],
      ['blinkit','Blinkit only'],
      ['zepto','Zepto only'],
      ['leaking','Only leaking darkstores (892 stores)']
    ], 'all'))}
    ${checkRow('ap-notify', 'Post to Slack #qcom-ops', true)}
    ${checkRow('ap-ticket', 'Open a supply-chain ticket in parallel', true)}
    ${checkRow('ap-resume', 'Auto-resume when inventory > 14 days cover', true)}
    <div class="alert-banner alert-purple" style="margin-top:12px">
      <span>◬</span>
      <div class="small"><b>Estimated impact:</b> blocks ~₹14.2L/month of OOS-active spend leak.</div>
    </div>
    `,
    'Enable auto-pause',
    () => window.toast('Auto-pause enabled · 892 eligible darkstores · monitoring live')
  );
}

export function openLeakExportModal() {
  window.showModal(
    'Export darkstore leak report',
    `
    ${labelRow('Scope', select('leak-scope', ['All platforms','Blinkit','Zepto','Instamart','BB Now','Flipkart Minutes','Amazon Now'], 'All platforms'))}
    ${labelRow('Date range', select('leak-range', D.DATE_RANGES, 'Last 30 Days'))}
    ${labelRow('Severity', select('leak-sev', ['All','Leak (>₹1k)','Critical (>₹10k)'], 'All'))}
    ${labelRow('Format', select('leak-fmt', ['PDF','XLSX','CSV'], 'PDF'))}
    ${checkRow('leak-ticket', 'Open supply-chain tickets for critical stores', false)}
    `,
    'Generate export',
    () => window.toast('Leak report · PDF · 231 critical stores · generating')
  );
}

export function openEnableAutoPauseNowModal() {
  window.showModal(
    'Enable OOS auto-pause globally?',
    `
    <div class="alert-banner alert-amber"><span>●</span><div><b>This will pause ad-serving on 892 leaking darkstores.</b></div></div>
    <div class="info-row"><span class="k">Expected spend blocked</span><span class="v good">~₹14.2 L / month</span></div>
    <div class="info-row"><span class="k">Critical stores</span><span class="v">231</span></div>
    <div class="info-row"><span class="k">Stores to pause</span><span class="v">892</span></div>
    <div class="info-row"><span class="k">Auto-resume threshold</span><span class="v">&gt; 14 days cover</span></div>
    <div class="info-row"><span class="k">Slack notification</span><span class="v">#qcom-ops</span></div>
    <div class="info-row"><span class="k">Audit log</span><span class="v">Recorded</span></div>
    `,
    'Enable now',
    () => window.toast('Global auto-pause ON · 892 stores · ticket sent to supply chain')
  );
}

export function openNotifySupplyModal(ds) {
  window.showModal(
    `Notify supply chain · ${ds.area}`,
    `
    ${labelRow('Severity', select('sc-sev', ['Urgent','High','Normal'], ds.status === 'critical' ? 'Urgent' : 'High'))}
    ${labelRow('Assign to', select('sc-assign', [
      ['supply-lead','Supply Chain Lead (Rahul V.)'],
      ['regional-ops','Regional Ops (North)'],
      ['darkstore-partner','Darkstore partner'],
      ['self','Self-assign']
    ], 'supply-lead'))}
    ${labelRow('Message', textarea('sc-msg', '', `${ds.oos_skus} SKUs OOS at ${ds.id}. Ad spend leak ${inrC(ds.oos_active_spend)} in last 7D. Requesting replenishment.`))}
    ${checkRow('sc-pause', 'Also pause ad-serving for this darkstore', true)}
    ${checkRow('sc-slack', 'Post to Slack #supply-chain', true)}
    `,
    'Create ticket',
    () => window.toast(`Ticket SC-${ds.id.slice(-3)}-${Date.now().toString().slice(-3)} opened · Rahul V. notified`)
  );
}

export function openPauseDSModal(ds) {
  window.showModal(
    `Pause ads at ${ds.area}?`,
    `
    <div class="info-row"><span class="k">Darkstore</span><span class="v mono">${ds.id}</span></div>
    <div class="info-row"><span class="k">OOS SKUs</span><span class="v">${ds.oos_skus}</span></div>
    <div class="info-row"><span class="k">OOS-active spend · 7D</span><span class="v" style="color:var(--status-red)">${inrC(ds.oos_active_spend)}</span></div>
    <div class="info-row"><span class="k">ROAS (current)</span><span class="v">${ds.roas.toFixed(2)}×</span></div>
    <div class="divider"></div>
    ${labelRow('Resume when', select('pause-resume', ['Inventory > 7 days cover','Inventory > 14 days cover','Manual resume only'], 'Inventory > 14 days cover'))}
    ${checkRow('pause-notify', 'Notify me when resumed', true)}
    `,
    'Pause now',
    () => window.toast(`${ds.id} paused · auto-resume armed`)
  );
}

// ════════════════════════════════════════════════
// CREATIVES
// ════════════════════════════════════════════════
export function openCreativeSwapModal(c) {
  window.showModal(
    `Swap creative · ${c.id}`,
    `
    <div class="faint small" style="margin-bottom:12px">Replace the current asset with a new one. The old asset will be archived and can be restored anytime.</div>
    <div class="info-row"><span class="k">Currently live</span><span class="v mono">${c.name}</span></div>
    <div class="info-row"><span class="k">CTR · now</span><span class="v" style="color:var(--status-red)">${c.ctr_now}% (${c.ctr_delta}%)</span></div>
    <div class="info-row"><span class="k">Spend · lifetime</span><span class="v">${inrC(c.spend_lt)}</span></div>
    <div class="divider"></div>
    <div class="dropzone">
      <div class="dropzone-icon">▲</div>
      <div class="dropzone-title">Upload replacement creative</div>
      <div class="dropzone-sub">JPG / PNG · 1080×1080 (banner) or 1080×1920 (story) · max 5MB</div>
    </div>
    ${checkRow('swap-ab', 'Run as 50/50 A/B for 7 days before full cutover', true)}
    `,
    'Swap creative',
    () => window.toast(`Creative ${c.id} replaced · A/B live`)
  );
}

export function openUploadCreativeModal() {
  window.showModal(
    'Upload creative',
    `
    <div class="dropzone">
      <div class="dropzone-icon">▲</div>
      <div class="dropzone-title">Drop asset(s) here or click to browse</div>
      <div class="dropzone-sub">JPG / PNG / MP4 · up to 10 files · max 5MB each</div>
    </div>
    <div class="form-row">
      ${labelRow('Type', select('cr-type', ['Sponsored Product','Sponsored Brand','Homepage Banner','Category Banner','Video · In-app','Smart Nudge'], 'Homepage Banner'))}
      ${labelRow('Platform', select('cr-plat', [['multi','Multi-platform'], ...D.PLATFORMS.map(p => [p.id, p.name])], 'multi'))}
    </div>
    ${labelRow('Tags', input('cr-tags', 'launch, face-care, hero…'))}
    ${checkRow('cr-autoqa', 'Auto-QA for platform spec (size, text-in-image %, safe-zone)', true)}
    `,
    'Upload',
    () => window.toast('Creative(s) uploaded · QA running')
  );
}

export function openABTestModal() {
  window.showModal(
    'Start creative A/B test',
    `
    <div class="form-row">
      ${labelRow('Control asset', select('ab-a', D.CREATIVES.map(c => [c.id, c.name]), 'CR-222'))}
      ${labelRow('Variant asset', select('ab-b', D.CREATIVES.map(c => [c.id, c.name]), 'CR-311'))}
    </div>
    <div class="form-row">
      ${labelRow('Split', select('ab-split', ['50/50','70/30','80/20 (gradual)'], '50/50'))}
      ${labelRow('Duration', select('ab-dur', ['3 days','7 days','14 days','Until significant'], '7 days'))}
    </div>
    ${labelRow('Primary metric', select('ab-metric', ['CTR','CVR','ROAS','NTB rate'], 'CTR'))}
    ${checkRow('ab-stop', 'Auto-stop if variant loses by >15% after 3d (min 10k imps)', true)}
    `,
    'Start test',
    () => window.toast('A/B test live · first result T+72h')
  );
}

export function openPreviewCreativeModal(c) {
  window.showModal(
    `Preview · ${c.id}`,
    `
    <div class="creative-preview" style="background:linear-gradient(135deg, ${D.platformAccent(c.platform)}15, var(--bg-secondary));border:1px solid var(--border-medium);border-radius:10px;aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--text-secondary);margin-bottom:12px">
      <div style="font-size:2.4rem">▲</div>
      <div class="mono xs">${c.name}</div>
      <div class="small faint">${c.type} · ${D.platformName(c.platform)}</div>
    </div>
    <div class="info-row"><span class="k">Days live</span><span class="v">${c.live_days}</span></div>
    <div class="info-row"><span class="k">CTR start</span><span class="v">${c.ctr_start}%</span></div>
    <div class="info-row"><span class="k">CTR now</span><span class="v">${c.ctr_now}%</span></div>
    <div class="info-row"><span class="k">Δ</span><span class="v" style="color:${c.ctr_delta < 0 ? 'var(--status-red)' : 'var(--status-green)'}">${c.ctr_delta > 0 ? '+' : ''}${c.ctr_delta}%</span></div>
    <div class="info-row"><span class="k">Lifetime spend</span><span class="v">${inrC(c.spend_lt)}</span></div>
    `,
    'Open detail →',
    () => window.setState({ drill: { type: 'creative-detail', id: c.id } })
  );
}

// ════════════════════════════════════════════════
// SoV / COMPETITOR
// ════════════════════════════════════════════════
export function openWeeklyDigestModal() {
  window.showModal(
    'Competitor SoV — weekly digest',
    `
    ${labelRow('Cadence', select('dig-cad', ['Every Monday 08:00 IST','Every Friday 17:00 IST','Bi-weekly Monday'], 'Every Friday 17:00 IST'))}
    ${labelRow('Categories', select('dig-cats', ['All tracked categories','Face Care only','Hair Care only','Custom…'], 'All tracked categories'))}
    ${labelRow('Recipients', textarea('dig-recips', '', 'ananya@aurora.in\nneha@aurora.in\nrohan@aurora.in'))}
    ${checkRow('dig-slack', 'Also post to Slack #brand-intel', true)}
    `,
    'Schedule digest',
    () => window.toast('Weekly SoV digest scheduled · next send Fri 17:00 IST')
  );
}

export function openTrackCompetitorModal() {
  window.showModal(
    'Track a competitor',
    `
    ${labelRow('Brand name', input('comp-name', 'e.g. Foxtale'))}
    ${labelRow('Website', input('comp-site', 'https://…'))}
    ${labelRow('Category', select('comp-cat', D.SOV_CATEGORIES.map(c => c.category), 'Face Care'))}
    ${labelRow('Platforms to monitor', `
      <div class="check-group" style="gap:8px">
        ${D.PLATFORMS.map((p, i) => checkRow(`comp-p-${p.id}`, p.name, i < 3)).join('')}
      </div>`)}
    ${checkRow('comp-alerts', 'Alert me if they outrank Aurora on any tracked keyword', true)}
    `,
    'Track',
    () => window.toast(`Tracking “${readInput('comp-name') || 'new competitor'}” · live in T+2h`)
  );
}

export function openBidPlanModal(term) {
  window.showModal(
    `Bid plan · ${term.term}`,
    `
    <div class="faint small" style="margin-bottom:12px">Suggested plan to close the gap vs <b>${term.leader}</b> (currently ${term.gap.toFixed(1)}pp behind).</div>
    <div class="info-row"><span class="k">Current SoS</span><span class="v">${term.aurora_sov.toFixed(1)}%</span></div>
    <div class="info-row"><span class="k">Target SoS</span><span class="v good">${(term.aurora_sov + Math.min(Math.abs(term.gap), 8)).toFixed(1)}%</span></div>
    <div class="info-row"><span class="k">Recommended bid uplift</span><span class="v">+22%</span></div>
    <div class="info-row"><span class="k">Expected spend lift</span><span class="v">+₹48k / month</span></div>
    <div class="info-row"><span class="k">Projected ROAS impact</span><span class="v">-0.4× (acceptable)</span></div>
    <div class="divider"></div>
    ${labelRow('Duration', select('plan-dur', ['2 weeks','4 weeks','8 weeks','Ongoing'], '4 weeks'))}
    ${checkRow('plan-guard', 'Auto-stop if ROAS drops below 2.5×', true)}
    `,
    'Apply bid plan',
    () => window.toast(`Bid plan applied for “${term.term}” · monitoring`)
  );
}

// ════════════════════════════════════════════════
// BUDGETS
// ════════════════════════════════════════════════
export function openCreateBudgetPlanModal() {
  window.showModal(
    'Create budget plan',
    `
    ${labelRow('Plan name', input('bp-name', 'e.g. Q2-FY26 Personal Care'))}
    <div class="form-row">
      ${labelRow('Total monthly', input('bp-total', '', '15,00,000'))}
      ${labelRow('Currency', select('bp-cur', ['INR','USD'], 'INR'))}
    </div>
    ${labelRow('Allocation method', select('bp-method', [
      ['roas-weighted','ROAS-weighted (auto)'],
      ['sov-driven','SoV-gap driven (auto)'],
      ['manual','Manual split per platform']
    ], 'roas-weighted'))}
    ${labelRow('Platforms', `
      <div class="check-group" style="gap:8px">
        ${D.PLATFORMS.map((p, i) => checkRow(`bp-p-${p.id}`, p.name, i < 6)).join('')}
      </div>`)}
    ${checkRow('bp-daypart', 'Use dayparting (evening peak +30%)', true)}
    ${checkRow('bp-oos', 'Withhold spend on OOS darkstores automatically', true)}
    `,
    'Create plan',
    () => window.toast(`Plan “${readInput('bp-name') || 'Untitled'}” created · activation pending approval`)
  );
}

export function openReallocateBudgetModal() {
  window.showModal(
    'Reallocate budget',
    `
    <div class="faint small" style="margin-bottom:12px">Shift this month's remaining budget across platforms. Live preview shows projected outcome.</div>
    ${D.BUDGETS.map(b => `
      <div class="form-group" style="margin-bottom:8px">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;margin-bottom:4px">
          <span>${D.platformName(b.platform)}</span>
          <span class="mono xs muted">${inrC(b.spent_mtd)} / ${inrC(b.monthly)}</span>
        </div>
        <input type="range" min="0" max="200" value="${Math.round(b.pacing)}" class="form-input" style="padding:0" id="ra-${b.platform}" />
      </div>`).join('')}
    <div class="alert-banner alert-purple" style="margin-top:12px">
      <span>◬</span>
      <div class="small"><b>Net impact:</b> +₹28k to Blinkit, -₹14k from Tata Neu · projected ROAS +0.2×.</div>
    </div>
    `,
    'Apply reallocation',
    () => window.toast('Reallocation applied · platforms updated')
  );
}

export function openAdjustCapModal(platform) {
  const b = D.BUDGETS.find(x => x.platform === platform);
  window.showModal(
    `Adjust daily cap · ${D.platformName(platform)}`,
    `
    <div class="info-row"><span class="k">Monthly plan</span><span class="v">${inrC(b.monthly)}</span></div>
    <div class="info-row"><span class="k">Spent MTD</span><span class="v">${inrC(b.spent_mtd)}</span></div>
    <div class="info-row"><span class="k">Pacing</span><span class="v">${b.pacing}% (${b.risk})</span></div>
    <div class="info-row"><span class="k">Projection</span><span class="v">${b.projection}</span></div>
    <div class="divider"></div>
    ${labelRow('New daily cap (₹)', input('cap-val', '', String(Math.round(b.monthly / 30))))}
    ${labelRow('Effective from', select('cap-eff', ['Today','Tomorrow','Start of next week'], 'Today'))}
    ${checkRow('cap-alert', 'Alert me if caps breach 110% on any day', true)}
    `,
    'Apply cap',
    () => window.toast(`Daily cap on ${D.platformName(platform)} set to ₹${readInput('cap-val')}`)
  );
}

export function openDaypartScheduleModal(platform) {
  window.showModal(
    `Dayparting · ${D.platformName(platform)}`,
    `
    <div class="faint small" style="margin-bottom:12px">Set bid modifiers per time-window. Evening peak (18–22 IST) recommended at +30%.</div>
    ${D.DAYPART_HEATMAP.map((h, i) => `
      <div class="form-row" style="margin-bottom:6px">
        <label class="form-label" style="margin:0;align-self:center">${h.hour} IST</label>
        ${select(`dp-${i}`, ['-50%','-30%','-15%','0%','+15%','+30%','+50%','+75%'], h[platform] > 1.3 ? '+30%' : (h[platform] < 0.9 ? '-15%' : '0%'))}
      </div>`).join('')}
    ${checkRow('dp-weekend', 'Separate weekend schedule', true)}
    `,
    'Save schedule',
    () => window.toast(`Daypart schedule saved · ${D.platformName(platform)}`)
  );
}

// ════════════════════════════════════════════════
// ATTRIBUTION
// ════════════════════════════════════════════════
export function openLinkMMMModal() {
  window.showModal(
    'Link MMM model',
    `
    ${labelRow('MMM provider', select('mmm-prov', ['Lifesight','Nielsen MMM','Analytic Partners','Mutinex','Custom'], 'Lifesight'))}
    ${labelRow('Model ID', input('mmm-id', 'e.g. AURORA_v4.2_IND_FY26'))}
    ${labelRow('Refresh cadence', select('mmm-ref', ['Weekly · Sunday','Bi-weekly','Monthly'], 'Weekly · Sunday'))}
    ${checkRow('mmm-blend', 'Blend into reported ROAS automatically', true)}
    ${checkRow('mmm-export', 'Include in CMO weekly deck', true)}
    `,
    'Link model',
    () => window.toast('MMM model linked · first sync Sun 22:00 IST')
  );
}

export function openRecomputeModal() {
  window.showModal(
    'Recompute incrementality',
    `
    <div class="faint small" style="margin-bottom:12px">Re-runs holdout models + MMM decomposition against latest 90-day data. Takes ~4 minutes.</div>
    <div class="info-row"><span class="k">Last computed</span><span class="v">2 hours ago</span></div>
    <div class="info-row"><span class="k">Data points</span><span class="v">412,800 conversions</span></div>
    <div class="info-row"><span class="k">Holdout tests</span><span class="v">3 active · 2 complete</span></div>
    <div class="info-row"><span class="k">MMM version</span><span class="v">Lifesight v4.2</span></div>
    `,
    'Recompute now',
    () => window.toast('Incrementality model queued · ETA 4 min')
  );
}

// ════════════════════════════════════════════════
// ALERTS / RULES / SNOOZE
// ════════════════════════════════════════════════
export function openSnoozeAlertModal(alert) {
  window.showModal(
    `Snooze · ${alert.title}`,
    `
    ${labelRow('Snooze duration', `
      <div class="check-group" style="flex-direction:column;gap:6px">
        ${D.SNOOZE_DURATIONS.map((s, i) => `
          <label class="option-card ${i === 2 ? 'selected' : ''}" style="padding:10px">
            <input type="radio" name="opt-group" value="${s.id}" ${i === 2 ? 'checked' : ''} />
            <div class="option-card-body" style="margin:0">
              <div class="option-card-title">${s.label}</div>
            </div>
          </label>`).join('')}
      </div>`)}
    ${labelRow('Reason (optional)', textarea('sn-reason', 'context for audit trail'))}
    `,
    'Snooze',
    () => {
      const d = readChecked('opt-group')[0] || '1d';
      const lbl = (D.SNOOZE_DURATIONS.find(x => x.id === d) || {}).label || d;
      window.toast(`Alert snoozed · ${lbl}`);
    }
  );
}

export function openAlertActionModal(alert) {
  window.showModal(
    alert.action,
    `
    <div class="faint small" style="margin-bottom:12px">${alert.body}</div>
    <div class="info-row"><span class="k">Platform</span><span class="v">${D.platformName(alert.platform)}</span></div>
    <div class="info-row"><span class="k">Triggered</span><span class="v">${alert.when}</span></div>
    <div class="info-row"><span class="k">Severity</span><span class="v">${alert.sev === 'red' ? 'Critical' : alert.sev === 'amber' ? 'Warning' : 'Info'}</span></div>
    <div class="divider"></div>
    ${checkRow('aa-audit', 'Record in audit log', true)}
    ${checkRow('aa-slack', 'Notify Slack #qcom-ops', true)}
    `,
    'Confirm',
    () => window.toast(`Action executed: ${alert.action}`)
  );
}

export function openToggleRuleModal(rule) {
  window.showModal(
    `${rule.active ? 'Disable' : 'Enable'} rule · ${rule.name}`,
    `
    <div class="info-row"><span class="k">Rule ID</span><span class="v mono">${rule.id}</span></div>
    <div class="info-row"><span class="k">Trigger</span><span class="v mono xs">${rule.trigger}</span></div>
    <div class="info-row"><span class="k">Action</span><span class="v">${rule.action}</span></div>
    <div class="info-row"><span class="k">Fired · 30D</span><span class="v">${rule.fired_30d}</span></div>
    ${!rule.active ? '<div class="alert-banner alert-purple" style="margin-top:12px"><span>◬</span><div class="small">Rule will arm immediately and evaluate against live data.</div></div>' : ''}
    `,
    rule.active ? 'Disable rule' : 'Enable rule',
    () => window.toast(`Rule ${rule.id} ${rule.active ? 'disabled' : 'enabled'}`)
  );
}

// ════════════════════════════════════════════════
// INTEGRATIONS
// ════════════════════════════════════════════════
export function openSyncNowModal(integ) {
  window.showModal(
    `Sync now · ${integ.name}`,
    `
    <div class="info-row"><span class="k">Tier</span><span class="v">${integ.tier}</span></div>
    <div class="info-row"><span class="k">Last sync</span><span class="v">${integ.last_sync}</span></div>
    <div class="info-row"><span class="k">Status</span><span class="v">${integ.status}</span></div>
    <div class="divider"></div>
    ${labelRow('Sync scope', select('sync-scope', ['Incremental (since last)','Full refresh (90 days)','Backfill (365 days)'], 'Incremental (since last)'))}
    `,
    'Sync now',
    () => window.toast(`${integ.name} · sync started · ETA 30s`)
  );
}

export function openConfigureConnectorModal(integ) {
  window.showModal(
    `Configure · ${integ.name}`,
    `
    ${labelRow('Display name', input('cfg-name', '', integ.name))}
    ${labelRow('Sync cadence', select('cfg-cad', ['Real-time (webhook)','Every 15 min','Hourly','Every 6h','Daily 05:00','Weekly'], 'Hourly'))}
    ${labelRow('Workspace role', select('cfg-role', ['Read-only','Read + bid writes','Full admin'], 'Read + bid writes'))}
    ${checkRow('cfg-alerts', 'Alert on sync failure', true)}
    ${checkRow('cfg-backfill', 'Backfill on re-connect', true)}
    `,
    'Save',
    () => window.toast(`${integ.name} configuration saved`)
  );
}

export function openSyncAllModal() {
  window.showModal(
    'Sync all connectors',
    `
    <div class="faint small" style="margin-bottom:12px">Triggers a full sync across all 18 connected sources. Takes 3–8 minutes depending on data volume.</div>
    <div class="info-row"><span class="k">Ad platforms</span><span class="v">7 · fastest 4 min</span></div>
    <div class="info-row"><span class="k">OMS/ERP</span><span class="v">3 · ~3 min</span></div>
    <div class="info-row"><span class="k">Analytics</span><span class="v">5 · ~2 min</span></div>
    <div class="info-row"><span class="k">Collaboration</span><span class="v">3 · instant</span></div>
    `,
    'Sync all',
    () => window.toast('All connectors syncing · you will be notified when complete')
  );
}

// ════════════════════════════════════════════════
// SETTINGS / TEAM
// ════════════════════════════════════════════════
export function openPermissionsModal(member) {
  window.showModal(
    `Permissions · ${member.name}`,
    `
    ${labelRow('Access level', select('perm-level', ['Admin','Editor','Viewer','Agency · bounded'], member.access))}
    ${labelRow('Modules', `
      <div class="check-group" style="flex-direction:column;gap:4px">
        ${D.MODULES.map((m, i) => checkRow(`perm-m-${m.id}`, m.label, true)).join('')}
      </div>`)}
    ${checkRow('perm-export', 'Can export reports', true)}
    ${checkRow('perm-budget', 'Can edit budgets', member.access === 'Admin')}
    ${checkRow('perm-rules', 'Can edit auto-pause rules', member.access === 'Admin' || member.access === 'Editor')}
    ${checkRow('perm-sku', 'Can modify SKU master', member.access === 'Admin')}
    `,
    'Save permissions',
    () => window.toast(`Permissions for ${member.name} updated`)
  );
}

export function openRemoveMemberModal(member) {
  window.showModal(
    `Remove ${member.name}?`,
    `
    <div class="alert-banner alert-amber"><span>●</span><div>This will revoke their access immediately and invalidate any API tokens.</div></div>
    <div class="info-row"><span class="k">Role</span><span class="v">${member.role}</span></div>
    <div class="info-row"><span class="k">Email</span><span class="v mono">${member.email}</span></div>
    <div class="info-row"><span class="k">Last active</span><span class="v">${member.last_active}</span></div>
    ${checkRow('rm-transfer', 'Transfer their scheduled reports to me', true)}
    `,
    'Remove member',
    () => window.toast(`${member.name} removed from workspace`)
  );
}

export function openLogOutAllModal() {
  window.showModal(
    'Log out all sessions?',
    `
    <div class="alert-banner alert-amber"><span>●</span><div>Every active user session (6 users) will be invalidated. Users will have to re-authenticate.</div></div>
    ${labelRow('Reason (required for audit)', textarea('lo-reason', 'e.g. Security incident response'))}
    ${checkRow('lo-tokens', 'Also revoke API tokens', true)}
    ${checkRow('lo-slack', 'Notify #qcom-ops', true)}
    `,
    'Log out all',
    () => window.toast('All sessions invalidated · 6 users will re-auth')
  );
}

export function openDeleteWorkspaceModal() {
  window.showModal(
    'Delete workspace · Aurora Naturals',
    `
    <div class="alert-banner alert-amber" style="background:rgba(255,78,102,0.12);border-color:rgba(255,78,102,0.5)"><span>◆</span><div><b>This cannot be undone.</b> All campaigns, SKU data, reports, and historical snapshots will be permanently deleted.</div></div>
    ${labelRow('Type the workspace name to confirm', input('del-confirm', 'Aurora Naturals'))}
    ${labelRow('Reason', select('del-reason', ['Moving to another platform','Consolidating workspaces','Trial ended','Other'], 'Other'))}
    ${checkRow('del-export', 'Export full data archive before deletion', true)}
    `,
    'Delete workspace',
    () => window.toast('Delete initiated · 2FA sent to admin email')
  );
}

export function openInviteMemberQuickModal() {
  window.setState({ drill: { type: 'member-invite' } });
}