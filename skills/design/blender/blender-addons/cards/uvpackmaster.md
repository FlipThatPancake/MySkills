---
addon: bl_ext.superhivemarket_com.uvpackmaster3
name: UVPackmaster 3
status: use
group: Texturing, UV and baking
label: UVPackmaster
jobs: pack UV islands tightly, for texturing or baking
beats: a dedicated packing engine (3.4.4 PRO) that fills far more of the tile than native Pack Islands
verified: 2026-12-04, Blender 5.3.0, add-on 3.4.4
---
# UVPackmaster 3

- In Edit Mode with the faces selected, run `bpy.ops.uvpackmaster3.pack('EXEC_DEFAULT', mode_id="pack.single_tile")`
  in a 3D View override. Islands need UVs first (for example `uv.smart_project`).
- It returns `{'FINISHED', 'PASS_THROUGH'}` and keeps working in the background: read the result in your next call,
  not the same one.
- Test: six cube islands shrunk to 6% of the tile were packed back to 63%.
- If `bpy.ops.uvpackmaster3.pack.poll()` is false, check the add-on preferences' `engine_status_msg`; the engine lives
  in /Applications/UVPackmaster/engine3.
