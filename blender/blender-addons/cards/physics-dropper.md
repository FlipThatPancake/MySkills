---
addon: bl_ext.user_default.physics_dropper
name: Physics Dropper
status: avoid
jobs: drop objects onto a surface with rigid-body or cloth physics, earthquake shake, bake to keyframes
beats: nothing from a script in Blender 5.3
verified: 2026-12-07, Blender 5.3.0, add-on 1.3.0
---
Its manifest allows Blender up to 5.1, so Blender 5.3 does not load it at startup: the `pd.*` commands do not exist even
though Preferences shows it enabled. When loaded by hand for a test, `pd.drop` turned the active object into a
"COLLIDER", left copies of the dropped objects behind, and the objects fell through the ground plane. Tell the user the
add-on needs an update for 5.3.

Use Blender's rigid body, which the add-on is built on (tested 2026-12-07): `bpy.ops.rigidbody.object_add()` on the ground
with `rigid_body.type = 'PASSIVE'` and on each dropped object with `'ACTIVE'`, step with `scene.frame_set`, then select the
dropped objects and call `bpy.ops.rigidbody.bake_to_keyframes(frame_start=1, frame_end=N)`. The bake needs a 3D-view
context: wrap the call in `bpy.context.temp_override(window=..., area=<VIEW_3D>, region=<WINDOW>, selected_objects=[...])`.
Check: the objects rest on the ground (z equals half their height for a cube) and carry keyframes. Cloth uses the built-in
cloth modifier the same way.
