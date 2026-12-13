import * as THREE from "three";

// Screen-space lens flare drawn additively over the finished frame (after bloom).
// It models what a real camera does to a very bright point source: veiling glare,
// aperture diffraction spikes, a wide anamorphic streak, a dispersed halo ring and a chain
// of hexagonal internal-reflection ghosts along the sun -> screen-centre axis.
// Visibility comes from the engine (planet occlusion, off-screen fade), not from this file.

const VS = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FS = /* glsl */ `
  precision highp float;
  uniform vec2 uSun;        // sun position in aspect-corrected screen space (y in -1..1)
  uniform float uAspect;
  uniform float uIntensity;
  uniform float uTime;
  uniform float uRot;
  uniform float uSize;      // apparent sun radius in half-screen-heights
  uniform vec3 uColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  vec3 spectrum(float t) {
    return 0.5 + 0.5 * cos(6.2831853 * (t + vec3(0.0, 0.33, 0.67)));
  }
  float hexSdf(vec2 p, float r) {
    p = abs(p);
    return max(dot(p, vec2(0.8660254, 0.5)), p.y) - r;
  }
  // Soft hexagonal aperture image, brighter toward its rim like a real internal reflection
  float ghost(vec2 p, vec2 pos, float radius, float rot) {
    vec2 q = p - pos;
    float c = cos(rot);
    float s = sin(rot);
    q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
    float d = hexSdf(q, radius);
    float body = 1.0 - smoothstep(-0.004, 0.012, d);
    float rim = smoothstep(-radius * 0.55, 0.0, d);
    return body * (0.22 + 0.78 * rim);
  }

  void main() {
    vec2 p = (vUv * 2.0 - 1.0) * vec2(uAspect, 1.0);
    vec2 d = p - uSun;
    float r = length(d);
    float ang = atan(d.y, d.x) - uRot;
    float sunDist = length(uSun);

    // Scale lengths with the sun's apparent size so a distant star flares less than a close one
    float L = 0.10 + uSize * 1.3;

    // --- veiling glare: tight hot core, broad scatter, very wide faint haze
    // Glare is an in-lens effect, so it is added over the disc too and washes out its surface
    vec3 glare = uColor * (0.34 / (1.0 + pow(r / L, 2.0))
                         + 0.040 / (1.0 + pow(r / (L * 3.0), 2.0))
                         + 0.010 * exp(-r * 0.9));
    // Dust and smudges on the lens make the scatter uneven
    float dust = 0.85 + 0.25 * vnoise2(p * 5.0 + 3.1) * (0.6 + 0.4 * vnoise2(p * 17.0));
    glare *= mix(1.0, dust, smoothstep(L * 1.2, L * 5.0, r));

    // --- diffraction spikes from a six-blade aperture, with fine radial scatter streaks
    float rays = pow(abs(cos(ang * 3.0)), 260.0);
    float raysSoft = pow(abs(cos(ang * 3.0)), 24.0) * 0.10;
    float spikeLen = 0.55 + uSize * 2.4;
    float spikeFall = exp(-r / spikeLen) / (1.0 + r * 5.0);
    vec3 spikeCol = mix(uColor, spectrum(r * 1.4 + 0.1), 0.38);
    vec3 spikes = spikeCol * (rays * 1.05 + raysSoft) * spikeFall * 0.95;

    float eyelash = pow(vnoise2(vec2(ang * 34.0, 1.7)), 3.0) * pow(vnoise2(vec2(ang * 9.0 + 5.0, uTime * 0.05)), 1.5);
    vec3 lashes = uColor * eyelash * exp(-r * 1.9) * 0.55 / (1.0 + r * 3.0);

    // --- wide anamorphic streak, slightly cool as from coated lens elements
    float streak = exp(-abs(d.y) * 70.0) * exp(-abs(d.x) * 1.15);
    vec3 anamorphic = mix(uColor, vec3(0.45, 0.65, 1.0), 0.65) * streak * 0.20;

    // --- dispersed ring halo (centred on the frame, strongest on the sun side)
    float rc = length(p);
    float ringR = 0.62 + uSize * 0.3;
    float ringW = 0.05;
    float ring = exp(-pow((rc - ringR) / ringW, 2.0));
    float towardSun = pow(clamp(dot(normalize(p + 1e-5), normalize(uSun + 1e-5)), 0.0, 1.0), 2.5);
    vec3 halo = spectrum((rc - ringR) * 5.0 + 0.55) * ring * towardSun * 0.13 * smoothstep(0.1, 0.5, sunDist);

    // --- internal reflection ghosts mirrored through the optical centre
    float edgeBoost = 0.35 + 0.65 * smoothstep(0.0, 0.55, sunDist);
    vec3 ghosts = vec3(0.0);
    ghosts += vec3(0.45, 0.65, 1.00) * ghost(p, uSun * -0.28, 0.095, 0.1) * 0.15;
    ghosts += vec3(0.55, 1.00, 0.65) * ghost(p, uSun * -0.62, 0.055, 0.4) * 0.17;
    ghosts += vec3(1.00, 0.70, 0.35) * ghost(p, uSun * 0.38, 0.150, 0.0) * 0.07;
    ghosts += vec3(1.00, 0.45, 0.85) * ghost(p, uSun * -1.12, 0.085, 0.9) * 0.13;
    ghosts += vec3(0.40, 0.90, 1.00) * ghost(p, uSun * 1.70, 0.210, 0.3) * 0.05;
    ghosts += vec3(1.00, 0.85, 0.50) * ghost(p, uSun * -1.65, 0.045, 0.7) * 0.15;
    // Cheap chromatic fringing on the biggest ghost
    ghosts += vec3(1.0, 0.2, 0.1) * ghost(p, uSun * 0.38, 0.157, 0.0) * 0.015;
    ghosts *= edgeBoost;

    vec3 col = glare + spikes + lashes + anamorphic + halo + ghosts;
    col *= uIntensity;
    // Soft shoulder so stacked contributions never hard-clip the already-bright frame
    col = 1.0 - exp(-col * 1.25);
    gl_FragColor = vec4(col, 1.0);
  }
`;

