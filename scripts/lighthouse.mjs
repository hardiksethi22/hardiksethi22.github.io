// Reproducible Lighthouse runs against the local static server.
// Usage: node scripts/lighthouse.mjs [--out report.json] [path ...]
import { writeFile } from 'node:fs/promises';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import { startServer } from './serve.mjs';

const args = process.argv.slice(2);
let out = null;
const paths = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') out = args[++i];
  else paths.push(args[i]);
}
if (!paths.length) paths.push('/');

const port = Number(process.env.PORT || 8099);
const server = await startServer(port);
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH,
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
});

const desktopConfig = {
  extends: 'lighthouse:default',
  settings: {
    formFactor: 'desktop',
    screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false },
    throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 },
  },
};

const results = [];
for (const path of paths) {
  for (const mode of ['mobile', 'desktop']) {
    const url = `http://127.0.0.1:${port}${path}`;
    const runner = await lighthouse(
      url,
      { port: chrome.port, output: 'json', logLevel: 'error' },
      mode === 'desktop' ? desktopConfig : undefined,
    );
    const lhr = runner.lhr;
    const audit = (id) => lhr.audits[id];
    const items = audit('network-requests').details?.items ?? [];
    const bytes = (pred) => items.filter(pred).reduce((n, r) => n + (r.transferSize || 0), 0);
    results.push({
      path,
      mode,
      scores: Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])),
      lcpMs: Math.round(audit('largest-contentful-paint').numericValue),
      fcpMs: Math.round(audit('first-contentful-paint').numericValue),
      tbtMs: Math.round(audit('total-blocking-time').numericValue),
      cls: Number(audit('cumulative-layout-shift').numericValue.toFixed(3)),
      speedIndexMs: Math.round(audit('speed-index').numericValue),
      requests: items.length,
      transferKB: Math.round(bytes(() => true) / 1024),
      jsKB: Math.round(bytes((r) => r.resourceType === 'Script') / 1024),
      cssKB: Math.round(bytes((r) => r.resourceType === 'Stylesheet') / 1024),
      imageKB: Math.round(bytes((r) => r.resourceType === 'Image') / 1024),
      fontKB: Math.round(bytes((r) => r.resourceType === 'Font') / 1024),
      failedAudits: Object.values(lhr.audits)
        .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'manual')
        .map((a) => `${a.id} (${a.score})`),
    });
  }
}

await chrome.kill();
server.close();
console.log(JSON.stringify(results, null, 2));
if (out) await writeFile(out, JSON.stringify(results, null, 2));
