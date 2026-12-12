---
name: skill-router
description: "Use when the user says \"find a skill\" or asks which skills could help, when a task needs a skill this project lacks, or when briefing a new thread."
---

# Skill router

Catalog: `https://raw.githubusercontent.com/FlipThatPancake/MySkills/main/SKILL-CATALOG.md`. Every MySkills skill outside core, with its full description and how it arrives.

## Look up
Run each lookup as a subagent (Sonnet or the host's equivalent mid-tier model, high effort), so the catalog stays out of this context. Brief it with:
- the task or problem, in the user's words;
- the skills this project already has;
- its job: read the catalog's descriptions and return the skills that fit the task, each with its catalog description, why it fits and how it arrives; for skills that work together, the order to use them. When nothing fits, say so.

- Briefing a thread: name the lookup in the thread proposal, so one approval covers both; put the picks in the brief.
- Follow-up ("check these in full", "compare these"): a new lookup subagent that reads those skills' full SKILL.md files and reports back.

## Use a pick
Thread-only until the user says to keep it:
- Cloud container: install into `~/.claude/skills/<name>/`. It loads live, stays out of the repo and ends with the container.
- User's own computer: its `~/.claude/skills` reaches every session there, so put the skill in a temporary folder and read its SKILL.md from there.
- Folder: fetch only that folder from MySkills `main` (sparse checkout).
- Command (setup beyond files): in the cloud add `-g`; on the user's computer run it from the temporary folder.
- Keep it: install into the project with add-skill.

Check: each pick's SKILL.md opens where it was put, and was read before use.
