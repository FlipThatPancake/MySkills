# Sanctus Library

Use for editable procedural materials, parametric props, shader modules and
stickers. Module `bl_ext.superhivemarket_com.sanctus_library`, version 3.4.20
on 2026-12-07.

## Find an item

From the active module's `__file__`, look under `lib/materials`,
`lib/gnassets`, `lib/smodules`, `lib/stools` or `lib/stickers` for the needed
type (folders seen in 3.3.2, 381 blend files). Filter filenames by category or
keyword and inspect only the matching blend files through MCP.

| Verified bundle example | Use |
| --- | --- |
| `materials/Stones/marble_carrara.blend`, material `marble_carrara` | Editable marble for counters, tiles or display plinths |
| `gnassets/ropes and cables/cable_on_surface.blend`, object and node group `cable_on_surface` | Surface-following cables for equipment and sci-fi panels |
| `gnassets/effects/cloud_it.blend` (file observed) | Candidate for procedural cloud effects. Preview the preset in Sanctus before proposing it |

## Add an item

Append the datablock from its blend file. Keep the object, modifiers and
supporting dependencies together for Geometry Nodes assets.

The add-on's commands are under `bpy.ops.sanctus_library`. `apply_material`
needs a selected object and a material picked in the library panel, and
answers "No objects selected" otherwise. For items that need generated inputs
or setup, ask the user to pick and apply them in the Sanctus panel.
