---
addon: bl_ext.superhivemarket_com.hardops
name: Hard Ops
status: use
group: Modelling and hard surface
jobs: hard-surface booleans, sharpening and smoothing, quick bevel, mirror and array setups
beats: one command sets up the boolean with cutter display and sorting, or marks sharps with auto-smooth and bevel settings
verified: 2026-12-04, Blender 5.3.0, add-on 26.1.7
---
# Hard Ops

Work in Object Mode. For booleans select the cutter(s) and make the target active.

| Job | Command | Notes |
|---|---|---|
| Cut, join, inset, knife, slice | `hops.bool_difference`, `bool_union`, `bool_inset`, `bool_knife`, `slash` | Settings: `boolshape`, `thickness` (inset), `keep_bevels`. |
| Edit-mode selection to cutter | `hops.selection_to_boolean` | Run in Edit Mode with faces selected. |
| Sharpen and smooth | `hops.sharpen` (`behavior`, `bevelwidth`), `hops.soft_sharpen` (`auto_smooth_angle`) | Marks sharp edges and adds smooth-by-angle. |
| Modifiers | `hops.mirror_mirror_x/y/z`, `hops.bevel_half_add`, `hops.array_plus`, `hops.add_mod_solidify/array/subsurf/wireframe`, `hops.mod_weighted_normal` | |
| Primitives | `hops.add_box`, `add_cylinder`, `add_screw` | |

These fail from a script because their settings are made when started with the mouse: `hops.complex_sharpen`,
`hops.add_mod_bevel`, `hops.cut_in`, `hops.to_rope`, `hops.add_grid_*`. Most modal tools (bevel drag, scroll tools) also
need the mouse: hand them to the user. Use native Boolean and Bevel modifiers when exact dimensions must stay editable.
Check: the expected modifier or marked edges exist on the target.
