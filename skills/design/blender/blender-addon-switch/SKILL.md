---
name: blender-addon-switch
description: "Use when a Blender task needs an add-on or extension that is currently off, when the user asks to turn add-ons on or off, or to trim the add-ons Blender loads. Turns them on and off on demand, including an add-on whose job a task needs but is off."
---

# Blender add-on switch

The user keeps rarely used add-ons off. Every installed add-on is yours to turn on when a task calls for it.

Run `scripts/addon_switch.py` in Blender (`exec(open(PATH).read())`, with PATH set to the script's absolute path). It gives `status()`, `off(*names)`, `on(*names)` and `on_parked()`. A name is a module name, its last part, or the display name.

- Turn on: call `on(...)` before the job, then use the add-on. Check that it appears in `status()["enabled"]` and its commands exist (`hasattr(bpy.ops.<prefix>, "<command>")`).
- Turn off: only when the user asks, or when the user approved a list. `off()` records what it turned off, so `on_parked()` restores exactly that.
- Ambiguous or unmatched names come back in `unmatched`; ask which one.
- Changes persist across Blender restarts.

Before turning an add-on off, check the open file for what it left behind (modifiers, node groups, drivers, handlers, compositor nodes such as Geo-Scatter, Ground Modifier, Lens Sim, Easy Fog, Flip Fluids). If the file uses it, keep it on or tell the user what will stop working.
