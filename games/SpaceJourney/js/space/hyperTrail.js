import * as THREE from "three";

const MAX_SAMPLES = 640;
const EMIT_INTERVAL_S = 1 / 120;
const LIFETIME_S = 4.5;
// A single simulation step can cover hundreds of km. Resolve the exhaust-to-wake
// transition in metres, independently of frame rate and hyperdrive speed.
const NEAR_KM = [0.004, 0.008, 0.012, 0.018, 0.026, 0.04, 0.065, 0.1, 0.2];
const MAX_PAIRS = MAX_SAMPLES + 1 + NEAR_KM.length;

const TRAIL_VERTEX = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec4 aData;
  attribute float aDrive;
  varying vec4 vData;
  varying float vDrive;
  void main() {
    vData = aData;
    vDrive = aDrive;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`;
const TRAIL_FRAGMENT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_fragment>
  uniform float uTime;
  uniform float uPhase;
  varying vec4 vData;
  varying float vDrive;
  void main() {
    #include <logdepthbuf_fragment>
    // Interpolating the signed distance and width separately keeps a tapered strip symmetric.
    float x = vData.x / vData.y;
    float km = vData.z;
    float life = clamp(vData.w, 0.0, 1.0);
    float age = 1.0 - life;
    float join = smoothstep(0.003, 0.014, km);
    float farWake = smoothstep(0.025, 0.22, km);
    float flow = log2(1.0 + 90.0 * km) * 5.0 - uTime * 13.0 + uPhase;
    float drift = sin(flow) * 0.65 + sin(1.72 * flow + 2.0) * 0.35;
    float r = abs(x);
    float core = exp(-x * x * mix(140.0, 230.0, age));
    float sheath = exp(-x * x * 23.0);
    float halo = exp(-x * x * 3.4) * (1.0 - smoothstep(0.65, 1.0, r));
    float strand = r - (0.24 + 0.055 * drift + 0.025 * sin(flow * 0.7 + x * 9.0));
    float filaments = exp(-strand * strand * 480.0) * (0.6 + 0.4 * sin(flow + x * 7.0));
    vec3 axis = mix(vec3(0.12, 0.36, 1.0), vec3(0.78, 0.96, 1.0), life);
    vec3 ions = mix(vec3(0.33, 0.10, 0.85), vec3(0.02, 0.58, 1.0), life);
    vec3 light = axis * core * (0.86 + 0.09 * drift) * life;
    light += ions * (0.36 * sheath + 0.37 * filaments);
    light += vec3(0.11, 0.16, 1.0) * halo * 0.19;
    // Distant nozzle traces visually merge, so ease off the additive gain.
    float gain = join * life * life * smoothstep(0.05, 0.88, vDrive) * (1.0 - 0.58 * farWake);
    gl_FragColor = vec4(light * gain, 1.0);
  }
`;

const _head = new THREE.Vector3();
const _point = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _side = new THREE.Vector3();
const _toCam = new THREE.Vector3();
const _ship = new THREE.Vector3();
const _near = new THREE.Vector3();
const _edge = new THREE.Vector3();

class HyperTrail {
  group = new THREE.Group();
  geometry = new THREE.BufferGeometry();
  // Ring buffer in simulation space. Keep double precision until subtracting the ship position.
  samplesKm = new Float64Array(MAX_SAMPLES * 3);
  sampleTimeS = new Float64Array(MAX_SAMPLES);
  sampleDrive = new Float32Array(MAX_SAMPLES);
  start = 0;
  count = 0;
  lastEmitS = -Infinity;
  wasEmitting = false;

  constructor(nozzleIndex) {
    for (const [name, size] of [["position", 3], ["aData", 4], ["aDrive", 1]]) {
      const buffer = new THREE.BufferAttribute(new Float32Array(MAX_PAIRS * 2 * size), size);
      this.geometry.setAttribute(name, buffer.setUsage(THREE.DynamicDrawUsage));
    }
    const indices = [];
    for (let i = 0; i < (MAX_PAIRS - 1) * 2; i += 2) {
      indices.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
    }
    this.geometry.setIndex(indices);
    this.material = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPhase: { value: nozzleIndex * 2.4 } },
      vertexShader: TRAIL_VERTEX,
      fragmentShader: TRAIL_FRAGMENT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      forceSinglePass: true,
      blending: THREE.AdditiveBlending,
      toneMapped: false
    });
    const mesh = new THREE.Mesh(this.geometry, this.material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 805;
    this.group.add(mesh);
    this.clear();
  }

  clear() {
    this.start = 0;
    this.count = 0;
    this.lastEmitS = -Infinity;
    this.wasEmitting = false;
    this.geometry.setDrawRange(0, 0);
    this.group.visible = false;
  }

  // Outside hyperdrive the ship and the fading wake co-move with the dominant body.
  shift(dx, dy, dz) {
    if (dx === 0 && dy === 0 && dz === 0) return;
    for (let k = 0; k < this.count; k++) {
      const s = ((this.start + k) % MAX_SAMPLES) * 3;
      this.samplesKm[s] += dx;
      this.samplesKm[s + 1] += dy;
      this.samplesKm[s + 2] += dz;
    }
  }

  emit(emitPosKm, nowS, drive) {
    const slot = (this.start + this.count) % MAX_SAMPLES;
    if (this.count < MAX_SAMPLES) this.count++;
    else this.start = (this.start + 1) % MAX_SAMPLES;
    this.samplesKm.set(emitPosKm, slot * 3);
    this.sampleTimeS[slot] = nowS;
    this.sampleDrive[slot] = drive;
    this.lastEmitS = nowS;
  }

  putPair(pair, point, km, life, drive, cameraPos) {
    const width = Math.max(0.0022, point.distanceTo(cameraPos) * 0.026) * (1 + 0.7 * (1 - life));
    const { position, aData, aDrive } = this.geometry.attributes;
    for (let i = 0; i < 2; i++) {
      const vertex = pair * 2 + i;
      const offset = i === 0 ? width : -width;
      _edge.copy(point).addScaledVector(_side, offset);
      position.setXYZ(vertex, _edge.x, _edge.y, _edge.z);
      aData.setXYZW(vertex, offset, width, km, life);
      aDrive.setX(vertex, drive);
    }
  }

  update({ nowS, shipPosKm, emitPosKm, emitting, drive, cameraPos, visible, frameShiftKm }) {
    // A new jump can have an unrelated heading; never bridge the gap between jumps.
    if (emitting && !this.wasEmitting) this.clear();
    this.wasEmitting = emitting;
    if (frameShiftKm) this.shift(...frameShiftKm);
    if (emitting && nowS - this.lastEmitS >= EMIT_INTERVAL_S) this.emit(emitPosKm, nowS, drive);
    while (this.count && nowS - this.sampleTimeS[this.start] > LIFETIME_S) {
      this.start = (this.start + 1) % MAX_SAMPLES;
      this.count--;
    }
    this.group.visible = false;
    if (!visible || !this.count) return;

    const newest = (this.start + this.count - 1) % MAX_SAMPLES;
    if (emitting) _head.fromArray(emitPosKm);
    else _head.fromArray(this.samplesKm, newest * 3);
    // The drive locks the ship's heading. One shared normal prevents seams between samples.
    _axis.fromArray(this.samplesKm, this.start * 3).sub(_head);
    if (_axis.lengthSq() < 1e-20) return;
    _axis.normalize();
    _ship.fromArray(shipPosKm);
    _head.sub(_ship);
    _side.crossVectors(_axis, _toCam.subVectors(cameraPos, _head)).normalize();
    const headLife = emitting ? 1 : 1 - (nowS - this.lastEmitS) / LIFETIME_S;
    const headDrive = emitting ? drive : this.sampleDrive[newest];
    this.putPair(0, _head, 0, headLife, headDrive, cameraPos);
    let pairs = 1;
    let nearIndex = 0;
    let prevKm = 0;
    for (let k = this.count - 1; k >= 0; k--) {
      const s = (this.start + k) % MAX_SAMPLES;
      _point.fromArray(this.samplesKm, s * 3).sub(_ship);
      const km = _point.distanceTo(_head);
      if (km <= prevKm) continue;
      const life = 1 - (nowS - this.sampleTimeS[s]) / LIFETIME_S;
      while (nearIndex < NEAR_KM.length && NEAR_KM[nearIndex] < km) {
        const d = NEAR_KM[nearIndex++];
        if (d <= prevKm) continue;
        _near.copy(_head).addScaledVector(_axis, d);
        this.putPair(pairs++, _near, d, THREE.MathUtils.lerp(headLife, life, d / km),
          THREE.MathUtils.lerp(headDrive, this.sampleDrive[s], d / km), cameraPos);
      }
      this.putPair(pairs++, _point, km, life, this.sampleDrive[s], cameraPos);
      prevKm = km;
    }
    this.material.uniforms.uTime.value = nowS;
    this.geometry.setDrawRange(0, (pairs - 1) * 6);
    for (const attribute of Object.values(this.geometry.attributes)) attribute.needsUpdate = true;
    this.group.visible = true;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}

export { HyperTrail };
