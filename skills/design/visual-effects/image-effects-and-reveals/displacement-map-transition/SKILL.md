---
name: displacement-map-transition
description: "Use when one image should turn into another through a watery WebGL warp (hover card, gallery or slide swap), or when the user names a displacement or liquid transition."
---

# displacement-map-transition

WebGL image-to-image transition where a grayscale displacement map warps the pictures like water as one replaces the other: hover image cards, gallery or slide swaps, Codrops-style "watery" or "liquid" transitions.

Contents: The user's defaults · Shader · Wiring · Maps and starting values · Traps · Done when · Maps

The effect: one image turns into another through a watery warp, driven by a single
`progress` value from 0 (image A) to 1 (image B). A grayscale displacement map, never
shown to the viewer, decides how far each pixel is pushed.

## The user's defaults

- The flow direction follows the pointer: entering from the left flows right, leaving
  upward flows up; on touch it flows away from the finger.
- The ripple pattern changes on every swap (random map offset and rotation).
- Ignore `prefers-reduced-motion`. The effect plays even when the OS "Reduce motion"
  setting is on.
- Any demo or test page gets lil-gui sliders for progress, strength, direction, map,
  map scale, duration and ease, plus on/off switches for the two behaviours above.

If the user asks for a fixed direction or fixed pattern, switch that behaviour off
rather than removing it.

## Shader

Use this as written, then tune values. Each line in it fixes a failure seen in testing
(see Traps).

```glsl
// vertex: clip-space quad, no camera
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
```

```glsl
precision highp float;
uniform sampler2D uImageA, uImageB, uMap;
uniform vec2  uPlane, uSizeA, uSizeB;      // card px size, each image's px size
uniform float uProgress, uStrength, uAngle, uMapScale, uMapRot;
uniform vec2  uMapOffset;
varying vec2 vUv;

// crop like CSS object-fit: cover
vec2 coverUv(vec2 uv, vec2 plane, vec2 img){
  float rp = plane.x / plane.y, ri = img.x / img.y;
  vec2 s = rp > ri ? vec2(1.0, ri / rp) : vec2(rp / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}

void main(){
  vec2 m = (vUv - 0.5) * vec2(uPlane.x / uPlane.y, 1.0);              // card space
  m = mat2(cos(uMapRot), sin(uMapRot), -sin(uMapRot), cos(uMapRot)) * m;
  float d = texture2D(uMap, m / uMapScale + 0.5 + uMapOffset).r;
  vec2 dir = vec2(cos(uAngle), sin(uAngle));
  vec2 uvA = coverUv(vUv, uPlane, uSizeA) + dir * d * uStrength * uProgress;
  vec2 uvB = coverUv(vUv, uPlane, uSizeB) - dir * d * uStrength * (1.0 - uProgress);
  gl_FragColor = mix(texture2D(uImageA, uvA), texture2D(uImageB, uvB), uProgress);
}
```

Both images appear to move toward `-dir`, because sampling at `uv + offset` shows
content from further along.

## Wiring (three.js; OGL works the same way)

