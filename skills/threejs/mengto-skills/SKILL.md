---
name: mengto-skills
description: "Use when a Three.js scene needs a named visual technique such as sky rays, particle dissolve, water, cloth, wood, metal, falling leaves, seasons, camera lenses or a virtual tour, or when the user names MengTo or Meng To skills."
---

# MengTo three.js skills

Index of three.js scene skills in `MengTo/Skills` (MIT, `agent-skills/<category>/<name>`). Names without a category are in `3d`. Each upstream folder holds a full `SKILL.md`, often with a runnable demo and reusable module. Fetch only the one the task needs:

```
git clone --depth 1 --filter=blob:none --sparse https://github.com/MengTo/Skills.git <tmp>/mengto
git -C <tmp>/mengto sparse-checkout set agent-skills/<category>/<name>
```

Read `<tmp>/mengto/agent-skills/<category>/<name>/SKILL.md` and follow it. Copy its demo or module into the project when it has one. If git is blocked, fetch `https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/<category>/<name>/SKILL.md`.

## Light and sky
- `3d-sky-background`: camera-correct sky, horizon haze, golden hour to night
- `3d-sky-rays`: sun shafts through trees or roofs
- `3d-underwater-god-rays`: volumetric rays, caustics, fish in the beams
- `3d-wood-lighting-scorecard`: warm window light on wood, scored out of 10
- `light-a-threejs-workspace`: desk interior with window, blinds, daylight

## Water, weather, seasons
- `3d-ultra-realistic-water`: open ocean, glitter, foam, wakes
- `3d-harbour-water`: harbour reflections, rain rings, boats on swell
- `3d-falling-leaves`: instanced leaves with wind
- `3d-four-seasons`: spring to winter blend of foliage, sky, ground, snow
- `ride-particles-and-clouds`: pollen or rain below moving clouds

## Materials
- `3d-wood-material`, `3d-metal-material`, `3d-cloth-material`, `3d-paper-material`: procedural physical materials with close-up detail
- `3d-high-resolution-textures`: PBR maps, texel density, mipmaps, progressive loading
- `3d-high-poly-models`: smooth silhouettes, bevels, runtime LODs

## Interaction and effects
- `hover-particle-dissolve`: surface breaks into grains at the pointer and reforms
- `3d-orbit-inspect-demo`: hover lean, click to inspect and turn an object
- `3d-feature-objects`: lit 3D objects in a card grid, turning on hover
- `3d-survey-scan`: replayable cyan scan pulse over meshes
- `3d-construction-sequence`: wireframe assembles into solids
- `relight-painted-surfaces`: pointer lighting on 2D art with depth and normal maps
- `model-threejs-control-icons`: detailed 3D icons for small controls
- `interactive-topography`: contour map and raised relief with a timeline

## Camera and rendering
- `control-camera-lenses`: focal length, sensor fit, depth-aware focus
- `scroll-fisheye-dolly-zoom`: scroll widens to a mild fisheye
- `endless-riding-parallax`: fast ground, slow distant hills
- `woodland-chapter-cameras`: scroll-driven camera poses across a valley
- `3d-virtual-tour`: camera paths, floor-plan navigation, walkthroughs
- `3d-retina-resolution`: sharp HiDPI canvas and post-processing sizes

## Places and creatures
- `3d-modular-buildings`: human-scale streets and facades
- `3d-kasumidera-ultra-realism`: painterly walkable environments
- `forest-floor-specimen`: ferns, moss and stones
- `animate-procedural-birds`: perching, takeoff, flight
- `perching-butterfly`: lands on a plant, takes off when disturbed
- `rig-modular-characters`: modular rigged character from a design

## More three.js techniques
- `web-design/threejs-weather`: rain, storms in the frustum
- `web-design/render-depth-snow`: windblown snow with depth and bokeh
- `web-design/threejs-landscape`: quiet live heightfield landscape behind a subject
- `web-design/light-threejs-backgrounds`: lit background with pointer parallax
- `web-design/add-mouse-driven-orbit`: damped pointer orbit on a hero
- `web-design/build-threejs-scroll-worlds`: one persistent 3D world driven by scroll
- `web-design/build-wireframe-scan-reveal`: world-space scan, wire cage then solid
- `web-design/project-scan-ui`: optical scan from a subject into glass UI
- `web-design/refract-rain-glass`: liquid-glass buttons over a moving scene
- `web-design/paper-cinder-transition`: paper-burn page transition
- `web-design/threejs-towers`: procedural architecture that assembles on film
- `web-design/globe-particles`: particle globe with orbital ring
- `web-design/webgl-3d-object`: hero object with PBR material and lighting
- `game-development/build-lens-raindrops`: camera-space drops bending the scene
- `game-development/build-point-cloud-scan`: animated scan from mesh topology
- `game-development/create-game-vfx`: attacks, impacts, status effects
- `game-combat/fire-smoke-skill-vfx`, `water-crystal-skill-vfx`, `ice-frost-skill-vfx`, `lightning-energy-skill-vfx`: skill effects with one visual language
- `procedural-film/block-first-person-camera-motion`: motivated head turns and push-ins
- `procedural-film/project-surface-dot-grids`: perspective-correct dotted scans
- `procedural-film/light-photorealistic-threejs-sets`: scale, wear, grounding, lighting

Self-check: did I read the fetched `SKILL.md` before writing scene code?
