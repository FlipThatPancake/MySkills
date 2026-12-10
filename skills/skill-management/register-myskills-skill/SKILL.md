---
name: register-myskills-skill
description: Use when adding a supplied skill to MySkills or creating a skill in this repository.
---

# Register a skill in MySkills

Choose a category under `skills/` and check `SKILL-INDEX.md` for the name before choosing a path. For a supplied skill, keep its `SKILL.md` and resources together. If the skill is distributed by an external install command, store the command in `install.md` and its catalog description in `description.md`.

A skill is individually installable by default. Edit `tools/install-sets.json` when the skill should ship with a named bulk installer. MySkills loads the core set plus `writing-skills` on both hosts. Other projects can install `writing-skills` individually. Use `tools/catalog-skip.json` for MySkills upkeep skills that should stay out of skill-router results.

Include the expected catalog, index, browser, and discovery-link changes in the Markdown proposal. After approval, run the bundled [registration script](scripts/registration.mjs) from the MySkills root with Node.js.

```sh
node skills/skill-management/register-myskills-skill/scripts/registration.mjs sync
node skills/skill-management/register-myskills-skill/scripts/registration.mjs check
```

`sync` updates both hosts' discovery links and refreshes the generated listings. `check` verifies both without changing the checkout. For the new skill, verify its expected listings and report its path and any bulk installer it joined.

Run the bundled [registration tests](tests/registration.test.mjs) with Node.js after changing the registration script.
