import * as THREE from "three";

// Long light trace left behind the ship while the hyperdrive is engaged.
// Samples are stored in absolute simulation space (km), so the trace stays fixed in the universe
// while the ship streaks away from it. Each frame the samples are re-projected into render space
// (render origin = ship, same convention as the starfield offset) and rebuilt as camera-facing ribbons.
const MAX_SAMPLES = 640;
const EMIT_INTERVAL_S = 1 / 120;
const LIFETIME_S = 4.5;
const CORE_HALF_WIDTH_KM = 0.25e-3;
const VERTS_PER_LAYER_SEGMENT = 6;
// Layers: white-hot core, ionised-plasma glow, wide diffuse halo. Each is a camera-facing ribbon whose
// cross-section is shaded smoothly in the fragment shader (no hard ribbon edges).
const LAYERS = 3;
const LAYER_WIDTH = [1, 6, 20];
// Minimum angular half-width (radians) per layer: keeps the trace a readable streak at any distance
const LAYER_ANGULAR = [0.0018, 0.016, 0.05];
const LAYER_NECK_FLARE = [0.2, 0.9, 1.3];
const LAYER_AGE_WIDEN = [0, 0.9, 1.6];
const TRAIL_VERTEX = `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec4 aData;
  varying vec4 vData;
  void main() {
    vData = aData;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`;
const TRAIL_FRAGMENT = `
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  uniform float uTime;
  varying vec4 vData;
  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  float vnoise(float x) {
    float i = floor(x);
    float f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(hash(i), hash(i + 1.0), f);
  }
  void main() {
    #include <logdepthbuf_fragment>
    float side = vData.x;
    float life = clamp(vData.y, 0.0, 1.0);
    float layer = vData.z;
    float w = vData.w;
    float s2 = min(1.0, side * side);
    // Cross-section: smooth gaussian-like falloff, exactly zero at the ribbon edge
    float prof;
    vec3 col;
    float gain;
    // Turbulent filaments drifting along the trail (stable in world time, so they stay put as it ages)
    // Energy coupling to the engine: hot neck right behind the nozzle, plus pulses flowing down the trace
    float ageS = (1.0 - life) * ${LIFETIME_S.toFixed(1)};
    float neck = exp(-ageS * 7.0);
    // Soft start: no hard edge where the trace leaves the engine
    float headFade = smoothstep(0.0, 0.0 + 0.22, ageS);
    float headFadeCore = smoothstep(0.0, 0.08, ageS);
    float pulse = pow(0.5 + 0.5 * sin(ageS * 16.0 - uTime * 42.0), 4.0) * smoothstep(0.0, 0.12, ageS) * life;
    float n = 0.6 + 0.4 * vnoise(w * 38.0 + layer * 17.0) * (0.6 + 0.4 * vnoise(w * 150.0 + 3.0));
    if (layer < 0.5) {
      prof = pow(1.0 - s2, 3.0);
      // white-hot at birth, cooling to electric blue
      col = mix(vec3(0.15, 0.45, 1.0), vec3(0.72, 0.93, 1.0), pow(life, 0.6));
      gain = (0.8 + 1.0 * neck + 0.8 * pulse) * pow(life, 1.3) * mix(0.25, 1.0, headFadeCore);
      n = mix(1.0, n, 0.35);
    } else if (layer < 1.5) {
      prof = exp(-s2 * 3.2) * (1.0 - s2);
      col = mix(vec3(0.28, 0.10, 0.95), vec3(0.10, 0.50, 1.0), pow(life, 0.7));
      gain = (5.5 + 1.5 * neck + 0.9 * pulse) * pow(life, 1.6) * headFade;
    } else {
      prof = exp(-s2 * 2.0) * pow(1.0 - s2, 1.5);
      col = mix(vec3(0.15, 0.04, 0.6), vec3(0.08, 0.32, 1.0), life);
      gain = (2.0 + 0.6 * neck + 0.3 * pulse) * pow(life, 1.5) * headFade * headFade;
      n = 0.5 + 0.5 * n;
    }
    gl_FragColor = vec4(col * gain * prof * n, 1.0);
  }
`;
const UP = new THREE.Vector3(0, 1, 0);
const RIGHT = new THREE.Vector3(1, 0, 0);

