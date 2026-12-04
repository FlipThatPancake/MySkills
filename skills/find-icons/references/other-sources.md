# Other icon sources

Use these when Iconify has no fit. Where a license is limited (credit required, personal use only), tell the user before using the icon and add the credit where the license asks.

## Needs nothing from the user

| Source | What | Fetch | License |
|-|-|-|-|
| SVGL | 685 brand logos, light and dark variants | `https://api.svgl.app` (JSON list) and `https://svgl.app/library/{name}.svg` | logos belong to their brands |
| Simple Icons | about 3,400 mono brand logos | `npm simple-icons`, or Iconify `simple-icons` | CC0 |
| SVG Logos | about 2,000 colour logos | Iconify `logos` | CC0 |
| theSVG | 7,900+ logos, icons, flags | CDN and CLI at github.com/glincker/thesvg | MIT |
| Lordicon | 9,700 free animated icons (Lottie), 49,000 with PRO | CDN player `@lordicon/web`; icon JSON from lordicon.com/icons | commercial use OK, **credit to Lordicon required** on the free plan. Downloading may need a free account (unverified). |
| Morphicons | not an icon source: `npm install morphicons` animates a morph between two icons (Lucide, Tabler, Heroicons, Material Symbols, Phosphor) | npm | see its repo |
| Thiings | 13,000+ 3D icons (avif/png) | image URLs on thiings.co/things; no API | **personal use free; commercial needs the paid lifetime license** |
| Nucleo free families | glass, arcade, isometric, flags, cursors, social-media, credit-cards | `npx @nucleoicons/skills setup --free --target react --tools claude` (installs MCP and skills) | free families only |
| Noto Emoji, Fluent Emoji, Twemoji, OpenMoji | colour emoji | Iconify `noto`, `fluent-emoji`, `twemoji`, `openmoji`; or GitHub | OpenMoji CC BY-SA; Twemoji CC BY 4.0 |

## Needs the user to sign in or create a key

| Source | What the user does |
|-|-|
| Brandfetch Logo API (any company's logo by domain) | free key at developers.brandfetch.com/register, stored as `BRANDFETCH_API_KEY` |
| allsvgicons MCP (`i.allsvgicons.com/mcp`) | sign in with Google or GitHub; free plan is 20 tool calls a day |

Paid tiers (Nucleo full library, Lordicon PRO) are out of scope.

## Icon MCP servers

Community Iconify MCP servers (`npx -y iconify-mcp-server@latest`) and Nuxt UI MCP (`ui.nuxt.com/mcp`) wrap the same Iconify search. Use one only if the user already has it installed; the URLs in SKILL.md do the same job.

## When api.iconify.design is blocked

Fetch the same icon from the set's package or repo: npm (`lucide-static`, `@tabler/icons`, `@phosphor-icons/core`, `heroicons`, `iconoir`, `remixicon`, `bootstrap-icons`, `@mdi/svg`) or `raw.githubusercontent.com`. Both were reachable in the cloud sandbox when this was written.
