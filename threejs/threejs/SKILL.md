---
name: threejs
description: "Use when writing or fixing three.js code (scenes, cameras, renderer, geometry, materials, lighting, textures, loaders, shaders, animation, interaction, post-processing, performance, React Three Fiber, glTF optimization), or when the user names three.js."
---

# threejs

Current three.js API (r186), one reference per area. Models mix many releases: `RGBELoader` is now `HDRLoader`, `Clock` gave way to `Timer`, `PostProcessing` became `RenderPipeline`, and custom shaders and materials go through `WebGPURenderer` with TSL. Each reference lists the outdated patterns under Common Mistakes with the r186 fix. Open only the ones the work needs.

- [threejs-fundamentals](references/threejs-fundamentals.md): scenes and fog, cameras, renderer and tone mapping, animation loop, hierarchies, transforms, math, cleanup
- [threejs-geometry](references/threejs-geometry.md): built-in shapes, 3D text, vertex buffers and attributes, merging, instancing, batching, point clouds, lines
- [threejs-materials](references/threejs-materials.md): unlit, diffuse, specular, PBR, toon, point and line materials, blending, stencil, environment response, node materials and TSL
- [threejs-lighting](references/threejs-lighting.md): light types and physical units, shadow maps, HDR environment lighting, light probes
- [threejs-textures](references/threejs-textures.md): image loading, color spaces, UV channels, canvas, HDR and KTX2 textures, render targets, texture memory
- [threejs-loaders](references/threejs-loaders.md): glTF with Draco, meshopt and KTX2, other model formats, HDR and EXR environments, progress, caching, cloning, disposal
- [threejs-asset-pipeline](references/threejs-asset-pipeline.md): gltf-transform inspect, validate and optimize, Draco, meshopt, quantization, KTX2, WebP and AVIF textures, gltfjsx
- [threejs-animation](references/threejs-animation.md): keyframe, skeletal and morph-target animation, glTF clips, blending and crossfading, procedural motion
- [threejs-interaction](references/threejs-interaction.md): raycast picking, camera controls, transform gizmos, drag, hover, box selection
- [threejs-shaders](references/threejs-shaders.md): GLSL vertex and fragment shaders, uniforms, varyings, shader chunks, extending built-in materials, instanced attributes, TSL equivalents
- [threejs-postprocessing](references/threejs-postprocessing.md): composer pass chains, renderer effects, the WebGPU/TSL node pipeline, bloom, depth of field, ambient occlusion, custom screen effects
- [threejs-performance](references/threejs-performance.md): render statistics, memory, draw calls, instancing, batching, LOD, shadows, CPU work per frame, GPU compute
- [threejs-react-three-fiber](references/threejs-react-three-fiber.md): React Three Fiber and drei, JSX scene graph, frame loop, hooks, pointer events, adaptive performance
