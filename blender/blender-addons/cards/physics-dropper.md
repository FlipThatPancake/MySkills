---
addon: bl_ext.user_default.physics_dropper
name: Physics Dropper
status: avoid
jobs: drop objects onto a surface with rigid-body or cloth physics, earthquake shake, bake to keyframes
beats: nothing from a script in Blender 5.3
verified: 2026-12-04, Blender 5.3.0, add-on 1.3.0
---
Its manifest allows Blender up to 5.1, so Blender 5.3 does not load it at startup: the `pd.*` commands do not exist even
though Preferences shows it enabled. When loaded by hand for a test, `pd.drop` turned the active object into a
"COLLIDER", left copies of the dropped objects behind, and the objects fell through the ground plane. Set up rigid
bodies natively (`bpy.ops.rigidbody.object_add`, a passive ground, step frames with `scene.frame_set`), and tell the
user that the add-on needs an update for 5.3.
