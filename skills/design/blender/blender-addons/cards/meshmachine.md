---
addon: MESHmachine
name: MESHmachine
status: partial
group: Modelling and hard surface
jobs: turn a mirror modifier into real mirrored geometry
beats: Real Mirror keeps correct origins and mirrored custom normals
verified: 2026-12-04, Blender 5.3.0, add-on 0.20.1
---
# MESHmachine

- Works: `bpy.ops.machin3.real_mirror()` on an object with a Mirror modifier (settings `mirror_custom_normals`,
  `apply_data_transfers`); `machin3.create_plug`, `machin3.normal_straighten`, `machin3.mark_loop`.
- Mouse only, so hand to the user: Fuse, Unchamfer, Unbevel, Chamfer, Plug, Offset Cut, Boolean, Symmetrize and its
  select tools. They fail from a script ("object has no attribute ...") because they set up when started with the mouse.
  Give the user the menu name, the mode and what to select.
- Bundled (found 2026-11-06): example Plug `003` under `assets/Plugs/Examples`; browse Plug thumbnails for hard-surface details.
