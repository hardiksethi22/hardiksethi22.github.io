// Dev tool: render the social preview image from local fonts.
//   node scripts/og.mjs
import { chromium } from '@playwright/test';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const fonts = pathToFileURL(resolve(root, 'assets/fonts')).href;
const out = resolve(root, 'assets/og/default.png');
mkdirSync(dirname(out), { recursive: true });

const markup = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Archivo;font-weight:400 800;src:url("${fonts}/archivo-latin.woff2") format("woff2")}
@font-face{font-family:"JetBrains Mono";font-weight:400 600;src:url("${fonts}/jetbrains-mono-latin.woff2") format("woff2")}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#f4f4f0;color:#111316;font-family:Archivo,sans-serif;border-top:8px solid #9c3d0a;display:flex;flex-direction:column;justify-content:space-between;background-image:linear-gradient(rgba(17,19,22,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(17,19,22,.035) 1px,transparent 1px);background-size:48px 48px}
.top{display:flex;justify-content:space-between;align-items:center;padding:28px 64px;border-bottom:1.5px solid #111316;font:600 18px "JetBrains Mono",monospace;letter-spacing:.06em;text-transform:uppercase;color:#111316}
.top .tag{color:#9c3d0a}
.main{padding:0 64px}
.name{font-size:26px;font-weight:600;margin-top:24px;letter-spacing:-.01em;color:#3f444c}
h1{font-size:78px;line-height:1.02;letter-spacing:-.035em;font-weight:800;max-width:980px;color:#111316}
.strip{display:grid;grid-template-columns:repeat(4,1fr);border-top:1.5px solid #111316;background:#ffffff}
.cell{padding:24px 32px;border-right:1px solid #c9cbc3}
.cell:last-child{border-right:0}
.val{font-size:38px;font-weight:800;letter-spacing:-.03em;color:#111316;font-variant-numeric:tabular-nums}
.lbl{margin-top:4px;font:500 15px "JetBrains Mono",monospace;color:#525760;text-transform:uppercase;letter-spacing:.04em}
.foot{display:flex;justify-content:space-between;padding:18px 64px;background:#111316;color:#f4f4F0;font:500 17px "JetBrains Mono",monospace}
.foot span:last-child{color:#e58a3e}
</style></head><body>
<div class="top"><span>HARDIK SETHI · SPEC REV 2026</span><span class="tag">SENIOR / STAFF BACKEND &amp; PLATFORM</span></div>
<div class="main"><h1>Backend systems built to stay correct under failure.</h1><p class="name">Java · Spring Boot · Kafka · Temporal · Distributed Systems &amp; Infrastructure</p></div>
<div>
  <div class="strip">
    <div class="cell"><div class="val">8+ yrs</div><div class="lbl">Engineering</div></div>
    <div class="cell"><div class="val">300K+</div><div class="lbl">Identities</div></div>
    <div class="cell"><div class="val">~100/s</div><div class="lbl">Peak Ops</div></div>
    <div class="cell"><div class="val">100K+/d</div><div class="lbl">Security Events</div></div>
  </div>
  <div class="foot"><span>Target Corp · ACI Worldwide · Porchlight · MCP Label · 7 Merged OSS PRs</span><span>hardiksethi22.github.io</span></div>
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = mkdtempSync(resolve(tmpdir(), 'og-'));
const file = resolve(tmp, 'og.html');
writeFileSync(file, markup);
await page.goto(pathToFileURL(file).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out });
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log(`Wrote ${out}`);
