---
name: try-variants
description: Use when the user asks for prototypes, variants, mockups, "a few ideas" or options for a screen, or wants to try how some logic feels before building it.
---

# Try variants

A prototype is throwaway code that answers one question, so the user can judge by using it. Done means they can open it, compare the options and pick.

- **"What should this look like?"** Build 3 variants on one page, switched by URL parameter (`?variant=1`) and a small floating bar at the bottom. If the target isn't a web page, use the nearest switch (a flag, menu or shortcut).
- **"Does this logic feel right?"** Build one self-contained HTML file with buttons that drive the logic (e.g. a delayed start plus a lock), showing the full state after every press.

## Rules

- Differ in layout, flow or idea. Three shades of one design teach nothing.
- Skip tests, error handling and shared abstractions; state lives in memory. The code gets deleted.
- Name each file `prototype-<topic>` next to the page it is for, so it is easy to find and delete.
- Leave the real page and its behaviour untouched. Keep the product's fixed constraints (e.g. physical controls that can't move) and vary only what is free, so every option could ship.
- Hand over the file and how to open it, including the `?variant=1` switch. If viewing pages needs a build step, run it first.

## When the user picks

- If one variant wins: build it into the real page, delete every prototype file, and record the question and verdict where the project keeps decisions (e.g. the commit message).
- If several are worth comparing again: build each into the real page as a setting, today's behaviour as the default. Delete the prototype files.
- If none: delete every prototype file and say what the user learned.
