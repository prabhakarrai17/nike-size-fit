# Slow 4G phone trace prompt

The prompt below is for Claude Code with the Chrome DevTools MCP connected. The settings match `lighthouse_settings` in [slow-4g-mobile-check-profile.yaml](slow-4g-mobile-check-profile.yaml), so the trace measures the page the same way the launch check does.

## Prompt

Start the production build with `npm run build` and `npm run start`, then use the Chrome DevTools MCP to record a performance trace of http://localhost:3000/ from a cold load. Set these before you record:

- Viewport 375 x 812 CSS px, device pixel ratio 3, mobile on, touch on
- Network: Slow 4G (150 ms round trip, 1638.4 Kbps)
- CPU: 4x slowdown
- Cache disabled

Do not judge the size grid from a desktop or unthrottled trace.

From the trace, tell me:

1. The top edge of `[data-testid="size-grid"]` at first paint and when the page is fully loaded, and the difference in CSS px.
2. Every layout shift, with its time, score and the element that moved or caused it. Look hardest at `[data-testid="main-photo"]`, `[data-testid="price"]` and any web font.
3. The largest-content element and when it painted. It should be `[data-testid="main-photo"]`.
4. The smallest width or height of any `[data-testid="size-button"]` or `[data-testid="size-button-sold-out"]`.
5. Whether all five watched elements are on the page: size-grid, size-button, size-button-sold-out, main-photo and price.

Compare the results with `speed-budget.json`. If the grid moves at all, find what arrived late, save its space ahead of time (a fixed box, a reserved height or a font fallback with matching metrics), and trace again until the grid moves 0 px. Don't change `speed-budget.json` to make a check pass.

When you're done, run `npm run lint`, `npm run build` and `npm run lhci`. Then report the files you changed, the before and after grid position, the Lighthouse scores, and anything you couldn't fix. Don't commit.

## Without the MCP

`npm run trace` runs [scripts/grid-trace.mjs](../scripts/grid-trace.mjs) with the same phone, network and CPU settings, and prints the same five answers. Add `--late-photo` to hold every photo back 4 seconds and confirm its space is saved.
