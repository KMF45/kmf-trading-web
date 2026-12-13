/**
 * Postbuild prerender script.
 * Spins up a local server, visits each route with Puppeteer, and saves the
 * fully-rendered HTML back into dist/ so Googlebot gets real content.
 *
 * Run: node scripts/prerender.js
 */

import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';
import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');
const PORT = Number(process.env.PRERENDER_PORT) || 4173;
const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY) || 4;
const ROUTE_TIMEOUT_MS = 60000; // hard cap per page — a hung Chromium never stalls the build

const routes = [
  // Priority pages first (homepage, about, blog index, categories)
  '/',
  '/about',
  '/blog',
  '/blog/category/psychology',
  '/blog/category/risk-management',
  '/blog/category/statistics',
  '/blog/category/improvement',
  '/blog/category/discipline',
  '/blog/category/app-reviews',
  // Tools
  '/tools/lot-size-calculator',
  '/tools/risk-of-ruin',
  '/tools/win-rate-rr-matrix',
  '/tools/compound-calculator',
  '/tools/pre-trade-checklist',
  '/tools/trader-personality-test',
  '/tools',
  // Shared personality-test results — each needs its own prerendered OG tags
  // so social scrapers (which don't run JS) see the right archetype card.
  '/tools/trader-personality-test/sniper',
  '/tools/trader-personality-test/stoic',
  '/tools/trader-personality-test/comeback-kid',
  '/tools/trader-personality-test/revenge-trader',
  '/tools/trader-personality-test/gambler',
  '/tools/trader-personality-test/overtrader',
  '/tools/trader-personality-test/overthinker',
  '/tools/trader-personality-test/true-believer',
  '/tools/trader-personality-test/momentum-rider',
  // Legal
  '/privacy-policy',
  '/terms-of-service',
  // LiquidHours legal
  '/liquidhours/privacy-policy',
  '/liquidhours/terms-of-use',
  // Translated articles
  '/blog/ro/what-is-kmf-trading-journal',
  '/blog/ro/trading-vs-gambling',
  '/blog/ro/analysis-paralysis-trading',
  '/blog/ro/is-100-enough-to-start-forex',
  '/blog/ro/revenge-trading',
  '/blog/ro/trading-expectancy-explained',
  '/blog/ro/1-percent-risk-rule',
  '/blog/ro/how-to-recover-from-losing-streak',
  '/blog/ro/profit-factor-vs-win-rate',
  '/blog/ro/position-sizing-guide',
  '/blog/ro/how-to-set-stop-loss',
  '/blog/ro/r-multiple-explained',
  '/blog/ro/crypto-vs-forex-journaling',
  '/blog/ro/why-traders-break-their-rules',
  '/blog/ro/good-loss-vs-bad-win',
  '/blog/ro/weekend-gap-risk',
  '/blog/ro/pre-trade-checklist',
  '/blog/ro/10-questions-after-every-trade',
  '/blog/ro/weekly-trading-review-template',
  '/blog/ro/execution-gap-backtest-vs-live-trading',
  '/blog/ro/ghost-trades-journaling-missed-opportunities',
  '/blog/ro/prospect-theory-trading',
  '/blog/ro/confidence-vs-overconfidence',
  '/blog/ro/tilt-recovery-protocol',
  '/blog/ro/lotto-ticket-syndrome',
  '/blog/ro/breakeven-stop-too-early',
  '/blog/ro/excel-vs-trading-journal-app',
  '/blog/ro/ai-trade-review',
  '/blog/ro/tradingview-kmf-workflow',
  '/blog/ro/strategy-is-not-enough',
  '/blog/ro/why-traders-fail-at-journaling',
  '/blog/ro/overtrading-checklist',
  '/blog/ro/revenge-trading-kill-switch',
  '/blog/ro/market-order-vs-limit-order',
  '/blog/ro/scaling-in-vs-scaling-out',
  '/blog/ro/monday-effect-trading',
  '/blog/ro/worst-trading-excuses',
  '/blog/ro/metatrader-pre-trade-checklist',
  '/blog/ro/static-vs-trailing-drawdown',
  '/blog/ro/prop-firm-trading-journal',
  '/blog/ro/prop-firm-daily-drawdown-guide',
  '/blog/ro/scared-money-prop-firm',
  '/blog/ro/best-free-trading-journal-app-android-2026',
  '/blog/ro/swing-trading-vs-day-trading',
  '/blog/ro/drawdown-after-profitability',
  '/blog/ro/position-size-psychological-ceiling',
  '/blog/ro/when-to-withdraw-trading-profits',
  '/blog/de/drawdown-after-profitability',
  '/blog/fr/drawdown-after-profitability',
  '/blog/de/position-size-psychological-ceiling',
  '/blog/fr/position-size-psychological-ceiling',
  '/blog/de/when-to-withdraw-trading-profits',
  '/blog/fr/when-to-withdraw-trading-profits',
  '/blog/ro/how-many-trades-to-know-strategy-works',
  '/blog/de/how-many-trades-to-know-strategy-works',
  '/blog/fr/how-many-trades-to-know-strategy-works',
  '/blog/ro/correlation-risk-trading',
  '/blog/de/correlation-risk-trading',
  '/blog/fr/correlation-risk-trading',
  '/blog/ro/trading-scams-fake-gurus',
  '/blog/de/trading-scams-fake-gurus',
  '/blog/fr/trading-scams-fake-gurus',
  '/blog/ro/prop-firm-vs-own-money',
  '/blog/de/prop-firm-vs-own-money',
  '/blog/fr/prop-firm-vs-own-money',
  '/blog/ro/best-time-to-trade-forex',
  '/blog/ro/year-end-trading-review',
  '/blog/ro/what-to-track-in-a-trading-journal',
  '/blog/ro/leverage-vs-margin',
  '/blog/ro/copy-trading-pros-and-cons',
  '/blog/de/best-time-to-trade-forex',
  '/blog/de/year-end-trading-review',
  '/blog/de/what-to-track-in-a-trading-journal',
  '/blog/de/leverage-vs-margin',
  '/blog/de/copy-trading-pros-and-cons',
  '/blog/fr/best-time-to-trade-forex',
  '/blog/fr/year-end-trading-review',
  '/blog/fr/what-to-track-in-a-trading-journal',
  '/blog/fr/leverage-vs-margin',
  '/blog/fr/copy-trading-pros-and-cons',
  // German blog articles
  '/blog/de/profit-factor-vs-win-rate',
  '/blog/de/market-order-vs-limit-order',
  '/blog/de/scaling-in-vs-scaling-out',
  '/blog/de/1-percent-risk-rule',
  '/blog/de/position-sizing-guide',
  '/blog/de/trading-expectancy-explained',
  '/blog/de/revenge-trading',
  '/blog/de/why-traders-break-their-rules',
  '/blog/de/how-to-recover-from-losing-streak',
  '/blog/de/r-multiple-explained',
  '/blog/de/how-to-set-stop-loss',
  '/blog/de/pre-trade-checklist',
  '/blog/de/prospect-theory-trading',
  '/blog/de/good-loss-vs-bad-win',
  '/blog/de/crypto-vs-forex-journaling',
  '/blog/de/what-is-kmf-trading-journal',
  '/blog/de/trading-vs-gambling',
  '/blog/de/analysis-paralysis-trading',
  '/blog/de/weekly-trading-review-template',
  '/blog/de/execution-gap-backtest-vs-live-trading',
  '/blog/de/confidence-vs-overconfidence',
  '/blog/de/ghost-trades-journaling-missed-opportunities',
  '/blog/de/breakeven-stop-too-early',
  '/blog/de/revenge-trading-kill-switch',
  '/blog/de/tilt-recovery-protocol',
  '/blog/de/overtrading-checklist',
  '/blog/de/lotto-ticket-syndrome',
  '/blog/de/prop-firm-trading-journal',
  '/blog/de/static-vs-trailing-drawdown',
  '/blog/de/prop-firm-daily-drawdown-guide',
  '/blog/de/why-traders-fail-at-journaling',
  '/blog/de/excel-vs-trading-journal-app',
  '/blog/de/ai-trade-review',
  '/blog/de/10-questions-after-every-trade',
  '/blog/de/strategy-is-not-enough',
  '/blog/de/tradingview-kmf-workflow',
  '/blog/de/is-100-enough-to-start-forex',
  '/blog/de/weekend-gap-risk',
  '/blog/de/monday-effect-trading',
  '/blog/de/worst-trading-excuses',
  '/blog/de/metatrader-pre-trade-checklist',
  '/blog/de/scared-money-prop-firm',
  '/blog/de/best-free-trading-journal-app-android-2026',
  '/blog/de/swing-trading-vs-day-trading',
  // Blog articles — French
  '/blog/fr/what-is-kmf-trading-journal',
  '/blog/fr/excel-vs-trading-journal-app',
  '/blog/fr/tradingview-kmf-workflow',
  '/blog/fr/revenge-trading',
  '/blog/fr/trading-vs-gambling',
  '/blog/fr/analysis-paralysis-trading',
  '/blog/fr/1-percent-risk-rule',
  '/blog/fr/position-sizing-guide',
  '/blog/fr/profit-factor-vs-win-rate',
  '/blog/fr/trading-expectancy-explained',
  '/blog/fr/r-multiple-explained',
  '/blog/fr/how-to-set-stop-loss',
  '/blog/fr/good-loss-vs-bad-win',
  '/blog/fr/why-traders-fail-at-journaling',
  '/blog/fr/confidence-vs-overconfidence',
  '/blog/fr/ghost-trades-journaling-missed-opportunities',
  '/blog/fr/why-traders-break-their-rules',
  '/blog/fr/how-to-recover-from-losing-streak',
  '/blog/fr/prop-firm-trading-journal',
  '/blog/fr/static-vs-trailing-drawdown',
  '/blog/fr/prop-firm-daily-drawdown-guide',
  '/blog/fr/revenge-trading-kill-switch',
  '/blog/fr/tilt-recovery-protocol',
  '/blog/fr/overtrading-checklist',
  '/blog/fr/execution-gap-backtest-vs-live-trading',
  '/blog/fr/10-questions-after-every-trade',
  '/blog/fr/weekly-trading-review-template',
  '/blog/fr/prospect-theory-trading',
  '/blog/fr/lotto-ticket-syndrome',
  '/blog/fr/breakeven-stop-too-early',
  '/blog/fr/pre-trade-checklist',
  '/blog/fr/scaling-in-vs-scaling-out',
  '/blog/fr/strategy-is-not-enough',
  '/blog/fr/ai-trade-review',
  '/blog/fr/crypto-vs-forex-journaling',
  '/blog/fr/market-order-vs-limit-order',
  '/blog/fr/is-100-enough-to-start-forex',
  '/blog/fr/weekend-gap-risk',
  '/blog/fr/monday-effect-trading',
  '/blog/fr/metatrader-pre-trade-checklist',
  '/blog/fr/scared-money-prop-firm',
  '/blog/fr/worst-trading-excuses',
  '/blog/fr/best-free-trading-journal-app-android-2026',
  '/blog/fr/swing-trading-vs-day-trading',
  // Blog articles
  '/blog/profit-factor-vs-win-rate',
  '/blog/1-percent-risk-rule',
  '/blog/revenge-trading',
  '/blog/weekly-trading-review-template',
  '/blog/r-multiple-explained',
  '/blog/why-traders-break-their-rules',
  '/blog/how-to-recover-from-losing-streak',
  '/blog/10-questions-after-every-trade',
  '/blog/trading-expectancy-explained',
  '/blog/how-to-set-stop-loss',
  '/blog/position-sizing-guide',
  '/blog/pre-trade-checklist',
  '/blog/best-free-trading-journal-app-android-2026',
  '/blog/execution-gap-backtest-vs-live-trading',
  '/blog/prop-firm-trading-journal',
  '/blog/good-loss-vs-bad-win',
  '/blog/ghost-trades-journaling-missed-opportunities',
  '/blog/crypto-vs-forex-journaling',
  '/blog/tradingview-kmf-workflow',
  '/blog/excel-vs-trading-journal-app',
  '/blog/prop-firm-daily-drawdown-guide',
  '/blog/strategy-is-not-enough',
  '/blog/why-traders-fail-at-journaling',
  '/blog/overtrading-checklist',
  '/blog/tilt-recovery-protocol',
  '/blog/worst-trading-excuses',
  '/blog/ai-trade-review',
  '/blog/monday-effect-trading',
  '/blog/confidence-vs-overconfidence',
  '/blog/weekend-gap-risk',
  '/blog/scaling-in-vs-scaling-out',
  '/blog/market-order-vs-limit-order',
  '/blog/swing-trading-vs-day-trading',
  '/blog/analysis-paralysis-trading',
  '/blog/what-is-kmf-trading-journal',
  '/blog/static-vs-trailing-drawdown',
  '/blog/revenge-trading-kill-switch',
  '/blog/metatrader-pre-trade-checklist',
  '/blog/breakeven-stop-too-early',
  '/blog/scared-money-prop-firm',
  '/blog/lotto-ticket-syndrome',
  '/blog/prospect-theory-trading',
  '/blog/is-100-enough-to-start-forex',
  '/blog/trading-vs-gambling',
  '/blog/drawdown-after-profitability',
  '/blog/position-size-psychological-ceiling',
  '/blog/when-to-withdraw-trading-profits',
  '/blog/how-many-trades-to-know-strategy-works',
  '/blog/correlation-risk-trading',
  '/blog/trading-scams-fake-gurus',
  '/blog/prop-firm-vs-own-money',
  '/blog/best-time-to-trade-forex',
  '/blog/year-end-trading-review',
  '/blog/what-to-track-in-a-trading-journal',
  '/blog/leverage-vs-margin',
  '/blog/copy-trading-pros-and-cons',
];

