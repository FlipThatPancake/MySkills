// Contents: pose snapshots and stage projection, coupling and fit, focus and close targets, compact seed packing.

import {mix, smooth, separationAxes, resolveContacts, silhouetteRadius} from './geometry.mjs';

export const snapshot = points => points.map(({x, y, r}) => ({x, y, r}));

// Store layout coordinates relative to the stage origin so a resize can reproject them.
export function normalizeLayout(points, {width, height, scale = 1}) {
  return points.map(({x, y, r}) => ({x: (x - width * .5) / scale, y: (y - height * .48) / scale, r: r / scale}));
}

export function projectLayout(points, {width, height, scale = 1}) {
  return points.map(({x, y, r}) => ({x: width * .5 + x * scale, y: height * .48 + y * scale, r: r * scale}));
}

export function coupling(rest, index, primary, {width, height, scale = 1, masses}) {
  const point = rest[index];
  const driver = rest[primary];
  const originalGap = Math.hypot(point.x - driver.x, point.y - driver.y) - driver.r - point.r;
  const focusGap = Math.hypot(point.x - width * .5, point.y - height * .48) - driver.r - point.r;
  const near = 1 - smooth(Math.min(originalGap, focusGap), 4 * scale, 92 * scale);
  const inertia = masses[index] / (masses[index] + masses[primary]);
  return {near, delay: 12 + 68 * (1 - near) + 52 * inertia,
    peak: mix(.54, .71, inertia), rebound: mix(.145, .055, inertia)};
}

export function fitsAxes(points, axes, {scale = 1, clearance = 4.5}) {
  return points.every((point, a) => points.slice(a + 1).every((other, offset) => {
    const axis = axes[a][a + offset + 1];
    return (other.x - point.x) * axis.x + (other.y - point.y) * axis.y
      >= point.r + other.r + clearance * scale - .025;
  }));
}

function placeFocus(rest, index, config, focusedRadius) {
  const {width, height, scale = 1, masses} = config;
  const axes = separationAxes(rest);
  const targets = rest.map(point => ({...point}));
  const center = {x: width * .5, y: height * .48, r: focusedRadius};
  targets[index] = center;
  for (const [other, point] of targets.entries()) {
    if (other === index) continue;
    const x = point.x - center.x;
    const y = point.y - center.y;
    const length = Math.hypot(x, y) || 1;
    const {near} = coupling(rest, other, index, config);
    const outward = (3 + near * 10) * scale * mix(1.15, .73, masses[other]);
    point.x += x / length * outward;
    point.y += y / length * outward;
  }
  // Try the exact focal center, then relax its anchor if a narrow arrangement
  // needs additional room near the stage edges.
  const centered = targets.map(point => ({...point}));
  resolveContacts(centered, config, {fixed: index, axes});
  if (fitsAxes(centered, axes, config)) return {points: centered, axes};
  resolveContacts(targets, config, {priority: index, axes});
  if (!fitsAxes(targets, axes, config)) resolveContacts(targets, config, {axes});
  return {points: targets, axes};
}

// The prototype lets the focus move off-center. In tighter stages, try a smaller
// focus footprint too. A null result gives the caller an explicit fallback decision.
export function focusLayout(rest, index, config, {
  radius = 64 * (config.scale ?? 1),
  minRadius = rest[index].r
} = {}) {
  const edge = point => {
    const inset = silhouetteRadius(point) + 4;
    return point.x >= inset - .025 && point.y >= inset - .025
      && point.x <= config.width - inset + .025 && point.y <= config.height - inset + .025;
  };
  const candidates = [radius, mix(radius, minRadius, .33), mix(radius, minRadius, .66), minRadius];
  for (const candidate of candidates) {
    const pose = placeFocus(rest, index, config, candidate);
    if (pose.points.every(edge) && fitsAxes(pose.points, pose.axes, config)) return pose;
  }
  return null;
}

export function variedTargets(rest, origin, primary, config, random = Math.random) {
  const {width, height, scale = 1} = config;
  const centerX = width * .5, centerY = height * .48;
  return rest.map((point, index) => {
    const {near} = index === primary ? {near: 1} : coupling(rest, index, primary, config);
    const {x: baseX, y: baseY} = origin[index];
    const inward = (.018 + .026 * near);
    const drift = (3 + 6 * near) * scale;
    const x = mix(point.x, baseX, .16) + (centerX - point.x) * inward + (random() * 2 - 1) * drift;
    const y = mix(point.y, baseY, .16) + (centerY - point.y) * inward + (random() * 2 - 1) * drift;
    const leeway = 29 * scale;
    const distance = Math.hypot(x - baseX, y - baseY);
    const amount = distance > leeway ? leeway / distance : 1;
    return {...point, x: mix(baseX, x, amount), y: mix(baseY, y, amount)};
  });
}

// Compact seed packing for a small cluster. Coordinates and radii are in stage pixels.
// Supply a seeded random function when comparing variants or reproducing a run.
export function packRest(radii, config, random = Math.random) {
  const {width, height, scale = 1, clearance = 4.5} = config;
  const centerX = width * .5, centerY = height * .48;
  const range = Math.min(width, height) * .5;
  const placed = [];
  for (const r of radii) {
    let best, bestScore = Infinity;
    for (let sample = 0; sample <= 3000; sample++) {
      const angle = random() * Math.PI * 2;
      const distance = sample === 0 ? 0 : random() * range;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      if (x - r < 4 || x + r > width - 4 || y - r < 4 || y + r > height - 4) continue;
      if (placed.some(point => Math.hypot(x - point.x, y - point.y) < r + point.r + clearance * scale)) continue;
      const score = distance + random() * 8 * scale;
      if (score < bestScore) {
        best = {x, y, r};
        bestScore = score;
      }
    }
    if (!best) return null;
    placed.push(best);
  }
  return placed;
}
