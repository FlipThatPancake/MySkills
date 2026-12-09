#!/usr/bin/env bash
# Regenerates INDEX.md (every skill add-skill can fetch) on every ship.
set -e
node tools/myskills-index.mjs
node tools/skills-browser.mjs
