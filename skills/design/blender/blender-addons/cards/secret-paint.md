---
addon: bl_ext.user_default.secret_paint
name: Secret Paint
status: partial
group: Modelling and hard surface
jobs: quick instanced straight or circular arrays
beats: instanced arrays via geometry nodes in one step
verified: 2026-12-04, Blender 5.3.0, add-on 2.1.12
---
# Secret Paint

- Works: select an object, then `bpy.ops.secret.straight_array()` or `secret.circular_array()`; creates a "Secret Paint"
  object with a geometry-nodes array.
- Painting and biome scattering are mouse-only: hand them to the user.
