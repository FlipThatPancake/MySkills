---
name: install-core-skills
description: "Use when the user asks to install the core skills in a repo, or to update a repo's skills from MySkills."
---

# Install and update skills in a repo

Core set: the skills `SKILL-INDEX.md` lists under `skills/core-skills/`.

Source: each skill's folder or command as `SKILL-INDEX.md` lists it, at this repo's current commit. A skill listed with a command has no copy here: install it with that command, and update it the same way after listing local edits for the user.
The category folders exist only in MySkills: in the target, each skill goes in its usual flat place, such as `skills/<name>/`.

Target: the repo the user names; if this session can't reach it, ask the user to add it.

## Install and update
- Add each core skill the target lacks, with add-skill.
- For every other skill the target has that MySkills also has, compare it with the version at the commit the project recorded.
- If none is recorded, search MySkills' git history for a version identical to the target's copy: a match means no local edits, no match means local edits.
- No local edits: replace it with the new version.
- Local edits: list them for the user to resolve, and leave those skills as they are until then.
- Leave skills MySkills lacks alone.
- Record the MySkills commit in the project's lock file or sync list; if it has none, in `skills/myskills-source.txt`.

## Make threads read them
- Run `node skills/ship/scripts/skill-index.mjs` from the target root to write `.agents/skills/index.md`. The installed ship skill regenerates it on each ship.
- `AGENTS.md` holds: "When a skill in `.agents/skills/index.md` fits the task, or the user names one, read its `SKILL.md` and follow it."
  If the file is missing, create it with only that line; if it exists, add the line and change nothing else.
- Root `CLAUDE.md` holds `@AGENTS.md` and `@.agents/skills/index.md`.
  Same rule: create it with only those two lines, or add what's missing to the existing file.

## Ship
Put the changes on a branch in the target and open a PR to its default branch.
If the repo has no commits, ask the user, then push the install as its first commit on `main`.

## Check
Does every core skill open from `.claude/skills` and `.agents/skills`? Does the index list every installed skill? Does `CLAUDE.md` reach the index through real files? Is the commit recorded?

Report each skill as added, updated, unchanged or held for local edits, plus the commit, and say a fresh session is needed to see the index.