// Simple static file server that falls back to index.html (SPA)
function startServer() {
  const indexHtml = readFileSync(join(DIST, 'index.html'), 'utf-8');

  const mimeTypes = {
    '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
    '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp',
    '.svg': 'image/svg+xml', '.xml': 'application/xml',
  };

  const server = createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    let filePath = join(DIST, url.pathname);

    try {
      const ext = filePath.match(/\.[^.]+$/)?.[0] || '';
      if (ext && ext !== '.html') {
        const data = readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(data);
        return;
      }
    } catch {}

    // SPA fallback
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(indexHtml);
  });

  return new Promise((resolve, reject) => {
    server.once('error', err => reject(err.code === 'EADDRINUSE'
      ? new Error(`port ${PORT} is busy — free it or run with PRERENDER_PORT=<other port>`)
      : err));
    server.listen(PORT, () => resolve(server));
  });
}

function postProcess(route, html) {

    // Remove homepage-only JSON-LD from non-homepage routes
    // (SoftwareApplication, FAQPage, Organization, WebSite, homepage BreadcrumbList)
    if (route !== '/') {
      html = html.replace(
        /<!-- Structured Data: SoftwareApplication -->[\s\S]*?<\/script>/,
        ''
      );
      html = html.replace(
        /<!-- Structured Data: Organization -->[\s\S]*?<\/script>/,
        ''
      );
      html = html.replace(
        /<!-- Structured Data: WebSite -->[\s\S]*?<\/script>/,
        ''
      );
      html = html.replace(
        /<!-- Structured Data: FAQPage[\s\S]*?<\/script>/,
        ''
      );
      html = html.replace(
        /<!-- Structured Data: BreadcrumbList -->[\s\S]*?<\/script>/,
        ''
      );
      html = html.replace(
        /<!-- Structured Data: VideoObject -->[\s\S]*?<\/script>/,
        ''
      );
    }

    return html;
}

