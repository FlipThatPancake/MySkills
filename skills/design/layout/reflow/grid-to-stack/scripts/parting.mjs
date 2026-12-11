// Contents
// - simulateParting: local pressure, optional edge pulse, fixed-step solver
// - sampleParting: order-independent displacement lookup
import {clamp, mix, smooth} from './tracks.mjs';

/**
 * Distances and displacement use tile pitches. Time uses milliseconds.
 * edgeDistances are measured outward from tile centers to the viewport edge.
 * Tile zero is nearest the trail. Pass no edgePull for a squeeze alone.
 */
export function simulateParting({
  edgeDistances, diameter, duration, stepSize = .25, clearance = .019,
  push = {strength: .0031, start: 66, rise: 5, release: 116, decay: 36},
  contact = {nearSpacing: .828, stiffness: .01464, damping: .0268},
  edgePull,
  drag = .036
}) {
  const count = edgeDistances.length;
  if (!count || !edgeDistances.every(Number.isFinite) || !Number.isFinite(duration) || duration <= 0 ||
    !Number.isFinite(stepSize) || stepSize <= 0 || !Number.isFinite(diameter) || diameter <= 0 || diameter >= 1) {
    throw new RangeError('Parting needs a finite chain, positive time step and duration, and a diameter smaller than one pitch.');
  }
  const steps = Math.ceil(duration / stepSize);
  const positions = new Float32Array((steps + 1) * count);
  const displacement = new Float64Array(count);
  const velocity = new Float64Array(count);
  const force = new Float64Array(count);
  const mass = Float64Array.from({length: count}, (_, index) => 1 + .19 * index);
  const minimumSpacing = diameter + clearance;
  let edgeState;

  for (let step = 1; step <= steps; step++) {
    const time = step * stepSize;
    if (edgePull && !edgeState && time >= edgePull.start) {
      const {band = .7, delayPerPitch = 16, innerLag = 10} = edgePull;
      edgeState = edgeDistances.map((edgeDistance, index) => {
        const distance = Math.max(0, edgeDistance - displacement[index]);
        const inward = count > 1 ? 1 - index / (count - 1) : 0;
        const delay = delayPerPitch * Math.max(0, distance - band) + innerLag * inward ** 1.6;
        return {distance, onset: edgePull.start + delay, weight: 1 - smooth(distance, band, band + .8)};
      });
    }
    const extraDrag = edgePull ? .028 * smooth(time, edgePull.start, edgePull.start + 60) : 0;
    const tension = edgePull ? smooth(time, edgePull.start, edgePull.start + 9) : 0;
    for (let index = 0; index < count; index++) {
      force[index] = -(drag + extraDrag) * velocity[index];
      if (edgeState) {
        const {distance, onset, weight} = edgeState[index];
        const age = time - onset;
        const pulse = smooth(age, 0, mix(8, 3, weight))
          * (1 - smooth(age, mix(18, 10, weight), mix(44, 30, weight)));
        force[index] += edgePull.strength * (1 + .86 * weight) * .84 ** distance * pulse;
      }
    }
    if (push) {
      force[0] += push.strength * smooth(time, push.start, push.start + push.rise)
        * (1 - smooth(time, push.release, push.release + push.decay));
    }

    for (let index = 0; index < count - 1; index++) {
      const spacing = 1 + displacement[index + 1] - displacement[index];
      const separationSpeed = velocity[index + 1] - velocity[index];
      const pressureSpacing = index === 0 ? contact.nearSpacing : .720 - .016 * (index - 1);
      let pairForce = 0;
      if (spacing < pressureSpacing) {
        pairForce = Math.max(0, contact.stiffness * (pressureSpacing - spacing) - contact.damping * separationSpeed);
      } else if (spacing > 1.04) {
        pairForce = -tension * Math.max(0, .019 * (spacing - 1.04) + .035 * separationSpeed);
      }
      force[index] -= pairForce;
      force[index + 1] += pairForce;
    }

    for (let index = 0; index < count; index++) {
      velocity[index] += force[index] / mass[index] * stepSize;
      displacement[index] += velocity[index] * stepSize;
    }
    for (let iteration = 0; iteration < 4; iteration++) {
      for (let index = 0; index < count - 1; index++) {
        const next = index + 1;
        const overlap = minimumSpacing - (1 + displacement[next] - displacement[index]);
        if (overlap <= 0) continue;
        const share = mass[next] / (mass[index] + mass[next]);
        displacement[index] -= overlap * share;
        displacement[next] += overlap * (1 - share);
        const closingSpeed = Math.max(0, velocity[index] - velocity[next]);
        velocity[index] -= closingSpeed * share;
        velocity[next] += closingSpeed * (1 - share);
      }
    }
    positions.set(displacement, step * count);
  }
  return {positions, count, stepSize, duration};
}

export function sampleParting({positions, count, stepSize, duration}, index, time) {
  if (!Number.isInteger(index) || index < 0 || index >= count) {
    throw new RangeError('Tile index is outside this chain.');
  }
  const step = clamp(time, 0, duration) / stepSize;
  const before = Math.floor(step);
  return mix(positions[before * count + index], positions[Math.ceil(step) * count + index], step - before);
}
