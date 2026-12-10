---
addon: bl_ext.superhivemarket_com.surfaceflow
name: SurfaceFlow
status: partial
group: Modelling and hard surface
jobs: wrap or project a mesh (a decal, label, strip or patch) onto another object's surface
beats: a ready-made geometry-nodes projection with wrap, flow, offset and smoothing controls
verified: 2026-12-04, Blender 5.3.0, add-on 1.0.2
---
# SurfaceFlow

- Select the mesh to wrap and the target, make the target active, then run `bpy.ops.sf.modifier_add()`. In Blender 5.3
  it adds the SurfaceFlow modifier and then errors while setting Target. Catch the error and set it yourself:
  `mod.properties.inputs.Socket_3.value = target`.
- Test: a 20 by 20 grid above a cube was projected flat onto the cube's top.
- Other inputs (Mode, Method, Project, Wrap, Flow, Offset, Smooth) are on `mod.properties.inputs`; list them from
  `mod.node_group.interface.items_tree`.
- Bundled (found 2026-11-06): `Assets/SurfaceFlow.blend` holds the `SurfaceFlow` node group and its simulation groups.
