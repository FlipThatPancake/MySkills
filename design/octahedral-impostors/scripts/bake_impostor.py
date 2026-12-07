# Bake an 8x8 hemi-octahedral impostor from one mesh object (Blender 5.x).
# Run from the Scripting workspace with the model in the scene. Writes to OUT_DIR:
#   impostor_albedo_alpha.png   RGB albedo (sRGB, no lighting), A coverage
#   impostor_normal_depth.png   RGB world normal (three.js y-up, n*0.5+0.5), A depth (filled into empty texels)
#   impostor_mask.png           only when FOLIAGE_MATERIALS is set: white where the surface is foliage
#   impostor_data.json          grid, radius, center, packed strip bounds, silhouette radii, mask flag
import json
import os

import bpy
import numpy as np
from mathutils import Matrix, Vector

OBJECT = "MyMesh"         # name of the mesh object to bake
N = 8                     # frames per side of the atlas (N x N views)
SIZE = 256                # pixels per frame
OUT_DIR = "/tmp/impostor"
EDGE_ALPHA = 0.3          # alpha that counts as "inside" for the strip bounds
FOLIAGE_MATERIALS = []    # material names that count as foliage (backlight and tint act on them); [] = no mask

scene = bpy.context.scene
obj = bpy.data.objects[OBJECT]
frames_dir = os.path.join(OUT_DIR, "frames")
os.makedirs(frames_dir, exist_ok=True)

# --- 1. capture sphere: same scale in every frame --------------------------------------------
corners = [obj.matrix_world @ Vector(c) for c in obj.bound_box]
center = sum(corners, Vector()) / 8
radius = max((obj.matrix_world @ v.co - center).length for v in obj.data.vertices)

# --- 2. orthographic camera and the 64 view directions ---------------------------------------
cam = bpy.data.objects.get("ImpostorCam")
if cam is None:
    cam = bpy.data.objects.new("ImpostorCam", bpy.data.cameras.new("ImpostorCam"))
    scene.collection.objects.link(cam)
cam.data.type = "ORTHO"
cam.data.ortho_scale = 2 * radius
cam.data.clip_start = 0.01
cam.data.clip_end = 4 * radius
scene.camera = cam


def frame_dir(i, j):
    """Hemi-octahedral decode of grid point (i, j) into a unit direction (Blender, z up)."""
    ex, ey = i / (N - 1) * 2 - 1, j / (N - 1) * 2 - 1
    px, py = (ex + ey) * 0.5, (ex - ey) * 0.5
    return Vector((px, py, 1 - abs(px) - abs(py))).normalized()


def place_camera(d):
    """Camera at center + 2R*d looking at the center; right = z x d, up = d x right."""
    right = Vector((0, 0, 1)).cross(d).normalized()
    up = d.cross(right)
    m = Matrix((right, up, d)).transposed().to_4x4()
    m.translation = center + d * radius * 2
    cam.matrix_world = m


# --- 3. render passes written by the compositor ----------------------------------------------
scene.render.engine = "BLENDER_EEVEE"
scene.eevee.taa_render_samples = 64
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = SIZE
scene.render.resolution_percentage = 100
layer = scene.view_layers[0]
layer.use_pass_diffuse_color = True   # base color without lighting
layer.use_pass_normal = True          # world-space normal
layer.use_pass_z = True               # camera depth

ng = bpy.data.node_groups.get("ImpostorBake") or bpy.data.node_groups.new("ImpostorBake", "CompositorNodeTree")
ng.nodes.clear()
for item in list(ng.interface.items_tree):
    ng.interface.remove(item)
rl = ng.nodes.new("CompositorNodeRLayers")
rl.scene = scene
out = ng.nodes.new("CompositorNodeOutputFile")
out.format.media_type = "IMAGE"
out.format.file_format = "OPEN_EXR"
out.format.color_depth = "32"
out.directory = frames_dir + "/"
for name, (socket, src) in {"albedo": ("RGBA", "Diffuse Color"), "normal": ("VECTOR", "Normal"),
                            "depth": ("FLOAT", "Depth"), "alpha": ("FLOAT", "Alpha")}.items():
    out.file_output_items.new(socket, name)
    ng.links.new(rl.outputs[src], out.inputs[name])
ng.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
ng.links.new(rl.outputs["Image"], ng.nodes.new("NodeGroupOutput").inputs[0])
scene.compositing_node_group = ng

# Only the baked mesh renders. Metals have no diffuse colour (the Diffuse Color pass is black for
# metallic = 1), so for the bake every Principled BSDF of the object is made dielectric; both are restored.
hidden = {o: o.hide_render for o in scene.objects if o.type == "MESH"}
for o in hidden:
    o.hide_render = o is not obj
