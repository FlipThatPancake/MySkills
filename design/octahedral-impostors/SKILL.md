---
name: octahedral-impostors
description: "Use when the user wants a 3D mesh drawn cheaply in the web as an octahedral impostor, billboard or flat-card stand-in: many distant trees, rocks, buildings or props in three.js."
---

# Octahedral impostors

An impostor replaces a mesh with a flat card. Blender photographs the mesh from 64 directions on a hemi-octahedral grid (8 × 8) into atlas images; in three.js the card turns to the camera and shows the nearest views, blended. Thousands of copies cost a quad each.

Fit: static objects seen from a distance, from above the horizon (the grid covers the upper hemisphere; lower views clamp to the horizon). Trees are the usual case; rocks, bushes, buildings and props work the same. Close-ups show the flat card, animated parts stay frozen, and glass or metal lose their view-dependent look (the bake stores diffuse colour, lighting stays live from baked normals). Say so when the request is outside this.

## Pipeline

1. **Bake** with [scripts/bake_impostor.py](scripts/bake_impostor.py) in Blender 5.x (set `OBJECT`, `OUT_DIR`, and `FOLIAGE_MATERIALS` for foliage effects; it runs in the Scripting workspace or `blender -b --python`). `SIZE` (pixels per frame, default 256) can change; the grid and the 8 strip rows are fixed by the shader.
2. **Compress** the PNGs losslessly with the RGB under transparent pixels kept (the normal atlas stores depth in alpha; any premultiplying or lossy step corrupts it): `Image.open(f).save(f[:-4] + ".webp", lossless=True, exact=True)` with Pillow, or `magick f.png -define webp:lossless=true -define webp:exact=true f.webp`.
3. **Load** with [assets/impostor.js](assets/impostor.js) (copy it next to the textures):

```js
import { loadImpostor } from "./impostor.js";
const tree = await loadImpostor("models/tree");          // folder with the atlases and impostor_data.json
const group = new THREE.Group(); group.add(tree);        // place, rotate and scale the group, not the mesh
group.position.set(x, 0, z); scene.add(group);
const u = tree.userData.impostor.uniforms;
u.sun.value.copy(sunDirection);                          // world direction towards the light
u.backlight.value = 0.6; u.tintAmount.value = 0.4;       // foliage effects, both off at 0
```

It needs `WebGPURenderer` (`three/webgpu`, `three/tsl`; its WebGL2 fallback works). Copies made with `tree.clone()` share the material. Tested with three r187 and Blender 5.3; TSL exports change between releases, so check the installed `three/tsl` if an import fails.

## Choices

- `loadImpostor(url, { parallax })`: `true` (default) shifts each lookup by the baked depth so the three blended views agree; use it for the nearest, most visible copies. `false` is cheaper and shows more ghosting at in-between angles. On the test tree, silhouette overlap with the real mesh was 0.93–0.99 with parallax and 0.87–0.94 without.
- Foliage effects need `FOLIAGE_MATERIALS` in the bake (it adds `impostor_mask`; without it the whole object counts as foliage). `backlight` and `backlightColor` make light from behind show through the leaves, `sun` must be kept in step with the scene's light; `tint` and `tintAmount` push foliage towards a colour by a different share per copy. Bark and other materials stay as baked.
- `blend` (1 = blend three views, 0 = nearest view) and `cutout` (1 = card cut into 8 strips that follow the outline, 0 = full card) toggle at runtime; both help when debugging.
- `loadImpostor` offsets the card to the bake's capture-sphere centre, so the group's origin is the original mesh's origin; put the group where that origin would go.

## Reference

[references/how-it-works.md](references/how-it-works.md) holds the file formats, the shader steps, the parallax and strip details, the measured numbers and the known limits. Read it to change the shader or the bake, or to write another loader.

## Check

Render the real mesh and the impostor side by side from about six cameras: on grid directions, between them, near the horizon and straight above. Silhouettes should match within a few pixels. Ghosting of thin parts at in-between angles near the horizon is the known limit of blending; `parallax: true` reduces it. With foliage effects on, trunk and rock keep their baked look while the crown changes.

Adapted from the octahedral tree impostor tutorial at kvyverse.com; the method follows Shaderbits' octahedral impostors.
