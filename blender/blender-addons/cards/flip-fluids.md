---
addon: bl_ext.superhivemarket_com.flip_fluids_addon
name: FLIP Fluids
status: use
jobs: liquid simulation, water pouring, splashes, viscous liquids
beats: a dedicated fluid engine with ready domain, inflow, obstacle and water material setups
verified: 2026-12-04, Blender 5.3.0, add-on 1.8.8
---
# FLIP Fluids

- `bpy.ops.flip_fluid_operators.add_quick_liquid()` creates FLIP Domain, Fluid, Inflow, Obstacle, fluid_surface and the
  material "FF Water (ocean volumetric)". It also turns on Cycles motion blur.
- Only one domain per file: the command refuses when a FLIP domain already exists. `add_thin_viscous_liquid` and
  `add_thick_viscous_liquid` are the other quick starts, with the same rule.
- Set up only. Never start a bake without the user's ok: bakes take minutes to hours and write cache files.
- Check: the domain and the fluid objects exist and the domain encloses the area of interest.
