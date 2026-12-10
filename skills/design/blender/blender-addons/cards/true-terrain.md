---
addon: bl_ext.astra_local.true_terrain
name: True Terrain
status: avoid
group: Environment and scattering
jobs: layered terrain with erosion, water, scatter and terrain materials (284 commands)
beats: nothing from a script; its terrain commands run only from its own panel
verified: 2026-12-07, Blender 5.3.0, add-on 5.2.5
---
`true_terrain.create_terrain` run with `'EXEC_DEFAULT'` fails with `'TT_OT_CreateTerrain' object has no attribute 'obj_sets'`,
because its set-up happens in the invoke step that opens the add-on's popup. `add_terrain_layer` then stops on "Please
select an object". Tell the user to add the terrain from the add-on's panel (Alt-click applies the default presets), then
script around the terrain object it made. Build terrain natively when the user wants a script-only result (displace
modifier or geometry nodes).
