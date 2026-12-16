Live page: https://nike-size-fit.vercel.app/

# Pegasus 43 phone shoe page

A practice product page for a running shoe, built for phones first. The goal is to get a shopper to the right size without zooming or pinching. Stride Running is a made-up store, and this is not a real Nike page.

## What the page does

- Shows a photo gallery in a fixed 4:3 box, so nothing below it moves while the image loads.
- Lists all 26 sizes from `data/pegasus-43-stock.json` in a four-column grid. Every button is at least 44 px tall and shows the men's and women's US size.
- Marks sold-out sizes with a grey fill and a line through the label. They stay focusable, and tapping one says the size is sold out.
- Puts a small orange dot on low-stock sizes and says how many are left.
- Keeps an Add to bag button fixed at the bottom of the screen. If no size is picked, it scrolls to the grid and asks for one.
- Opens a bag sheet with quantities, a subtotal and a Remove button. It won't let you add more pairs than are in stock.

The tech details and reviews are sample text written for this page, and the page labels them that way.

## Targets

- Layout shift of 0 on load
- Body text at 16 px, nothing under 14 px
- Tap targets at least 44 by 44 px
- Lighthouse mobile scores of 90 or more for performance and 100 for accessibility

## Speed budget

`speed-budget.json` holds the three values the launch check reads: a performance score of at least 90, 0 px of size grid movement, and size buttons at least 44 px on their shorter side. The check settings are in `docs/slow-4g-mobile-check-profile.yaml`: a 375 x 812 phone at 3x, Slow 4G and a 4x CPU slowdown. `lighthouserc.json` uses the same settings.

To trace the size grid on that slow phone:

```bash
npm run build && npm run start
npm run trace
```

Add `-- --late-photo` to hold every photo back 4 seconds and confirm the grid still doesn't move.

## Automatic phone checks on every push

[`.github/workflows/phone-checks.yml`](.github/workflows/phone-checks.yml) runs on every push. It waits for the Vercel deployment that the push created: a preview URL for a branch, or the production build for `main`. Then it checks that deployment on the Slow 4G phone from the check profile:

- the size grid trace, which must show 0 px of movement
- the same trace with the photo held back 4 seconds
- mobile Lighthouse 3 times, where the median run must meet `speed-budget.json` and score 100 for accessibility

A red check on a branch means the change would break the budget, so it shouldn't be merged into `main`. The Lighthouse reports are saved with each run.

The workflow needs two repository secrets:

- `VERCEL_TOKEN`: a Vercel access token, so it can find the deployment for each commit
- `VERCEL_AUTOMATION_BYPASS_SECRET`: from Vercel's Deployment Protection settings, so it can open previews that sit behind Vercel login

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000 at a phone width, such as 375 px.

To build and run the Lighthouse checks:

```bash
npm run lhci
```

## Stack

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. The design tokens are in `src/app/globals.css`.

## Docs

- `docs/phone-page-plan.md` is the plan for the first screen and the size grid.
- `docs/build-prompt.md` is the prompt used to build this page with Claude Code.
