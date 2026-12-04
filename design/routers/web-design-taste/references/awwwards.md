---
description: "Use when building an award-style showcase site (portfolio, studio, launch), or when the user names Awwwards."
source: juliobsz/skills
---
# awwwards

Award-level showcase site (portfolio, studio, launch) from one line, Next.js or Astro with GSAP and WebGL. `/awwwards <brief>`.

Install on demand: `npx skills add juliobsz/skills --skill awwwards -a claude-code -a codex -y`. Parts that work alone on one section or job, inside its skill folder:
- `references/motion.md`: hover, scroll, loader and page-transition recipes.
- `references/typography.md`: font library.
- `scripts/font.mjs` fetches Fontshare or Google fonts; `scripts/photos.mjs` makes Unsplash placeholder sheets; `scripts/og.mjs` makes the OG image.
- Companion skill `anatomy` (`npx skills add wheresryan22/anatomy -a claude-code -a codex -y`): one isometric "how it works" figure.
