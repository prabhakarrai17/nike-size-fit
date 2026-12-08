# Pegasus 43 phone page plan

Layout plan for a 375 x 667 phone, written before any code. Every section has a fixed height and a fixed top position, so nothing can move when photos, fonts or data arrive. Source data: `data/pegasus-43-stock.json` (26 sizes, one colorway, price $140.00).

The product name on the page is "Pegasus 43" under a placeholder brand wordmark. The stock file says "Nike Pegasus 43", but the project brief rules out Nike branding.

## Frame

- Viewport: 375 wide, 667 tall.
- Side margins: 16px, so content is 343px wide. The photo runs edge to edge at 375.
- Add to bag is pinned to the bottom edge. It is 72px tall (56px button plus 8px above and below) and sits at 595 to 667. The page scrolls behind it, and a 72px spacer at the end of the page keeps the last section clear of it.
- Zoom: the viewport meta tag allows pinch zoom. No `maximum-scale`, no `user-scalable=no`.
- Text: body 16px, nothing smaller than 14px.

## Vertical map

Positions are measured from the top of the page with every accordion collapsed.

| Order | Section | Top (px) | Height (px) | Bottom (px) |
|---|---|---|---|---|
| 1 | Header | 0 | 56 | 56 |
| 2 | Photo gallery | 56 | 281 | 337 |
| 3 | Name and price | 337 | 96 | 433 |
| 4a | Size heading | 433 | 32 | 465 |
| 4b | Size grid | 465 | 440 | 905 |
| 4c | Message line | 905 | 48 | 953 |
| 5 | Tech copy (collapsed) | 953 | 56 | 1009 |
| 6 | Reviews (collapsed) | 1009 | 56 | 1065 |
| | End spacer | 1065 | 72 | 1137 |
| | Add to bag (fixed to viewport) | 595 | 72 | 667 |

Total page height is 1137px collapsed.

### First screen

The visible area above the pinned bar is 0 to 595. The photo ends at 337, the name and price end at 433, and the size heading ends at 465. Row 1 of the grid runs 465 to 521 and row 2 runs 529 to 585, so two full rows of sizes are visible with 10px to spare above the bar. The first screen therefore shows the photo, name, price and the first row of sizes, with Add to bag pinned underneath.

## Section details

### Header (0 to 56)

Back button 44 x 44 at the left margin, brand wordmark centered in 16px text, bag button 44 x 44 at the right margin. The 56px height gives each 44px control 6px above and below.

### Photo gallery (56 to 337)

- A 4:3 box, 375 x 281, reserved before the image arrives. At 375 wide a true 4:3 is 281.25, so the box is set to 281 and the numbers in this plan stay whole.
- The box has a flat token-colored background, explicit `width` and `height` on the image, and `object-fit: cover`. A late photo fills the box and moves nothing.
- The first photo loads with high priority, since it is the largest thing on the first screen.
- Extra photos sit in a horizontal scroll-snap strip inside the same box. A "1 / N" chip (14px text) overlays the bottom right corner, so no row is added below the photo. Previous and next buttons, 44 x 44, overlay the left and right edges at mid height for people who cannot swipe.

### Name and price (337 to 433)

Padding 12px on top, then three lines: name at 20px (28px line, 349 to 377), colorway "Black/White-Volt" at 16px (24px line, 377 to 401), price "$140.00" at 20px (28px line, 401 to 429), then 4px of padding. Text is clamped to one line each so a long name cannot add height.

### Size grid (433 to 953)

**Heading (433 to 465).** 8px padding, then "Select size" at 16px with a 24px line.

**Grid (465 to 905).** All 26 sizes in `display_order`, 4 columns, 8px gaps.

- Each button is 80 x 56. Line one is the men's size (16px, for example "M 7") and line two is the women's size (16px, for example "W 8.5"). Two 20px lines plus 8px padding top and bottom make exactly 56.
- 26 sizes in 4 columns make 7 rows (6 full rows and a last row of 2).
- Height: 7 x 56 + 6 x 8 = 392 + 48 = **440px**.
- Width problem: 4 x 80 + 3 x 8 = 344px, but the content width is 343px. The grid uses four equal `1fr` columns, so each button is 79.75px wide. The column starts are x = 16, 103.75, 191.5 and 279.25. Every button is still far above 44px in both directions.

| Row | Display order | Top (px) | Bottom (px) |
|---|---|---|---|
| 1 | 1 to 4 | 465 | 521 |
| 2 | 5 to 8 | 529 | 585 |
| 3 | 9 to 12 | 593 | 649 |
| 4 | 13 to 16 | 657 | 713 |
| 5 | 17 to 20 | 721 | 777 |
| 6 | 21 to 24 | 785 | 841 |
| 7 | 25 and 26 | 849 | 905 |

Row 7 holds two buttons, and the two cells after them stay empty. Both are sold out.

**Message line (905 to 953).** A fixed 48px box with `role="status"` and `aria-live="polite"`, sized for two lines of 16px text with a 24px line height. It reserves its height whether or not it has text.

| Situation | Message |
|---|---|
| Nothing selected | Select a size. |
| Sold out size tapped | M 3.5 / W 5 is sold out. |
| Low stock size selected | M 9.5 / W 11. Only 2 left. |
| In stock size selected | M 7 / W 8.5 selected. |

