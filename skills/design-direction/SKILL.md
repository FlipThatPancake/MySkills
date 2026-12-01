---
name: design-direction
description: "Use when building, redesigning, critiquing, scoring or polishing a website, web app or screen, or improving one aspect of a page or part (type, colour, layout, copy), to suggest a design skill and the command for that step: awwwards, jury, design-taste-frontend (taste) or impeccable."
---

# Design direction

## Use
- User names an entry, command or part (naming counts as the yes): if missing, install it with design-install, then read its `SKILL.md` and follow it. A request only to install ends after the install.
- User asks for suggestions: offer 1–3 entries, each with the command or part to use and one line on why. Install on the user's yes, with design-install.
- While working, offer where an entry changes the result: a new page or app, a redesign, a review, a final polish, a tweak to one part. For one small element, add a single line naming the fitting command and carry on.
- An entry the user declined stays out for the rest of the task.
- One builder per page: awwwards, design-taste-frontend and an impeccable build each run a whole build and write their own `DESIGN.md`. jury and impeccable's other commands pair with any builder.
- One part or aspect: impeccable `<command> <target>` changes only that target. One section: offer a builder's parts, not its full run.

## Entries

**awwwards** — award-level showcase site (portfolio, studio, launch) from one line: concept, art direction, Next.js or Astro with GSAP and WebGL, browser QA with a blind critic. `/awwwards <brief>`. Parts: `references/motion.md` (hover, scroll, loader, page-transition recipes), `references/typography.md` (font library), `scripts/font.mjs` (fetch Fontshare or Google fonts), `scripts/photos.mjs` (Unsplash placeholder sheets), `scripts/og.mjs` (OG image).

**jury** — scores any site (URL or local build) as an Awwwards jury would, with a ranked fix list. `/jury <url>`; several URLs compare side by side.

**design-taste-frontend** — company, product, shop, café, studio or SaaS site with real photos and product UI, one section per screen; also audits and redesigns an existing page. Parts: `scripts/start.mjs deal --page <software|gaming|tech|product|service|place>` (palette, fonts, layout), `scripts/photos.mjs` (licensed photos by trade, credits), `scripts/icons.mjs` (real brand icons as SVG), `scripts/consistency.mjs <url> --page <kind>` (browser checker for any page), `scripts/copy-lint.mjs`, `references/sections-library.md` (section recipes), `assets/components/fx-*` (ready effects: button, feature card, globe and more). Siblings by name: style skills (minimalist, brutalist, high-end) and image-generation skills.

**impeccable** — design vocabulary for existing UI, web or native (set `## Platform` in `PRODUCT.md`). `/impeccable <command> <target>`:
- plan: `shape` (UX before code), `document` (`DESIGN.md` from existing UI), `extract` (patterns into the design system)
- review: `critique` (scored UX review), `audit` (accessibility, performance, theming, responsive, P0–P3)
- steer: `bolder`, `quieter`, `distill`, `colorize`, `typeset`, `layout`, `animate`, `delight`, `overdrive` (shaders, spring physics, scroll effects)
- finish: `polish`, `harden` (errors, i18n, overflow), `clarify` (copy), `adapt` (screen sizes), `optimize` (speed), `onboard` (first run, empty states)
- iterate: `live` (pick an element in the running page, cycle variants), `generate`
- without an agent: `npx impeccable detect <dir|url>` (AI-slop and quality rules)
