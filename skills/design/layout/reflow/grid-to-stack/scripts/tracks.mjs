export const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));
export const mix = (start, end, fraction) => start + (end - start) * fraction;

export function smooth(value, start, end) {
  const fraction = clamp((value - start) / (end - start));
  return fraction * fraction * (3 - 2 * fraction);
}

/** Prepare [time, channel, ...] samples with strictly increasing times. */
export function createTrack(samples, {smoothChannels = true} = {}) {
  if (!samples.length || samples.some((point, index) =>
    point.length !== samples[0].length || !point.every(Number.isFinite) ||
    (index > 0 && point[0] <= samples[index - 1][0])
  )) {
    throw new RangeError('Track samples need matching, finite channels and increasing times.');
  }
  const tangents = smoothChannels && samples.map((point, index) =>
    point.map((value, channel) => {
      if (channel === 0 || index === 0 || index === samples.length - 1) return 0;
      const before = samples[index - 1];
      const after = samples[index + 1];
      const incoming = (value - before[channel]) / (point[0] - before[0]);
      const outgoing = (after[channel] - value) / (after[0] - point[0]);
      return incoming * outgoing > 0 ? 2 * incoming * outgoing / (incoming + outgoing) : 0;
    })
  );
  return {samples, tangents};
}

export function sampleTrack({samples, tangents}, time) {
  let lower = 0;
  let upper = samples.length - 1;
  if (time <= samples[lower][0]) return samples[lower];
  if (time >= samples[upper][0]) return samples[upper];
  while (upper - lower > 1) {
    const middle = (upper + lower) >> 1;
    if (samples[middle][0] <= time) lower = middle;
    else upper = middle;
  }

  const from = samples[lower];
  const to = samples[upper];
  const duration = to[0] - from[0];
  const fraction = (time - from[0]) / duration;
  const remaining = 1 - fraction;
  return from.map((value, channel) => {
    if (channel === 0) return time;
    if (!tangents) return mix(value, to[channel], fraction);
    const controlOut = value + tangents[lower][channel] * duration / 3;
    const controlIn = to[channel] - tangents[upper][channel] * duration / 3;
    return remaining ** 3 * value
      + 3 * remaining ** 2 * fraction * controlOut
      + 3 * remaining * fraction ** 2 * controlIn
      + fraction ** 3 * to[channel];
  });
}

/** The track channels are lateral progress and vertical displacement in screen widths. */
export function retargetDisc(track, time, source, landing, screenWidth) {
  const [, travel, measuredY] = sampleTrack(track, time);
  const finalMeasuredY = track.samples.at(-1)[2];
  const bend = measuredY - finalMeasuredY * travel;
  return {
    x: mix(source.x, landing.x, travel),
    y: mix(source.y, landing.y, travel) + screenWidth * bend,
    travel
  };
}
