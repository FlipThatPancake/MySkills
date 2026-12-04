---
name: design-taste-frontend
description: "Use when building or restyling a company, product, shop or SaaS site with real photos, or when the user names design-taste-frontend."
source: Leonxlnx/taste-skill
---

# design-taste-frontend

Company, product, shop, café, studio or SaaS site with real photos and product UI; also restyles an existing page.

Install on demand (about 40 MB): `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend -a claude-code -a codex -y`. Parts that work alone on one section or job:
- `scripts/start.mjs deal --page <software|gaming|tech|product|service|place>`: palette, fonts, layout.
- `scripts/photos.mjs`: licensed photos by trade, with credits. `scripts/icons.mjs`: real brand icons as SVG.
- `scripts/consistency.mjs <url> --page <kind>`: browser checker for any page. `scripts/copy-lint.mjs`.
- `references/sections-library.md`: section recipes. `assets/components/fx-*`: ready effects (button, feature card, globe and more).
