import { execFileSync as execFile } from 'node:child_process';

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const modules = ['overview','platforms','campaigns','keywords','skus','darkstores','creatives','sov','budgets','attribution','reports','alerts','integrations','settings'];

const drills = [
  { type: 'campaign-detail',     id: 'CMP-0012' },
  { type: 'sku-detail',          id: 'AN-FW-100' },
  { type: 'darkstore-detail',    id: 'BLK-BLR-HSR-02' },
  { type: 'creative-detail',     id: 'CR-221' },
  { type: 'rule-builder',        id: 'RL-01' },
  { type: 'rule-builder',        id: 'new' },
  { type: 'report-builder',      id: 'RPT-001' },
  { type: 'report-builder',      id: 'new' },
  { type: 'campaign-wizard',     id: null },
  { type: 'holdout-builder',     id: null },
  { type: 'connector-catalogue', id: null },
  { type: 'member-invite',       id: null }
];

let failed = 0;

function run(label, url, check) {
  const out = execFile(chrome, [
    '--headless=new','--disable-gpu','--no-sandbox',
    '--virtual-time-budget=4000','--dump-dom', url
  ], { timeout: 20000, maxBuffer: 30 * 1024 * 1024 }).toString();
  const hasShell = /class="top-bar"/.test(out) && /class="side-nav"/.test(out);
  const hasContent = out.length > 8000;
  const hasError = /Uncaught|ReferenceError|TypeError/.test(out);
  const extra = check(out);
  const pass = hasShell && hasContent && !hasError && extra;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${label.padEnd(44)} · shell:${hasShell} · len:${out.length} · err:${hasError} · extra:${extra}`);
  if (!pass) failed++;
}

console.log('─── Modules (14) ───────────────────────────────');
for (const m of modules) {
  run(m, `http://127.0.0.1:3100/?auth=1&module=${m}`,
    out => new RegExp(`active"\\s+data-mod="${m}"`, 'i').test(out));
}

console.log('\n─── Drills (12) ────────────────────────────────');
for (const d of drills) {
  const q = `auth=1&drill=${d.type}` + (d.id ? `&drillId=${d.id}` : '');
  run(`${d.type} ${d.id || ''}`, `http://127.0.0.1:3100/?${q}`,
    out => /drill-crumb|wizard-steps|rpt-block-grid|cat-grid|option-card|waterfall/.test(out));
}

console.log(`\nTotal failures: ${failed}`);
process.exit(failed === 0 ? 0 : 1);
