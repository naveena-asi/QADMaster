import { execFileSync as execFile } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';

const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out = 'C:/Users/91784/Desktop/ANtigravity/QADMaster/_shots';
if (!existsSync(out)) mkdirSync(out);

const targets = [
  { name: '01-login',               url: 'http://127.0.0.1:3100/' },
  { name: '02-overview',            url: 'http://127.0.0.1:3100/?auth=1&module=overview' },
  { name: '03-campaigns',           url: 'http://127.0.0.1:3100/?auth=1&module=campaigns' },
  { name: '04-campaign-detail',     url: 'http://127.0.0.1:3100/?auth=1&drill=campaign-detail&drillId=CMP-0012' },
  { name: '05-sku-detail',          url: 'http://127.0.0.1:3100/?auth=1&drill=sku-detail&drillId=AN-FW-100' },
  { name: '06-darkstores',          url: 'http://127.0.0.1:3100/?auth=1&module=darkstores' },
  { name: '07-darkstore-detail',    url: 'http://127.0.0.1:3100/?auth=1&drill=darkstore-detail&drillId=BLK-BLR-HSR-02' },
  { name: '08-creative-detail',     url: 'http://127.0.0.1:3100/?auth=1&drill=creative-detail&drillId=CR-221' },
  { name: '09-rule-builder',        url: 'http://127.0.0.1:3100/?auth=1&drill=rule-builder&drillId=new' },
  { name: '10-report-builder',      url: 'http://127.0.0.1:3100/?auth=1&drill=report-builder&drillId=new' },
  { name: '11-campaign-wizard',     url: 'http://127.0.0.1:3100/?auth=1&drill=campaign-wizard' },
  { name: '12-connector-catalogue', url: 'http://127.0.0.1:3100/?auth=1&drill=connector-catalogue' },
  { name: '13-member-invite',       url: 'http://127.0.0.1:3100/?auth=1&drill=member-invite' }
];

for (const t of targets) {
  const path = `${out}/${t.name}.png`;
  execFile(chrome, [
    '--headless=new','--disable-gpu','--no-sandbox',
    '--virtual-time-budget=5000',
    '--window-size=1440,960',
    `--screenshot=${path}`,
    t.url
  ], { timeout: 25000, maxBuffer: 30 * 1024 * 1024 });
  console.log('✓', t.name);
}
