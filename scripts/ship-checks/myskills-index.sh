#!/usr/bin/env bash
# Regenerates INDEX.md (every skill add-skill can fetch) on every ship.
set -e
node scripts/myskills-index.mjs
node scripts/skills-browser.mjs
