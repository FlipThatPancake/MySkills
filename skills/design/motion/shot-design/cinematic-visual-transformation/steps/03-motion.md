# Create or render motion

Choose a method per shot based on what must change and what source material can support it.

| Motion need | Practical route |
| --- | --- |
| Pan, push, parallax, or a layered reveal | Animate transforms and masks in a compositor or browser. Paint or supply the background exposed by moving layers. |
| Modest shape change between well-aligned stills | Try a controlled warp or interpolation. Check occlusions, edges, and text for stretching or ghosting. |
| Rotation, assembly, or changing perspective and lighting | Animate or render a Blender scene when the geometry and materials are available or practical to build. This gives control over visible surfaces, timing, and framing. |
| Endpoints that cannot be joined convincingly | Use a motivated cut, match cut, or wipe. Tie it to a shared shape, direction, or moment of occlusion. |
| Generative motion when a suitable video tool is available | Check which reference inputs the tool accepts. Review short shots for drift and trim or redo passages that miss key beats. |

Flattened stills provide limited information about hidden surfaces and complex movement. Without an available video model, choose a route above that fits the assets. For accurate spatial motion, build the needed geometry or adapt the shot to what the source can show.

For an animated Blender scene, check the active camera, frame range, frame rate, and dependent assets. Preview the motion before the full render. Render a numbered sequence when individual frames are needed. Render chosen frames at their scene indices when the request only needs key images.

Review a low-cost preview at intended speed and inspect the frames around cuts, occlusions, and key poses. Check that the required beats land and that apparent continuity holds inside each continuous shot.
