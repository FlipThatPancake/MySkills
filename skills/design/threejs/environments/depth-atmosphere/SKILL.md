---
name: depth-atmosphere
description: Add depth-dependent fog, haze, or illuminated atmosphere to a 3D scene or photograph.
---

# Depth atmosphere

Use scene depth for 3D geometry. For a photo, register an estimated or hand-painted depth map to the image crop and correct major silhouettes; relative depth is an artistic approximation, not measured geometry. Keep foreground objects and sky separable where their depths differ.

Reduce scene contrast with distance and add atmosphere color in linear light. For uniform fog, exponential transmittance `T = exp(-density * distance)` with `scene * T + fogColor * (1 - T)` is a useful starting approximation; tune density to the scene scale and target visibility. Relative photo depth has no physical units, so tune it visually. Use height or spatial variation when the scene calls for it rather than applying a uniform screen overlay.

Treat local light in fog as in-scattering, with direction and occlusion where the available scene data supports them. A painted glow around a photographed lamp is an approximation, not recovered volumetric lighting. Treat bloom as a separate optical pass driven by bright scene values, with exposure and tone mapping applied consistently; prevent repeated color conversion or stacked glow from bleaching the image.

Compare near and far objects and silhouette edges at the intended viewing size. Check that fog follows depth, light spill stays plausible, highlights retain detail and the effect remains stable through resize or camera movement. Provide a reduced-motion or still state for animated haze.
