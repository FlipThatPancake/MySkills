---
name: glsl-studies
description: "Use when a three.js or WebGL page needs a procedural material, terrain, water, fur, fabric, mineral, volume or VFX look made from math alone, or when the user names glsl-studies or gokayfem's shaders."
---

# glsl-studies

[gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies) (MIT) holds about 550 procedural studies in GLSL ES 3.00, each with a rendered preview. Most are full-frame raymarched scenes with no textures or meshes, so they work well as inspiration for a look and as ready backdrops, textures or cards.

## Find one

Collections are folders: animal, ceramics, construction, deformation, electronics, fibres, foams, food, fungi_marine, fur, granular, ice, interfaces, leaves, liquids, materials, mechanical, metals, minerals, optics, plants, print, sculpt, skin, terrain, textiles, thermal, urban, vfx_animated, vfx_palette, vfx_realistic, vfx_stylized, volumes, wear. A study is `<collection>/lib/NN_name.glsl` with its picture at `previews/<collection>/NN_name.jpg` (same stem).

1. List a folder with the GitHub contents API (`https://api.github.com/repos/gokayfem/glsl-studies/contents/<collection>/lib`) or from a clone.
2. Open two or three previews and pick the one closest to the look the user wants.
3. Fetch the one `.glsl` from `https://raw.githubusercontent.com/gokayfem/glsl-studies/main/<collection>/lib/<file>`. The repository is 220 MB, so fetch single files.

Each header names uniforms and controls. `credit.md` has the method and sources, `prompt.md` GLSL ES 3.00 performance and compiler traps, and `AGENTS.md` the full uniform contract.

## Use a standalone study in three.js

Standalone studies take `uResolution` (drawing-buffer pixels) and optionally `uTime` (seconds), `uOpen` (0/1 alternate view or cutaway), `uLightMode` (0 hero, 1 neutral grey, 2 grazing, 3 backlit) and `uCamMode` (0 hero, 1 macro). With only `uResolution` set they draw a complete frame. They write `out vec4 fragColor`, so use `RawShaderMaterial` with `glslVersion: THREE.GLSL3` and drop the file's own `#version` line. Each study ships its own camera and light, so it fills the view like a picture; nothing in the three.js scene lights it.

[assets/study.js](assets/study.js) does this: `createStudy(renderer, source, { target })` returns `{ material, render(seconds) }`, drawing a full-screen triangle to the canvas, or to a `WebGLRenderTarget` whose `.texture` goes on any material (a card, a screen, a wall). [assets/example.html](assets/example.html) runs both ways with `?src=<study url>&mode=screen|card` and loads three from a CDN; serve the folder over http. Tested with three r187, `WebGLRenderer`, on a liquids and a minerals study.

Choices:
- Backdrop: render in screen mode behind the page's UI, or to a target of the display size. Render targets at 1024×768 keep heavy raymarchers affordable; lower the target size or pixel ratio first when the frame rate drops.
- Still image: render once at the preview time (`uTime = 1.2`) and reuse the texture.
- Sculpt, materials, volumes and interfaces are function modules: begin with `#version 300 es` and precision lines, append the collection's `00_common.glsl`, then the numbered module, and add your own `main()`. The collection README shows an example.

## Lift a pattern instead

For a mesh surface that must light with the scene, take the technique, not the frame: copy the study's `hash`, `noise`, `fbm`, Voronoi or SDF helpers and drive a `MeshStandardMaterial` through `onBeforeCompile`, or your own `ShaderMaterial`, with `vUv` or world position as input. Read the header and `credit.md` for the maths behind the look.

## Licence

Keep the MIT notice with any copied shader. Files that adapt third-party snippets (Hoskins hash, Quilez SDFs, ACES) are covered by `THIRD_PARTY_NOTICES.md`; include the entries that apply.
