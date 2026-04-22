import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const mdPath = resolve(__dirname, 'QADMaster_Research.md');
const htmlPath = resolve(__dirname, 'QADMaster_Research.html');
const pdfPath = resolve(__dirname, 'QADMaster_Research.pdf');

// Dynamic import — marked must be installed first via npm i marked
const { marked } = await import('marked');

const md = readFileSync(mdPath, 'utf8');
const body = marked.parse(md);

const css = `
  :root {
    --brand: #7C3AED;
    --brand-dark: #5B21B6;
    --brand-light: #A78BFA;
    --ink: #111827;
    --ink-dim: #374151;
    --ink-muted: #6B7280;
    --border: #E5E7EB;
    --border-strong: #D1D5DB;
    --bg: #FFFFFF;
    --bg-soft: #FAFAFB;
    --bg-tint: #F5F3FF;
  }
  * { box-sizing: border-box; }
  html, body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: var(--ink);
    line-height: 1.55;
    font-size: 10.5pt;
    background: var(--bg);
    margin: 0;
    padding: 0;
  }
  .wrap { max-width: 100%; padding: 0 2mm; }

  h1, h2, h3, h4, h5, h6 { font-weight: 700; color: var(--ink); letter-spacing: -0.01em; }
  h1 { font-size: 24pt; border-bottom: 2px solid var(--brand); padding-bottom: 8px; margin: 0 0 16px; color: var(--brand-dark); page-break-after: avoid; }
  h2 { font-size: 16pt; margin: 26px 0 10px; color: var(--brand-dark); page-break-after: avoid; border-left: 4px solid var(--brand); padding-left: 10px; }
  h3 { font-size: 12pt; margin: 18px 0 8px; color: var(--ink); page-break-after: avoid; }
  h4 { font-size: 11pt; margin: 14px 0 6px; color: var(--ink); page-break-after: avoid; }

  p { margin: 8px 0; }
  ul, ol { margin: 8px 0 8px 20px; padding: 0; }
  li { margin: 3px 0; }

  strong { color: var(--ink); font-weight: 700; }
  em { color: var(--ink-dim); }

  hr { border: none; border-top: 1px solid var(--border); margin: 22px 0; }

  a { color: var(--brand-dark); text-decoration: none; border-bottom: 1px dotted var(--brand-light); }

  code {
    font-family: 'JetBrains Mono', Consolas, Monaco, monospace;
    font-size: 9.5pt;
    background: var(--bg-tint);
    color: var(--brand-dark);
    padding: 1px 5px;
    border-radius: 3px;
    border: 1px solid #EDE9FE;
  }
  pre {
    background: var(--bg-soft);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 10px 12px;
    overflow-x: auto;
    font-size: 9.5pt;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 10px 0 14px;
    font-size: 9.5pt;
    page-break-inside: avoid;
  }
  thead { background: var(--bg-tint); }
  th, td {
    border: 1px solid var(--border);
    padding: 6px 8px;
    text-align: left;
    vertical-align: top;
  }
  th { color: var(--brand-dark); font-weight: 700; font-size: 9pt; text-transform: uppercase; letter-spacing: 0.02em; }
  tbody tr:nth-child(even) { background: var(--bg-soft); }

  blockquote {
    border-left: 3px solid var(--brand-light);
    background: var(--bg-tint);
    margin: 10px 0;
    padding: 6px 12px;
    color: var(--ink-dim);
  }

  .cover {
    page-break-after: always;
    height: 95vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 20mm;
    background: linear-gradient(135deg, #F5F3FF 0%, #FFFFFF 70%);
    border-left: 8px solid var(--brand);
  }
  .cover .eyebrow { font-size: 10pt; text-transform: uppercase; letter-spacing: 0.2em; color: var(--brand); font-weight: 600; margin-bottom: 16px; }
  .cover h1 { font-size: 42pt; line-height: 1.1; margin: 0 0 18px; border: none; padding: 0; color: var(--brand-dark); }
  .cover .sub { font-size: 15pt; color: var(--ink-dim); font-weight: 400; margin-bottom: 40px; max-width: 80%; }
  .cover .meta { font-size: 10pt; color: var(--ink-muted); line-height: 1.8; }
  .cover .meta strong { color: var(--ink); }

  @page { size: A4; margin: 16mm 14mm 18mm; }
  @page :first { margin: 0; }
`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>QADMaster — Market Research</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
<style>${css}</style>
</head>
<body>
<div class="cover">
  <div class="eyebrow">Quantana · Antigravity</div>
  <h1>QADMaster</h1>
  <div class="sub">Market Research &amp; Product Discovery — Quick-Commerce Advertising Intelligence Portal</div>
  <div class="meta">
    <strong>Scope:</strong> Blinkit · Zepto · Swiggy Instamart · BigBasket · Flipkart Minutes · Amazon Now · Tata Neu<br/>
    <strong>Prepared:</strong> April 2026<br/>
    <strong>Status:</strong> Discovery — pre-build research<br/>
    <strong>Audience:</strong> CPG &amp; D2C brands spending ₹50L – ₹10 Cr / month on q-commerce ads
  </div>
</div>
<div class="wrap">
${body}
</div>
</body>
</html>`;

writeFileSync(htmlPath, html, 'utf8');
console.log('HTML written:', htmlPath);

// Find Chrome/Edge
const candidates = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
];
const browser = candidates.find(p => existsSync(p));
if (!browser) throw new Error('No Chrome/Edge found');
console.log('Using browser:', browser);

const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');

execFileSync(browser, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--no-pdf-header-footer',
  '--virtual-time-budget=10000',
  `--print-to-pdf=${pdfPath}`,
  fileUrl,
], { stdio: 'inherit' });

console.log('PDF written:', pdfPath);
