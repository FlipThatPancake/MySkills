// Load after the markup in passing-object-reflow-demo.html. Copy its effect styles and markup when adapting this sample.
// Adjust object size in CSS and the clearance and falloff in measure().

  const stage = document.querySelector('.stage');
  const orb = stage.querySelector('.orb');
  const play = document.getElementById('play');
  const position = document.getElementById('position');
  const layout = document.getElementById('layout');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const lanes = [...stage.querySelectorAll('.lane')];
  const lines = [...stage.querySelectorAll('.line')];
  const offsets = new WeakMap();
  const reducedPosition = .45;
  const duration = 2850;
  let frame = 0;
  let metrics;

  function measure() {
    const stageRect = stage.getBoundingClientRect();
    const radius = orb.getBoundingClientRect().width / 2;
    const originX = stageRect.left + stage.clientLeft;
    const originY = stageRect.top + stage.clientTop;
    const active = lines.filter(line => !line.parentElement.hidden).map(line => {
      const box = line.getBoundingClientRect();
      const shift = offsets.get(line) || 0;
      return {
        line,
        direction: Number(line.parentElement.dataset.direction),
        left: box.left - originX - shift,
        right: box.right - originX - shift,
        top: box.top - originY,
        bottom: box.bottom - originY,
      };
    });
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const clearance = Math.min(width < 450 ? 37 : 82, radius * 2);
    const verticalPadding = width < 450 ? 8 : 18;
    const falloff = width < 450 ? 30 : 56;
    const influence = radius + verticalPadding + falloff;
    const axis = layout.value === 'single' ? .29 : .5;
    const firstLine = Math.min(...active.map(box => box.top));
    const lastLine = Math.max(...active.map(box => box.bottom));
    const start = Math.min(radius + 15, firstLine - influence);
    const end = Math.max(height - radius - 15, lastLine + influence);
    metrics = { width, radius, active, clearance, verticalPadding, falloff, start, end, axis };
    stage.style.setProperty('--axis', axis * 100 + '%');
  }

  function smoothstep(value) {
    const t = Math.min(1, Math.max(0, value));
    return t * t * (3 - 2 * t);
  }

  function render(progress) {
    const { width, radius, active, clearance, verticalPadding, falloff, start, end, axis } = metrics;
    const centerX = width * axis;
    const centerY = start + progress * (end - start);

    orb.style.transform = 'translate3d(' + (centerX - radius) + 'px,' + (centerY - radius) + 'px,0)';
    for (const box of active) {
      const verticalGap = Math.max(0, box.top - centerY, centerY - box.bottom);
      const strength = 1 - smoothstep((verticalGap - radius - verticalPadding) / falloff);
      const targetEdge = centerX + box.direction * (radius + clearance);
      const needed = box.direction > 0 ? targetEdge - box.left : box.right - targetEdge;
      const available = box.direction > 0 ? width - box.right - 8 : box.left - 8;
      const shift = box.direction * strength * Math.max(0, Math.min(needed, available));
      offsets.set(box.line, shift);
      box.line.style.setProperty('--shift', shift + 'px');
    }
  }

  function setProgress(value) {
    position.value = Math.round(value * 1000);
    position.setAttribute('aria-valuetext', Math.round(value * 100) + '%');
    render(value);
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    play.textContent = 'Play pass';
  }

  function updateLayout() {
    for (const lane of lanes) {
      lane.hidden = lane.classList.contains('lane--single') !== (layout.value === 'single');
    }
    measure();
    setProgress(Number(position.value) / 1000);
  }

  play.addEventListener('click', () => {
    if (frame) {
      stop();
      return;
    }
    const started = performance.now();
    play.textContent = 'Pause';
    function tick(now) {
      const t = Math.min(1, (now - started) / duration);
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(tick);
      else stop();
    }
    frame = requestAnimationFrame(tick);
  });

  position.addEventListener('input', () => {
    stop();
    setProgress(Number(position.value) / 1000);
  });
  layout.addEventListener('change', updateLayout);
  motion.addEventListener('change', () => {
    stop();
    play.hidden = motion.matches;
    if (motion.matches) setProgress(reducedPosition);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  new ResizeObserver(updateLayout).observe(stage);
  play.hidden = motion.matches;
  updateLayout();