const _pa = new THREE.Vector3();
const _pb = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _toCam = new THREE.Vector3();
const _side = new THREE.Vector3();
const _a1 = new THREE.Vector3();
const _a2 = new THREE.Vector3();
const _b1 = new THREE.Vector3();
const _b2 = new THREE.Vector3();

class HyperTrail {
  group;
  mesh;
  geometry;
  material;
  positions = new Float32Array(MAX_SAMPLES * LAYERS * VERTS_PER_LAYER_SEGMENT * 3);
  data = new Float32Array(MAX_SAMPLES * LAYERS * VERTS_PER_LAYER_SEGMENT * 4);
  // Ring buffer of emitted samples (absolute km + real emission time)
  samplesKm = new Float64Array(MAX_SAMPLES * 3);
  sampleTimeS = new Float64Array(MAX_SAMPLES);
  start = 0;
  count = 0;
  lastEmitS = -Infinity;
  lastT = 0;
  lastTA = 0;
  lastTB = 0;
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute("aData", new THREE.BufferAttribute(this.data, 4).setUsage(THREE.DynamicDrawUsage));
    this.material = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: TRAIL_VERTEX,
      fragmentShader: TRAIL_FRAGMENT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      toneMapped: false
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 805;
    this.group.add(this.mesh);
  }
  clear() {
    this.start = 0;
    this.count = 0;
    this.lastEmitS = -Infinity;
    this.geometry.setDrawRange(0, 0);
    this.group.visible = false;
  }
  emit(xKm, yKm, zKm, nowS) {
    let slot;
    if (this.count < MAX_SAMPLES) {
      slot = (this.start + this.count) % MAX_SAMPLES;
      this.count++;
    } else {
      slot = this.start;
      this.start = (this.start + 1) % MAX_SAMPLES;
    }
    this.samplesKm[slot * 3] = xKm;
    this.samplesKm[slot * 3 + 1] = yKm;
    this.samplesKm[slot * 3 + 2] = zKm;
    this.sampleTimeS[slot] = nowS;
    this.lastEmitS = nowS;
  }
  // Writes point k (oldest = 0; the optional live head is the last point) relative to the ship, returns its life 1..0
  readPoint(k, nowS, shipPosKm, headKm, headLive, out) {
    let x;
    let y;
    let z;
    let t;
    if (k < this.count) {
      const s = (this.start + k) % MAX_SAMPLES;
      x = this.samplesKm[s * 3];
      y = this.samplesKm[s * 3 + 1];
      z = this.samplesKm[s * 3 + 2];
      t = this.sampleTimeS[s];
    } else {
      x = headKm[0];
      y = headKm[1];
      z = headKm[2];
      t = nowS;
    }
    // Subtract in double precision before the float32 upload
    out.set(x - shipPosKm[0], y - shipPosKm[1], z - shipPosKm[2]);
    this.lastT = t;
    return Math.max(0, Math.min(1, 1 - (nowS - t) / LIFETIME_S));
  }
  putVertex(v, p, side, life, layer, t) {
    const i = v * 3;
    this.positions[i] = p.x;
    this.positions[i + 1] = p.y;
    this.positions[i + 2] = p.z;
    const j = v * 4;
    this.data[j] = side;
    this.data[j + 1] = life;
    this.data[j + 2] = layer;
    this.data[j + 3] = t;
    return v + 1;
  }
  /**
   * @param {object} p
   * @param {number} p.nowS real elapsed time
   * @param {number[]} p.shipPosKm ship position (sim space, km)
   * @param {number[]} p.emitPosKm point on the ship the trace leaves from (sim space, km)
   * @param {boolean} p.emitting hyperdrive engaged: lay down new samples and tie the head to the ship
   * @param {THREE.Vector3} p.cameraPos camera position in render space
   * @param {boolean} p.visible
   */
  update({ nowS, shipPosKm, emitPosKm, emitting, cameraPos, visible }) {
    this.material.uniforms.uTime.value = nowS % 1000;
    if (emitting && nowS - this.lastEmitS >= EMIT_INTERVAL_S) {
      this.emit(emitPosKm[0], emitPosKm[1], emitPosKm[2], nowS);
    }
    while (this.count > 0 && nowS - this.sampleTimeS[this.start] > LIFETIME_S) {
      this.start = (this.start + 1) % MAX_SAMPLES;
      this.count--;
    }
    const n = this.count + (emitting ? 1 : 0);
    if (!visible || n < 2) {
      this.group.visible = false;
      return;
    }
    let v = 0;
    let segments = 0;
    for (let k = 0; k < n - 1 && v + LAYERS * VERTS_PER_LAYER_SEGMENT <= this.positions.length / 3; k++) {
      const lifeA = this.readPoint(k, nowS, shipPosKm, emitPosKm, emitting, _pa);
      this.lastTA = this.lastT;
      const lifeB = this.readPoint(k + 1, nowS, shipPosKm, emitPosKm, emitting, _pb);
      this.lastTB = this.lastT;
      _dir.subVectors(_pb, _pa);
      if (_dir.lengthSq() < 1e-24) continue;
      _mid.addVectors(_pa, _pb).multiplyScalar(0.5);
      _toCam.subVectors(cameraPos, _mid);
      // Ribbon normal: perpendicular to the segment and to the view ray, so the strip faces the camera
      _side.crossVectors(_dir, _toCam);
      if (_side.lengthSq() < 1e-30) _side.crossVectors(_dir, UP);
      if (_side.lengthSq() < 1e-30) _side.crossVectors(_dir, RIGHT);
      _side.normalize();
      const distA = _pa.distanceTo(cameraPos);
      const distB = _pb.distanceTo(cameraPos);
      const tA = this.lastTA;
      const tB = this.lastTB;
      for (let layer = 0; layer < LAYERS; layer++) {
        const base = CORE_HALF_WIDTH_KM * LAYER_WIDTH[layer];
        const widen = LAYER_AGE_WIDEN[layer];
        // Core thins with age; glow and halo diffuse outward as the plasma cools
        const flare = LAYER_NECK_FLARE[layer];
        const wA = (layer === 0 ? base * (0.35 + 0.65 * lifeA) : base * (1 + widen * (1 - lifeA))) * (1 + flare * Math.exp(-(1 - lifeA) * LIFETIME_S * 8));
        const wB = (layer === 0 ? base * (0.35 + 0.65 * lifeB) : base * (1 + widen * (1 - lifeB))) * (1 + flare * Math.exp(-(1 - lifeB) * LIFETIME_S * 8));
        const hwA = Math.max(wA, distA * LAYER_ANGULAR[layer]);
        const hwB = Math.max(wB, distB * LAYER_ANGULAR[layer]);
        _a1.copy(_pa).addScaledVector(_side, hwA);
        _a2.copy(_pa).addScaledVector(_side, -hwA);
        _b1.copy(_pb).addScaledVector(_side, hwB);
        _b2.copy(_pb).addScaledVector(_side, -hwB);
        v = this.putVertex(v, _a1, 1, lifeA, layer, tA);
        v = this.putVertex(v, _a2, -1, lifeA, layer, tA);
        v = this.putVertex(v, _b1, 1, lifeB, layer, tB);
        v = this.putVertex(v, _a2, -1, lifeA, layer, tA);
        v = this.putVertex(v, _b2, -1, lifeB, layer, tB);
        v = this.putVertex(v, _b1, 1, lifeB, layer, tB);
      }
      segments++;
    }
    if (segments === 0) {
      this.group.visible = false;
      return;
    }
    this.geometry.setDrawRange(0, v);
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aData.needsUpdate = true;
    this.group.visible = true;
  }
  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}

export {
  HyperTrail
};
