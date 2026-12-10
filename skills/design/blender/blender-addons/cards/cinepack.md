---
addon: bl_ext.user_default.Cinepack_V4
name: Cinepack
status: on-demand
group: Camera
jobs: ready-made animated camera moves (running, handheld, chaotic, orbit)
beats: a library of pre-animated camera moves
verified: 2026-12-04, Blender 5.3.0, add-on 2.3.3
---
# Cinepack

Not kept installed (about 2 GB). When a camera move calls for it, suggest it to the user, who downloads and installs it from Superhive for the task (it also ships in the "Creator's Bundle" with Light Wrangler). Simple moves (dolly, orbit, crane) need no add-on: script keyframes.

- `bpy.ops.cinepack.append()` appends the move picked in the Cinepack panel (it appended "CAMERA - Forwards Running" plus two
  empties). The `cam_move` setting names a move; its accepted values are not mapped yet, so default to the panel's pick or
  ask the user to pick.
- `cinepack.makecameraactive` makes it the scene camera; `cinepack.apply_anim_modification` adjusts the move.
- Check: the new camera exists and is animated over the intended frames.
- Bundled (found 2026-11-06, V2): render presets such as 4K Cinescope and social portrait, for framing and output size.
