---
name: find-icons
description: "Use when the user asks to find, pick, download or add icons, logos, emoji, 3D or animated icons for a project."
---

# Find icons

Default source is Iconify: about 290 open icon sets (590,000 icons) behind one free URL scheme, no key.

- Search: `https://api.iconify.design/search?query=home&limit=32` (add `&prefixes=lucide,tabler` to limit sets). Each hit is `prefix:name`.
- Fetch: `https://api.iconify.design/{prefix}/{name}.svg` (optional `?color=%23ffffff&width=24`).
- Sets and their licenses: `https://api.iconify.design/collections` (each set lists its `license`).
- Names differ between sets (`home` vs `house`); search again with a synonym before switching sets.

Pick the set by the app's look, not by the first hit. A project uses one set, or one set per style (outline UI icons plus a duotone set for feature art). Ask which look the user wants when the project shows none; otherwise match its existing set.

Common prefixes: `lucide`, `tabler`, `ph` (Phosphor), `heroicons`, `iconoir`, `material-symbols`, `ri` (Remix), `icon-park-outline`, `mdi`, `solar`, `hugeicons`, `fluent`, `carbon`, `bi` (Bootstrap), `fa6-solid`, `streamline-*`, `logos` and `simple-icons` (brands), `fluent-emoji`, `noto`, `openmoji`, `game-icons`.

## Licenses

Read the set's license before saving any icon. MIT, ISC, Apache 2.0, CC0 and OFL need no credit. If the license is CC BY, CC BY-SA or GPL, tell the user and add the credit line the license asks for next to the icons. Brand logos are trademarks; use them only to refer to that brand.

## When Iconify is not enough or not reachable

Read [references/other-sources.md](references/other-sources.md) for brand logos, animated icons (Lordicon), 3D icons (Thiings), emoji, the Nucleo free families, icon MCP servers, and the npm or GitHub fallback when `api.iconify.design` is blocked. It also lists which sources need the user to sign in or create a key; tell the user before relying on one.

## Saving

Save the SVG into the project's icon folder, or inline it, in the form the project already uses (React component, sprite, plain file). The user's own build decides the form. Check: each saved icon's set and license are known.