```js
const uniforms = {
  uImageA:{value:null}, uImageB:{value:null}, uMap:{value:null},
  uPlane:{value:new THREE.Vector2(1,1)}, uSizeA:{value:new THREE.Vector2(1,1)}, uSizeB:{value:new THREE.Vector2(1,1)},
  uProgress:{value:0}, uStrength:{value:0.35}, uAngle:{value:Math.PI/4}, uMapScale:{value:1},
  uMapRot:{value:0}, uMapOffset:{value:new THREE.Vector2()}
};
// full-screen PlaneGeometry(2,2) + ShaderMaterial, rendered with a plain THREE.Camera
const prep = t => { t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping;
                    t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; };
// after load: uSizeA/B = each image's width/height; ResizeObserver on the card sets
// renderer.setSize(w, h, false) and uPlane = (w, h), then renders.

const state = { progress: 0 };
const goTo = t => gsap.to(state, { progress: t, duration: 1.6 * Math.abs(t - state.progress) || .01,
  ease: 'expo.inOut', overwrite: true,
  onUpdate(){ uniforms.uProgress.value = state.progress; render(); } });

// change direction or pattern only at rest; changing them mid-swap makes the picture jump
const atRest = () => !gsap.isTweening(state) && (state.progress === 0 || state.progress === 1);
function travel(e, entering){
  const r = el.getBoundingClientRect();
  const px = e.clientX - (r.left + r.width/2), py = e.clientY - (r.top + r.height/2);
  return entering ? [-px, -py] : [px, py];      // enter: edge -> centre, leave: centre -> edge
}
function aim([dx, dy]){ if (atRest() && (dx || dy)) uniforms.uAngle.value = Math.atan2(dy, -dx); }
function reshuffle(){ if (!atRest()) return;
  uniforms.uMapOffset.value.set(Math.random(), Math.random());
  uniforms.uMapRot.value = Math.random() * Math.PI * 2; }

el.addEventListener('pointerenter', e => { if (e.pointerType==='mouse'){ aim(travel(e,true));  reshuffle(); goTo(1); } });
el.addEventListener('pointerleave', e => { if (e.pointerType==='mouse'){ aim(travel(e,false)); reshuffle(); goTo(0); } });
el.addEventListener('pointerup',    e => { if (e.pointerType!=='mouse'){ aim(travel(e,false)); reshuffle(); goTo(state.progress>.5?0:1); } });
```

Also make the card focusable and toggle on Enter or Space. Render on demand (load,
resize, tween update), with pixel ratio capped at 2. In React, set this up in a
`useEffect` whose cleanup disconnects the observer, kills tweens and disposes
textures, material, geometry and renderer.

For OGL: `Program` with the same shaders, `Triangle(gl)` geometry, and textures created
with `wrapS/wrapT: gl.MIRRORED_REPEAT, generateMipmaps: false`.

## Maps and starting values

| Map | strength | Look |
|---|---|---|
| warped noise folded into bands ("marble") | 0.25 – 0.4 | cracked water with sharp shards, the classic Codrops look |
| smooth warped noise ("liquid") | 0.4 – 0.8 | soft melt |
| noisy concentric rings ("ripple") | 0.2 – 0.35 | pond ripple, strongly centred |

Duration 1.2–1.8 s with `expo.inOut` or `power3.inOut`. A map of about 1024 px is
enough. Use a procedural map (see Maps) or one with a clear licence.

## Traps

- **Stretched photos:** without `coverUv`, any image whose shape differs from the card
  is squashed. Pass each image's real pixel size.
- **Stripes at the edges:** pushed coordinates leave 0–1 and clamping repeats the edge
  pixel. Use mirrored repeat on images and map. In WebGL1 that needs power-of-two
  images; three.js r118+ and OGL use WebGL2 when available.
- **Ripple shape changes between images:** sample the map in card space (`vUv`), not
  in each image's cover space.
- **Dark or washed-out colours:** the map is data and must stay linear. In three.js
  r152+, either leave every texture at `NoColorSpace` or mark only the photos
  `SRGBColorSpace` and add `#include <colorspace_fragment>`.
- **Nothing happens on phones:** hover never fires on touch; keep the `pointerup` toggle.
- **Jerky reversal:** leaving mid-swap needs `overwrite: true` on the tween.
- **Effect seems missing:** a page that checks `prefers-reduced-motion` silently turns
  the effect off for anyone with Reduce motion on. Don't check it (user's rule above).
- **Unreadable images mid-swap:** small text in a photo turns to noise; choose images
  without it.

## Done when

- Screenshots with `progress` set to 0, 0.25, 0.5, 0.75 and 1 show clean A at 0,
  clean B at 1, both images following the map in between, and no edge stripes or
  stretching. Headless Chromium (Playwright) renders WebGL, so this works in a cloud
  container.
- Entering from the left, the top and a corner gives angles of about 180°, 90° and
  300°, and the map offset differs between two swaps.
- Leaving halfway through reverses smoothly without a direction flip.
- At 390 px wide with touch, the card fits, a tap swaps, and there is no sideways scroll.

## Maps

Use the map the user supplies. If there is none, run
`python3 scripts/make-displacement-maps.py OUT_DIR` from this skill's folder (needs
numpy and Pillow) with OUT_DIR set to the page's asset folder. It writes `liquid.png`, `marble.png` and `ripple.png`, which
are procedural, so they carry no licence restrictions.
