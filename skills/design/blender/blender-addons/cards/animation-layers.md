---
addon: bl_ext.astra_local.animation_layers
name: Animation Layers
status: use
group: Animation and rigging
jobs: animation layers on top of existing animation, non-destructive tweaks
beats: a layer system over the NLA editor that a script would otherwise have to rebuild
verified: 2026-12-07, Blender 5.3.0, add-on 2.4.5
---
# Animation Layers

- Select the object, then `bpy.ops.anim.add_anim_layer()`; the first call creates "Base_Layer" on the object.
- Other commands (`anim.layers_merge_down`, `anim.duplicate_anim_layer`, `anim.layer_move_up/down`) need existing layers and
  the add-on's layer context; test each before relying on it.
- Check: `obj.animation_data.nla_tracks` holds the expected layers.
