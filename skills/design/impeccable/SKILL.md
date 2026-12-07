---
name: impeccable
description: "Use when shaping, reviewing, steering or polishing any design target, or when the user names Impeccable."
source: pbakaus/impeccable
---

# impeccable

Any target from a page to one part, web or native. `/impeccable <command> <target>`. Install on demand: `npx impeccable install -y --providers=claude,codex --scope=project`. If impeccable.style is unreachable (cloud sandboxes): `npx skills add pbakaus/impeccable --skill impeccable -a claude-code -a codex -y` (no design hook). Then `/impeccable init` once (Codex: `$impeccable init`).
- Plan: `shape`, `document`, `extract`.
- Review: `critique`, `audit`.
- Steer: `bolder`, `quieter`, `distill`, `colorize`, `typeset`, `layout`, `animate`, `delight`, `overdrive`.
- Finish: `polish`, `harden`, `clarify`, `adapt`, `optimize`, `onboard`.
- Iterate: `live`, `generate`.

`npx impeccable detect <dir|url>` runs its AI-slop and quality rules without an agent.
