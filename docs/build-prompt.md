Build the Pegasus 43 product page in this Next.js app (App Router, React 19, TypeScript, Tailwind 4), following docs/phone-page-plan.md and reading sizes from data/pegasus-43-stock.json. Design it for a 375 x 667 phone first.

Page, top to bottom:
- Header, 56px: back button and bag button, each 44 x 44, with the store name "Stride Running" in the middle. Do not use any Nike logo, swoosh or real product photos.
- Photo gallery: a 4:3 box (375 x 281, aspect-ratio 4/3) that holds its space before the image loads, with a light grey background. Make 3 simple SVG running shoe illustrations in public/ and show them with next/image, giving width and height. The first one loads with priority. Swipe between them with scroll-snap, and put a "1 / 3" counter on top of the photo, not below it.
- Name and price, 96px: "Pegasus 43", the colour "Black/White-Volt", and the price formatted from the data as "$140".
- "Select size" heading, then the size grid, then a message line, then collapsed "Tech details" and "Reviews" rows (56px each) that open only on a tap, using placeholder text.
- Add to bag fixed to the bottom: a 343 x 56 button in a 72px bar, plus the safe-area inset. Add bottom padding to the page so the bar never covers content.

Size grid:
- All 26 sizes from the JSON in display_order, rendered on the server so the grid is complete in the first HTML.
- 4 equal columns with 8px gaps, each button 56px tall. Line one is the men's size ("M 9.5") at 16px, line two the women's size ("W 11") at 14px.
- It is one radio group labelled "Select size". Each button's accessible name includes its stock, for example "M 9.5, W 11, only 2 left" or "M 10, W 11.5, sold out".
- Available: white background, 1px border at least 3:1 against white, near-black text.
- Selected: black background, white text. Draw the selected ring with an inset box-shadow so the button's size never changes.
- Low stock (stock_status "low_stock"): looks like available, plus a small dot in the top right corner.
- Sold out: stays in its place in the grid, greyed out (light grey background, grey text that still reaches 4.5:1), with a strike-through on both lines. Use aria-disabled, not disabled, so it can still be focused. It can't be selected, and a tap shows "M 10 / W 11.5 is sold out." in the message line.
- Focus: a 3px outline with a 2px offset, visible on every state.

Message line: a fixed 48px box under the grid with role="status" and aria-live="polite". It shows "Only 2 left in M 9.5 / W 11." for low stock, "M 7 / W 8.5 selected." for others, and the sold out message.

Add to bag: always full colour and enabled. With no size picked, a tap scrolls the grid into view and shows "Choose a size first." With a size picked it reads "Add to bag: M 9.5 / W 11".

Rules:
- Put the spacing, control heights, radius, text sizes and state colours in the Tailwind theme in globals.css as tokens, and use them instead of one-off values.
- Export a viewport with width=device-width and initial-scale=1. No maximum-scale and no user-scalable=no.
- Body text 16px, nothing under 14px. No sideways scrolling at 320px wide.
- Keep the Geist font from next/font. Light theme only.
- Set the page title to "Pegasus 43 | Stride Running", and add a footer line: "Practice project. Not a real store."
- Nothing may move after the first paint: layout shift must be 0.

When you're done, run npm run lint and npm run build and fix anything that fails. Don't commit.
