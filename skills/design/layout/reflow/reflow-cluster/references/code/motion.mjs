// Contents: motion initialization, spring and deformation helpers, opening frames, closing substeps and settle criteria.

import {clamp, mix, smooth, strain, resolveContacts} from './geometry.mjs';
import {coupling} from './layout.mjs';

export const zeroVelocity = () => ({x: 0, y: 0, r: 0, emphasis: 0});
const springAxes = ['x', 'y', 'r', 'emphasis'];
const copyPose = points => points.map(({emphasis = 0, ...point}) => ({...point, emphasis}));

export function createOpen({points, velocity = points.map(zeroVelocity), rest, focus,
  primary, config, now, duration = 735}) {
  const from = copyPose(points);
  const {points: target, axes} = focus;
  return {
    from, previous: from, start: now, duration, elapsed: 0, primary, config, axes,
    to: target.map((point, index) => ({...point, emphasis: index === primary ? 1 : 0})),
    incoming: velocity.map(speed => ({...speed})),
    contacts: from.map(zeroVelocity),
    links: rest.map((_, index) => index === primary ? null : coupling(rest, index, primary, config))
  };
}

export function createClose({points, velocity = points.map(zeroVelocity), target, axes,
  config, varied = false, now}) {
  return {
    previous: copyPose(points), bodies: copyPose(points),
    to: target.map(point => ({...point, emphasis: 0})),
    velocity: velocity.map(speed => ({...speed})),
    axes, config, varied, last: now, elapsed: 0, quiet: 0
  };
}

export function springProgress(progress, peak, rebound) {
  const t = clamp(progress);
  const phase = Math.PI * t / peak;
  const damping = -Math.log(rebound) / Math.PI;
  const displacement = 1 - Math.exp(-damping * phase) * (Math.cos(phase) + damping * Math.sin(phase));
  return mix(displacement, 1, smooth(t, .82, 1));
}

function pointBetween(from, to, travel, radiusEase, bend) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const distance = Math.hypot(dx, dy);
  const arc = distance > .01 ? bend * 4 * clamp(travel) * (1 - clamp(travel)) / distance : 0;
  return {
    x: mix(from.x, to.x, travel) - dy * arc,
    y: mix(from.y, to.y, travel) + dx * arc,
    r: mix(from.r, to.r, radiusEase),
    emphasis: mix(from.emphasis, to.emphasis, clamp(radiusEase))
  };
}

function deform(points, previousPoints, pressure, t, step) {
  const response = 1 - Math.exp(-step / 42);
  const softness = smooth(t, 0, .14) * (1 - smooth(t, .72, .98));
  for (const [index, point] of points.entries()) {
    const previous = previousPoints[index];
    const dx = point.x - previous.x, dy = point.y - previous.y;
    const speed = Math.hypot(dx, dy) / step;
    const heading = speed > .025 ? Math.atan2(dy, dx) : Math.PI / 2 - .18;
    const radialSpeed = Math.abs(point.r - previous.r) / step;
    const stretch = .020 * smooth(speed, .035, .31) + .011 * smooth(radialSpeed, .014, .105);
    const load = pressure[index];
    const x = (load.x + stretch * Math.cos(2 * heading)) * softness;
    const y = (load.y + stretch * Math.sin(2 * heading)) * softness;
    const limit = Math.min(1, .025 / Math.max(.025, Math.hypot(x, y)));
    point.strainX = mix(previous.strainX ?? 0, x * limit, response);
    point.strainY = mix(previous.strainY ?? 0, y * limit, response);
  }
}