class LensFlare {
  constructor(renderer) {
    this.renderer = renderer;
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uSun: { value: new THREE.Vector2() },
        uAspect: { value: 1 },
        uIntensity: { value: 0 },
        uTime: { value: 0 },
        uRot: { value: 0.2 },
        uSize: { value: 0.1 },
        uColor: { value: new THREE.Color(1, 0.95, 0.85) }
      },
      vertexShader: VS,
      fragmentShader: FS,
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: THREE.AdditiveBlending,
      toneMapped: false
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    this.quad.frustumCulled = false;
    this.scene = new THREE.Scene();
    this.scene.add(this.quad);
    this.intensity = 0;
    this._size = new THREE.Vector2();
    this._initProbes();
  }

  // --- GPU depth occlusion -------------------------------------------------------------
  // Terrain, props and anything else drawn into the depth buffer can hide the sun, but only the
  // GPU knows about it. A few tiny invisible probe spheres sit just in front of the sun disc and
  // are depth-tested against the finished frame with hardware occlusion queries. Results arrive
  // a frame or two late (no pipeline stall); the engine damps the flare visibility anyway.
  _initProbes() {
    const gl = this.renderer.getContext();
    this.gl = gl && typeof gl.createQuery === "function" ? gl : null;
    this.depthClear = 1;
    this.probeScene = new THREE.Scene();
    this.probeMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: true });
    this.probeGeo = new THREE.SphereGeometry(1, 8, 6);
    this.probes = [];
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(this.probeGeo, this.probeMat);
      mesh.frustumCulled = false;
      mesh.visible = false;
      this.probeScene.add(mesh);
      this.probes.push({ mesh, query: this.gl ? this.gl.createQuery() : null, pending: false, clear: 1 });
    }
    this._pDir = new THREE.Vector3();
    this._pRight = new THREE.Vector3();
    this._pUp = new THREE.Vector3();
    this._pTmp = new THREE.Vector3();
    this._pNdc = new THREE.Vector3();
  }

  /** Call right after the main scene render, before post effects. */
  sampleOcclusion(camera, starPos, starRadius) {
    const gl = this.gl;
    if (!gl) return;
    const cam = camera.position;
    const dir = this._pDir.copy(starPos).sub(cam);
    const dist = dir.length();
    if (dist < 1e-6) return;
    dir.multiplyScalar(1 / dist);
    camera.updateMatrixWorld();
    const right = this._pRight.setFromMatrixColumn(camera.matrixWorld, 0);
    const up = this._pUp.setFromMatrixColumn(camera.matrixWorld, 1);
    const R = starRadius;
    // Never let the probe shrink below a few pixels for a distant, tiny sun
    const rad = Math.max(R * 0.12, dist * 0.004);
    const spread = R * 0.7;
    const offsets = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]];
    const r = this.renderer;
    const prevAutoClear = r.autoClear;
    const prevTarget = r.getRenderTarget();
    r.autoClear = false;
    r.setRenderTarget(null);
    for (let i = 0; i < this.probes.length; i++) {
      const p = this.probes[i];
      if (p.pending && p.query) {
        if (gl.getQueryParameter(p.query, gl.QUERY_RESULT_AVAILABLE)) {
          p.clear = gl.getQueryParameter(p.query, gl.QUERY_RESULT) ? 1 : 0;
          p.pending = false;
        }
      }
      const [ox, oy] = offsets[i];
      // In front of the disc's near surface, so only real occluders can fail the depth test
      p.mesh.position.copy(starPos).addScaledVector(dir, -1.02 * R).addScaledVector(right, ox * spread).addScaledVector(up, oy * spread);
      p.mesh.scale.setScalar(rad);
      p.mesh.updateMatrixWorld();
      this._pNdc.copy(p.mesh.position).project(camera);
      const onScreen = this._pNdc.z < 1 && Math.abs(this._pNdc.x) < 0.98 && Math.abs(this._pNdc.y) < 0.98;
      if (!onScreen) {
        // Clipped probes yield zero samples; an off-screen sun is not occluded by anything we can see.
        p.clear = 1;
        continue;
      }
      if (p.pending || !p.query) continue;
      for (const q of this.probes) q.mesh.visible = false;
      p.mesh.visible = true;
      gl.beginQuery(gl.ANY_SAMPLES_PASSED, p.query);
      r.render(this.probeScene, camera);
      gl.endQuery(gl.ANY_SAMPLES_PASSED);
      p.mesh.visible = false;
      p.pending = true;
    }
    r.setRenderTarget(prevTarget);
    r.autoClear = prevAutoClear;
    let sum = 0;
    for (const p of this.probes) sum += p.clear;
    this.depthClear = sum / this.probes.length;
  }

  /**
   * @param {object} p
   * @param {number} p.ndcX sun x in NDC (-1..1 across the screen)
   * @param {number} p.ndcY sun y in NDC
   * @param {number} p.intensity 0..1 visibility already combined from occlusion and screen-edge fade
   * @param {number} p.size apparent sun radius in half-screen-heights
   * @param {THREE.Color} p.color flare tint
   * @param {number} p.time seconds
   */
  update({ ndcX, ndcY, intensity, size, color, time }) {
    const u = this.material.uniforms;
    this.renderer.getDrawingBufferSize(this._size);
    const aspect = this._size.x / Math.max(1, this._size.y);
    u.uAspect.value = aspect;
    u.uSun.value.set(ndcX * aspect, ndcY);
    u.uRot.value = 0.2 + ndcX * 0.12;
    u.uSize.value = Math.min(0.6, Math.max(0.0, size));
    u.uColor.value.copy(color);
    u.uTime.value = time;
    this.intensity = intensity;
    u.uIntensity.value = intensity;
  }

  render() {
    if (this.intensity < 0.003) return;
    const r = this.renderer;
    const prevTarget = r.getRenderTarget();
    const prevAutoClear = r.autoClear;
    r.autoClear = false;
    r.setRenderTarget(null);
    r.render(this.scene, this.camera);
    r.setRenderTarget(prevTarget);
    r.autoClear = prevAutoClear;
  }

  dispose() {
    if (this.gl) for (const p of this.probes) if (p.query) this.gl.deleteQuery(p.query);
    this.probeMat.dispose();
    this.probeGeo.dispose();
    this.material.dispose();
    this.quad.geometry.dispose();
  }
}

export { LensFlare };
