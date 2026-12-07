# How octahedral impostors work

Read this to change the shader or the bake, write another loader, or explain the method.

Contents: idea · files and formats · shader steps · parallax · fewer pixels · backlight, mask, tint · limits.

## The idea

1. **Bake 64 views** of the mesh from directions spread over the upper hemisphere, packed as an 8 × 8 atlas. A second atlas with the same layout stores normals, so the impostor can still be lit.
2. **Store each picture's outline**: per picture and per row (8 rows), where the object starts and ends. The card is cut to these strips, so the GPU skips pixels that would be discarded.
3. **Pick the picture** by turning the camera direction (seen from the object) into a point on the 8 × 8 grid. Rounding gives one picture; the three grid points around it, weighted, give smooth motion.
4. **Cut the card**: the vertex shader moves the left and right corners of each strip to the stored edges; the fragment shader samples the atlas and alpha-tests.
5. **Correct parallax with depth**: a picture is flat, the object is not. Without the depth step, a part far in front of or behind the centre lands in a different place in each of the three blended pictures and slides as the weights change.

## Files and formats

- `impostor_albedo_alpha`: 8 × 8 cells of SIZE px. RGB colour without lighting (sRGB), A coverage.
- `impostor_normal_depth`: same layout. RGB world-space normal, y up, as `n * 0.5 + 0.5`. A depth along the picture's view axis: 0 at the front of the capture sphere, 0.5 at the plane through the centre, 1 at the back; empty texels hold the depth of the nearest surface. Linear, loaded with `NoColorSpace`.
- `impostor_mask` (optional): same layout, white on foliage.
- `impostor_data.json`: `grid`, `radius`, `center` (three.js axes), `packed` (strip edges), `silhouette` (per picture, radius of the circle holding every opaque pixel), `mask` (true when a mask atlas exists).
- Every picture is an orthographic view of the same sphere of radius R around `center`, covering exactly 2R × 2R. The card is 2R wide and tall and sits at `center`.
- Cell (i, j) is column i, row j from the bottom (texture uv (i, j) / 8 with the default flipY). Its direction, Blender axes (z up): `ex = i/7·2−1, ey = j/7·2−1, px = (ex+ey)/2, py = (ex−ey)/2, dir = normalize(px, py, 1−|px|−|py|)`; three.js axes `(x, z, −y)`. The grid border is the horizon; the four centre cells look almost straight down.
- Image axes of a picture: x = `normalize(cross(up, dir))`, y = `cross(dir, x)`, up = (0, 1, 0). Shader and bake use the same formulas; the cameras are set with explicit axes for that reason.
- Strip edges: `packed[frame] = [leftWord, rightWord]`, 32-bit each, row r (0 = bottom) in bits 4r to 4r+3. Left edges cover the left half of the picture, right edges the right half, in steps of 1/32: `left = q/32`, `right = (q + 17)/32`. q = (15, 0) marks an empty row. Four bits over half a width give 1/32 steps for the same 8 bytes; a row lying entirely on one side is clamped to the nearest step past the middle, slightly wider and never cut off.
- `uniformArray` keeps 32-bit floats, exact for whole numbers up to 2²⁴, so the words are sent as 16-bit halves and glued in the shader.

## Shader steps (all in `assets/impostor.js`)

