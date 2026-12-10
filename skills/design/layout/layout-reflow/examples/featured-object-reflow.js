// Load after the markup in featured-object-reflow-demo.html. Copy its effect styles and markup when adapting this sample.
// Adjust slot sizes, duration, and neighbor clearance.

(() => {
  const stage = document.querySelector('[data-stage]');
  const feature = document.querySelector('[data-feature]');
  const rows = [...document.querySelectorAll('[data-row]')];
  const range = document.querySelector('#position');
  const replay = document.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const widths = [205, 154, 256, 186, 226];
  const heights = [105, 78, 123, 87, 107];
  const duration = 480;
  const idleClearance = 10;
  const clearance = 7;
  const centerAt = (top, height) => top + height / 2;
  const mix = (a, b, fraction) => a + (b - a) * fraction;
  const limit = (n, min, max) => Math.min(max, Math.max(min, n));
  const smooth = x => x * x * (3 - 2 * x);

  let position = 0;
  let goal = 0;
  let frame;
  let replayTimer;
  let geometry;

  function measure() {
    const stageTop = stage.getBoundingClientRect().top;
    const metrics = rows.map(row => {
      const bounds = row.getBoundingClientRect();
      const sides = [...row.children];
      return {
        center: centerAt(bounds.top, bounds.height) - stageTop,
        halfHeight: Math.max(...sides.map(side => side.offsetHeight)) / 2,
        width: bounds.width,
        widestNeighbor: Math.max(...sides.map(side => side.scrollWidth + 2)),
      };
    });
    const maxWidth = Math.min(...metrics.map(row => row.width - 2 * (row.widestNeighbor + clearance)));
    const rowHeight = metrics[1].center - metrics[0].center;
    const scale = limit(rowHeight / 67, .68, 1);
    geometry = {
      rows: metrics,
      width: widths.map(width => limit(width * scale, 12, Math.max(12, maxWidth))),
      height: heights.map(height => height * scale),
    };
  }

  function render() {
    const left = Math.floor(position);
    const right = Math.min(left + 1, rows.length - 1);
    const amount = position - left;
    const width = mix(geometry.width[left], geometry.width[right], amount);
    const height = mix(geometry.height[left], geometry.height[right], amount);
    const center = mix(geometry.rows[left].center, geometry.rows[right].center, amount);
    feature.style.setProperty('--w', width + 'px');
    feature.style.setProperty('--h', height + 'px');
    feature.style.setProperty('--y', (center - height / 2) + 'px');
    feature.style.setProperty('--rotation', (30 + 63 * position) + 'deg');
    feature.toggleAttribute('data-ready', true);

    rows.forEach((row, index) => {
      const { center: rowCenter, halfHeight } = geometry.rows[index];
      const distance = Math.abs(center - rowCenter);
      const overlapBoundary = height / 2 + halfHeight + 3;
      const engagement = smooth(limit(1 - (distance - overlapBoundary) / 20, 0, 1));
      const slot = mix(idleClearance, width + 2 * clearance, engagement);
      row.style.setProperty('--slot', slot + 'px');
    });
  }

  function updateControl() {
    const index = Math.round(goal);
    range.value = index + 1;
    range.setAttribute('aria-valuetext', rows[index].querySelector('[data-left]').textContent);
  }

  function go(next) {
    if (frame !== undefined) cancelAnimationFrame(frame);
    goal = limit(next, 0, rows.length - 1);
    updateControl();
    if (motion.matches) {
      position = goal;
      render();
      return;
    }
    const from = position;
    const started = performance.now();
    function step(time) {
      const t = limit((time - started) / duration, 0, 1);
      position = mix(from, goal, 1 - (1 - t) ** 3);
      render();
      frame = t < 1 ? requestAnimationFrame(step) : undefined;
    }
    frame = requestAnimationFrame(step);
  }

  function stopReplay() {
    if (replayTimer !== undefined) clearTimeout(replayTimer);
  }

  function play(reset) {
    stopReplay();
    if (motion.matches) {
      go((Math.round(goal) + 1) % rows.length);
      return;
    }
    if (reset) go(0);
    let index = 1;
    function next() {
      go(index);
      index += 1;
      if (index < rows.length) replayTimer = setTimeout(next, 720);
    }
    replayTimer = setTimeout(next, 700);
  }

  window.demoSeek = next => {
    stopReplay();
    if (frame !== undefined) cancelAnimationFrame(frame);
    position = goal = limit(next, 0, rows.length - 1);
    updateControl();
    render();
  };

  range.addEventListener('input', () => {
    stopReplay();
    go(Number(range.value) - 1);
  });

  replay.addEventListener('click', () => play(true));
  const syncMotion = () => {
    stopReplay();
    replay.textContent = motion.matches ? 'Next row' : 'Replay';
    if (motion.matches) window.demoSeek(goal);
  };
  motion.addEventListener('change', syncMotion);
  syncMotion();

  new ResizeObserver(() => {
    measure();
    render();
  }).observe(stage);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopReplay();
  });

  measure();
  render();
  if (!motion.matches && !document.hidden) play(false);
})();
