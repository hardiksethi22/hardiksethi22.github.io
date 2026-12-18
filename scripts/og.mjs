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
@font-face{font-family:Inter;font-weight:400 800;src:url("${fonts}/inter-latin.woff2") format("woff2")}
@font-face{font-family:"JetBrains Mono";font-weight:400 600;src:url("${fonts}/jetbrains-mono-latin.woff2") format("woff2")}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#090a0d;color:#f4f6fb;font-family:Inter,sans-serif;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;border-top:6px solid #34d399}
.top{font:500 24px "JetBrains Mono",monospace;color:#6ee7b7;letter-spacing:.04em}
h1{font-size:76px;line-height:1.05;letter-spacing:-.035em;font-weight:700;max-width:960px}
.name{font-size:34px;font-weight:600;margin-bottom:12px}
.foot{display:flex;justify-content:space-between;font:400 24px "JetBrains Mono",monospace;color:#98a2b5}
</style></head><body>
<div class="top">SENIOR SOFTWARE ENGINEER · BACKEND &amp; DISTRIBUTED SYSTEMS</div>
<div><p class="name">Hardik Sethi</p><h1>Building backend systems that stay correct when things go wrong.</h1></div>
<div class="foot"><span>Java · Spring Boot · Kafka · Temporal</span><span>hardiksethi22.github.io</span></div>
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
