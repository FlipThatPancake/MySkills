---
name: space-type
description: "Use when a design wants animated or generative type (title cards, hero words, posters, motion typography) or the user names Space Type Generator."
---

# Space Type Generator

https://spacetypegenerator.com: browser tool that sets typed text in ~24 animated generative modes. Modes: Cylinder, Field, Stripes, Coil, Flag, Morisawa, Cascade, Ribbon, Layers, Danger, String, Badge, Clutter, Construct, Snap, Flash, Pow, Crash, Vessel, Shine, Boost, BoxSquad. Each mode is a page, `https://spacetypegenerator.com/<mode>` (lowercase).

It has no API or code to copy and no stated license. Its pages are visual, so a scrape returns only mode names; to see a mode, open it in a browser (the user's Mac browser tools, if present) or ask the user for a screenshot or recording.

Use it as a style vocabulary: name a mode as the reference ("Ribbon-like type that folds and twists along a path"), then build the effect yourself in CSS/SVG, canvas or Three.js (text on a cylinder, wave offset per letter, stripe masks, shine sweep). Keep the text real and legible at rest.

If the user wants the actual output, they generate and export it on the site; Claude then places the exported video/image.

Check before finishing: the animated type stays readable, has a static fallback, and respects `prefers-reduced-motion`.
