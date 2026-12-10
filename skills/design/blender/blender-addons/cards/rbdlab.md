---
addon: bl_ext.astra_local.RBDLab
name: RBDLab
status: partial
group: Simulation and destruction
jobs: fracture a mesh into chunks, rigid-body destruction, bake destruction to keyframes
beats: cell fracture with ready chunk, ground and rigid-body setup (248 commands)
verified: 2026-12-07, Blender 5.3.0, add-on 1.7.0
---
# RBDLab

Commands need a 3D-view context: wrap each call in `bpy.context.temp_override(window=..., area=<VIEW_3D>, region=<WINDOW>)`.

- `bpy.ops.rbdlab.add_ground()` adds "RBDLab_Ground" as a Passive rigid body.
- Select the object, then `bpy.ops.rbdlab.cellfracture(asked_output=True, output_choice='ONE', show_progress=False)`
  (`'EACH'` is the other choice). A cube became 30 pieces named `<object>_piece_0000` and so on; the original moves to a
  collection `Origs_<object>_Fracture`. It prints a warning that chaining `apply_mods` failed; the pieces are still made.
- Select the pieces, then `rbdlab.rigidbody_add()` makes them Active rigid bodies; stepping frames drops them onto the ground.
- `rbdlab.bake_tokeyframes()` finishes, but in the test the end positions differed from the stepped result. Compare the end
  frame with the stepped one before trusting it; Blender's own `rigidbody.bake_to_keyframes` is the alternative.
- Check: the pieces exist, rest on the ground, and carry keyframes after baking.
