---
addon: bl_ext.user_default.QuickPhysics
name: Quick Physics
status: partial
group: Simulation and destruction
jobs: planar remesh of flat parts
beats: remesh tuned for flat panels
verified: 2026-12-04, Blender 5.3.0, add-on 2.1.0
---
# Quick Physics

- Works: `bpy.ops.qp.planerremesh(size=0.75)` on the selected mesh. It is heavy (a 2 m cube became about 80,000 vertices):
  check the vertex count and raise `size` if needed.
- Never run `qp.simulate`, `qp.simulaterigid` or `qp.simulatecurve`: the rigid one duplicated objects across the whole scene,
  not only the selection, then crashed. Use native rigid body or cloth with an explicit cache instead.