### Tech copy (953 to 1009, collapsed)

A 56px row that is one tap target, with a chevron and the label "Tech details" at 16px. Tapping it opens a fixed 224px panel, so the section grows from 56 to 280 (953 to 1233). The panel text is 16px and scrolls inside the panel if it runs long.

### Reviews (1009 to 1065, collapsed)

A 56px row with the label "Reviews". It opens to a fixed 304px panel, so the section grows from 56 to 360. With tech copy collapsed, reviews run 1009 to 1369. With both open, reviews start at 1233 and end at 1593.

Both sections sit below the first screen. The height change happens right after a tap, so it counts as a user-initiated shift and adds nothing to layout shift. Neither section ever opens by itself.

### Add to bag (595 to 667)

Fixed to the bottom of the viewport. The button is 343 x 56 inside 16px side margins and 8px of vertical padding. The safe-area inset is added below the bar on phones with a home indicator. With no size selected the button keeps its full color and contrast and stays enabled. Tapping it scrolls the size grid into view and puts "Choose a size first." in the message line.

## Stock counts

26 sizes in total: 17 in stock, 5 low stock, 4 sold out. The 22 sizes that are not sold out can be selected.

**In stock (17).** M 4.5 / W 6, M 5 / W 6.5, M 5.5 / W 7, M 6 / W 7.5, M 6.5 / W 8, M 7 / W 8.5, M 7.5 / W 9, M 8 / W 9.5, M 8.5 / W 10, M 10.5 / W 12, M 11.5 / W 13, M 12 / W 13.5, M 12.5 / W 14, M 13 / W 14.5, M 13.5 / W 15, M 14 / W 15.5, M 14.5 / W 16.

**Low stock (5).**

| Size | Left | Message |
|---|---|---|
| M 4 / W 5.5 | 4 | Only 4 left |
| M 9 / W 10.5 | 3 | Only 3 left |
| M 9.5 / W 11 | 2 | Only 2 left |
| M 11 / W 12.5 | 5 | Only 5 left |
| M 15 / W 16.5 | 1 | Only 1 left |

**Sold out (4).** M 3.5 / W 5, M 10 / W 11.5, M 15.5 / W 17, M 16 / W 17.5.

The first button in row 1 is sold out, and the whole last row is sold out.

## Size button states

All four states are told apart by more than color.

| State | Look | Behavior |
|---|---|---|
| Default | Border, token text color | Tap selects |
| Selected | Thick border plus a filled background | Shown in the message line |
| Low stock | Same as default | Selectable. The message line says "Only N left" when it is selected |
| Sold out | Strike-through on both lines, muted text | `aria-disabled="true"`, cannot be selected. A tap shows "sold out" in the message line |
| Focus | 3px outline with 2px offset | Visible on keyboard focus for every state |

Sold out buttons use `aria-disabled` and not `disabled`, so they stay in the tab order and a tap can still put the message in the message line. The 56px height and 79.75px width are the same in every state, and borders are drawn inside the box so a selected border cannot change the size.

## Rules check

| Rule | How the plan meets it |
|---|---|
| 16px side margins | Content is 343px wide inside a 375px viewport. The photo is full bleed. |
| Tap targets at least 44 x 44 | Size buttons 79.75 x 56, header buttons 44 x 44, accordion rows 343 x 56, Add to bag 343 x 56, gallery arrows 44 x 44 |
| Body text 16px, nothing under 14px | Body, labels, size text and messages are 16px. The only 14px text is the photo counter chip. |
| Pinch zoom allowed | No zoom limits in the viewport meta tag |
| Layout shift 0 | Every section has a fixed height. The photo box, message line and accordions reserve their space. Fonts load with a size-matched fallback so text lines keep their 24px and 28px heights. |
| Shared tokens | Spacing (8, 12, 16), control height (56), grid gap (8), radius and state colors are defined once as tokens and reused |

## What the stock list does not cover

- Photos: how many there are, their file sizes, their alt text, and which one comes first. The 281px box is sized without them.
- Tech copy: no product description or specs exist in the file, so the 224px panel height is a placeholder until the real text is known.
- Reviews: no rating, review count or review text exists, so the 304px panel height and the collapsed row's content are placeholders.
- Launch date: every row carries `launch_date` 2026-12-10, but nothing says what the page does before that day. The page is being planned on 28 November, 12 days earlier. It is undecided whether Add to bag works before launch, turns into "Notify me", or shows "Available 10 Dec", and whether the 22 selectable sizes are purchasable now.
- Low stock rule: the file marks quantities 1 to 5 as low stock and 14 and above as in stock. The threshold itself is not stated.
- Low stock on the button face: a button has no room for a third line at 14px or larger beside the men's and women's sizes, so "Only N left" appears in the message line on selection. If it must be visible on every low stock button at once, the button needs to grow past 56px.
- Currency: the price is 140.00 with no currency code. The plan assumes dollars.
- EU sizes: the file has an EU size for every row, but the brief asks for men's and women's only, so EU is left out of the grid.
- Grid width: the requested 80px buttons with 8px gaps need 344px and the content has 343px, so the buttons are 79.75px wide.
- Sold out messaging: the file gives no restock date or notify option, so the message only says "sold out".
- Brand: the placeholder wordmark, logo and color palette are not defined yet.
