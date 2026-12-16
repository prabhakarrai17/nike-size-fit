// Loads the page the way docs/slow-4g-mobile-check-profile.yaml describes a
// phone trace (375 x 812 at 3x, mobile, Slow 4G, 4x CPU slowdown) and reports
// what the launch check reads: how far the size grid moves from first paint to
// fully loaded, the smallest size button, the largest-content element, and
// every layout shift with the element that caused it.
//
// Usage: node scripts/grid-trace.mjs [url] [--late-photo]
//   url defaults to http://localhost:3000/
//   --late-photo holds every photo back 4 seconds, to prove its space is saved

import fs from "node:fs";
import puppeteer from "puppeteer-core";

const args = process.argv.slice(2);
const latePhoto = args.includes("--late-photo");
const url = args.find((a) => !a.startsWith("--")) ?? "http://localhost:3000/";
const budget = JSON.parse(fs.readFileSync(new URL("../speed-budget.json", import.meta.url)));

const chromePath =
  process.env.CHROME_PATH ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "/usr/bin/google-chrome");
// Lets the script open Vercel previews that sit behind Vercel login.
const bypassHeaders = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
  ? { "x-vercel-protection-bypass": process.env.VERCEL_AUTOMATION_BYPASS_SECRET }
  : {};

// Same values as lighthouse_settings in the profile, in DevTools units.
const kbps = (n) => (n * 1024) / 8; // kilobits per second to bytes per second
const network = {
  offline: false,
  latency: 562.5,
  downloadThroughput: kbps(1474.56),
  uploadThroughput: kbps(675),
};

const watched = ["size-grid", "size-button", "size-button-sold-out", "main-photo", "price"];

// Runs in the page before any of its own code. Records the grid's top edge on
// every frame, plus layout shifts and the largest-content element.
function recorder() {
  const log = { gridTops: [], shifts: [], lcp: null, firstPaint: null };
  window.__gridTrace = log;

  const describe = (node) => {
    if (!node || node.nodeType !== 1) return "(text or removed node)";
    const id = node.getAttribute("data-testid");
    return id ? `[data-testid="${id}"]` : `<${node.tagName.toLowerCase()} class="${node.className}">`;
  };

  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      log.shifts.push({
        time: Math.round(e.startTime),
        value: e.value,
        hadRecentInput: e.hadRecentInput,
        sources: (e.sources ?? []).map((s) => ({
          node: describe(s.node),
          from: Math.round(s.previousRect.y),
          to: Math.round(s.currentRect.y),
        })),
      });
    }
  }).observe({ type: "layout-shift", buffered: true });

  new PerformanceObserver((list) => {
    const last = list.getEntries().at(-1);
    log.lcp = { time: Math.round(last.startTime), element: describe(last.element) };
  }).observe({ type: "largest-contentful-paint", buffered: true });

  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      if (e.name === "first-paint") log.firstPaint = Math.round(e.startTime);
    }
  }).observe({ type: "paint", buffered: true });

  const tick = () => {
    const grid = document.querySelector('[data-testid="size-grid"]');
    if (grid) {
      const top = grid.getBoundingClientRect().top + window.scrollY;
      const prev = log.gridTops.at(-1);
      if (!prev || prev.top !== top) log.gridTops.push({ time: Math.round(performance.now()), top });
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: process.env.CI ? ["--no-sandbox"] : [],
});
try {
  const page = await browser.newPage();
  const cdp = await page.createCDPSession();
  await page.setExtraHTTPHeaders(bypassHeaders);
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp.send("Network.emulateNetworkConditions", network);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.evaluateOnNewDocument(recorder);
  if (latePhoto) {
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const isPhoto = req.resourceType() === "image" || req.url().includes("/_next/image");
      if (isPhoto) setTimeout(() => req.continue(), 4000);
      else req.continue();
    });
  }

  await page.goto(url, { waitUntil: "networkidle0", timeout: 120_000 });
  await new Promise((r) => setTimeout(r, 1500)); // let late paints and shifts land

  const result = await page.evaluate((ids) => {
    const found = Object.fromEntries(ids.map((id) => [id, document.querySelectorAll(`[data-testid="${id}"]`).length]));
    const buttons = [...document.querySelectorAll('[data-testid="size-button"], [data-testid="size-button-sold-out"]')];
    const sizes = buttons.map((b) => {
      const r = b.getBoundingClientRect();
      return Math.min(r.width, r.height);
    });
    const textSizes = [...document.body.querySelectorAll("*")]
      .filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      .filter((el) => el.getClientRects().length && !el.closest(".sr-only"))
      .map((el) => parseFloat(getComputedStyle(el).fontSize));
    return { found, smallestText: Math.min(...textSizes), smallestButton: Math.min(...sizes), buttonCount: buttons.length, trace: window.__gridTrace };
  }, watched);

  const tops = result.trace.gridTops.map((t) => t.top);
  const gridMove = tops.length ? Math.max(...tops) - Math.min(...tops) : null;
  const cls = result.trace.shifts.filter((s) => !s.hadRecentInput).reduce((n, s) => n + s.value, 0);

  console.log(`URL: ${url}${latePhoto ? "  (photos held back 4 s)" : ""}`);
  console.log("Phone: 375 x 812 at 3x, mobile. Network: Slow 4G (562.5 ms latency, 1474.56 Kbps down). CPU: 4x slower.\n");
  console.log("Watched elements found:");
  for (const [id, n] of Object.entries(result.found)) console.log(`  ${n ? "yes" : "NO "}  ${id} (${n})`);
  console.log(`\nFirst paint: ${result.trace.firstPaint} ms`);
  console.log(`Largest content: ${result.trace.lcp?.element} at ${result.trace.lcp?.time} ms`);
  console.log(`Size grid top over time: ${result.trace.gridTops.map((t) => `${t.top}px @ ${t.time} ms`).join(", ")}`);
  console.log(`Size grid movement: ${gridMove} px (budget ${budget.size_grid_shift_px_max})`);
  console.log(`Smallest size button: ${result.smallestButton.toFixed(2)} px across ${result.buttonCount} buttons (budget ${budget.size_button_min_px})`);
  console.log(`Smallest visible text: ${result.smallestText} px (target 14, body 16)`);
  console.log(`Layout shift score: ${cls.toFixed(4)}`);
  for (const s of result.trace.shifts) {
    console.log(`  shift ${s.value.toFixed(4)} at ${s.time} ms${s.hadRecentInput ? " (after input)" : ""}`);
    for (const src of s.sources) console.log(`    ${src.node}: y ${src.from} -> ${src.to}`);
  }

  const failures = [];
  for (const [id, n] of Object.entries(result.found)) if (!n) failures.push(`${id} not found`);
  if (gridMove === null || gridMove > budget.size_grid_shift_px_max) failures.push(`grid moved ${gridMove}px`);
  if (result.smallestButton < budget.size_button_min_px) failures.push(`button ${result.smallestButton}px`);
  if (result.smallestText < 14) failures.push(`text ${result.smallestText}px`);
  console.log(failures.length ? `\nFAIL: ${failures.join("; ")}` : "\nPASS: size grid stayed still and every button meets the budget");
  process.exitCode = failures.length ? 1 : 0;
} finally {
  await browser.close();
}