- Camera position to object space (so the impostor can move and rotate), hemi-octahedral encode into grid coordinates (below the horizon uses the horizon pictures), three pictures A, B, C and weights from the triangle of the grid cell.
- The card faces the camera, because it cannot face three pictures at once. For each picture, a card point is slid along the view direction onto the picture's plane to find its image coordinates.
- Strip edges: the union of the three pictures' edges plus 1/32 each side, since a point moves slightly when projected from one picture's plane into another.
- Blend: colour weighted by weight × coverage (so one picture's transparent surroundings do not darken another), alpha test on the blended coverage, normals blended with the same weights, moved to view space for `normalNode`.
- Rotated pictures near the top: neighbouring pictures rotate against each other around the view axis, so their rows stop lining up with the card's. `sinRoll` measures that rotation in the card plane; the strip bound is the overlap of two safe bounds: the row's edges with its neighbours' edges widened by 0.5 · sinRoll (dropped above about 14° of roll), and the chord of the silhouette circle at the row's height. Counting yaw between pictures on the horizon as roll makes strips jump to the full width; the projection already accounts for yaw.

## Parallax

The bake stores `depth = (Z − R) / 2R`, so a texel lies `2R · (0.5 − depth)` in front of its picture's plane. The shader reads depth at the flat-plane lookup `uv0` and samples at `uv0 + off · (0.5 − depth)`, with `off = (dot(v, r), dot(v, u)) / dot(v, f)`, v the direction from the card point to the camera, f, r, u the picture's axes. Three details decide whether it works:

- v comes from each card point to the camera, not from the centre. With one direction for the card the outline barely improves.
- uv0, `off` and v are per fragment. Per vertex they disagree where strips of different widths meet, and the trunk breaks into a step at every row border. Only the card point goes through `vertexStage`, since it is linear.
- Empty texels hold the nearest surface's depth (the bake fills them); a depth read just outside the outline otherwise throws the lookup to the back of the sphere.

The mip level comes from the unshifted coordinate, because the shift jumps at depth edges. Overlap of the impostor outline with the mesh outline (tutorial's test tree, five views from 8° to 68°): 0.823 without depth, 0.836 with one direction for the card, 0.944 with the per-point ray, 0.954 with a second step (three more reads for 0.01).

## Fewer pixels

Alpha-tested pixels run the fragment shader even when discarded, and discard limits early depth testing; in a forest the waste piles up. Shaded share of the full card on the tutorial's tree: opaque pixels 22.7 %, eight strips for one picture 33.8 %, the shipped strips 40–55 % for the nearest picture and 42–72 % for three blended.

## Backlight, foliage mask, tint

For foliage in light and colour. Adapted from the Blender translucency technique to what runs in three.js.

- **Mask**: set `FOLIAGE_MATERIALS` in the bake. A second render per view turns foliage materials' base colour white and the rest black; the diffuse pass is the mask, dilated like the colour. Textures linked to Base Color are unlinked for that render and relinked afterwards. The Material Index pass is skipped because EEVEE does not provide it.
- **Backlight**: emissive foliage colour × mask × (how far the light is behind the card)². "Behind" is `−dot(sun, toCamera)`; the app sets `sun` (world direction towards the light) because the shader cannot read scene lights. Strength `backlight`, colour `backlightColor`; start modest.
- **Tint**: `tint` colour multiplies foliage by `tintAmount` times a per-copy value hashed from the copy's world position; bark stays untouched. Set `tintAmount` below 1 for subtle variation.
- Without a mask the whole object counts as foliage.
- Left out: the broad-shape normal overlay, which compensates for a single-picture card; the atlas stores real normals per direction.

## Limits and next steps

- Only left and right edges are stored; a vertical trim of the top and bottom rows would save more.
- Parallax is one step. At sharp depth edges, such as leaves in front of the trunk, the depth read at uv0 can belong to the wrong surface and shows as stretched patches in the crown; a short search along the ray, as in parallax occlusion mapping, fixes that for more texture reads.
- The card writes the depth of the flat card; writing corrected depth per pixel would improve how it meets the ground and other objects.
- Hard-surface objects (crates, cars) show blending much more than trees; the single parallax step is visible on long ones.
- Very close up, outline edges may clip slightly, since the strips come from the flat lookup.
- The shader is written per object. For a forest, move per-object values into instance attributes and draw all trees with one instanced mesh.
- A cleaner fix for rotated pictures is baking with image axes that change smoothly over the grid; the row edges then stay valid at every angle.

## Bake notes

- Capture sphere: centre of the bounding box, radius to the farthest vertex, so every picture has the same scale.
- Colour must not contain lighting, since the impostor is lit at runtime: EEVEE's Diffuse Color pass. Metals have no diffuse colour, so the bake sets Metallic to 0 on the object's materials and restores it.
- The diffuse pass is premultiplied by coverage at edges, so divide by alpha. Spread edge colours into transparent pixels (dilation) so filtering does not pull in black. Blender z-up normals become y-up: `(x, y, z) → (x, z, −y)`.
- Strip edges use the first and last column with coverage above 0.3, a little below the runtime alpha test so soft edges stay inside; left rounds down, right rounds up, so a strip is never too narrow.
- Lossless compression: lossy would shift the stored normals and the coverage the outline depends on; `exact` keeps the colour of fully transparent texels.
