import {clamp, mix} from './tracks.mjs';

function svg(parent, tag, attributes) {
  const element = parent.ownerDocument.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  parent.append(element);
  return element;
}

function pointsAttribute(samples) {
  return samples.map(({x, y}) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
}

/** Points use the same coordinate system as the overlay's SVG viewBox. */
export function createDiscTrace(overlay, samples, {color = '#005f91', inferred = []} = {}) {
  if (!samples.length) throw new RangeError('A visible trace needs at least one observed point.');
  const group = svg(overlay, 'g', {color, 'pointer-events': 'none'});
  const line = {fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-opacity': .78};
  svg(group, 'polyline', {...line, points: pointsAttribute(samples)});
  if (inferred.length) {
    svg(group, 'polyline', {...line, 'stroke-dasharray': '3 3', points: pointsAttribute(inferred)});
  }
  const start = inferred[0] ?? samples[0];
  const end = samples.at(-1);
  const endpoint = {stroke: 'currentColor', fill: '#f6f7fa', 'stroke-width': 1.5};
  svg(group, 'circle', {cx: start.x, cy: start.y, r: 4, ...endpoint,
    ...(inferred.length ? {'stroke-dasharray': '3 3'} : {})
  });
  svg(group, 'rect', {x: end.x - 3.6, y: end.y - 3.6, width: 7.2, height: 7.2, ...endpoint});
  const center = svg(group, 'circle', {r: 2.7, 'stroke-width': 1.1});

  function move({x, y}, {estimated = false} = {}) {
    center.setAttribute('cx', x);
    center.setAttribute('cy', y);
    center.setAttribute('fill', estimated ? '#fff' : 'currentColor');
    center.setAttribute('stroke', estimated ? 'currentColor' : '#fff');
  }
  move(start, {estimated: inferred.length > 0});
  return {group, center, move};
}

/** Use linear interpolation for sparse reference points timed in source milliseconds. */
export function sampleCenter(samples, time) {
  if (!samples.length) return null;
  const next = samples.findIndex(point => point.ms >= time);
  if (next < 0) return samples.at(-1);
  if (next === 0) return samples[0];
  const from = samples[next - 1];
  const to = samples[next];
  const fraction = clamp((time - from.ms) / (to.ms - from.ms));
  return {x: mix(from.x, to.x, fraction), y: mix(from.y, to.y, fraction)};
}

/** Apply the same translation and uniform scale used to display the video frame. */
export function projectVideoPoint({x, y}, {scale, left, top}) {
  return {x: left + x * scale, y: top + y * scale};
}
