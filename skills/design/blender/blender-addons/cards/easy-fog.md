---
addon: bl_ext.user_default.easy_fog
name: Easy Fog 2
status: use
group: Sky and weather
label: Easy Fog
jobs: fog, mist, god rays, smoke or cloud volumes
beats: ready-made volume presets and VDB packs instead of hand-built volume shaders
verified: 2026-12-04, Blender 5.3.0, add-on 2.5.0
---
# Easy Fog 2

- `bpy.ops.easyfog.apply_fog()` adds the preset currently picked in the Easy Fog panel (default "GodRay Fog") as an object
  in an "Easy Fog 2" collection, with its own material. No settings on the command.
- `easyfog.set_mode_volumes` / `easyfog.set_mode_vdbs` switch between procedural volumes and VDB packs (`scene.fog_mode`).
- Choosing a different preset from a script is not mapped yet: ask the user to pick it in the panel, or use the default.
- Never run `download_install_pack` or `batch_download_packs` without the user's ok.
- Check: the fog object exists in "Easy Fog 2" and render engine and volume settings suit the shot.
- Bundled (found 2026-11-06): `Assets/Blend/Procedural Volumes.blend` holds `Wisp`, `Smoke Wall2` and `Tornado`; a separate `VDB Volumes.blend` holds VDB volumes.
