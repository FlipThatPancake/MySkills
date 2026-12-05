---
name: prompt-kit
description: "Use when building or restyling an AI chat or agent interface (prompt input, messages, streaming text, thinking or reasoning display, tool calls, sources, loaders), or when the user names prompt-kit."
---

# prompt-kit

React, Tailwind and shadcn/ui components for AI interfaces, MIT licensed. Components: prompt input, chat container, message, markdown, code block, response stream, reasoning, chain of thought, steps, tool, source, loader, text shimmer, thinking bar, feedback bar, scroll button, file upload, system message.

- Browse: https://www.prompt-kit.com/docs. `https://www.prompt-kit.com/llms.txt` lists every component with a one-line purpose.
- Setup: the project needs shadcn/ui. Then `npx shadcn@latest add prompt-kit/<component>`.
- MCP: the shadcn MCP can browse and add components when pointed at the registry. Server `npx -y shadcn@canary mcp` with env `REGISTRY_URL=https://www.prompt-kit.com/c/registry.json`.
- The components are plain, with many small effects (hover, shimmer, streaming). Use them as a source of patterns for AI-product UI: how a thinking state, a tool call or a source chip behaves. Restyle to the project's own design direction instead of keeping the default look.

Check before finishing: components import from the project's own paths, and streaming and loading states respect `prefers-reduced-motion`.
