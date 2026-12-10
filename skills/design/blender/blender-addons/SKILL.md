---
name: blender-addons
description: "Use when a Blender job could be done by one of the user's installed add-ons instead of a hand-written script: real-world light bulbs, studio lights, physical sky and sun, fog or god rays, oceans, liquid simulation, real-lens cameras, camera rigs and ready-made camera moves, animation layers, hard-surface booleans and sharpening, mirror-to-geometry, loop circles and relaxing, snapping to the ground, instanced arrays, ivy and vines, scattering objects over a surface, blending objects into the ground, damage and destruction (cracks, holes, rubble), untiling textures, packing UVs, wrapping a mesh onto a surface, dropping objects onto a surface. Also use when the user names an add-on, adds or removes one, asks to turn add-ons on or off, or a task needs an add-on that is off."
---

# Blender add-ons

Each add-on the user relies on has a card in `cards/`. The catalog below lists the add-ons by role. When a job in the catalog comes up,
open that card before writing your own script for it: these add-ons bring measured data, presets or engines a script lacks.

<!-- INDEX:START -->
`use`, `partial`: open the card before scripting the job yourself. `avoid`: tell the user and use the alternative in the card. `on-demand`: not installed; suggest it to the user, who installs it for the task. `no card`: can be turned on; no instructions.

**Modelling and hard surface**

- Align Tools: align selected objects [no card]
- Copy Attributes: copy settings between objects [no card]
- Ground Modifier: keep an object sitting on the ground [use] → [card](cards/ground-modifier.md)
- Hard Ops: hard-surface booleans, sharpening and smoothing, quick bevel, mirror and array setups [use] → [card](cards/hard-ops.md)
- LoopTools: make a loop circular, relax or evenly space vertices, flatten, bridge loops [use] → [card](cards/looptools.md)
- MESHmachine: turn a mirror modifier into real mirrored geometry [partial] → [card](cards/meshmachine.md)
- NGon Loop Select: select loops across n-gons [no card]
- RanTools: hard-surface asset bundle [no card]
- Secret Paint: quick instanced straight or circular arrays [partial] → [card](cards/secret-paint.md)
- SurfaceFlow: wrap or project a mesh (a decal, label, strip or patch) onto another object's surface [partial] → [card](cards/surfaceflow.md)
- Synced Modifiers: same modifiers on many objects [avoid] → [card](cards/synced-modifiers.md)

**Environment and scattering**

- Geo-Scatter: scatter rocks, grass, plants, trees or any objects over a surface; forests, meadows, rubble, crowds of props [use] → [card](cards/geo-scatter.md)
- Ivy Generator: ivy, creepers or flowering vines growing over a wall, ruin, tree or any mesh [use] → [card](cards/ivy-generator.md)
- PermaBlend: blend where one object meets another (a rock into the ground, a wall into terrain) so the seam disappears [use] → [card](cards/permablend.md)
- True Terrain: layered terrain with erosion, water, scatter and terrain materials (284 commands) [avoid] → [card](cards/true-terrain.md)
- TrueDepth: depth map from a photo or video, photo to 3D relief, 2.5D projection, HDRI dome, 3D-print relief [avoid] → [card](cards/truedepth.md)

**Sky and weather**

- Easy Fog: fog, mist, god rays, smoke or cloud volumes [use] → [card](cards/easy-fog.md)
- Physical Open Waters: ocean, sea surface, underwater look, waterline [partial] → [card](cards/physical-open-waters.md)
- Physical Starlight: physically based sky, sun position, atmosphere, stars, clouds [use] → [card](cards/physical-starlight-atmosphere.md)

**Simulation and destruction**

- FLIP Fluids: liquid simulation, water pouring, splashes, viscous liquids [use] → [card](cards/flip-fluids.md)
- Project Damage: damage or destroy a mesh (cracked concrete with rebar, bullet holes, a breached brick wall, chipped edges, rust, glass hits, fabric tears, fractures for physics) [use] → [card](cards/project-damage.md)
- Quick Physics: planar remesh of flat parts [partial] → [card](cards/quick-physics.md)
- RBDLab: fracture a mesh into chunks, rigid-body destruction, bake destruction to keyframes [partial] → [card](cards/rbdlab.md)

**Lighting**

- Extra Lights: a light that matches a real bulb, lamp, candle, sun or moon [use] → [card](cards/extra-lights.md)
- Light Wrangler: studio lights with IES, gobo or HDRI textures, scrims [partial] → [card](cards/light-wrangler.md)

**Camera**

- Add Camera Rigs: dolly, crane or 2D camera rig for animated camera moves [use] → [card](cards/add-camera-rigs.md)
- AutoCam: camera path from an existing camera move [avoid] → [card](cards/autocam.md)
- Cinepack: ready-made animated camera moves (running, handheld, chaotic, orbit) [on-demand] → [card](cards/cinepack.md)
- Lens Sim: real camera lens look, lens distortion, bokeh, chromatic aberration [use] → [card](cards/lens-sim.md)

