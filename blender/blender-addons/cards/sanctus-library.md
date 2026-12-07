---
addon: bl_ext.superhivemarket_com.sanctus_library
name: Sanctus Library
status: avoid
jobs: procedural materials and decals
beats: large procedural material library
verified: 2026-12-07, Blender 5.3.0, add-on 3.4.20
---
Commands now live under `bpy.ops.sanctus_library` (with an underscore; the old `sanctuslibrary` is gone). `apply_material`
needs a selected object and a material picked in the library panel, and answers "No objects selected" otherwise. Ask the
user to pick and apply it, or use another material source.
