---
name: blender-addons
description: "Use when a Blender job could be done by one of the user's installed add-ons instead of a hand-written script: real-world light bulbs, studio lights, physical sky and sun, fog or god rays, oceans, liquid simulation, real-lens cameras, camera rigs and ready-made camera moves, animation layers, hard-surface booleans and sharpening, mirror-to-geometry, loop circles and relaxing, snapping to the ground, instanced arrays, ivy and vines, scattering objects over a surface, blending objects into the ground, damage and destruction (cracks, holes, rubble), untiling textures, packing UVs, wrapping a mesh onto a surface, dropping objects onto a surface. Also use when the user names an add-on, or adds or removes one."
---

# Blender add-ons

Each add-on the user relies on has a card in `cards/`. The table below lists them by job. When a job in the table comes up,
open that card before writing your own script for it: these add-ons bring measured data, presets or engines a script lacks.

<!-- INDEX:START -->
**Use or partly use** (open the card before scripting the job yourself):

| Job | Add-on | Card |
|---|---|---|
| dolly, crane or 2D camera rig for animated camera moves | Add Camera Rigs | [add-camera-rigs](cards/add-camera-rigs.md) |
| animation layers on top of existing animation, non-destructive tweaks | Animation Layers | [animation-layers](cards/animation-layers.md) |
| fog, mist, god rays, smoke or cloud volumes | Easy Fog 2 | [easy-fog](cards/easy-fog.md) |
| a light that matches a real bulb, lamp, candle, sun or moon | Extra Lights | [extra-lights](cards/extra-lights.md) |
| liquid simulation, water pouring, splashes, viscous liquids | FLIP Fluids | [flip-fluids](cards/flip-fluids.md) |
| scatter rocks, grass, plants, trees or any objects over a surface; forests, meadows, rubble, crowds of props | Geo-Scatter | [geo-scatter](cards/geo-scatter.md) |
| keep an object sitting on the ground | Ground Modifier | [ground-modifier](cards/ground-modifier.md) |
| hard-surface booleans, sharpening and smoothing, quick bevel, mirror and array setups | Hard Ops | [hard-ops](cards/hard-ops.md) |
| ivy, creepers or flowering vines growing over a wall, ruin, tree or any mesh | Ivy Generator | [ivy-generator](cards/ivy-generator.md) |
| hide the visible repeating pattern of a tiled texture (floors, grass, walls) | Lazy Untile | [lazy-untile](cards/lazy-untile.md) |
| real camera lens look, lens distortion, bokeh, chromatic aberration | Lens Sim | [lens-sim](cards/lens-sim.md) |
| make a loop circular, relax or evenly space vertices, flatten, bridge loops | LoopTools | [looptools](cards/looptools.md) |
| blend where one object meets another (a rock into the ground, a wall into terrain) so the seam disappears | PermaBlend | [permablend](cards/permablend.md) |
| physically based sky, sun position, atmosphere, stars, clouds | Physical Starlight and Atmosphere (PSA) | [physical-starlight-atmosphere](cards/physical-starlight-atmosphere.md) |
| damage or destroy a mesh (cracked concrete with rebar, bullet holes, a breached brick wall, chipped edges, rust, glass hits, fabric tears, fractures for physics) | Project Damage | [project-damage](cards/project-damage.md) |
| pack UV islands tightly, for texturing or baking | UVPackmaster 3 | [uvpackmaster](cards/uvpackmaster.md) |
| studio lights with IES, gobo or HDRI textures, scrims | Light Wrangler | [light-wrangler](cards/light-wrangler.md) |
| turn a mirror modifier into real mirrored geometry | MESHmachine | [meshmachine](cards/meshmachine.md) |
| ocean, sea surface, underwater look, waterline | Physical Open Waters (POW) | [physical-open-waters](cards/physical-open-waters.md) |
| planar remesh of flat parts | Quick Physics | [quick-physics](cards/quick-physics.md) |
| fracture a mesh into chunks, rigid-body destruction, bake destruction to keyframes | RBDLab | [rbdlab](cards/rbdlab.md) |
| quick instanced straight or circular arrays | Secret Paint | [secret-paint](cards/secret-paint.md) |
| wrap or project a mesh (a decal, label, strip or patch) onto another object's surface | SurfaceFlow | [surfaceflow](cards/surfaceflow.md) |

**Do not drive** (tell the user and use the alternative in the card):

| Job | Add-on | Card |
|---|---|---|
| camera path from an existing camera move | AutoCam | [autocam](cards/autocam.md) |
| animated parent switching | Dynamic Parent | [dynamic-parent](cards/dynamic-parent.md) |
| film emulation in the compositor | Lazy Composer 2 | [lazy-composer](cards/lazy-composer.md) |
| bake material maps (PBR sets) from a material to textures | Sanctus Bake | [sanctus-bake](cards/sanctus-bake.md) |
| procedural materials and decals | Sanctus Library | [sanctus-library](cards/sanctus-library.md) |
| same modifiers on many objects | Synced Modifiers | [synced-modifiers](cards/synced-modifiers.md) |
| layered terrain with erosion, water, scatter and terrain materials (284 commands) | True Terrain | [true-terrain](cards/true-terrain.md) |
| depth map from a photo or video, photo to 3D relief, 2.5D projection, HDRI dome, 3D-print relief | TrueDepth | [truedepth](cards/truedepth.md) |

**On demand** (not installed; suggest it to the user, who installs it for the task):

| Job | Add-on | Card |
|---|---|---|
| ready-made animated camera moves (running, handheld, chaotic, orbit) | Cinepack | [cinepack](cards/cinepack.md) |
<!-- INDEX:END -->

For ready-made models, materials and HDRIs from BlenderKit, Poliigon, Poly Haven or ABO, use the asset sources of the
blend-along skill.

## Before using a card

Run `scripts/check_addons.py` once per session in the target Blender (set `CARDS` to this skill's `cards` folder). It says
which cards are ready, which add-on versions changed since the card was verified, and which enabled add-ons have no card.
- If a card's add-on is not enabled, skip the card and use a script.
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

## Adding or removing an add-on

- Removed add-on: delete its card, then run `python3 scripts/build_index.py`.
- New add-on: list its commands (`dir(bpy.ops.<prefix>)` and each `get_rna_type()`), try the useful ones in a scratch scene,
  and write a card in the shape of the existing ones. Header fields: `addon` (module name as in
  `bpy.context.preferences.addons`), `name`, `status` (`use`, `partial`, `avoid` or `on-demand`), `jobs`, `beats`, `verified`
  (date, Blender version, add-on version). Then run `build_index.py`.
- An add-on that is not useful to an agent gets a line in `no-card.txt` instead of a card.
