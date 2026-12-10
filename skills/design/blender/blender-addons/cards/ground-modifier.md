---
addon: bl_ext.user_default.ground_modifier
name: Ground Modifier
status: use
group: Modelling and hard surface
jobs: keep an object sitting on the ground
beats: a snap-to-ground geometry-nodes modifier in one step
verified: 2026-12-04, Blender 5.3.0, add-on 1.2.0
---
# Ground Modifier

- Select the object, then `bpy.ops.sna.snap_to_ground_7cdb7()`: adds a geometry-nodes modifier. No settings.
- Check: the object's lowest point sits on Z = 0 (or the intended ground).
- Bundled (found 2026-11-06): `assets/SnapToGround_v1_2.blend` holds the `Ground` node group.