// Resolved once: chromium.executablePath() unpacks the binary to /tmp, and parallel
// calls race on that file (spawn ETXTBSY).
let executablePathPromise;

async function launchBrowser() {
  executablePathPromise ??= chromium.executablePath();
  return puppeteer.launch({
    args: chromium.args,
    defaultViewport: chromium.defaultViewport,
    executablePath: await executablePathPromise,
    headless: chromium.headless,
  });
}

async function renderRoute(page, route) {
  const url = `http://localhost:${PORT}${route}`;
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });

  // Wait a bit for React to settle and useEffect to fire
  await new Promise(r => setTimeout(r, 1500));

  // Scroll the whole page so every IntersectionObserver fires. Without this,
  // count-up components (StatsStrip) are snapshotted at their initial 0 and
  // Google indexes "0%" instead of the real figure.
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  // Let the count-up animations (1200ms + stagger) run to completion.
  await new Promise(r => setTimeout(r, 1800));

  return page.content();
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`timed out after ${ms / 1000}s`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function prerender() {
  console.log(`Starting prerender (${routes.length} routes, ${CONCURRENCY} workers)...`);
  const server = await startServer();

  const queue = [...routes];
  const failed = [];
  let rendered = 0;

  // Each worker owns its own browser: @sparticuz/chromium runs --single-process,
  // so sharing one browser between parallel pages is unreliable.
  async function worker() {
    let browser = await launchBrowser();
    let page = await browser.newPage();

    const restart = async () => {
      try { await browser.close(); } catch {}
      browser = await launchBrowser();
      page = await browser.newPage();
    };

    while (queue.length) {
      const route = queue.shift();
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const html = postProcess(route, await withTimeout(renderRoute(page, route), ROUTE_TIMEOUT_MS));
          const outDir = route === '/' ? DIST : join(DIST, route);
          mkdirSync(outDir, { recursive: true });
          writeFileSync(join(outDir, 'index.html'), html);
          rendered++;
          console.log(`  ✓ ${route}`);
          break;
        } catch (err) {
          console.error(`  ✗ ${route} (attempt ${attempt}) — ${err.message}`);
          await restart(); // a hung or crashed page leaves the browser unusable
          if (attempt === 2) failed.push(route);
        }
      }
    }

    try { await browser.close(); } catch {}
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, routes.length) }, worker));

  server.close();
  console.log(`Done — ${rendered}/${routes.length} pages prerendered.`);
  if (failed.length) {
    // Fail the build: shipping a page without prerendered HTML hides it from Google.
    throw new Error(`${failed.length} route(s) failed after retry: ${failed.join(', ')}`);
  }
}

prerender().catch(err => {
  console.error('Prerender failed:', err.message);
  // Exit non-zero so the build (and the Vercel deploy) stops instead of
  // silently shipping pages without prerendered HTML.
  process.exit(1);
});
