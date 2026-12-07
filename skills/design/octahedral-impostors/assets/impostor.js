// Octahedral impostor for three.js WebGPU (TSL): 3-frame blend, 8-row cutout, optional depth parallax.
// Atlas: N x N hemi-octahedral frames baked by scripts/bake_impostor.py, frame (i, j) in atlas cell (i/N, j/N), j = 0 at the bottom.
// Per frame, data.packed = [8 x minX, 8 x maxX] as 4-bit rows (step 1/32, maxX stored as q - 17), split here into 16-bit halves.
// Mesh: 8 strips x 4 vertices; uv.x = side (0 left, 1 right), uv.y = row * 2 + top.
// Optional foliage mask atlas (same layout): backlight and tint act where it is white; without it the whole object counts as foliage.
import * as THREE from "three/webgpu";
import {
	float, int, uint, vec2, vec3, vec4, uv, uniform, uniformArray, texture,
	cameraPosition, modelWorldMatrixInverse, modelNormalMatrix, cameraViewMatrix,
	normalize, abs, max, min, clamp, round, floor, cross, dot, select, vertexStage, mix, step, sqrt, dFdx, dFdy,
	modelWorldMatrix, saturate, fract, sin,
} from "three/tsl";

const GRID = 8;
const G1 = GRID - 1;
const MARGIN = 1 / 32;
const Y = vec3(0, 1, 0);

function createStripGeometry(R) {
	const position = [], uvs = [], index = [];
	for (let row = 0; row < 8; row++) {
		const first = position.length / 3;
		for (const [side, top] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
			position.push(side ? R : -R, -R + (2 * R * (row + top)) / 8, 0);
			uvs.push(side, row * 2 + top);
		}
		index.push(first, first + 1, first + 2, first, first + 2, first + 3);
	}
	const g = new THREE.BufferGeometry();
	g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
	g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
	g.setIndex(index);
	return g;
}

// frame direction (decode, Blender z-up -> three y-up) and the basis the frame was rendered with
const frameDir = (ij) => {
	const e = ij.div(G1).mul(2).sub(1);
	const fp = vec2(e.x.add(e.y).mul(0.5), e.x.sub(e.y).mul(0.5));
	const fb = normalize(vec3(fp.x, fp.y, float(1).sub(abs(fp.x)).sub(abs(fp.y))));
	return vec3(fb.x, fb.z, fb.y.negate());
};
const basis = (cell) => {
	const f = frameDir(cell);
	const r = normalize(cross(Y, f));
	return { f, r, u: cross(f, r) };
};

