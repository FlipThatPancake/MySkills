---
name: add-skill
description: "Use when the user asks to add or update a skill by name, such as one from MySkills, or to import or install a skill in a project."
---

# Add a skill

Skill = folder with `SKILL.md` plus resources. Copy it whole, then do its setup.

## Find it
- Named without a source: grep `INDEX.md` (names and folders) in `FlipThatPancake/MySkills`, `main`. For a described need, read it, pick by name, confirm with the candidate's description.
- Not in the index: `npx skills add <repo> --skill <name> -a claude-code -a codex -y`.
- Listed with a command: run it. The install places the skill, so continue at Connect.
- Listed with a source in brackets: run the install steps in `<folder>/SKILL.md`, fetched like a copied folder, instead of copying it.
- Otherwise fetch only the skill's folder, from one commit (sparse checkout).

## Place
- Use the project's existing skill layout.
- No layout yet: real folder `skills/<name>/`, relative links from `.claude/skills/<name>` and `.agents/skills/<name>`. Can't link: say so; never keep two copies.
- Copy all files from one revision, unchanged; folder name = `name:`.
- Same name exists: diff against the recorded revision, keep project edits, show the user.
- A new skill may load only next session: read its `SKILL.md` now.

## Connect
- Run the skill's own setup (hooks, setup files, `bootstrap/`) with installed paths.
- Add skills it needs, or name the missing ones.
- Update the project's skill list or index (run its script if any) and any lock file or sync list, with source and revision.
- Replacing a skill: delete its folder and links; rename every mention.

## Check
- Does each link open `SKILL.md` in Claude Code and Codex? Does every named path exist? Any mentions of removed names left? Do the project's checks pass?

Report where it went, what setup ran, what's left.
