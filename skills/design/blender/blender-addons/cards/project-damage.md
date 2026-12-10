---
addon: bl_ext.astra_local.project_damage
name: Project Damage
status: use
group: Simulation and destruction
jobs: damage or destroy a mesh (cracked concrete with rebar, bullet holes, a breached brick wall, chipped edges, rust, glass hits, fabric tears, fractures for physics)
beats: procedural damage with real inner structure (rebar, bricks, lath), materials and debris in one step
verified: 2026-12-04, Blender 5.3.0, add-on 1.0.1
---
# Project Damage

1. Select a closed mesh (Object Mode) and run `bpy.ops.project_damage.update()`: this sets it up. It hides the original
   and makes `<name>_project_damage`, the copy that gets the damage. If the mesh has modifiers, pass
   `modifier_action='APPLY'` or `'IGNORE'`, or it opens a question popup instead.
2. Select the `_project_damage` copy and add an effect:
   - `project_damage.apply_effect(module=...)`, with one of: bevel, blast, brick, bullet, cellf, concrete, debris,
     deform, fabric, fissure, glass, ground, hang, hit, lath, metal, plaster, rbf, rusty, scratch, wallpaper, wood.
   - Named shortcuts: `apply_concrete_v2` (cracks, plus a separate `_concrete_rebar` object), `apply_brick_v2`,
     `apply_glass_hit`, `apply_fabric`, `apply_coating`, `apply_buildup`.
   - `project_damage.wall_hole()` on a wall breaks a hole with bricks inside (no setup step needed).
3. Settings live on `obj.project_damage`; `apply_preset(preset=..., mode='REPLACE')` loads a built-in look.
4. `project_damage.apply_all_damage()` makes the result final. The original stays hidden.

- Tests on a 3 m wall: concrete took 0.6 s (15,000 vertices plus 54,000 for rebar); bullet holes on a cube took 0.9 s
  (72,000 vertices); wall_hole took 3.4 s.
- `apply_rust` and `apply_heat` exist in the code but are not registered: use `apply_effect(module="rusty")`.
- Mouse tools (Draw, Pick Cutter, Add Slice, Place Growth Seed) are for the user. The manual is in the add-on's
  `documentation/index.html`.
- Check: the `_project_damage` object's vertex count jumped and it has `ProjectDamage_*` materials.
