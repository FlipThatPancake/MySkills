---
addon: bl_ext.superhivemarket_com.extra_lights
name: Extra Lights
status: use
group: Lighting
jobs: a light that matches a real bulb, lamp, candle, sun or moon
beats: 61 presets measured from real light sources (IES profiles, real lumens and colour temperature)
verified: 2026-12-07, Blender 5.3.0, add-on 1.3.0
---
# Extra Lights

One command per preset, named after the source: `light.add_1600a21` (1,600 lm A21 bulb), `light.add_candle`,
`light.add_sunset`, `light.add_moonlight`, `light.add_2000softbox`, `light.add_240kstagespot`. List them with
`[o for o in dir(bpy.ops.light) if o.startswith("add_")]`.

- Settings on every preset: `lumens`, `colType` (`kelvin` or `rgb`), `temp` (Kelvin), `tint`, `spreadAngle`, `setExposure`.
- Adds one light at the 3D cursor, named after the preset (for example "1,600 lm A21 Ceiling LED"). Move it afterwards.
- Check: the new light exists and its power and colour match the request.
- Bundled (found 2026-11-06): `extra-lights-assets_only.blend` has `Natural`, `LED`, `Incandescent` and `Fluorescent` collections; `Overcast Sun` and `Fireplace` are good starts.
