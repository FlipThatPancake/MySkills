#!/usr/bin/env bash
# Regenerates the skill index (.agents/skills/index.md) on every ship.
node "$(dirname "$0")/../scripts/skill-index.mjs"
