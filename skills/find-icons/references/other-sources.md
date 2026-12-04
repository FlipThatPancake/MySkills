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

## Icon MCP servers (the user connects them once)

If the client already lists one of these, use its tools; otherwise say which one to add and read its setup page, which has the steps for each client.

| Server | URL | Adds | Setup page |
|-|-|-|-|
| allsvgicons | `https://i.allsvgicons.com/mcp` | 280 open sets, brand logos with official colours (`find_brand_logo`), avatars (`find_avatar`), backgrounds (`find_background`) | allsvgicons.com/mcp.md |
| Brandfetch | `https://mcp.brandfetch.io/mcp` | logos, colours, fonts for any company (`brand_search`, `get_brand_data`) | brandfetch.com/mcp-quickstart.md |

- allsvgicons: free plan is 20 counted calls a day after a Google or GitHub sign-in; `list_collections` is free. Fetch with `search_icons`, then `get_icon("prefix:name")`.
- Brandfetch: the user signs in with a developer account (free plan: 100 brand fetches); only the brandfetch.com lookup is free, so test with it. Code that ships logos uses `BRANDFETCH_CLIENT_ID` (browser-safe, Logo API `?c=`) and `BRANDFETCH_API_KEY` (server-side only).
- Keys and tokens live in environment variables or the client's secret store.

## When api.iconify.design is blocked

Fetch the same icon from the set's package or repo: npm (`lucide-static`, `@tabler/icons`, `@phosphor-icons/core`, `heroicons`, `iconoir`, `remixicon`, `bootstrap-icons`, `@mdi/svg`) or `raw.githubusercontent.com`. Both were reachable in the cloud sandbox when this was written.
