export const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
export const mix = (start, end, t) => start + (end - start) * t;
export function smooth(value, start, end) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export const strain = point => Math.hypot(point.strainX ?? 0, point.strainY ?? 0);
export const silhouetteRadius = point => point.r * (1 + strain(point));
export const circleMasses = radii => radii.map(radius => (radius / 40) ** 2);

export function separationAxes(rest) {
  return rest.map((point, a) => rest.map((other, b) => {
    if (b <= a) return null;
    const dx = other.x - point.x, dy = other.y - point.y;
    const length = Math.hypot(dx, dy) || 1;
    return {x: dx / length, y: dy / length};
  }));
}

export function resolveContacts(points, {width, height, scale = 1, masses, clearance = 4.5},
  {fixed = -1, priority = -1, pressure, velocity, axes} = {}) {
  // The enclosing radius includes the current stretch of the visible silhouette.
  const radii = points.map(silhouetteRadius);
  for (let pass = 0; pass < (priority < 0 ? 72 : 320); pass++) {
    let touched = false;
    for (let a = 0; a < points.length; a++) {
      for (let b = a + 1; b < points.length; b++) {
        const u = points[a], v = points[b];
        const dx = v.x - u.x, dy = v.y - u.y;
        // A focus transition keeps each pair on its original side. With a
        // shared separating axis, any interpolation between valid poses is safe.
        const normal = axes?.[a][b];
        const distance = normal ? 0 : Math.hypot(dx, dy);
        const x = normal?.x ?? (distance > .01 ? dx / distance : 1);
        const y = normal?.y ?? (distance > .01 ? dy / distance : 0);
        const gap = radii[a] + radii[b] + clearance * scale - (normal ? dx * x + dy * y : distance);
        if (gap <= .005) continue;
        touched = true;
        const invA = a === fixed ? 0 : (a === priority ? .05 : 1) / masses[a];
        const invB = b === fixed ? 0 : (b === priority ? .05 : 1) / masses[b];
        const moveA = invA / (invA + invB);
        const moveB = 1 - moveA;
        if (pressure && pass === 0) {
          const compression = .022 * smooth(gap, .1, 4 * scale);
          const axisX = x * x - y * y, axisY = 2 * x * y;
          for (const [index, share] of [[a, moveA], [b, moveB]]) {
            const load = compression * mix(.65, 1, share);
            pressure[index].x -= load * axisX;
            pressure[index].y -= load * axisY;
          }
        }
        if (velocity) {
          const first = velocity[a], second = velocity[b];
          const approach = (second.x - first.x) * x + (second.y - first.y) * y;
          if (approach < 0) {
            // Exchange momentum along the contact normal with a small rebound.
            const bounce = -approach * (1 + .16 * smooth(-approach, 12, 75));
            first.x -= x * bounce * moveA;
            first.y -= y * bounce * moveA;
            second.x += x * bounce * moveB;
            second.y += y * bounce * moveB;
          }
        }
        u.x -= x * gap * moveA;
        u.y -= y * gap * moveA;
        v.x += x * gap * moveB;
        v.y += y * gap * moveB;
      }
    }
    for (const [index, point] of points.entries()) {
      if (index === fixed) continue;
      const edge = radii[index] + 4;
      const x = clamp(point.x, edge, width - edge);
      const y = clamp(point.y, edge, height - edge);
      if (x !== point.x || y !== point.y) touched = true;
      if (velocity) {
        if ((point.x - x) * velocity[index].x > 0) velocity[index].x *= -.12;
        if ((point.y - y) * velocity[index].y > 0) velocity[index].y *= -.12;
      }
      point.x = x;
      point.y = y;
    }
    if (!touched) break;
  }
}
