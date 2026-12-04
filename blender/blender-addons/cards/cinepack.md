---
addon: bl_ext.user_default.Cinepack_V4
name: Cinepack
status: use
jobs: ready-made animated camera moves (running, handheld, chaotic, orbit)
beats: a library of pre-animated camera moves
verified: 2026-12-04, Blender 5.3.0, add-on 2.3.3
---
# Cinepack

- `bpy.ops.cinepack.append()` appends the move picked in the Cinepack panel (it appended "CAMERA - Forwards Running" plus two
  empties). The `cam_move` setting names a move; its accepted values are not mapped yet, so default to the panel's pick or
  ask the user to pick.
- `cinepack.makecameraactive` makes it the scene camera; `cinepack.apply_anim_modification` adjusts the move.
- Check: the new camera exists and is animated over the intended frames.
