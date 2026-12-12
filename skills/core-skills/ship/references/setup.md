# Setting up ship

## Start hook (Claude Code)
A SessionStart hook runs `ship.sh start` as a session opens, so GitHub's new work arrives before any edit. Add it to the project's `.claude/settings.json`, with the skill's installed path:
`{"hooks":{"SessionStart":[{"hooks":[{"type":"command","command":"bash \"$CLAUDE_PROJECT_DIR/skills/ship/scripts/ship.sh\" start","timeout":30}]}]}}`

## Writing a check
Any skill can bring a `ship-checks/` folder; a project can add `scripts/ship-checks/` or `tools/ship-checks/`. Each `.mjs`, `.js`, `.py` or `.sh` file there runs from the project root with `--msg "<commit subject>"` and passes by exiting 0. All checks run; any failure stops the commit. Files a check writes, such as a generated index, join the commit.
