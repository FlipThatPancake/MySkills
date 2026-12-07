import * as THREE from "three";

// A standalone glsl-studies fragment shader as a full-screen pass.
// source: the .glsl text. target: optional WebGLRenderTarget, else the pass draws to the canvas.
export function createStudy(renderer, source, { target = null, uniforms = {} } = {}) {
  const material = new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3, // three writes the #version line itself
    vertexShader: "in vec3 position; void main(){ gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: source.replace(/^\s*#version.*$/m, ""),
    uniforms: {
      uResolution: { value: new THREE.Vector2() }, // drawing-buffer pixels
      uTime: { value: 0 }, uOpen: { value: 0 }, uLightMode: { value: 0 }, uCamMode: { value: 0 },
      ...uniforms,
    },
    depthTest: false, depthWrite: false,
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  const scene = new THREE.Scene(); scene.add(mesh);
  const camera = new THREE.Camera();
  const size = new THREE.Vector2();

  return {
    material,
    render(seconds) {
      material.uniforms.uTime.value = seconds;
      if (target) size.set(target.width, target.height); else renderer.getDrawingBufferSize(size);
      material.uniforms.uResolution.value.copy(size);
      const previous = renderer.getRenderTarget();
      renderer.setRenderTarget(target);
      renderer.render(scene, camera);
      renderer.setRenderTarget(previous);
    },
  };
}
