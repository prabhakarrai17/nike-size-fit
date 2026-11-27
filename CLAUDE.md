# Nike size fit (Zero University scenario)

Practice brief from Zero University: get phone shoppers to the right running shoe size without pinching. Late-loading photos push the size buttons down, so shoppers tap the wrong size, give up or return shoes. The page has to read without zooming, keep its size grid still, and fit every button to a thumb.

This project has nothing to do with GitLab. Keep it in this folder and commit after every stage. An earlier scenario (Airbnb guest) was lost when the Zero desktop app updated, so the work must never live only inside that app.

## Stack

Next.js App Router, React 19, TypeScript, Tailwind CSS 4, Lighthouse CI, Chrome DevTools MCP, GitHub, Vercel.

## Targets

- Cumulative Layout Shift of 0 on a throttled phone. Every image slot reserves its space before the photo loads.
- Size buttons and other controls at least 44 by 44 CSS px, with visible focus, selected, sold-out and disabled states.
- Body text 16px or larger. The viewport never blocks pinch zoom.
- Lighthouse mobile scores of 90 or more for performance and 100 for accessibility.
- Spacing, sizing and state rules live as shared tokens, not one-off values.

## Branding

Use a placeholder brand. No Nike logo, swoosh or real product photos on the page.

## Commands

```sh
npm run dev
npm run build
npm run lhci
```
