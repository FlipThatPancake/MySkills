---
addon: physical-open-waters
name: Physical Open Waters (POW)
status: partial
jobs: ocean, sea surface, underwater look, waterline
beats: full ocean with surface, border, particles and waterline materials and underwater setup
verified: 2026-12-04, Blender 5.3.0, add-on 1.2.2
---
# Physical Open Waters

- `bpy.ops.pow.add_ocean()` creates POW_Ocean (geometry nodes, 19 drivers, 5 materials), POW_Cube and a waterline camera, then
  raises an error while linking one driver (`Input_21`, the base size). The ocean is still usable.
- Catch the error, then check that POW_Ocean exists and say in the reply that the base size control is not linked.
- `pow.apply_underwater_all` / `pow.remove_ocean` for the underwater look and removal.
