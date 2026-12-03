---
name: aceternity
description: "Use when a React page needs an animated Aceternity UI piece (spotlight, 3D card, beams, bento grid), or when the user names Aceternity."
---

# Aceternity UI

Animated React components: spotlight, 3D card, background beams, bento grid, moving border, text and hover effects.

- Browse: https://ui.aceternity.com/ (Components, Interactions). The shadcn MCP (`npx shadcn@latest mcp init --client <client>`) finds and installs them once the registry below is in `components.json`.
- Add the registry: `"registries": { "@aceternity": "https://ui.aceternity.com/registry/{name}.json" }`. Then `npx shadcn@latest add @aceternity/<name>`. Pro blocks need an account key and stay out.
- `spotlight` also needs an animation the install leaves out: [aceternity-spotlight.md](aceternity-spotlight.md).
