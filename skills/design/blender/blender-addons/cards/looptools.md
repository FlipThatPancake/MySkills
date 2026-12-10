---
addon: bl_ext.blender_org.looptools
name: LoopTools
status: use
group: Modelling and hard surface
jobs: make a loop circular, relax or evenly space vertices, flatten, bridge loops
beats: fiddly geometry maths (circle fitting, relaxing) in one command
verified: 2026-12-04, Blender 5.3.0, add-on 4.7.7
---
# LoopTools

Edit Mode with the loop or region selected.
- `mesh.looptools_circle` (`fit`, `radius`, `custom_radius`, `flatten`), `mesh.looptools_relax` (`iterations`, `interpolation`,
  `regular`), `mesh.looptools_space`, `mesh.looptools_flatten`, `mesh.looptools_bridge`, `mesh.looptools_curve`.
- Check: measure the result (radius, spacing, planarity) on the selected vertices.
