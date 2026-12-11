# Format, hosts and project loaders

## Format

A skill is a folder with `SKILL.md`, whose YAML frontmatter holds `name` and `description`. `name`: lowercase letters, digits and single hyphens, 1–64 characters, matching the folder; managed installers may store it elsewhere. `description`: 1–1,024 characters. The open specification also defines `license`, `compatibility`, `metadata` and experimental `allowed-tools`; add one only when every target host supports it.

## Hosts

Checked 2026-10-27; recheck the host's documentation before relying on a detail.

| Host | Difference |
| --- | --- |
| Claude Code | Local skills live in `.claude/skills/` or `~/.claude/skills/`; `/skill-name` invokes one. Invocation controls, hooks, substitutions and dynamic shell injection are Claude Code features. |
| Claude chat/API | Own upload and enablement. Claude Code-only frontmatter can fail upload; Code-only body features don't run. |
| Local Codex | Discovery in `.agents/skills/` and `~/.agents/skills/`; `$` or `/skills` selects one. Optional `agents/openai.yaml` holds OpenAI-specific settings. |
| ChatGPT | Availability depends on the surface and its installer or plugin; `@` selects a skill. |

`paths` and similar routing fields are host features, not universal triggers. Tool names, permissions, runtimes and network access differ, so name the capability a skill needs ("a shell", "web access") rather than one host's tool. Format acceptance, discovery, available capabilities and behavior are separate questions; claim only the compatibility you tested.

## Project loaders

A project instruction that loads a skill names its scope and the skill's path, and adds only project-specific preferences; the procedure stays in the skill. A repository link neither installs nor loads a skill: read the files from one revision.
