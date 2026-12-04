---
addon: bl_ext.user_default.light_wrangler
name: Light Wrangler
status: partial
jobs: studio lights with IES, gobo or HDRI textures, scrims
beats: IES, gobo and HDRI libraries on lights
verified: 2026-12-04, Blender 5.3.0, add-on 3.2.6
---
# Light Wrangler

- `bpy.ops.lightwrangler.add_interactive_light(light_type='AREA')` creates the light (for example "Area.Scrim") with Light
  Wrangler's setup, then raises an error when it starts mouse placement. Catch the error, keep the light, position it by script.
- `lightwrangler.convert_to_plane`, `track_to_target`, `duplicate_light` need a Light Wrangler light selected.
- Rotate HDRI and interactive mode are mouse-only.
