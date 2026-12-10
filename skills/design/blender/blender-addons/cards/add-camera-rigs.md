---
addon: bl_ext.blender_org.add_camera_rigs
name: Add Camera Rigs
status: use
group: Camera
jobs: dolly, crane or 2D camera rig for animated camera moves
beats: a ready rig with aim and offset controls instead of hand-built constraints
verified: 2026-12-04, Blender 5.3.0, add-on 1.9.1
---
# Add Camera Rigs

- `bpy.ops.object.build_camera_rig(mode='DOLLY')` (also `CRANE`, `2D`) creates Dolly_Camera, Dolly_Rig and widget objects.
- It changes the active object and selection. Helpers: `add_camera_rigs.set_scene_camera`, `set_dolly_zoom`, `set_dof_bone`.
- For a still or a simple scripted move, a plain camera is enough.
- Check: the rig exists and, when wanted, its camera is the scene camera.