export function advanceOpen(motion, now) {
  const {from, to, start, duration, primary, links, incoming, axes, config} = motion;
  const elapsed = clamp(now - start, 0, duration);
  if (elapsed === duration) {
    return {points: to, velocity: to.map(zeroVelocity), done: true};
  }

  const t = elapsed / duration;
  const delta = elapsed - motion.elapsed;
  const step = Math.max(1, delta);
  motion.elapsed = elapsed;
  const pressure = from.map(zeroVelocity);
  // Match the incoming derivative and let it fall away as the new spring takes over.
  const handoff = elapsed / 1000 * Math.exp(-elapsed / 44) * (1 - t);
  const points = from.map((point, index) => {
    const target = to[index];
    let next;
    if (index === primary) {
      next = pointBetween(point, target, springProgress(t, .61, .035),
        springProgress(t, .57, .106), -6 * (config.scale ?? 1));
    } else {
      const {delay, peak, rebound} = links[index];
      const travel = springProgress((elapsed - delay) / (duration - delay), peak, rebound);
      const bend = (index % 2 ? 1 : -1) * mix(3.1, 1.4, config.masses[index]) * (config.scale ?? 1);
      next = pointBetween(point, target, travel, travel, bend);
    }
    next.x += incoming[index].x * handoff;
    next.y += incoming[index].y * handoff;
    next.r = Math.max(1, next.r + incoming[index].r * handoff);
    next.emphasis = clamp(next.emphasis + incoming[index].emphasis * handoff);
    return next;
  });
  const carry = Math.exp(-delta / mix(104, 30, smooth(t, .68, .98)));
  const anchors = points.map(({x, y}) => ({x, y}));
  for (const [index, point] of points.entries()) {
    const offset = motion.contacts[index];
    point.x += offset.x * carry;
    point.y += offset.y * carry;
  }
  resolveContacts(points, config, {pressure, axes});
  deform(points, motion.previous, pressure, t, step);
  resolveContacts(points, config, {axes});
  motion.contacts = points.map((point, index) => ({
    x: point.x - anchors[index].x, y: point.y - anchors[index].y
  }));
  const velocity = points.map((point, index) => {
    const previous = motion.previous[index];
    return {
      x: (point.x - previous.x) * 1000 / step,
      y: (point.y - previous.y) * 1000 / step,
      r: (point.r - previous.r) * 1000 / step,
      emphasis: (point.emphasis - previous.emphasis) * 1000 / step
    };
  });
  motion.previous = points;
  return {points, velocity: delta > 1 ? velocity : incoming, done: false};
}

export function advanceClose(motion, now) {
  const {bodies, to, velocity, varied, axes, config} = motion;
  // Small integration steps keep contacts stable even when display frames are delayed.
  const frameTime = clamp(now - motion.last, 0, 24);
  motion.last = now;
  motion.elapsed += frameTime;
  const steps = Math.max(1, Math.ceil(frameTime / 6));
  const dt = frameTime / steps / 1000;
  const progress = clamp(motion.elapsed / 1000);
  const pressure = bodies.map(zeroVelocity);
  for (let step = 0; step < steps; step++) {
    for (const [index, body] of bodies.entries()) {
      const target = to[index], speed = velocity[index];
      const rate = mix(17, 12.5, config.masses[index]);
      const damping = varied ? .79 : .94;
      for (const axis of springAxes) {
        const frequency = axis === 'r' || axis === 'emphasis' ? 21 : rate;
        speed[axis] += ((target[axis] - body[axis]) * frequency ** 2
          - 2 * damping * frequency * speed[axis]) * dt;
        body[axis] += speed[axis] * dt;
      }
      if (Math.abs(body.r - target.r) < .025 && Math.abs(speed.r) < .5) {
        body.r = target.r;
        speed.r = 0;
      }
    }
    resolveContacts(bodies, config, {pressure, velocity, axes});
  }

  deform(bodies, motion.previous, pressure, progress, Math.max(1, frameTime));
  resolveContacts(bodies, config, {velocity, axes});
  const settled = bodies.every((body, index) => {
    const previous = motion.previous[index], goal = to[index];
    const movement = Math.hypot(body.x - previous.x, body.y - previous.y);
    return movement < Math.max(.002, .0024 * frameTime) && Math.abs(body.r - goal.r) < .025
      && strain(body) < .0005 && (varied || Math.hypot(body.x - goal.x, body.y - goal.y) < .07);
  });
  motion.quiet = settled ? motion.quiet + frameTime : 0;
  if (motion.quiet >= 65 || (varied && motion.elapsed >= 2300)) {
    const points = varied ? bodies.map(({x, y}, index) => ({x, y, r: to[index].r, emphasis: 0})) : to;
    if (varied) resolveContacts(points, config, {axes});
    return {points, velocity: points.map(zeroVelocity), done: true};
  }
  // Keep the last painted pose available for a reversal or a feasibility fallback.
  const points = bodies.map(body => ({...body}));
  motion.previous = points;
  return {points, velocity, done: false, blocked: motion.elapsed >= 2300};
}
