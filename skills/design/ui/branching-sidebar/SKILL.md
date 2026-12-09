---
name: branching-sidebar
description: Use when a docs sidebar or table of contents should track the current section with a branching line and a dot, as on Hairline’s Skills page.
---

# Branching sidebar

Open [the demo](assets/demo.html). At desktop width, jump within a group, then jump to a different group. Compare the line drawing and dot with [Hairline’s Skills sidebar](https://hairline.lucasmarkes.com/skills#install).

## Adapt the sidebar

- Start with the grouped anchor markup in the demo and [sidebar.css](assets/sidebar.css). Use 12 px group labels and 13 px links as a starting point. Vertically center the rail beside the reading column on desktop, give it room to scroll on short viewports, and place it above the content on narrow screens.
- Keep native hash links in section order and set `aria-current="location"` on the current link immediately. Use [sidebar.js](assets/sidebar.js) to track sections as the page scrolls. If the project already tracks the current section, use that state to drive both the link and the stroke.
- Keep the neutral tree visible. Reveal the colored trunk by moving the bottom edge of its clip, then reveal the elbow into the current row and pop in the dot. Overlap the three beats. Measure the branch against the rendered row center so wrapped labels still align. Retarget the transitions on quick jumps and keep labels, hit areas, and focus rings stationary.
- Show the settled indicator immediately on initial load and with reduced motion.

## Verify the result

Run [check-sidebar.mjs](scripts/check-sidebar.mjs) with Node 22+, Chrome, and `playwright-core` available to Node. Run `node <skill>/scripts/check-sidebar.mjs [screenshot-directory]`. Set `CHROME_PATH` if Chrome is installed in a nonstandard location.

The checker exercises the bundled demo and saves screenshots. Inspect them for a continuous stroke and a dot centered beside wrapped text. In the integrated page, load a section by hash, jump quickly between groups, navigate by keyboard, resize until a label wraps, and enable reduced motion. Check that the old group returns to neutral.
