---
addon: bl_ext.astra_local.geo_scatter
name: Geo-Scatter
status: use
group: Environment and scattering
jobs: scatter rocks, grass, plants, trees or any objects over a surface; forests, meadows, rubble, crowds of props
beats: a geometry-nodes scatter engine with density, masks, slope and elevation rules, LOD and biomes
verified: 2026-12-04, Blender 5.3.0, add-on 5.6.5
---
# Geo-Scatter

- Scatter objects over a surface: `bpy.ops.scatter5.add_psy_simple('INVOKE_DEFAULT', emitter_name="Ground",
  instances_names="Rock_!#!_Rock2", psy_name="Rocks")` in a 3D View override. Names are joined with `_!#!_`.
  It must be INVOKE_DEFAULT: EXEC_DEFAULT fails, because the command sets its objects up in its invoke step.
- Density is guessed from the instances' size (`auto_density`). Change it afterwards on
  `emitter.scatter5.particle_systems["Rocks"].s_distribution_density` (instances per m²), and the same way for the
  other `s_*` settings (rotation, scale, masks).
- Test: one 15 cm rock over a 10 by 10 m plane made 1,446 instances in a `scatter_obj : Rocks` object.
- Presets and biomes (`add_psy_preset`, `add_biome`) need the user's scatter library; ask before using them.
- It adds "Geo-Scatter" collections, placeholder objects and hidden engine node groups to the file. To undo a test,
  delete the scatter object and its `psy :` collection.
- Check: count the instances under the scatter object with `depsgraph.object_instances`.
