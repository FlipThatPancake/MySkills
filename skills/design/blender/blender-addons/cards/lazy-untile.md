---
addon: bl_ext.astra_local.lazy_untiler
name: Lazy Untile
status: use
group: Texturing, UV and baking
jobs: hide the visible repeating pattern of a tiled texture (floors, grass, walls)
beats: a ready-made untiling node group wired in one step
verified: 2026-12-04, Blender 5.3.0, add-on 1.1.0
---
# Lazy Untile

- Make the object with the material active. Then run `bpy.ops.node.lazy_untile()` with the Image Texture node passed in
  the context: `temp_override(window, area=VIEW_3D, region, object=obj, selected_nodes=[tex_node])`. No Shader Editor
  needs to be open.
- It adds a "Lazy Untile" group and a Texture Coordinate node, and wires them into the texture's Vector input.
  `node.untile_with_normal_fix` does the same for normal maps.
- Check: the Image Texture's Vector input comes from the "Lazy Untile" group.
