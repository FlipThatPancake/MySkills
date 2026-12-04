---
name: magicui
description: "Use when a React page needs an animated Magic UI piece (marquee, bento grid, border beam, text animation, device mock, animated background), or when the user names Magic UI."
---

# Magic UI

Free animated React, Tailwind and Motion components: marquee, bento grid, dock, globe, animated beam, border and shine effects, text animations, number ticker, device mocks (Safari, iPhone, Android), shimmer and rainbow buttons, grid and dot backgrounds.

- Setup: `npx @magicuidesign/cli@latest install <client>` (`claude`, `codex`, `cursor`, `vscode`, and others) adds the official MCP, which lists and returns component code. Restart the client afterwards. Browse: https://magicui.design/docs/components.
- Without the MCP, use the shadcn route. Add the registry to `components.json`: `"registries": { "@magicui": "https://magicui.design/r/{name}.json" }`. Then `npx shadcn@latest add @magicui/<name>`.
- Use the free components; Pro templates and blocks need a paid account.
- The components need a shadcn-style project: Tailwind, the `cn` helper in `@/lib/utils`, and `motion`. If the project has none of these, run `npx shadcn@latest init` first.

Check before finishing: the component imports resolve, and its animations respect `prefers-reduced-motion`.
