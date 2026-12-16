# Launch notes

Live page: https://nike-size-fit.vercel.app/

Deployed on Vercel (free Hobby plan) from `main` of this repo. Checked on 16 December 2026.

## Size data

The page reads `data/pegasus-43-stock.json`, the 8 December 2026 stock snapshot. Each button's state comes from `stock_status`, not from the pair count.

| State | Count | Sizes (men's US) |
|---|---|---|
| In stock | 10 | 5.5, 6.5, 7, 7.5, 8, 9.5, 10.5, 11, 12, 12.5 |
| Low stock | 7 | 3.5 (1 left), 4 (2), 5 (4), 8.5 (3), 13 (5), 13.5 (2), 14.5 (3) |
| Sold out | 9 | 4.5, 6, 9, 10, 11.5, 14, 15, 15.5, 16 |

The live page shows the same counts: 17 buttons you can pick and 9 sold-out buttons, which are greyed out with a line through them.

## Mobile Lighthouse on the live URL

Settings from `docs/slow-4g-mobile-check-profile.yaml`: a 375 x 812 phone at 3x, Slow 4G (150 ms round trip, 1638.4 Kbps) and a 4x CPU slowdown, scored as mobile.

| Run | Performance | Accessibility | Layout shift | Largest content |
|---|---|---|---|---|
| 1 | 99 | 100 | 0 | 1.9 s |
| 2 | 100 | 100 | 0 | 1.6 s |
| 3 | 100 | 100 | 0 | 1.3 s |

The median run is saved as [lighthouse-live.html](lighthouse-live.html). Download it and open it in a browser to see the full report.

## Against speed-budget.json

| Key | Budget | Live result |
|---|---|---|
| `performance_score_min` | 90 | 99 to 100 |
| `size_grid_shift_px_max` | 0 | 0 px: the grid stays at 465 px from first paint to fully loaded |
| `size_button_min_px` | 44 | 56 px, sold-out buttons included |

The grid result comes from `npm run trace` against the live URL with the same phone, network and CPU settings. All five watched elements are on the page.

## Phone screenshot

[phone-size-tapped.png](phone-size-tapped.png) shows the live page on a 375 x 812 phone at 3x after tapping M 9.5. The button is selected, the message line says "M 9.5 / W 11 selected." and the bottom button reads "Add to bag: M 9.5 / W 11". `node scripts/phone-screenshot.mjs` makes it again.

## Notes

- The first Vercel deploy missed the 8 December stock commit because the push landed while the project was being imported. The next push to `main` redeployed it with the new stock.
- The repo is named `nike-size-fit`, not the `nike-pegasus-phone-page` named in the check profile.