export function createImpostorMaterial({ albedoTex, normalTex, maskTex = null, data, parallax = true }) {
	const albedo = texture(albedoTex);
	const normalDepth = texture(normalTex);
	const maskMap = maskTex ? texture(maskTex) : null;
	const radius = uniform(data.radius);
	const cutout = uniform(1);     // 1 = strips cut to the outline, 0 = full card
	const blendOn = uniform(1);    // 1 = 3-frame blend, 0 = nearest frame
	const sun = uniform(new THREE.Vector3(0, 1, 0));            // world direction towards the light, for the backlight
	const backlight = uniform(0);                               // strength of light shining through foliage; 0 = off
	const backlightColor = uniform(new THREE.Color(1, 1, 1));   // multiplies the foliage colour in the transmitted light
	const tint = uniform(new THREE.Color(1, 1, 1));             // colour foliage is pushed towards
	const tintAmount = uniform(0);                              // 0..1; each copy gets a different share of it, from its world position
	const halves = data.packed.flatMap(([l, r]) => [l & 0xffff, l >>> 16, r & 0xffff, r >>> 16]);
	const BOUNDS = uniformArray(halves, "float");
	const RADIUS = uniformArray(data.silhouette, "float");

	// --- view direction in object space -> hemi-octahedral grid
	const d3 = normalize(modelWorldMatrixInverse.mul(vec4(cameraPosition, 1)).xyz);
	const db = vec3(d3.x, d3.z.negate(), max(d3.y, 0.0));   // three y-up -> Blender z-up, below the horizon clamps to it
	const p = db.xy.div(abs(db.x).add(abs(db.y)).add(db.z));
	const grid = vec2(p.x.add(p.y), p.x.sub(p.y)).mul(0.5).add(0.5).mul(G1);

	// 3 frames of the grid triangle containing the view, and their weights
	const base = clamp(floor(grid), 0.0, float(G1 - 1));
	const f = clamp(grid.sub(base), 0.0, 1.0);
	const offB = select(f.x.greaterThan(f.y), vec2(1, 0), vec2(0, 1));
	const nearest = clamp(round(grid), 0.0, float(G1));
	const on = blendOn.greaterThan(0.5);
	const ijA = select(on, base, nearest);
	const ijB = select(on, base.add(offB), nearest);
	const ijC = select(on, base.add(vec2(1, 1)), nearest);
	const w = select(on, vec3(float(1).sub(max(f.x, f.y)), abs(f.x.sub(f.y)), min(f.x, f.y)), vec3(1, 0, 0));
	const A = basis(ijA), B = basis(ijB), C = basis(ijC);

	// camera-facing card basis (tiny x nudge keeps it defined straight from above)
	const rightC = normalize(cross(Y, d3.add(vec3(0.0001, 0, 0))));
	const upC = cross(d3, rightC);

	// --- strip bounds: union over the 3 frames
	const side = uv().x;
	const rowF = floor(uv().y.mul(0.5));
	const ys = rowF.add(uv().y.sub(rowF.mul(2))).div(8);

	const unpackRow = (k, row) => {
		const lo = uint(BOUNDS.element(k));
		const hi = uint(BOUNDS.element(k.add(1)));
		return lo.bitOr(hi.shiftLeft(uint(16))).shiftRight(uint(row).mul(uint(4))).bitAnd(uint(15));
	};
	// (xMin, xMax) of one row of one frame; an empty row gives (1, 0), the neutral element of the union
	const packedRow = (k, row) => {
		const qMin = unpackRow(k, row), qMax = unpackRow(k.add(2), row);
		const empty = qMin.equal(uint(15)).and(qMax.equal(uint(0)));
		return select(empty, vec2(1, 0), vec2(float(qMin).div(32), float(qMax).add(17).div(32)));
	};
	const unite = (a, b) => vec2(min(a.x, b.x), max(a.y, b.y));

	// Roll = rotation of a frame's image around the view axis relative to the card. Two conservative bounds, intersected:
	//  - rows: this row (plus its neighbours once there is any roll), widened by 0.5*sin(roll); dropped beyond ~14 deg;
	//  - circle: chord of the circle that holds the frame's whole silhouette, valid for any roll.
	const rowLo = rowF.div(8).sub(0.5);
	const rowHi = rowF.add(1).div(8).sub(0.5);
	const rowDist = max(float(0), max(rowLo, rowHi.negate()));
	const rowBounds = (ij, rk) => {
		const fid = int(ij.y).mul(GRID).add(int(ij.x));
		const k = fid.mul(4);
		const rkC = normalize(rk.sub(d3.mul(dot(rk, d3))).add(rightC.mul(0.0001)));
		const sinRoll = sqrt(max(float(1).sub(dot(rkC, rightC).mul(dot(rkC, rightC))), 0.0));
		const own = packedRow(k, rowF);
		const near = unite(own, unite(packedRow(k, max(rowF.sub(1), 0.0)), packedRow(k, min(rowF.add(1), 7.0))));
		const rowsSet = select(sinRoll.greaterThan(0.01), near, own);
		const grow = sinRoll.mul(0.5);
		const rowsWide = select(rowsSet.x.greaterThan(rowsSet.y), rowsSet, vec2(rowsSet.x.sub(grow), rowsSet.y.add(grow)));
		const rows = select(sinRoll.greaterThan(0.24), vec2(0, 1), rowsWide);
		const R = float(RADIUS.element(fid));
		const half = sqrt(max(R.mul(R).sub(rowDist.mul(rowDist)), 0.0));
		const circle = select(R.greaterThan(rowDist), vec2(float(0.5).sub(half), float(0.5).add(half)), vec2(1, 0));
		return vec2(max(rows.x, circle.x), min(rows.y, circle.y));
	};
	const bA = rowBounds(ijA, A.r), bB = rowBounds(ijB, B.r), bC = rowBounds(ijC, C.r);
	const uMin = min(bA.x, min(bB.x, bC.x)).sub(MARGIN);
	const uMax = max(bA.y, max(bB.y, bC.y)).add(MARGIN);
	const xCut = select(uMin.greaterThan(uMax), float(0.5), clamp(mix(uMin, uMax, side), 0.0, 1.0));
	const xs = mix(side, xCut, cutout);

	const P = rightC.mul(xs.mul(2).sub(1).mul(radius)).add(upC.mul(ys.mul(2).sub(1).mul(radius)));

	// --- virtual frame projection: where the card point lands in each frame's image
	const cellA = vertexStage(ijA), cellB = vertexStage(ijB), cellC = vertexStage(ijC);
	const wv = vertexStage(w);
	let uvA, uvB, uvC, bases, dir;
	if (parallax) {
		// per fragment, from the interpolated card point: uv0 and the offset are non-linear in it, and per-vertex
		// values would not meet at the borders between strips of different widths
		const Pf = vertexStage(P);
		dir = normalize(modelWorldMatrixInverse.mul(vec4(cameraPosition, 1)).xyz.sub(Pf));
		// frame bases come from the cell varyings: rebuilt from ijA..C in the fragment stage, the nearest-frame
		// branch evaluates to cell (0, 0) there
		bases = [basis(cellA), basis(cellB), basis(cellC)];
		[uvA, uvB, uvC] = bases.map(({ f: fk, r, u }) => {
			const Pk = Pf.sub(dir.mul(dot(Pf, fk).div(max(dot(dir, fk), 0.05))));
			return vec2(dot(Pk, r), dot(Pk, u)).div(radius.mul(2)).add(0.5);
		});
	} else {
		dir = d3;
		const proj = ({ f: fk, r, u }) => {
			const Pk = P.sub(d3.mul(dot(P, fk).div(max(dot(d3, fk), 0.05))));
			return vertexStage(vec2(dot(Pk, r), dot(Pk, u)).div(radius.mul(2)).add(0.5));
		};
		[uvA, uvB, uvC] = [proj(A), proj(B), proj(C)];
	}

	// --- fragment: sample 3 frames, blend
	const inside = (q) => step(0.0, q.x).mul(step(q.x, 1.0)).mul(step(0.0, q.y)).mul(step(q.y, 1.0));
	const atlas = (cell, q) => cell.add(clamp(q, 0.002, 0.998)).div(GRID);
	let qA = uvA, qB = uvB, qC = uvC, grads = null;
	if (parallax) {
		// Surface height h above frame k's plane shifts the lookup by off_k * h / (2R); the bake stores
		// depth = 0.5 - h / (2R). Depth is read at the flat-plane guess (mip level from the unshifted uv, because
		// the shift jumps at depth edges), then the frame is sampled at the shifted uv.
		grads = [uvA, uvB, uvC].map((q) => [dFdx(q).div(GRID), dFdy(q).div(GRID)]);
		const shifted = (cell, q0, { f: fk, r, u }, [gx, gy]) => {
			const off = vec2(dot(dir, r), dot(dir, u)).div(max(dot(dir, fk), 0.05));
			const depth = normalDepth.sample(atlas(cell, q0)).grad(gx, gy).a;
			return q0.add(off.mul(float(0.5).sub(depth)));
		};
		qA = shifted(cellA, uvA, bases[0], grads[0]);
		qB = shifted(cellB, uvB, bases[1], grads[1]);
		qC = shifted(cellC, uvC, bases[2], grads[2]);
	}
	const read = (map, cell, q, i) => {
		const s = map.sample(atlas(cell, q));
		return grads ? s.grad(grads[i][0], grads[i][1]) : s;
	};
	const cA = read(albedo, cellA, qA, 0), cB = read(albedo, cellB, qB, 1), cC = read(albedo, cellC, qC, 2);
	const aA = cA.a.mul(inside(qA)).mul(wv.x);
	const aB = cB.a.mul(inside(qB)).mul(wv.y);
	const aC = cC.a.mul(inside(qC)).mul(wv.z);
	const alpha = aA.add(aB).add(aC);
	const inv = float(1).div(max(alpha, 0.0001));
	const baseRgb = cA.rgb.mul(aA).add(cB.rgb.mul(aB)).add(cC.rgb.mul(aC)).mul(inv);
	const foliage = maskMap
		? read(maskMap, cellA, qA, 0).r.mul(aA).add(read(maskMap, cellB, qB, 1).r.mul(aB)).add(read(maskMap, cellC, qC, 2).r.mul(aC)).mul(inv)
		: float(1);
	const origin = modelWorldMatrix.mul(vec4(0, 0, 0, 1)).xyz;   // world position of this copy
	const perCopy = fract(sin(origin.x.mul(12.9898).add(origin.z.mul(78.233))).mul(43758.5453));
	const rgb = mix(baseRgb, baseRgb.mul(tint), foliage.mul(tintAmount).mul(perCopy));

	const nOf = (cell, q, i) => read(normalDepth, cell, q, i).rgb.mul(2).sub(1);
	const nObj = normalize(nOf(cellA, qA, 0).mul(aA).add(nOf(cellB, qB, 1).mul(aB)).add(nOf(cellC, qC, 2).mul(aC)).add(vec3(0, 0.0001, 0)));

	const material = new THREE.MeshStandardNodeMaterial({ roughness: 1, alphaTest: 0.5 });
	material.positionNode = P;
	material.colorNode = vec4(rgb, alpha);
	// light from behind the card (sun on the far side of the foliage from the camera) shows through the leaves
	const toCamera = normalize(modelWorldMatrix.mul(vec4(d3, 0)).xyz);
	const behind = saturate(dot(normalize(sun), toCamera).negate());
	material.emissiveNode = rgb.mul(backlightColor).mul(foliage).mul(behind.mul(behind)).mul(backlight);
	material.normalNode = normalize(cameraViewMatrix.mul(vec4(modelNormalMatrix.mul(nObj), 0)).xyz);
	return { material, uniforms: { cutout, blend: blendOn, sun, backlight, backlightColor, tint, tintAmount } };
}

