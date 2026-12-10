# Project routing

When a skill in `.agents/skills/index.md` fits the task, or the user names one, read its `SKILL.md` and follow it.

When adding a supplied skill to MySkills or creating a skill here, read `skills/skill-management/register-myskills-skill/SKILL.md`.

Skills here are shared with other projects and must work in Claude Code and in ChatGPT/Codex. Create and edit skills in their named folders under skills/. The install sets in tools/install-sets.json control bulk installation. `.agents/skills` and `.claude/skills` hold links to the skills that load in this repo. Before drafting a new skill or a change to any file in `skills/`, read `skills/skill-management/writing-skills/SKILL.md` and follow it.

Verify, don't assert: Grep before claiming content survives a cut. Before saying "fixed", re-run the steps that showed the problem. Before trusting a subagent's "done", read its diff.

Write each fact in one file only, the one that owns it. Never restate what is loaded every session (this file, `CLAUDE.md`, the skill index).
