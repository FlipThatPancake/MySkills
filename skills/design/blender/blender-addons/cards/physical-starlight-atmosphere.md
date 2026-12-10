---
addon: bl_ext.superhivemarket_com.physical_starlight_atmosphere
name: Physical Starlight and Atmosphere (PSA)
status: use
group: Sky and weather
label: Physical Starlight
jobs: physically based sky, sun position, atmosphere, stars, clouds
beats: couples a sun lamp with a physical sky, cloud and star node setup in one step
verified: 2026-12-07, Blender 5.3.0, add-on 1.9.6
---
# Physical Starlight and Atmosphere

- The scene needs a World first: `bpy.ops.psa.add_atmosphere()` raises an AttributeError on `scene.world` when none is set.
- It creates "Starlight Sun" and adds the sky node groups to the World. No settings.
- This changes the lighting of the whole scene: say so in the reply before or when doing it.
- Tune afterwards by rotating the sun and on the World's PSA settings. Remove with `psa.remove_atmosphere`.
- Check: "Starlight Sun" exists, the World gained the PSA groups, and exposure looks right from the shot camera.
