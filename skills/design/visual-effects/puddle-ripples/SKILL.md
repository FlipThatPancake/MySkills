---
name: puddle-ripples
description: Animate rain impacts and ripples on puddles or other shallow water in a 3D scene or photograph.
---

# Puddle ripples

Mark actual water with a mesh or a registered mask. For a photo, estimate a ground plane from visible perspective and map it into surface coordinates; keep a hand-adjustable mask for irregular edges and occluders. If the plane cannot be inferred, use an authored approximation and keep viewpoint changes small.

Generate independent impact positions and times on the water surface. Let each disturbance expand and decay, with varied timing and restrained amplitude. In surface coordinates a circular ripple projects into the appropriate screen-space ellipse; clip it to the puddle and behind foreground objects. Preserve the same registration through crop, resize and camera movement.

Use a height or slope field to perturb water normals and reflections when available. For a flat photo, small masked displacement and highlight changes can suggest motion but cannot reconstruct missing reflected scene content. Avoid bright opaque rings, repeated synchronized pulses and distortion of dry pavement. Share impact locations with visible rain where the contact is close enough to notice.

Check near and far puddles, boundaries, a strong reflected edge and overlapping impacts at normal speed and slow motion. Confirm the original image returns between waves, the puddle mask stays registered across aspect ratios, and a reduced-motion or static state remains usable.
