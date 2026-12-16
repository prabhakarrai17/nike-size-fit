# Vercel launch and Lighthouse prompt

The prompt below is for Claude Code, run in this project folder. The Vercel project `nike-size-fit` is already imported from `prabhakarrai17/nike-size-fit` on the free Hobby plan, and it deploys `main`.

## Prompt

Put the Pegasus 43 page live on Vercel and check it on a phone.

Size data: use `data/pegasus-43-stock.json`, which holds the 8 December 2026 snapshot. Before you deploy, confirm the file has 26 rows: 10 `in_stock`, 7 `low_stock` and 9 `sold_out`. The sold-out sizes are M 4.5, 6, 9, 10, 11.5, 14, 15, 15.5 and 16. Read each size's state from `stock_status`, never from `stock_quantity`. Don't edit the stock file.

1. Run `npm run lint` and `npm run build`, and fix anything that fails.
2. Check that `main` on GitHub matches this folder, so Vercel deploys this exact code. Wait until the production deployment is ready, then give me the live URL.
3. Open the live URL at 375 x 812 and check that all 26 size buttons are there in display order, the 9 sold-out sizes are greyed out with a line through them, and the 7 low-stock sizes show a dot.
4. Run mobile Lighthouse on the live URL with the settings in `docs/slow-4g-mobile-check-profile.yaml`: 375 x 812 at 3x, Slow 4G and a 4x CPU slowdown. Run it 3 times and report the performance, accessibility and layout shift results for each run. Compare them with `speed-budget.json`. Save the median report as `docs/lighthouse-live.html`.
5. Run `npm run trace` against the live URL and report how far the size grid moves. It must be 0 px.
6. Tap M 9.5, which is in stock, and save a phone screenshot as `docs/phone-size-tapped.png` that shows the size selected and the message line.
7. Add the live URL as the first line of the README.

Then report the live URL, the three Lighthouse scores, the grid movement, the screenshot path and anything that failed. Commit the README, report and screenshot, but ask me before you push.
