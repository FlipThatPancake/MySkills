---
name: design-install
description: "Use only when the user invokes /design-install or asks to install one of these design skills: awwwards, jury, design-taste-frontend (taste) and its siblings, impeccable, gsap-skills, Motion, 21st-components, ui-sdk-setup."
disable-model-invocation: true
---

# Design install

Installs the named skills into the current project. No name given: list the entries below and ask which.

- Default: `npx skills add <repo> --skill <name> -a claude-code -a codex -y` from the project root, one `--skill` per skill, matching the project's skill layout if it has one.
- A new skill may load only next session, so read its `SKILL.md` now and report what it offers.

## Entries
- **awwwards**, **jury**: `juliobsz/skills`. Companion for an isometric "how it works" figure: `wheresryan22/anatomy`.
- **design-taste-frontend**: `Leonxlnx/taste-skill`. Siblings, only by name: `Leonxlnx/taste-skill-classics` (`minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design`, `gpt-taste`); `Leonxlnx/imagegen-skills` (`imagegen-frontend-web`, `imagegen-frontend-mobile`, `image-to-code`, `brandkit`; need an image-generation tool).
- **impeccable**: `npx impeccable install -y --providers=claude,codex --scope=project`. If impeccable.style is unreachable (cloud sandboxes): default command with `pbakaus/impeccable --skill impeccable`, without the design hook. Then `/impeccable init` once (Codex: `$impeccable init`).
- **gsap-skills**: `greensock/gsap-skills`: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-frameworks`, `gsap-performance`. Install only the ones the work needs; "all" means all eight.
- **Motion**: `npx motion-ai` installs a `/motion` skill and the MCP server `mcp.motion.dev`, which the host must reach.
- **21st-components**, **ui-sdk-setup**: `FlipThatPancake/MySkills`.
- React Bits is not a skill: its components are added one at a time with shadcn.
