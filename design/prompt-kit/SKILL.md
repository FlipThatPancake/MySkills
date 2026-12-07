---
name: prompt-kit
description: "Use when building or restyling an AI chat or agent interface (prompt input, messages, streaming text, reasoning, tool calls, sources, loaders), or when the user names prompt-kit."
---

# prompt-kit

https://www.prompt-kit.com/docs has MIT licensed React, Tailwind and shadcn/ui components for AI interfaces. `https://www.prompt-kit.com/llms.txt` lists them.

Add one with `npx shadcn@latest add https://prompt-kit.com/c/<component>.json` (the `prompt-kit/<component>` shorthand does not resolve). The site's own MCP setup (https://www.prompt-kit.com/docs/mcp) is the shadcn MCP (`npx -y shadcn@canary mcp`) with env `REGISTRY_URL=https://www.prompt-kit.com/c/registry.json`; add it to the client's MCP config to browse and add components from chat.
