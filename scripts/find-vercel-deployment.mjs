// Finds the Vercel deployment built from one git commit and waits until it is
// ready, then prints its URL. GitHub Actions uses this to test the exact
// preview (or production) build that a push created.
//
// Usage: node scripts/find-vercel-deployment.mjs <commit-sha>
// Needs VERCEL_TOKEN. Optional: VERCEL_PROJECT (default nike-size-fit),
// VERCEL_SCOPE (the team slug, if the project sits under a team) and
// WAIT_MINUTES (default 15).

import fs from "node:fs";

const sha = process.argv[2] ?? process.env.GITHUB_SHA;
const token = process.env.VERCEL_TOKEN;
const project = process.env.VERCEL_PROJECT ?? "nike-size-fit";
const scope = process.env.VERCEL_SCOPE;
const waitMs = Number(process.env.WAIT_MINUTES ?? 15) * 60_000;

if (!token) {
  console.error("VERCEL_TOKEN is not set. Add it under the repo's Settings > Secrets and variables > Actions.");
  process.exit(1);
}
if (!sha) {
  console.error("Pass the commit SHA to look for.");
  process.exit(1);
}

async function listDeployments(withScope) {
  const params = new URLSearchParams({ app: project, limit: "30" });
  if (withScope && scope) params.set("slug", scope);
  const res = await fetch(`https://api.vercel.com/v6/deployments?${params}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Vercel API ${res.status}: ${await res.text()}`);
  return (await res.json()).deployments ?? [];
}

async function findDeployment() {
  // Try the token's own account first, then the team scope if one is set.
  for (const withScope of scope ? [false, true] : [false]) {
    const match = (await listDeployments(withScope)).find((d) => d.meta?.githubCommitSha === sha);
    if (match) return match;
  }
  return null;
}

const started = Date.now();
let last = "";
while (Date.now() - started < waitMs) {
  const deployment = await findDeployment();
  const state = deployment ? (deployment.state ?? deployment.readyState) : "NOT_FOUND";
  if (state !== last) {
    console.log(`Deployment for ${sha.slice(0, 7)}: ${state}${deployment ? ` (${deployment.target ?? "preview"})` : ""}`);
    last = state;
  }
  if (state === "READY") {
    const url = `https://${deployment.url}/`;
    console.log(`Ready: ${url}`);
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `url=${url}\n`);
    process.exit(0);
  }
  if (state === "ERROR" || state === "CANCELED") {
    console.error(`The Vercel build for ${sha.slice(0, 7)} ended as ${state}, so there is nothing to test.`);
    process.exit(1);
  }
  await new Promise((r) => setTimeout(r, 15_000));
}

console.error(`No ready Vercel deployment for ${sha.slice(0, 7)} after ${waitMs / 60_000} minutes.`);
process.exit(1);
