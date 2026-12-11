import {mix, smooth} from './tracks.mjs';

export function springResponse(elapsed, rate) {
  const phase = Math.max(0, elapsed) * rate;
  return 1 - (1 + phase) * Math.exp(-phase);
}

/** Each follower starts when the preceding link takes up its slack. */
export function createFollowerPull({
  count, lead, duration, start = 48, settleWindow = 85, tensionRate = .0125,
  slackAt = distance => .022 + .046 * smooth(distance, 1, 5),
  paceAt = distance => 1 + .13 * smooth(distance, 2, 8),
  channels = {
    travel: {rate: .0096, delay: distance => 25 + 20 * smooth(distance, 2, 6)},
    grow: {rate: .0095, delay: distance => 91 + 24 * smooth(distance, 1, 4)},
    turn: {rate: .0123, delay: distance => 48 + 18 * smooth(distance, 1, 4)}
  }
}) {
  if (!Number.isInteger(count) || !Number.isInteger(lead) || lead < 0 || lead >= count ||
    !Number.isFinite(tensionRate) || tensionRate <= 0 || !Number.isFinite(duration) ||
    !Number.isFinite(settleWindow) || settleWindow <= 0 || settleWindow > duration) {
    throw new RangeError('A follower pull needs a valid lead, duration, settle window, and positive tension rate.');
  }
  const links = Array.from({length: count}, (_, index) => {
    const distance = Math.abs(index - lead);
    return {distance, pace: paceAt(distance), start};
  });
  if (links.some(link => !Number.isFinite(link.pace) || link.pace <= 0)) {
    throw new RangeError('Follower paces must be positive and finite.');
  }
  const order = links.map((_, index) => index).sort((a, b) => links[a].distance - links[b].distance);
  for (const index of order.slice(1)) {
    const link = links[index];
    const parent = links[index - Math.sign(index - lead)];
    const slack = slackAt(link.distance);
    if (!Number.isFinite(slack) || slack < 0 || slack >= 1) {
      throw new RangeError('Follower slack must be at least zero and less than one.');
    }
    let handoff = 0;
    while (springResponse(handoff, tensionRate * parent.pace) < slack && handoff < duration) handoff++;
    link.start = parent.start + handoff;
  }

  function sample(index, time) {
    const link = links[index];
    const elapsed = time - link.start;
    const settled = smooth(time, duration - settleWindow, duration);
    return Object.fromEntries(Object.entries(channels).map(([name, channel]) => {
      const delay = typeof channel.delay === 'function' ? channel.delay(link.distance) : channel.delay;
      return [name, mix(springResponse(elapsed - delay, channel.rate * link.pace), 1, settled)];
    }));
  }
  return {links, sample};
}
