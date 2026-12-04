---
name: orev-kit
description: "Use when a React page needs an animated, interactive widget (toggle, menu, date picker, card fan, swipe to delete, chat composer) from Kit, or when the user names Kit or kit.orevbajohn.me."
---

# Kit

38 hand-made animated React components (framer-motion, some with gsap) from kit.orevbajohn.me. A page `https://kit.orevbajohn.me/component/<slug>` gives the name, a one-line description and the original repo link; its code is not in the page text.

To get a component's code:

1. Fetch `https://kit.orevbajohn.me/` and read the `assets/index-<hash>.js` script it names.
2. In that script find ``"../components/<slug>.tsx":()=>E(()=>import(`./<slug>-<hash>.js`).then(e=>e.default)``. The other entry for the slug holds compiled code.
3. Fetch `https://kit.orevbajohn.me/assets/<slug>-<hash>.js`. The source is one template string, ``var e=`…`;export{e as default}``; unescape `` \` ``, `\$` and `\\`.
4. If the source uses `var(--k-`, fetch `tokens-<hash>.js` the same way: CSS variables with a light and a dark look. Add them to the project or map them to its own tokens.

Hashes change on deploy, so look them up each time. A plain fetch is enough; a renderer returns only preview text. Cloud sessions need `kit.orevbajohn.me` in allowed hosts.

- The component fills a positioned box (`position:absolute; inset:0`), so render it inside one.
- If it imports `../sound/sound`, drop the import and its `play(...)` calls; the helper is not included.
- Components built from a larger app link that app's repo on the page; take the extra files from there.
- Copy into the user's project only; never into this repo.
