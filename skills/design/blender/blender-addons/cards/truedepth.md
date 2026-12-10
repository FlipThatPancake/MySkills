---
addon: bl_ext.astra_local.truedepth
name: TrueDepth
status: avoid
group: Environment and scattering
jobs: depth map from a photo or video, photo to 3D relief, 2.5D projection, HDRI dome, 3D-print relief
beats: an AI depth model (Depth Anything V2) inside Blender
verified: 2026-12-04, Blender 5.3.0, add-on 3.6.5
---
Not set up on this Mac: its Python packages (torch) and the AI model are not installed, so
`depthgenius.generate_depth_map` cancels. Setting up downloads large files: only with the user's OK. Once it is set up,
test `generate_depth_map`, then `create_projected`, and update this card.
