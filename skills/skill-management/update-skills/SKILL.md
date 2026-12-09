---
name: update-skills
description: "Use for the monthly run, and when the user asks to check or update the third-party skills stored in this repo."
---

# Update third-party skills

Monthly run: ask the user first and run on their yes. On a no or no answer, ask once more a week later, then wait for the next month.

Every `third-party.json` in the repo lists the third-party skills stored beside it: folder, source repo, path in the source, commit copied, `skip` globs, and `keep` files copied although `skip` matches. For each, download the latest from its source and swap it in, then record the commit.

After a swap, run `node tools/vendor-sync.mjs` when a `vendor/` folder changed: it rebuilds the skills made from those copies. Then run `node tools/link-skipped.mjs`: it points links to skipped files at the source repo's copy at the recorded commit.

Local edits (the folder differs from the recorded commit's copy minus `skip`, apart from links `link-skipped` rewrote): keep them, show the user the upstream changes beside them, and wait for their word.

Open one PR with the updates (ship); list what changed per skill.
