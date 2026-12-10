---
addon: bl_ext.astra_local.sanctus_bake
name: Sanctus Bake
status: partial
group: Texturing, UV and baking
jobs: bake material maps (PBR sets) from a Principled BSDF or Sanctus material to textures
beats: setting up Blender's native bake node by node, when the user wants a PBR set
verified: 2026-12-07, Blender 5.3.0, add-on 1.2.3
---
Needs Cycles, one selected mesh with non-overlapping UVs, and a shader editor area: switch a spare area to Node Editor (shader tree) and let it draw once, so `edit_tree` is set. Run the operators under `temp_override(window, area, region, space_data)` of that area.
1. `sanctus_bake.auto_populate_queue_from_menu('EXEC_DEFAULT')` fills the queue from the active material (a Bump node before the normal input bakes as a tangent-space normal map; a map with no source gets a neutral default). `auto_populate_queue` fails its poll from a script.
2. Settings live on `obj.baking_queue.settings()`, e.g. `s.resolution_preset.value = type(s.resolution_preset())._512`.
3. `sanctus_bake.bake('INVOKE_DEFAULT')` returns `RUNNING_MODAL` and runs on the next UI event, so ask the user to move the mouse over Blender. Wait until `window_manager.s_b__is_baking` is False. Results are temporary images in `scene.texture_set_manager.texture_sets()` until saved; a re-bake adds a new set unless `override_sets` is on.
Check: each queued map has an image of the chosen size. Return the area to its old type afterwards.

Baking facts: glass, animated and parallax materials can't be baked. Curvature needs dense geometry (a plain cube bakes black). The same settings hold AO, ORM packing, baked direct and indirect light, and baking a decal in with the base material. For a multi-slot object, add one source per slot to the same map, then bake into a single-slot material.
