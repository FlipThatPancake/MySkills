#!/usr/bin/env bash
# Regenerates INDEX.md (every skill add-skill can fetch) on every ship; runs after design-kit.sh, which writes design/skills.
node scripts/myskills-index.mjs
