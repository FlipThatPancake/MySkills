---
addon: physical-starlight-atmosphere
name: Physical Starlight and Atmosphere (PSA)
status: use
jobs: physically based sky, sun position, atmosphere, stars, clouds
beats: couples a sun lamp with a physical sky, cloud and star node setup in one step
verified: 2026-12-04, Blender 5.3.0, add-on 1.9.2
---
# Physical Starlight and Atmosphere

- `bpy.ops.psa.add_atmosphere()` creates "Starlight Sun" and adds the sky node groups to the current World. No settings.
- This changes the lighting of the whole scene: say so in the reply before or when doing it.
- Tune afterwards by rotating the sun and on the World's PSA settings. Remove with `psa.remove_atmosphere`.
- Check: "Starlight Sun" exists, the World gained the PSA groups, and exposure looks right from the shot camera.
