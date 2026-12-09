---
name: update-skills
description: "Use for the monthly run, and when the user asks to check or update the third-party skills stored in this repo."
---

# Update third-party skills

Monthly run: ask the user first and run on their yes. On a no or no answer, ask once more a week later, then wait for the next month.

Every `third-party.json` in the repo lists the third-party skills stored beside it: folder, source repo, path in the source, commit copied, `skip` globs. For each, download the latest from its source and swap it in, then record the commit.

After a swap, run `node tools/vendor-sync.mjs` when a `vendor/` folder changed: it rebuilds the skills made from those copies.

Every `upstream.json` pins a pointer skill to an upstream folder. Move it to the latest commit too, then run `node tools/upstream-descriptions.mjs`: it copies the upstream description and points the skill's links at that commit.

Local edits (the folder differs from the recorded commit's copy minus `skip`): keep them, show the user the upstream changes beside them, and wait for their word.

Open one PR with the updates (ship); list what changed per skill.