**Animation and rigging**

- Animation Layers: animation layers on top of existing animation, non-destructive tweaks [use] → [card](cards/animation-layers.md)
- AnimCopy: copy keyframes and easing [no card]
- Delete Static Channels: remove unused animation channels [no card]
- Dynamic Parent: animated parent switching [avoid] → [card](cards/dynamic-parent.md)
- GraphKit: edit curves in Graph Editor [no card]
- Grease Pencil Tools: 2D drawing helpers [no card]
- Key Selected Objects: keyframe many objects at once [no card]
- Keys: Graph Editor helpers [no card]
- Pose Library: save and apply poses [no card]
- TORigUI: controls for TOAnimate rigs [no card]

**Texturing, UV and baking**

- Lazy Decals: decal asset bundle [no card]
- Lazy Untile: hide the visible repeating pattern of a tiled texture (floors, grass, walls) [use] → [card](cards/lazy-untile.md)
- Sanctus Bake: bake material maps (PBR sets) from a Principled BSDF or Sanctus material to textures [partial] → [card](cards/sanctus-bake.md)
- UVPackmaster: pack UV islands tightly, for texturing or baking [use] → [card](cards/uvpackmaster.md)

**Asset libraries**

- ABO Connect: asset connector library [no card]
- BlenderKit: online assets and materials [no card]
- Poliigon: online textures and models [no card]
- Poly Haven: free HDRIs, textures, models [no card]
- Realtime Materials: ready material library [no card]
- Sanctus Library: procedural material library [no card]

**Compositing and presentation**

- ColorFrame Renders: colored wireframe renders [no card]
- Colorist Pro: color grading asset bundle [no card]
- Lazy Composer 2: film emulation in the compositor [avoid] → [card](cards/lazy-composer.md)
- Turbo Tools: faster compositing for people [no card]

**Interface**

- Auto Highlight: highlight selection in Outliner [no card]
- Coloraide: advanced color picker [no card]
- Font Selector: browse fonts [no card]
- N-Panel Orchestrator: organise sidebar tabs [no card]
- Node Wrangler: node editor shortcuts [no card]
- Preview-IT: previews inside Geometry Nodes [no card]
- Screencast Keys: show pressed keys [no card]
<!-- INDEX:END -->

## Before using a card

Run `scripts/check_addons.py` once per session in the target Blender (set `CARDS` to this skill's `cards` folder). It says
which cards are ready, which add-on versions changed since the card was verified, and which enabled add-ons have no card.
- If a card's add-on is off, turn it on: read [switching.md](switching.md).
- If the version changed, test the card's command once in a scratch scene before using it on the user's scene.

## Using an add-on command

- Call commands with `'EXEC_DEFAULT'` unless the card says otherwise, and set the mode, selection and active object the card asks for first.
- A command that works may still error at its end because it wants the mouse (the card says so). Catch the error, keep what
  it made, and finish by script.
- Many add-ons add a geometry-nodes modifier and set its inputs with `mod["Socket_N"]`, which fails in Blender 5.3.
  Set them with `mod.properties.inputs.Socket_N.value = ...` instead.
- After the command, check what it created against the card's "check" line, and name the add-on and command in your reply.
- When a card says a tool is mouse-only, or its status is "do not drive", tell the user and either hand them the step (menu
  name, mode, what to select) or do the job natively. Say which you did.
- Ask before anything a card marks as scene-wide (world lighting), long (bakes, simulations) or outward (downloads).

## Dropping objects onto a surface

Use Blender's rigid body: `bpy.ops.rigidbody.object_add()` on the ground with `rigid_body.type = 'PASSIVE'` and on each dropped object with `'ACTIVE'`, step with `scene.frame_set`, then select the dropped objects and run `bpy.ops.rigidbody.bake_to_keyframes(frame_start=1, frame_end=N)`. The bake needs a 3D-view context: wrap it in `bpy.context.temp_override(window=..., area=<VIEW_3D>, region=<WINDOW>, selected_objects=[...])`. Cloth uses the built-in cloth modifier the same way. Check: the objects rest on the ground (a cube's z equals half its height) and carry keyframes.

## Turning add-ons on and off

Add-ons that are off are available. To turn add-ons on or off, read [switching.md](switching.md).

## Adding or removing an add-on

- Removed add-on: delete its card, then run `python3 scripts/build_index.py`.
- New add-on: list its commands (`dir(bpy.ops.<prefix>)` and each `get_rna_type()`), try the useful ones in a scratch scene,
  and write a card in the shape of the existing ones. Header fields: `addon` (module name as in
  `bpy.context.preferences.addons`), `name`, `status` (`use`, `partial`, `avoid` or `on-demand`), `jobs`, `beats`, `verified`
  (date, Blender version, add-on version). Then run `build_index.py`.
- An add-on that is not useful to an agent gets a line in `no-card.txt` instead of a card; end the line with `| group | name | description` to list it in the catalog.
- Each card's header also needs `group`, one of the catalog headings.
