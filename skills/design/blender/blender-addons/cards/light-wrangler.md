---
addon: bl_ext.LightWranglerRepo.light_wrangler
name: Light Wrangler
status: partial
group: Lighting
jobs: studio lights with IES, gobo or HDRI textures, scrims
beats: IES, gobo and HDRI libraries on lights
verified: 2026-12-07, Blender 5.3.0, add-on 5.0.18
---
# Light Wrangler

- `bpy.ops.lightwrangler.add_interactive_light(light_type='AREA')` creates the light (for example "Area.Scrim") with Light
  Wrangler's setup and finishes without error in 5.0.18; position it by script.
- `lightwrangler.convert_to_plane`, `track_to_target`, `duplicate_light` need a Light Wrangler light selected (not retested
  in 5.0.18).
- Rotate HDRI and interactive mode are mouse-only.
