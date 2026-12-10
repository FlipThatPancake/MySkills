// Load after the markup in demo.html. Copy its effect styles and markup when adapting this sample.
// Adjust the shader uniforms and the reveal timeline.

  const vertexSource = `
    attribute vec2 position;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    precision highp float;
    uniform sampler2D mask;
    uniform vec2 size;
    uniform vec2 direction;
    uniform float edge;
    uniform float band;
    uniform vec3 ink;

    float coverage(vec2 pixel) {
      vec2 uv = pixel / size;
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
      return texture2D(mask, uv).a;
    }

    void main() {
      vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
      vec2 crossAxis = vec2(-direction.y, direction.x);
      float distanceBehindEdge = edge - dot(pixel, direction);
      if (distanceBehindEdge <= 0.0) {
        gl_FragColor = vec4(0.0);
        return;
      }
      float alpha = coverage(pixel);
      if (distanceBehindEdge < band) {
        float depth = 1.0 - distanceBehindEdge / band;
        float warp = depth * depth;
        float crossPosition = dot(pixel - size * 0.5, crossAxis);
        float ripple = sin(crossPosition / band * 4.8 + edge / band * 0.6);
        float stretch = -0.51 * warp * band;
        float bend = (ripple * 0.23 + 0.08) * warp * band;
        vec2 samplePoint = pixel + direction * stretch + crossAxis * bend;
        vec2 smear = direction * warp * band * 0.065;
        alpha = 0.50 * coverage(samplePoint)
          + 0.25 * coverage(samplePoint - smear)
          + 0.25 * coverage(samplePoint + smear);
        alpha *= smoothstep(0.0, 0.23 * band, distanceBehindEdge);
      }
      gl_FragColor = vec4(ink * alpha, alpha);
    }
  `;

  const stage = document.querySelector(".stage");
  const specimen = document.querySelector(".specimen");
  const glyphs = document.querySelector("#glyphs");
  const baseline = document.querySelector("#baseline");
  const canvas = document.querySelector("#effect");
  const slider = document.querySelector("#progress");
  const percent = document.querySelector("#percent");
  const replay = document.querySelector("#replay");
  const directionInputs = [...document.querySelectorAll("[name=direction]")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const maskCanvas = document.createElement("canvas");
  const maskContext = maskCanvas.getContext("2d");
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  const timeline = { direction: "left", progress: 1, frame: 0, start: null };
  let renderer = null;
  let geometry = null;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  function initRenderer() {
    if (!gl || !maskContext) return null;
    const vertex = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fragment = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) return null;
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const uniforms = Object.fromEntries(["size", "direction", "edge", "band", "ink"]
      .map(name => [name, gl.getUniformLocation(program, name)]));
    gl.uniform3f(uniforms.ink, 34 / 255, 35 / 255, 31 / 255);
    return uniforms;
  }

  function rebuildMask() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    const fontSize = Math.min(Math.max(25, width / 11), 110);
    stage.style.setProperty("--specimen-size", fontSize + "px");
    stage.style.setProperty("--tracking", maskContext && "letterSpacing" in maskContext ? "-.045em" : "0px");
    if (!renderer) return;

    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = maskCanvas.width = Math.round(width * ratio);
    canvas.height = maskCanvas.height = Math.round(height * ratio);
    const stageBounds = stage.getBoundingClientRect();
    const glyphBounds = glyphs.getBoundingClientRect();
    const style = getComputedStyle(specimen);
    const x = glyphBounds.left - stageBounds.left - stage.clientLeft;
    const y = baseline.getBoundingClientRect().top - stageBounds.top - stage.clientTop;
    maskContext.scale(canvas.width / width, canvas.height / height);
    maskContext.font = style.fontWeight + " " + style.fontSize + " " + style.fontFamily;
    maskContext.fontKerning = style.fontKerning;
    if ("letterSpacing" in maskContext) maskContext.letterSpacing = style.letterSpacing;
    maskContext.fillStyle = "white";
    const metrics = maskContext.measureText(glyphs.textContent);
    maskContext.fillText(glyphs.textContent, x, y);
    geometry = {
      left: (x - metrics.actualBoundingBoxLeft) * ratio,
      right: (x + metrics.actualBoundingBoxRight) * ratio,
      top: (y - metrics.actualBoundingBoxAscent) * ratio,
      bottom: (y + metrics.actualBoundingBoxDescent) * ratio,
      band: fontSize * 1.05 * ratio
    };
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, maskCanvas);
    gl.uniform2f(renderer.size, canvas.width, canvas.height);
    draw();
  }

  function draw() {
    const progress = timeline.progress;
    slider.value = Math.round(progress * 100);
    percent.textContent = slider.value + "%";
    const active = renderer && geometry && !reducedMotion.matches && progress < 1;
    specimen.classList.toggle("dimmed", Boolean(active));
    canvas.hidden = !active;
    if (!active) return;

    const across = timeline.direction === "left";
    const { left, right, top, bottom, band } = geometry;
    const start = across ? -right : top;
    const end = across ? -left : bottom;
    const padding = band * 0.65;
    const from = start - padding;
    const to = end + band * 1.04;
    gl.uniform2f(renderer.direction, across ? -1 : 0, across ? 0 : 1);
    gl.uniform1f(renderer.edge, from + (to - from) * progress);
    gl.uniform1f(renderer.band, band);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function stop() {
    cancelAnimationFrame(timeline.frame);
    timeline.frame = 0;
    timeline.start = null;
  }

  function seek(progress, direction = timeline.direction) {
    stop();
    timeline.direction = direction;
    timeline.progress = Math.max(0, Math.min(1, progress));
    directionInputs.forEach(input => { input.checked = input.value === direction; });
    draw();
  }

  function play() {
    stop();
    if (!renderer || reducedMotion.matches) {
      seek(1);
      return;
    }
    const duration = 1160;
    function tick(now) {
      if (timeline.start === null) timeline.start = now;
      const elapsed = Math.min(1, (now - timeline.start) / duration);
      timeline.progress = elapsed * (2 - elapsed);
      draw();
      if (elapsed < 1) timeline.frame = requestAnimationFrame(tick);
    }
    timeline.frame = requestAnimationFrame(tick);
  }

  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    renderer = null;
    seek(1);
  });
  canvas.addEventListener("webglcontextrestored", () => {
    renderer = initRenderer();
    rebuildMask();
  });

  replay.addEventListener("click", play);
  slider.addEventListener("input", () => seek(Number(slider.value) / 100));
  directionInputs.forEach(input => input.addEventListener("change", () => {
    timeline.direction = input.value;
    play();
  }));
  reducedMotion.addEventListener("change", () => seek(1));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && timeline.frame) seek(1);
  });
  window.refractiveReveal = { seek };

  renderer = initRenderer();
  new ResizeObserver(rebuildMask).observe(stage);
  document.fonts.ready.then(() => {
    rebuildMask();
    play();
  });
