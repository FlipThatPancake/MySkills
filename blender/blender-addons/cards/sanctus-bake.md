---
addon: bl_ext.astra_local.sanctus_bake
name: Sanctus Bake
status: avoid
jobs: bake material maps (PBR sets) from a material to textures
beats: nothing from a script; its bake queue is set up in its own panel
verified: 2026-12-07, Blender 5.3.0, add-on 1.2.3
---
`sanctus_bake.auto_populate_queue` fails its poll from a script, and `sanctus_bake.bake` stops with "Invalid bake maps
(maps cannot have type overlap or invalid socket paths)" until the queue is built in the panel. Tell the user to fill the
queue there (auto-populate reads the active material) and press Bake, or bake natively with `bpy.ops.object.bake` in Cycles.
