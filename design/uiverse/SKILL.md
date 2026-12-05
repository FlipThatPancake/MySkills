---
name: uiverse
description: "Use when a page needs an animated micro-interaction (button, loader, toggle, checkbox, card, input, switch) or the user wants ideas from Uiverse."
---

# Uiverse

Community library of about 4,500 small UI elements, mostly pure CSS with hover, active and loading animations. Each element page shows MIT License.

- Browse: https://uiverse.io/elements, or a category page such as https://uiverse.io/buttons. Element pages are `https://uiverse.io/<user>/<slug>`; the HTML and CSS appear on the page. No API.
- Where the cloud blocks the site, read it with Firecrawl scrape. The scrape returns static text, so judge motion from the CSS (`@keyframes`, `transition`, `:hover`), or open the page in a browser to watch it.
- Use an element as a reference for the motion idea: what moves, how long, which easing, what triggers it. Rebuild it in the project's own tokens, framework and naming. The project's design system decides colors, radii and fonts.
- Copy an element close to 1:1 only when the user asks for that exact element. Then keep the author's name in a comment.

Check before finishing: the animation respects `prefers-reduced-motion`, and the element fits the page's colors and type.
