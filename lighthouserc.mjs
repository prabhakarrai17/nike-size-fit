// Lighthouse CI config for the Pegasus 43 page.
//
// Locally (`npm run lhci`) it starts the production build and checks
// http://localhost:3000/. In GitHub Actions, LHCI_URL is the Vercel deployment
// for the pushed commit, so the check runs against the real preview or live page.
//
// The phone, network and CPU settings are lighthouse_settings from
// docs/slow-4g-mobile-check-profile.yaml. The performance floor comes from
// speed-budget.json, so the budget lives in one place.

import fs from "node:fs";

const budget = JSON.parse(fs.readFileSync(new URL("./speed-budget.json", import.meta.url), "utf8"));
const target = process.env.LHCI_URL;
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

const config = {
  ci: {
    collect: {
      ...(target
        ? { url: [target] }
        : {
            url: ["http://localhost:3000/"],
            startServerCommand: "npm run start",
            startServerReadyPattern: "Ready",
          }),
      numberOfRuns: 3,
      settings: {
        formFactor: "mobile",
        throttlingMethod: "simulate",
        throttling: {
          rttMs: 150,
          throughputKbps: 1638.4,
          requestLatencyMs: 562.5,
          downloadThroughputKbps: 1474.56,
          uploadThroughputKbps: 675,
          cpuSlowdownMultiplier: 4,
        },
        screenEmulation: { width: 375, height: 812, deviceScaleFactor: 3, mobile: true, disabled: false },
        // Lets the check open Vercel previews that sit behind Vercel login.
        ...(bypass ? { extraHeaders: JSON.stringify({ "x-vercel-protection-bypass": bypass }) } : {}),
        ...(process.env.CI ? { chromeFlags: "--no-sandbox" } : {}),
      },
    },
    assert: {
      assertions: {
        // Judged on the median of the 3 runs, not the best one.
        "categories:performance": [
          "error",
          { minScore: budget.performance_score_min / 100, aggregationMethod: "median" },
        ],
        "categories:accessibility": ["error", { minScore: 1, aggregationMethod: "median" }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.01, aggregationMethod: "median" }],
        "target-size": "error",
        "meta-viewport": "error",
      },
    },
    upload: {
      target: "filesystem",
      outputDir: ".lighthouseci/reports",
    },
  },
};

export default config;
