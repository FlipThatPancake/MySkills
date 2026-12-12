---
name: ship
description: "Use when the user says \"ship it\", \"ship to main\", \"PR to main\", \"push now\", \"save my work\", \"sync\", \"pull\" or \"update from GitHub\", and at the start of a session."
---

# Ship

Goal: this copy and GitHub hold the same work, with nothing lost on either side. The user hands git and GitHub over entirely, so do every step yourself and ask only where a person must decide. Done when the work is pushed and the user knows the commit, the branch, and whether main has it.

`scripts/ship.sh` in this skill's folder does the git work and stops wherever a person must decide; it runs from anywhere in the project. Run `ship.sh start` at session start and `ship.sh "<message>"` to save.
- Exit codes: 0 done · 1 git or network failure, the commit stays here only · 2 stopped before committing, by a failing check (fix the cause, ship again) or a cloud session on main · 3 a clash.
- If there is no shell, do the same with git by hand.
- Setup: read [setup.md](references/setup.md) when adding the Claude Code start hook or writing a check.

## Where it runs
- Local: pushes the branch you are on, main included, since local work usually happens on main.
- Cloud: works on the session's own branch, and the script refuses main, because cloud work reaches main only through a pull request. Claude Code marks the cloud with `CLAUDE_CODE_REMOTE`; elsewhere set `SHIP_CLOUD=1`.
- If the cloud can't push (Codex cloud), commit, then ask the user to press "Create PR".

## Session start
Tell the user what came in, any clash, and branches with work not on main.
If a start hook already ran `ship.sh start`, its output is the report.

## Saving
- Markdown: project Markdown goes through propose-changes first, because the user reviews every Markdown change before it is saved. After their ok, put `@approved` in the commit subject; propose-changes' check stops a commit without it.
- Approval scope: `@approved` covers only the batch the user approved. A later edit, however small, goes back through propose-changes.
- Message: the user's, else a one-line summary of the session, imperative, at most 72 characters (git's subject length).
- Cloud branch: tell the user main doesn't have it yet and "ship to main" puts it there.

## Clashes
Exit 3 means both sides changed the same files, and nothing was combined. Suggest a side per file with the reason (newer, merged after review, the larger intended change) and wait for the user's pick, because the other side's edits get overwritten. "Remote wins" or "local wins" settles every file.
Then `git stash` uncommitted edits so they can be recovered, merge, take the chosen side per file (or keep both where the user asked), and ship again.

## Ship to main
"Ship to main" is the user's approval to merge, for the whole path. On main, shipping is enough. From a branch: ship it, then merge its pull request into main, opening one if none exists. Use a merge commit, so the branch's own commits land on main and the branch can keep working without clashing with its earlier work.
- Conflict with main: a clash. Merge `origin/main` into the branch, settle it as above, ship again.
- If nothing new was committed, still look for the open pull request, since pushed commits may be waiting.
- If GitHub refuses the merge, say why and leave the pull request open.
- Done when main has the change and the user has the pull request link.

## Pushing
Push only on top of what GitHub already has, as the script does, because a force-push can erase commits this copy lacks.
