import {mix, separationAxes, resolveContacts} from './geometry.mjs';

// Keep this plan fixed during the turn. Per-frame randomness makes the layout jitter.
export function planRearrangement(rest, config, random = Math.random) {
  const scale = config.scale ?? 1;
  const angle = (random() < .5 ? -1 : 1) * mix(.67, 1.72, random());
  return {
    rest: rest.map(point => ({...point})),
    angle,
    drift: rest.map(() => ({x: (random() - .5) * 18 * scale, y: (random() - .5) * 18 * scale}))
  };
}

export function rearrangedPose(plan, progress, {width, height, ...settings}) {
  const angle = progress * plan.angle;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const centerX = width * .5, centerY = height * .48;
  const points = plan.rest.map(({x, y, r}) => ({
    x: centerX + (x - centerX) * cos - (y - centerY) * sin,
    y: centerY + (x - centerX) * sin + (y - centerY) * cos,
    r
  }));
  const axes = separationAxes(points);
  for (const [index, point] of points.entries()) {
    point.x += plan.drift[index].x * progress;
    point.y += plan.drift[index].y * progress;
  }
  resolveContacts(points, {width, height, ...settings}, {axes});
  return points;
}
