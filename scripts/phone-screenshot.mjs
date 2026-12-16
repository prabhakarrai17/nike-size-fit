// Opens the page on a 375 x 812 phone at 3x, taps one size and saves a
// screenshot that shows the price, the size grid, the message line and the
// Add to bag bar.
//
// Usage: node scripts/phone-screenshot.mjs [url] [size] [output]
//   defaults: https://nike-size-fit.vercel.app/  "M 9.5"  docs/phone-size-tapped.png

import puppeteer from "puppeteer-core";

const [url = "https://nike-size-fit.vercel.app/", size = "M 9.5", output = "docs/phone-size-tapped.png"] =
  process.argv.slice(2);
const chromePath =
  process.env.CHROME_PATH ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "/usr/bin/google-chrome");
// Lets the script open Vercel previews that sit behind Vercel login.
const bypassHeaders = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
  ? { "x-vercel-protection-bypass": process.env.VERCEL_AUTOMATION_BYPASS_SECRET }
  : {};

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: process.env.CI ? ["--no-sandbox"] : [],
});
try {
  const page = await browser.newPage();
  await page.setExtraHTTPHeaders(bypassHeaders);
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await page.goto(url, { waitUntil: "networkidle0" });

  const button = `[role="radio"][aria-label^="${size},"], [role="radio"][aria-label="${size}"]`;
  const productTop = await page.$eval('[data-testid="price"]', (el) => el.parentElement.getBoundingClientRect().top);
  await page.evaluate((y) => window.scrollTo(0, y), productTop - 8);
  await page.tap(button);
  await new Promise((r) => setTimeout(r, 400));

  const state = await page.$eval(button, (el) => ({
    label: el.getAttribute("aria-label"),
    checked: el.getAttribute("aria-checked"),
    message: document.querySelector('[role="status"]').textContent,
  }));
  await page.screenshot({ path: output });
  console.log(`Tapped ${state.label} (aria-checked ${state.checked}). Message: "${state.message}". Saved ${output}`);
} finally {
  await browser.close();
}
