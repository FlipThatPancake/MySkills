# Builders' parts

Files inside a builder's skill folder that work alone on one section or one job.

**awwwards**: `references/motion.md` (hover, scroll, loader, page-transition recipes), `references/typography.md` (font library), `scripts/font.mjs` (fetch Fontshare or Google fonts), `scripts/photos.mjs` (Unsplash placeholder sheets), `scripts/og.mjs` (OG image). Companion skill `anatomy`: one isometric "how it works" figure.

**design-taste-frontend**: `scripts/start.mjs deal --page <software|gaming|tech|product|service|place>` (palette, fonts, layout), `scripts/photos.mjs` (licensed photos by trade, credits), `scripts/icons.mjs` (real brand icons as SVG), `scripts/consistency.mjs <url> --page <kind>` (browser checker for any page), `scripts/copy-lint.mjs`, `references/sections-library.md` (section recipes), `assets/components/fx-*` (ready effects: button, feature card, globe and more). Sibling skills by name: styles `minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design`, `gpt-taste`; image generation `imagegen-frontend-web`, `imagegen-frontend-mobile`, `image-to-code`, `brandkit`.

**impeccable**: `npx impeccable detect <dir|url>` runs its AI-slop and quality rules without an agent.
