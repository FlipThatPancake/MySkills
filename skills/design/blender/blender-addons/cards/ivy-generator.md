---
addon: ivy_generator
name: Ivy Generator
status: use
group: Environment and scattering
jobs: ivy, creepers or flowering vines growing over a wall, ruin, tree or any mesh
beats: 33 ready-made geometry-nodes ivy presets with leaves, flowers, gravity and wind
verified: 2026-12-04, Blender 5.3.0, add-on 1.0.0
---
# Ivy Generator

1. Select the mesh the ivy should climb, make it active, then run `bpy.ops.ivy.import_asset()` in a 3D View override.
   It adds a curve named after the preset (default `Ivy_GN_Presets_001_1`) in a new "Ivies" collection, at the
   selected object's location. Pick another preset first with `scene.ivy_asset_choice = "Ivy_GN_Presets_0NN"` (001 to 033).
2. The command leaves Edit Mode and the Draw tool on for the user: switch back to Object Mode and the previous tool.
3. Shape the growth path by editing the curve's Bezier points so they lie on the target surface (world positions, with
   the curve's location at the origin).
4. Point the ivy at the target. In Blender 5.3 `modifier["Socket_2"]` fails; set inputs with
   `mod.properties.inputs.Socket_2.value = target` (Object), and the same way for Leaves Density (`Socket_9`),
   Branches Density (`Socket_11`), Projection Strength (`Socket_12`), Gravity (`Socket_7`) and Seed (`Socket_17`).
   The add-on's own panel sliders use the old form and may fail in 5.3.

- Heavy: one short path made about 129,000 vertices. Keep paths short and check the size before rendering.
- It also adds hidden "Flower-1" and "Leaf Blade-17" collections and links `Ivy Gen.blend`.
- Check: the curve's evaluated mesh has thousands of vertices and hugs the target.
