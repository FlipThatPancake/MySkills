---
addon: bl_ext.superhivemarket_com.flip_fluids_addon
name: FLIP Fluids
status: use
group: Simulation and destruction
jobs: liquid simulation, water pouring, splashes, viscous liquids
beats: a dedicated fluid engine with ready domain, inflow, obstacle and water material setups
verified: 2026-12-07, Blender 5.3.0, add-on 1.8.9
---
# FLIP Fluids

Docs: the wiki repo `https://github.com/rlguy/Blender-FLIP-Fluids.wiki.git` holds one page per panel (`Domain-Simulation-Settings.md`, `Domain-World-Settings.md`, `Domain-Cache-Settings.md`). Clone it and grep it for a setting.

## Set up
- After an install or update run `bpy.ops.flip_fluid_operators.complete_installation()`, or restart Blender. Until then every FLIP operator fails with "poll() failed, context is incorrect".
- Quick starts: `add_quick_liquid`, `add_thin_viscous_liquid`, `add_thick_viscous_liquid`. They create "FLIP Domain" (a 4 m cube), Fluid, Inflow, Obstacle, fluid_surface and the material "FF Water (ocean volumetric)", delete a selected default cube and turn on Cycles motion blur. One domain per file: they refuse when one exists. Run them in a saved file.
- By hand: make the object active, call `bpy.ops.flip_fluid_operators.flip_fluid_add()`, then set `obj.flip_fluid.object_type` to `'TYPE_DOMAIN'`, `'TYPE_FLUID'`, `'TYPE_OBSTACLE'` or `'TYPE_INFLOW'`. Settings sit in `obj.flip_fluid.domain`, `.fluid`, `.obstacle`, `.inflow`.
- The domain is a cuboid aligned to the axes, sized tight around the fluid and its path. Cost follows the voxel count (under 2 M small, 2 to 10 M medium), not the resolution number. 1 Blender unit is 1 m by default (`domain.world.world_scale_*`).
- Ready-made liquids: the asset library "FLIP Fluids Addon Presets" (10 `FF_*.blend` files, one collection each, such as `FF_FireWater`, `FF_Redwine`) is registered; link or append a collection from a `.blend` in that library's folder (checked 2026-12-07).

## Settings (set from Python, tested)
- `domain.simulation.resolution` (voxels on the longest side), `frame_range_mode = 'FRAME_RANGE_CUSTOM'` with `frame_range_custom.value_min` / `value_max`, `lock_cell_size`.
- `domain.world.enable_viscosity` / `viscosity`, `enable_surface_tension`; `domain.surface.*` for the mesh; `domain.whitewater.enable_whitewater_simulation`.
- `domain.cache.cache_directory` defaults to `//<blend name>_flip_fluid_cache` next to the blend file. Set it for scratch files.
- `inflow.inflow_velocity` in m/s; `inflow.is_enabled` takes keyframes.

## Bake
- Ask first. Bakes take minutes to hours, write cache files, and a bake from the interface freezes Blender. Test at low resolution (about 40 to 65) over a short frame range, then raise it: a paused bake resumes at a higher resolution and upscales.
- Tested: resolution 30, frames 1 to 10, `bake_fluid_simulation('INVOKE_DEFAULT')` returns `RUNNING_MODAL` at once and the bake runs in the background; poll `domain.cache.cache_status.bakefiles_exist` and the `bakefiles/` folder. 10 frames finished within about 10 seconds and the `fluid_surface` mesh loaded at frame 10.
- Headless: a script holding `bpy.ops.flip_fluid_operators.bake_fluid_simulation_cmd()`, run as `blender --background file.blend --python script.py`. It resumes a paused bake.
- `reset_bake()` deletes the cache for good: ask first.
- Render with `blender -b file.blend -a`. Rendering surface or whitewater attributes, colour mixing or variable viscosity from the interface can crash Blender.
- Check: domain and fluid objects exist and the domain encloses the fluid and where it flows.
