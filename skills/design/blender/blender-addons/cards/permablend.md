---
addon: bl_ext.astra_local.permablend
name: PermaBlend
status: use
group: Environment and scattering
jobs: blend where one object meets another (a rock into the ground, a wall into terrain) so the seam disappears
beats: proximity-based material, colour and normal blending set up in one step
verified: 2026-12-04, Blender 5.3.0, add-on 1.1.0
---
# PermaBlend

- Select the objects to blend and the surface they sit in. Make the surface active (it is the source), then run
  `bpy.ops.permablend.create_blend()` in a 3D View override. All objects need a material and UVs.
- Each blended object gets proximity, colour, normal and UV transfer modifiers and a new `PermaBlend_S_<material>`
  material. `permablend.apply` applies the modifiers; `permablend.remove` takes them off.
- Careful: it runs Purge Orphans on the whole file, which deletes every unused data block (for example materials
  with no users). Ask the user first in a file that may hold unused data they want to keep.
- Check: the blended object has the four `PermaBlend_*` modifiers and the new material.
