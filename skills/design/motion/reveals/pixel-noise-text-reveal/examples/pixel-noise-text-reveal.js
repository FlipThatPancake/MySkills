// Load after the markup in demo.html. Copy its effect styles and markup when adapting this sample.
// Adjust words, accent colors, and timing.

  const stage = document.querySelector('.stage');
  const phrase = document.querySelector('.phrase');
  const canvas = document.querySelector('canvas');
  const screen = canvas.getContext('2d');
  const mask = document.createElement('canvas');
  const ink = mask.getContext('2d', { willReadFrequently: true });
  const fragmentMask = document.createElement('canvas');
  const fragmentInk = fragmentMask.getContext('2d');
  const slider = document.querySelector('input[type="range"]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const words = {
    single: 'Out of noise',
    multi: 'A signal takes shape in the space between',
  };
  const accentColor = '#b7ff00';
  const purple = '#2b0ba8';
  const timing = {
    single: { cellScale: .29, sweep: 440, rowDelay: 0, duration: 790 },
    multi: { cellScale: .18, sweep: 360, rowDelay: 390, duration: 300 },
  };
  let mode = 'single';
  let cells = [];
  let fragmentUnit = 1;
  let progress = 1;
  let duration = 0;
  let frame;
  let playing = false;
  let visible = false;
  let previousTime;
  let boxKey;

  function seeded(x, y, salt) {
    const hash = Math.imul(x + 3571 * salt, 1779033703) ^ Math.imul(y, 3144134277);
    return ((hash ^ (hash >>> 17)) >>> 0) / 4294967296;
  }

  function wrap(text, limit) {
    const lines = [];
    let line = '';
    for (const word of text.split(' ')) {
      const candidate = line ? line + ' ' + word : word;
      if (mode === 'multi' && line && ink.measureText(candidate).width > limit) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
    return lines;
  }

  function rebuild(force = false) {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height || !screen || !ink) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const key = [width, height, ratio, mode].join('/');
    if (key === boxKey && !force) return;
    boxKey = key;

    canvas.width = mask.width = Math.round(width * ratio);
    canvas.height = mask.height = Math.round(height * ratio);
    phrase.style.fontSize = '';
    const style = getComputedStyle(phrase);
    ink.setTransform(ratio, 0, 0, ratio, 0, 0);
    ink.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ');
    ink.letterSpacing = style.letterSpacing;
    ink.fillStyle = style.color;
    ink.textAlign = 'center';
    const maxWidth = mode === 'multi' ? Math.min(phrase.clientWidth, 780) : phrase.clientWidth;
    // Retain the single-line specimen even in an unusually narrow viewport.
    const size = parseFloat(style.fontSize);
    const fit = Math.min(1, maxWidth / Math.max(1, ink.measureText(words.single).width + 2));
    phrase.style.fontSize = mode === 'single' && fit < 1 ? (size * fit) + 'px' : '';
    if (mode === 'single' && fit < 1) {
      const fitStyle = getComputedStyle(phrase);
      ink.font = [fitStyle.fontWeight, fitStyle.fontSize, fitStyle.fontFamily].join(' ');
      ink.letterSpacing = fitStyle.letterSpacing;
    }

    const textLines = wrap(words[mode], maxWidth);
    phrase.setAttribute('aria-label', words[mode]);
    const domLines = textLines.map(text => {
      const line = document.createElement('span');
      const marker = document.createElement('span');
      line.className = 'line';
      line.setAttribute('aria-hidden', 'true');
      marker.className = 'baseline';
      line.append(text, marker);
      return { line, marker, text };
    });
    phrase.replaceChildren(...domLines.map(({ line }) => line));

    const bounds = stage.getBoundingClientRect();
    const baselines = domLines.map(({ line, marker, text }) => {
      const lineBounds = line.getBoundingClientRect();
      const baseline = marker.getBoundingClientRect().top - bounds.top;
      const center = lineBounds.left - bounds.left + lineBounds.width / 2;
      const metrics = ink.measureText(text);
      ink.fillText(text, center, baseline);
      return { baseline, left: center - metrics.width / 2, width: metrics.width };
    });

    const capHeight = ink.measureText('H').actualBoundingBoxAscent;
    const settings = timing[mode];
    const cellSize = Math.max(4, 2 * Math.round(capHeight * settings.cellScale * ratio / 2));
    const w = mask.width;
    const h = mask.height;
    fragmentUnit = cellSize / 2;
    if (fragmentInk && mode === 'single') {
      fragmentMask.width = Math.ceil(w / fragmentUnit);
      fragmentMask.height = Math.ceil(h / fragmentUnit);
      fragmentInk.drawImage(mask, 0, 0, w / fragmentUnit, h / fragmentUnit);
      fragmentInk.globalCompositeOperation = 'source-in';
      fragmentInk.fillStyle = purple;
      fragmentInk.fillRect(0, 0, fragmentMask.width, fragmentMask.height);
      fragmentInk.globalCompositeOperation = 'source-over';
    }
    const rows = Math.ceil(h / cellSize);
    const cols = Math.ceil(w / cellSize);
    const opacity = ink.getImageData(0, 0, w, h).data;
    const coverages = new Float32Array(rows * cols);

    for (let y = 0; y < h; y += 1) {
      const rowStart = Math.floor(y / cellSize) * cols;
      for (let x = 0; x < w; x += 1) {
        const alpha = opacity[(y * w + x) * 4 + 3] / 255;
        coverages[rowStart + Math.floor(x / cellSize)] += alpha;
      }
    }

    cells = [];
    let last = 0;
    for (let row = 1; row < rows - 1; row += 1) {
      for (let col = 2; col < cols - 2; col += 1) {
        const index = row * cols + col;
        const coverage = coverages[index] / cellSize ** 2;
        const glyph = coverage > 0;
        const neighbors = coverages[index - 1] + coverages[index + 1] +
          coverages[index - cols] + coverages[index + cols];
        const nearHorizontalStroke = coverages[index - 2] + coverages[index + 2] > 0;
        const fleck = seeded(col, row, 2);
        const spill = (neighbors > 0 && fleck < (mode === 'single' ? .44 : .32)) ||
          (nearHorizontalStroke && fleck < .13);
        if (!glyph && !spill) continue;

        const x = col * cellSize;
        const y = row * cellSize;
        const centerY = (y + cellSize / 2) / ratio;
        let line = 0;
        for (let i = 1; i < baselines.length; i += 1) {
          const distance = Math.abs(centerY - baselines[i].baseline + capHeight * .4);
          const nearest = Math.abs(centerY - baselines[line].baseline + capHeight * .4);
          if (distance < nearest) line = i;
        }
        const record = baselines[line];
        const position = Math.max(0, Math.min(1, (x / ratio - record.left) / record.width));
        const cluster = seeded(Math.floor(col / 4), Math.floor(row / 2), 4);
        const roughness = seeded(col, row, 1);
        // The purple edge rises from the baseline. Local clusters can lead it,
        // but their variation is smaller than the bottom-to-top travel.
        const upward = Math.max(0, Math.min(1, (record.baseline - centerY) / capHeight));
        const travel = mode === 'single' ? upward : position;
        const time = 25 + line * settings.rowDelay + travel * settings.sweep +
          cluster * (mode === 'single' ? 170 : 92) + roughness * 65;
        const strength = glyph ? Math.min(1, .54 + coverage * .40 + cluster * .25)
          : .35 + cluster * .50;
        const pull = (cluster - .5) * 2.5 + (roughness - .5) * .8;
        const lift = .35 + seeded(col, row, 7) * .85;
        last = Math.max(last, time + settings.duration);
        cells.push({ x, y, size: cellSize, glyph, time, strength, pull, lift });
      }
    }
    duration = last + 50;
    render();
  }

  function render() {
    slider.value = Math.round(progress * 1000);
    if (!screen) return;
    screen.clearRect(0, 0, canvas.width, canvas.height);
    if (progress >= 1 || motion.matches || cells.length === 0) {
      stage.removeAttribute('data-rendering');
      return;
    }

    stage.setAttribute('data-rendering', '');
    const elapsed = progress * duration;
    const single = mode === 'single';
    const cellDuration = timing[mode].duration;
    screen.fillStyle = single ? purple : accentColor;
    screen.imageSmoothingEnabled = false;
    for (const { x, y, size, glyph, time, strength, pull, lift } of cells) {
      const phase = (elapsed - time) / cellDuration;
      if (phase < 0) continue;
      if (single) {
        const displacement = Math.max(0, 1 - phase) ** 1.3;
        const movedX = x + fragmentUnit * Math.round(pull * 2 * displacement);
        const movedY = y - fragmentUnit * Math.round(lift * 2 * displacement);
        const sharpen = Math.max(0, Math.min(1, (phase - .54) / .39));
        const blocks = Math.max(0, 1 - phase / (glyph ? .44 : .56));

        // Trade each stroke patch for colored pixels, then return it to its
        // original position as it regains detail.
        if (blocks > 0) {
          screen.globalAlpha = strength * Math.min(1, phase * 15) * blocks;
          screen.fillRect(x, y, size, size);
        }
        if (glyph && fragmentInk && phase > .12 && sharpen < 1) {
          screen.globalAlpha = Math.min(1, (phase - .12) * 5) * (1 - sharpen);
          const sourceSize = size / fragmentUnit;
          screen.drawImage(fragmentMask, x / fragmentUnit, y / fragmentUnit,
            sourceSize, sourceSize, movedX, movedY, size, size);
        }
        if (glyph && (sharpen > 0 || !fragmentInk)) {
          screen.globalAlpha = fragmentInk ? sharpen : Math.min(1, phase * 2);
          screen.drawImage(mask, x, y, size, size, x, y, size, size);
        }
        continue;
      }
      if (glyph && phase > .24) {
        screen.globalAlpha = Math.min(1, (phase - .24) / .76 * 2.1);
        screen.drawImage(mask, x, y, size, size, x, y, size, size);
      }
      if (phase < .92) {
        const fill = Math.min(1, phase * 14);
        const fade = 1 - Math.max(0, (phase - .28) / .64);
        screen.globalAlpha = strength * fill * fade ** 1.5;
        screen.fillRect(x, y, size, size);
      }
    }
    screen.globalAlpha = 1;
  }

  function stop() {
    playing = false;
    cancelAnimationFrame(frame);
    frame = undefined;
    previousTime = undefined;
  }

  function seek(value) {
    stop();
    progress = motion.matches ? 1 : Math.max(0, Math.min(1, Number(value)));
    render();
  }

  function tick(now) {
    const dt = previousTime === undefined ? 0 : Math.min(34, now - previousTime);
    previousTime = now;
    progress = Math.min(1, progress + dt / Math.max(1, duration));
    render();
    if (progress < 1 && playing) frame = requestAnimationFrame(tick);
    else stop();
  }

  function syncPlayback() {
    cancelAnimationFrame(frame);
    previousTime = undefined;
    if (visible && !document.hidden && playing) frame = requestAnimationFrame(tick);
  }

  function replay() {
    seek(0);
    if (motion.matches || !screen || cells.length === 0) return;
    playing = true;
    syncPlayback();
  }

  function setMode(next, play = false) {
    if (!(next in words)) return;
    mode = next;
    stage.dataset.mode = mode;
    phrase.style.fontSize = '';
    boxKey = undefined;
    document.querySelectorAll('[data-select]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.select === mode));
    });
    seek(1);
    rebuild();
    if (play) replay();
  }

  document.querySelector('.replay').addEventListener('click', replay);
  document.querySelectorAll('[data-select]').forEach(button => {
    button.addEventListener('click', () => setMode(button.dataset.select, true));
  });
  slider.addEventListener('input', () => seek(slider.value / 1000));
  document.addEventListener('visibilitychange', syncPlayback);
  motion.addEventListener('change', () => seek(1));
  new ResizeObserver(() => rebuild()).observe(stage);
  window.pixelNoiseDemo = {
    seek,
    setMode,
    snapshot: () => ({ progress, mode, duration, cells: cells.length, lines: phrase.querySelectorAll('.line').length }),
  };

  if (screen && ink) {
    rebuild();
    document.fonts.ready.then(() => rebuild(true));
    new IntersectionObserver(([entry]) => {
      const first = !visible && entry.isIntersecting && !stage.dataset.played;
      visible = entry.isIntersecting;
      if (first) {
        stage.dataset.played = 'true';
        replay();
      } else {
        syncPlayback();
      }
    }).observe(stage);
  } else {
    document.querySelector('figcaption').hidden = true;
  }
