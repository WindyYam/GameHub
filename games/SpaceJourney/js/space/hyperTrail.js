import * as THREE from "three";

// Long light trace left behind the ship while the hyperdrive is engaged.
// Samples are stored in absolute simulation space (km), so the trace stays fixed in the universe
// while the ship streaks away from it. Each frame the samples are re-projected into render space
// (render origin = ship, same convention as the starfield offset) and rebuilt as camera-facing ribbons.
const MAX_SAMPLES = 640;
const EMIT_INTERVAL_S = 1 / 120;
const LIFETIME_S = 4.5;
const CORE_HALF_WIDTH_KM = 0.25e-3;
const GLOW_WIDTH_SCALE = 3.2;
const GLOW_GAIN = 0.3;
const VERTS_PER_LAYER_SEGMENT = 6;
const LAYERS = 2;
const CORE_COLOR = new THREE.Color("#b8f0ff");
const GLOW_COLOR = new THREE.Color("#3f8cff");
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
  colors = new Float32Array(MAX_SAMPLES * LAYERS * VERTS_PER_LAYER_SEGMENT * 3);
  // Ring buffer of emitted samples (absolute km + real emission time)
  samplesKm = new Float64Array(MAX_SAMPLES * 3);
  sampleTimeS = new Float64Array(MAX_SAMPLES);
  start = 0;
  count = 0;
  lastEmitS = -Infinity;
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.positions, 3).setUsage(THREE.DynamicDrawUsage));
    this.geometry.setAttribute("color", new THREE.BufferAttribute(this.colors, 3).setUsage(THREE.DynamicDrawUsage));
    this.material = new THREE.MeshBasicMaterial({
      vertexColors: true,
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
    return Math.max(0, Math.min(1, 1 - (nowS - t) / LIFETIME_S));
  }
  putVertex(v, p, c, gain) {
    const i = v * 3;
    this.positions[i] = p.x;
    this.positions[i + 1] = p.y;
    this.positions[i + 2] = p.z;
    this.colors[i] = c.r * gain;
    this.colors[i + 1] = c.g * gain;
    this.colors[i + 2] = c.b * gain;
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
      const lifeB = this.readPoint(k + 1, nowS, shipPosKm, emitPosKm, emitting, _pb);
      _dir.subVectors(_pb, _pa);
      if (_dir.lengthSq() < 1e-24) continue;
      _mid.addVectors(_pa, _pb).multiplyScalar(0.5);
      _toCam.subVectors(cameraPos, _mid);
      // Ribbon normal: perpendicular to the segment and to the view ray, so the strip faces the camera
      _side.crossVectors(_dir, _toCam);
      if (_side.lengthSq() < 1e-30) _side.crossVectors(_dir, UP);
      if (_side.lengthSq() < 1e-30) _side.crossVectors(_dir, RIGHT);
      _side.normalize();
      const gainA = Math.pow(lifeA, 1.4);
      const gainB = Math.pow(lifeB, 1.4);
      for (let layer = 0; layer < LAYERS; layer++) {
        const isGlow = layer === 1;
        const widthScale = isGlow ? GLOW_WIDTH_SCALE : 1;
        const color = isGlow ? GLOW_COLOR : CORE_COLOR;
        const layerGain = isGlow ? GLOW_GAIN : 1;
        const wA = CORE_HALF_WIDTH_KM * widthScale * (0.35 + 0.65 * lifeA);
        const wB = CORE_HALF_WIDTH_KM * widthScale * (0.35 + 0.65 * lifeB);
        _a1.copy(_pa).addScaledVector(_side, wA);
        _a2.copy(_pa).addScaledVector(_side, -wA);
        _b1.copy(_pb).addScaledVector(_side, wB);
        _b2.copy(_pb).addScaledVector(_side, -wB);
        const gA = gainA * layerGain;
        const gB = gainB * layerGain;
        v = this.putVertex(v, _a1, color, gA);
        v = this.putVertex(v, _a2, color, gA);
        v = this.putVertex(v, _b1, color, gB);
        v = this.putVertex(v, _a2, color, gA);
        v = this.putVertex(v, _b2, color, gB);
        v = this.putVertex(v, _b1, color, gB);
      }
      segments++;
    }
    if (segments === 0) {
      this.group.visible = false;
      return;
    }
    this.geometry.setDrawRange(0, v);
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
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
