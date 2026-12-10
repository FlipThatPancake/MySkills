---
addon: bl_ext.user_default.lens_sim
name: Lens Sim
status: use
group: Camera
jobs: real camera lens look, lens distortion, bokeh, chromatic aberration
beats: simulates real lens designs with a ray-portal lens material
verified: 2026-12-04, Blender 5.3.0, add-on 2.3.3
---
# Lens Sim

- `bpy.ops.object.create_camera_button()` builds a full rig: LensSimCamera, LensSim_Camera, Lens, LensSimLens, a focus empty
  and visualizer objects, plus "LensSimMaterial" (about 10 objects). No settings on the command.
- Heavy: use it only when the user wants a real-lens look, not for a plain camera.
- Lens choice, focus and effects live on the rig's Lens Sim properties; `object.import_lens`, `object.calc_focus_pos` adjust it.
- Check: the rig exists and is the scene camera if the user wants it to be.
- Bundled (found 2026-11-06): the rig is `LensSimCollection` in `LensSim_Data/camera/camera.blend`.
