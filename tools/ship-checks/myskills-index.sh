#!/usr/bin/env bash
# Regenerates SKILL-INDEX.md and SKILL-CATALOG.md on every ship.
set -e
node tools/myskills-index.mjs
node tools/skills-browser.mjs
