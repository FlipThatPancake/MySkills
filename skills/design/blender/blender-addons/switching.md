# Turning add-ons on and off

Run `scripts/addon_switch.py` in Blender (`exec(open(PATH).read())`); it gives `status()`, `on(*names)`, `off(*names)` and `on_parked()`. A name is a module name, its last part, or the display name.

- `on`: check that the add-on appears in `status()["enabled"]` and its commands exist (`hasattr(bpy.ops.<prefix>, "<command>")`).
- `off`: only when the user asks or has approved a list. It records what it turned off, so `on_parked()` restores exactly that.
- A name that is ambiguous or unmatched comes back in `unmatched`; ask which one.
- Changes persist across Blender restarts.
- Before turning one off, check the open file for what it left behind (modifiers, node groups, drivers, handlers, compositor nodes, for example Geo-Scatter, Ground Modifier, Lens Sim, Easy Fog, Flip Fluids). If the file uses it, keep it on or tell the user what will stop working.