// baseUrl: folder holding impostor_albedo_alpha.webp (or .png), impostor_normal_depth.* and impostor_data.json
export async function loadImpostor(baseUrl, { parallax = true, ext = "webp" } = {}) {
	const loader = new THREE.TextureLoader();
	const data = await fetch(`${baseUrl}/impostor_data.json`).then((r) => r.json());
	const [albedoTex, normalTex, maskTex] = await Promise.all([
		loader.loadAsync(`${baseUrl}/impostor_albedo_alpha.${ext}`),
		loader.loadAsync(`${baseUrl}/impostor_normal_depth.${ext}`),
		data.mask ? loader.loadAsync(`${baseUrl}/impostor_mask.${ext}`) : null,
	]);
	albedoTex.colorSpace = THREE.SRGBColorSpace;
	normalTex.colorSpace = THREE.NoColorSpace;   // data, not color
	if (maskTex) maskTex.colorSpace = THREE.NoColorSpace;
	for (const t of [albedoTex, normalTex, maskTex]) if (t) t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
	const { material, uniforms } = createImpostorMaterial({ albedoTex, normalTex, maskTex, data, parallax });
	const mesh = new THREE.Mesh(createStripGeometry(data.radius), material);
	mesh.position.fromArray(data.center);   // the card is centered on the capture sphere
	mesh.userData.impostor = { data, uniforms };
	return mesh;
}
