---
name: threejs-rain
description: Add falling rain to a Three.js scene or photograph, water on the camera lens, or rain hitting interface controls.
---

# Three.js rain

Choose the requested effects independently: scene rain falls at depth, lens drops stay attached to the camera, and control impacts follow UI geometry. They can share intensity, wind and lighting without requiring all three.

## Falling rain

Place streaks in world space for a 3D scene, or in depth layers over a registered photo. Use scene depth or a painted depth and occlusion mask so streaks stop behind walls, roofs and foreground objects. A single photo supplies approximate depth only; correct masks at silhouettes and treat hidden geometry as unknown.

Project motion over the exposure interval into streak direction and length. Vary depth, size, speed and brightness; use wind consistently. Blur streaks relative to focus distance, allowing near or far drops to soften rather than blurring every streak equally. Fade and recycle particles outside the view without visible popping. Match density and exposure to the reference instead of fixing a layer count.

Light streaks using scene lights and viewing direction. A directional scattering approximation can suggest backlighting, but a uniform halo or a Henyey–Greenstein term alone is not a model of individual raindrops. Keep unlit rain restrained and prevent additive streaks from washing out dark areas.

Render transparent streaks with scene depth testing when available; sort or blend them appropriately for the renderer. For a photo, use the same crop and coordinate transform for image, masks and rain. Leave sheltered regions dry. If puddles are requested, pair this with puddle-ripples and connect visible nearby impacts to the arriving drops.

## Lens and controls

For camera-attached beads and runoff, follow [lens-raindrops](references/lens-raindrops.md) and use its [drop field](assets/drop-field.frag) and [refraction pass](assets/refract.frag). Compose against a separate scene-color target and keep foreground controls legible.

For rain that lands on HTML controls, follow [rain-on-controls](references/rain-on-controls.md) and use its [impact shader](assets/impacts.glsl). Align impacts to measured control geometry and keep labels and hit areas usable. Link nearby incoming streaks to impacts rather than spawning unrelated splashes.

The lens and control guides and shaders are adapted from MengTo/Skills at commit 6f5ed48224e2ae56f5f9b18cbbd804dbfc233076, [lens raindrops](https://github.com/MengTo/Skills/tree/6f5ed48224e2ae56f5f9b18cbbd804dbfc233076/agent-skills/game-development/build-lens-raindrops) and [rain on controls](https://github.com/MengTo/Skills/tree/6f5ed48224e2ae56f5f9b18cbbd804dbfc233076/agent-skills/web-design/rain-on-controls); the source manifests identify them as MIT licensed.

## Check

Compare still and moving frames against the target reference at the intended viewing size. Follow a streak across a roof or foreground edge, watch its recycling, and inspect focus and local backlighting. Check that lens drops stay screen-attached and control impacts track resizing or movement when those effects are enabled. Measure frame time on the intended device, pause work offscreen, and provide a still or reduced-motion state.