foliage = {m for m in obj.data.materials if m and m.name in FOLIAGE_MATERIALS}
metallic = []
base_colors = []   # (material, socket, linked sources, value): set to white or black for the foliage-mask render
for mat in {m for m in obj.data.materials if m and m.use_nodes}:
    for node in mat.node_tree.nodes:
        if node.type != "BSDF_PRINCIPLED":
            continue
        socket = node.inputs["Metallic"]
        metallic.append((mat, socket, [link.from_socket for link in socket.links], socket.default_value))
        for link in list(socket.links):
            mat.node_tree.links.remove(link)
        socket.default_value = 0.0
        color = node.inputs["Base Color"]
        base_colors.append((mat, color, [link.from_socket for link in color.links], tuple(color.default_value)))

try:
    for j in range(N):
        for i in range(N):
            place_camera(frame_dir(i, j))
            out.file_name = f"f_{j}_{i}_"   # -> f_{j}_{i}_albedo.exr, ..._normal.exr, ...
            bpy.ops.render.render(write_still=False)
    if FOLIAGE_MATERIALS:
        # mask render: base color white on foliage materials, black elsewhere; the Diffuse Color pass then is the mask
        for mat, color, _, _ in base_colors:
            for link in list(color.links):
                mat.node_tree.links.remove(link)
            color.default_value = (1, 1, 1, 1) if mat in foliage else (0, 0, 0, 1)
        for j in range(N):
            for i in range(N):
                place_camera(frame_dir(i, j))
                out.file_name = f"m_{j}_{i}_"   # only m_{j}_{i}_albedo.exr is read
                bpy.ops.render.render(write_still=False)
finally:
    for o, value in hidden.items():
        o.hide_render = value
    for mat, color, sources, value in base_colors:
        color.default_value = value
        for src in sources:
            mat.node_tree.links.new(src, color)
    for mat, socket, sources, value in metallic:
        socket.default_value = value
        for src in sources:
            mat.node_tree.links.new(src, socket)


# --- 4. assemble the atlases -------------------------------------------------------------------
def load_exr(path):
    img = bpy.data.images.load(path, check_existing=False)
    px = np.empty(len(img.pixels), dtype=np.float32)
    img.pixels.foreach_get(px)
    px = px.reshape(img.size[1], img.size[0], img.channels)   # row 0 = bottom
    bpy.data.images.remove(img)
    return px


def dilate(rgb, solid, iterations=16):
    """Push colors of solid texels into empty ones (no dark fringe under filtering)."""
    rgb, solid = rgb.copy(), solid.copy()
    for _ in range(iterations):
        acc = np.zeros_like(rgb)
        cnt = np.zeros(solid.shape, np.float32)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            acc += np.roll(rgb * solid[..., None], (dy, dx), (0, 1))
            cnt += np.roll(solid.astype(np.float32), (dy, dx), (0, 1))
        grow = ~solid & (cnt > 0)
        rgb[grow] = acc[grow] / cnt[grow][:, None]
        solid |= grow
    return rgb


def fill_depth(depth, valid):
    """Spread the depth of valid texels into the rest of the frame, nearest first. The parallax step reads
    depth next to the outline; an empty texel must give the nearby surface, not the far end of the range."""
    depth, valid = depth.copy(), valid.copy()
    while valid.any() and not valid.all():
        acc = np.zeros_like(depth)
        cnt = np.zeros_like(depth)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):   # 4 neighbours, no wrap-around
            src = (slice(max(-dy, 0), depth.shape[0] - max(dy, 0)), slice(max(-dx, 0), depth.shape[1] - max(dx, 0)))
            dst = (slice(max(dy, 0), depth.shape[0] - max(-dy, 0)), slice(max(dx, 0), depth.shape[1] - max(-dx, 0)))
            acc[dst] += depth[src] * valid[src]
            cnt[dst] += valid[src]
        grow = ~valid & (cnt > 0)
        depth[grow] = acc[grow] / cnt[grow]
        valid |= grow
    return depth


def to_srgb(x):
    x = np.clip(x, 0, 1)
    return np.where(x <= 0.0031308, 12.92 * x, 1.055 * np.power(x, 1 / 2.4) - 0.055)


W = N * SIZE
albedo_atlas = np.zeros((W, W, 4), np.float32)
normal_atlas = np.zeros((W, W, 4), np.float32)
alpha_atlas = np.zeros((W, W), np.float32)
mask_atlas = np.zeros((W, W, 4), np.float32)

for j in range(N):
    for i in range(N):
        f = os.path.join(frames_dir, f"f_{j}_{i}_")
        A = load_exr(f + "alpha.exr")[..., 0]
        C = load_exr(f + "albedo.exr")[..., :3]
        Nrm = load_exr(f + "normal.exr")[..., :3]
        Z = load_exr(f + "depth.exr")[..., 0]
        if FOLIAGE_MATERIALS:
            M = load_exr(os.path.join(frames_dir, f"m_{j}_{i}_") + "albedo.exr")[..., 0] / np.maximum(A, 1e-3)   # pass is premultiplied
        else:
            M = np.zeros_like(A)

        rgb = np.where(A[..., None] > 1e-3, C / np.maximum(A[..., None], 1e-3), 0)   # pass is premultiplied
        n = np.stack([Nrm[..., 0], Nrm[..., 2], -Nrm[..., 1]], -1)                    # z-up -> y-up
        n /= np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-4)
        depth = np.clip(np.where(Z < 1e9, (Z - radius) / (2 * radius), 1.0), 0, 1)

        solid = A > 0.5
        cell = (slice(j * SIZE, (j + 1) * SIZE), slice(i * SIZE, (i + 1) * SIZE))
        albedo_atlas[cell] = np.concatenate([to_srgb(dilate(rgb, solid)), A[..., None]], -1)
        # soft edge texels can get the background Z: only solid texels with a real depth are kept
        depth = fill_depth(depth, solid & (depth < 0.999))
        normal_atlas[cell] = np.concatenate([dilate(n * 0.5 + 0.5, solid), depth[..., None]], -1)
        alpha_atlas[cell] = A
        m = dilate((M > 0.5).astype(np.float32)[..., None] * np.ones(3, np.float32), solid)
        mask_atlas[cell] = np.concatenate([m, np.ones_like(A)[..., None]], -1)


def save_png(name, rgba):
    img = bpy.data.images.new(name, W, W, alpha=True, float_buffer=False)
    img.colorspace_settings.name = "Non-Color"   # values are already encoded
    img.pixels.foreach_set(np.ascontiguousarray(rgba, dtype=np.float32).ravel())
    img.filepath_raw = os.path.join(OUT_DIR, name + ".png")
    img.file_format = "PNG"
    img.save()
    bpy.data.images.remove(img)


save_png("impostor_albedo_alpha", albedo_atlas)
save_png("impostor_normal_depth", normal_atlas)
if FOLIAGE_MATERIALS:
    save_png("impostor_mask", mask_atlas)

# --- 5. strip bounds (8 rows x 2 edges x 4 bits) and silhouette radius per frame ------------------
yy, xx = np.mgrid[0:SIZE, 0:SIZE]
dist_from_center = np.hypot((xx + 0.5) / SIZE - 0.5, (yy + 0.5) / SIZE - 0.5)
packed, silhouette = [], []
for j in range(N):
    for i in range(N):
        a = alpha_atlas[j * SIZE:(j + 1) * SIZE, i * SIZE:(i + 1) * SIZE]
        packed_min = packed_max = 0
        for row in range(8):                                     # row 0 = bottom of the frame
            band = a[row * SIZE // 8:(row + 1) * SIZE // 8]
            cols = np.where((band > EDGE_ALPHA).any(0))[0]
            if len(cols) == 0:
                qmin, qmax = 15, 0                               # empty-row marker
            else:
                qmin = int(np.clip(np.floor(cols[0] / SIZE * 32), 0, 15))                # left edge in [0, 15/32]
                qmax = int(np.clip(np.ceil((cols[-1] + 1) / SIZE * 32), 17, 32)) - 17    # right edge in [17/32, 1]
                if qmin == 15 and qmax == 0:
                    qmin = 14                                    # keep real strips distinct from the marker
            packed_min |= qmin << (row * 4)
            packed_max |= qmax << (row * 4)
        packed.append([packed_min, packed_max])
        inside = a > EDGE_ALPHA
        silhouette.append(float(np.ceil(dist_from_center[inside].max() * SIZE + 1) / SIZE) if inside.any() else 0.0)

data = {
    "grid": N,
    "radius": radius,
    "center": [center.x, center.z, -center.y],   # three.js coordinates (y up)
    "packed": packed,
    "silhouette": [round(r, 4) for r in silhouette],
    "mask": bool(FOLIAGE_MATERIALS),
}
with open(os.path.join(OUT_DIR, "impostor_data.json"), "w") as fh:
    json.dump(data, fh, separators=(",", ":"))
print("done:", OUT_DIR)
