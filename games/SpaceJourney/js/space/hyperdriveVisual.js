import * as THREE from "three";
import { computeHyperdriveVisualParams } from "./orbitalMechanics.js";
import {
  createHyperWarpMaterial,
  createHyperWarpOuterMaterial,
  createWarpApertureMaterial,
  createWarpBowShockMaterial,
  createWarpShockwaveMaterial,
  createWarpSpearMaterial
} from "./shaders.js";
const _dummy = new THREE.Object3D();
function createCrossedSpearGeometry() {
  const w = 0.5;
  const positions = new Float32Array([
    // Horizontal blade
    -w,
    0,
    0,
    w,
    0,
    0,
    w,
    0,
    1,
    -w,
    0,
    0,
    w,
    0,
    1,
    -w,
    0,
    1,
    // Vertical blade
    0,
    -w,
    0,
    0,
    w,
    0,
    0,
    w,
    1,
    0,
    -w,
    0,
    0,
    w,
    1,
    0,
    -w,
    1
  ]);
  const uvs = new Float32Array([
    0,
    0,
    1,
    0,
    1,
    1,
    0,
    0,
    1,
    1,
    0,
    1,
    0,
    0,
    1,
    0,
    1,
    1,
    0,
    0,
    1,
    1,
    0,
    1
  ]);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geo;
}
function createBowShockGeometry() {
  const pts = [];
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const radius = 4e-4 + Math.pow(t, 0.56) * 0.0112;
    const y = -0.0135 + t * 0.0255;
    pts.push(new THREE.Vector2(radius, y));
  }
  const geo = new THREE.LatheGeometry(pts, 32);
  geo.rotateX(Math.PI * 0.5);
  geo.scale(1.18, 0.72, 1);
  geo.computeVertexNormals();
  return geo;
}
class HyperdriveVisual {
  group;
  outerTunnelMat;
  innerTunnelMat;
  bowShockMat;
  apertureMat;
  shockwaveMat;
  spearMat;
  outerTunnelMesh;
  innerTunnelMesh;
  bowShockMesh;
  apertureMesh;
  shockwaveMesh;
  spearsMesh;
  spearCount = 280;
  // Packed per spear: [x, y, z, speedMult, widthScale, lengthMult]
  spearData;
  jumpBurst = 0;
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    const outerGeo = new THREE.CylinderGeometry(0.036, 0.125, 0.46, 40, 1, true);
    outerGeo.rotateX(Math.PI * 0.5);
    this.outerTunnelMat = createHyperWarpOuterMaterial();
    this.outerTunnelMesh = new THREE.Mesh(outerGeo, this.outerTunnelMat);
    this.outerTunnelMesh.position.z = -0.1;
    this.outerTunnelMesh.frustumCulled = false;
    this.outerTunnelMesh.renderOrder = 810;
    this.group.add(this.outerTunnelMesh);
    const innerGeo = new THREE.CylinderGeometry(0.017, 0.056, 0.38, 36, 1, true);
    innerGeo.rotateX(Math.PI * 0.5);
    this.innerTunnelMat = createHyperWarpMaterial();
    this.innerTunnelMesh = new THREE.Mesh(innerGeo, this.innerTunnelMat);
    this.innerTunnelMesh.position.z = -0.075;
    this.innerTunnelMesh.frustumCulled = false;
    this.innerTunnelMesh.renderOrder = 811;
    this.group.add(this.innerTunnelMesh);
    const bowGeo = createBowShockGeometry();
    this.bowShockMat = createWarpBowShockMaterial();
    this.bowShockMesh = new THREE.Mesh(bowGeo, this.bowShockMat);
    this.bowShockMesh.frustumCulled = false;
    this.bowShockMesh.renderOrder = 813;
    this.group.add(this.bowShockMesh);
    const apertureGeo = new THREE.PlaneGeometry(0.145, 0.145);
    this.apertureMat = createWarpApertureMaterial();
    this.apertureMesh = new THREE.Mesh(apertureGeo, this.apertureMat);
    this.apertureMesh.position.z = -0.29;
    this.apertureMesh.frustumCulled = false;
    this.apertureMesh.renderOrder = 812;
    this.group.add(this.apertureMesh);
    const shockGeo = new THREE.PlaneGeometry(0.088, 0.088);
    this.shockwaveMat = createWarpShockwaveMaterial();
    this.shockwaveMesh = new THREE.Mesh(shockGeo, this.shockwaveMat);
    this.shockwaveMesh.visible = false;
    this.shockwaveMesh.frustumCulled = false;
    this.shockwaveMesh.renderOrder = 815;
    this.group.add(this.shockwaveMesh);
    const spearGeo = createCrossedSpearGeometry();
    this.spearMat = createWarpSpearMaterial();
    this.spearsMesh = new THREE.InstancedMesh(spearGeo, this.spearMat, this.spearCount);
    this.spearsMesh.frustumCulled = false;
    this.spearsMesh.renderOrder = 814;
    this.spearData = new Float32Array(this.spearCount * 6);
    const palette = [
      new THREE.Color("#7ceaff"),
      // Electric ice-cyan
      new THREE.Color("#00c8ff"),
      // Vivid Cherenkov cyan
      new THREE.Color("#4a7cff"),
      // Deep sapphire O-star
      new THREE.Color("#9c4dff"),
      // Relativistic violet
      new THREE.Color("#ffcc6e"),
      // Warm golden starlight
      new THREE.Color("#e6f8ff")
      // Starlight blue-white
    ];
    for (let i = 0; i < this.spearCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const isInner = i < this.spearCount * 0.42;
      const rad = isInner ? 0.0125 + Math.pow(Math.random(), 0.85) * 0.022 : 0.029 + Math.pow(Math.random(), 0.75) * 0.072;
      const z = -0.3 + Math.random() * 0.39;
      const spd = isInner ? 1.05 + Math.random() * 0.85 : 0.72 + Math.random() * 0.78;
      const width = isInner ? 34e-5 + Math.random() * 36e-5 : 46e-5 + Math.random() * 52e-5;
      const lenMult = 0.75 + Math.random() * 1.1;
      this.spearData[i * 6] = Math.cos(ang) * rad;
      this.spearData[i * 6 + 1] = Math.sin(ang) * rad;
      this.spearData[i * 6 + 2] = z;
      this.spearData[i * 6 + 3] = spd;
      this.spearData[i * 6 + 4] = width;
      this.spearData[i * 6 + 5] = lenMult;
      const rCol = Math.random();
      const color = rCol < 0.32 ? palette[1] : rCol < 0.56 ? palette[0] : rCol < 0.74 ? palette[2] : rCol < 0.88 ? palette[3] : rCol < 0.95 ? palette[4] : palette[5];
      this.spearsMesh.setColorAt(i, color);
    }
    if (this.spearsMesh.instanceColor) {
      this.spearsMesh.instanceColor.needsUpdate = true;
    }
    this.group.add(this.spearsMesh);
  }
  /**
   * Fires a dramatic expanding relativistic shockwave ring + luminance surge
   * on hyperdrive engagement or interstellar hyperjump arrival!
   */
  triggerJumpBurst(strength = 1) {
    this.jumpBurst = Math.max(this.jumpBurst, Math.min(1.2, strength));
  }
  getJumpBurst() {
    return this.jumpBurst;
  }
  update(shipQuat, hyperFactor, dt, elapsedRealS, allowedVisible) {
    if (this.jumpBurst > 2e-3) {
      this.jumpBurst = Math.max(0, this.jumpBurst - dt * 1.18);
    } else {
      this.jumpBurst = 0;
    }
    const activeEnergy = Math.max(hyperFactor, this.jumpBurst * 0.85);
    if (!allowedVisible || activeEnergy < 0.012) {
      this.group.visible = false;
      return;
    }
    this.group.visible = true;
    this.group.quaternion.copy(shipQuat);
    const vp = computeHyperdriveVisualParams(hyperFactor, this.jumpBurst);
    this.outerTunnelMat.uniforms.uTime.value = elapsedRealS;
    this.outerTunnelMat.uniforms.uIntensity.value = vp.tunnelOpacity;
    this.outerTunnelMat.uniforms.uBurst.value = this.jumpBurst;
    this.innerTunnelMat.uniforms.uTime.value = elapsedRealS;
    this.innerTunnelMat.uniforms.uIntensity.value = vp.tunnelOpacity;
    this.innerTunnelMat.uniforms.uBurst.value = this.jumpBurst;
    this.outerTunnelMesh.rotation.z = elapsedRealS * 0.14;
    this.innerTunnelMesh.rotation.z = -elapsedRealS * 0.28;
    this.bowShockMat.uniforms.uTime.value = elapsedRealS;
    this.bowShockMat.uniforms.uIntensity.value = vp.bowShockOpacity;
    this.bowShockMat.uniforms.uBurst.value = this.jumpBurst;
    const bowScale = 0.96 + 0.06 * Math.sin(elapsedRealS * 14) + this.jumpBurst * 0.14;
    this.bowShockMesh.scale.setScalar(bowScale);
    this.apertureMat.uniforms.uTime.value = elapsedRealS;
    this.apertureMat.uniforms.uIntensity.value = vp.tunnelOpacity;
    this.apertureMat.uniforms.uBurst.value = this.jumpBurst;
    const apScale = 0.72 + hyperFactor * 0.45 + this.jumpBurst * 0.65;
    this.apertureMesh.scale.setScalar(apScale);
    if (vp.shockwaveOpacity > 0.01) {
      this.shockwaveMesh.visible = true;
      this.shockwaveMat.uniforms.uProgress.value = vp.shockwaveProgress;
      this.shockwaveMat.uniforms.uOpacity.value = vp.shockwaveOpacity;
      this.shockwaveMesh.position.z = -0.055 + vp.shockwaveProgress * 0.105;
      const s = 0.45 + vp.shockwaveProgress * 2.15;
      this.shockwaveMesh.scale.setScalar(s);
    } else {
      this.shockwaveMesh.visible = false;
    }
    const baseLen = 4e-3 + vp.spearLengthScale * 0.078;
    const travelSpeed = 0.08 + Math.pow(hyperFactor, 1.35) * 1.65 + this.jumpBurst * 1.1;
    this.spearMat.uniforms.uOpacity.value = Math.min(0.96, Math.pow(hyperFactor, 0.85) * 1.12 + this.jumpBurst * 0.7);
    this.spearMat.uniforms.uBurst.value = this.jumpBurst;
    _dummy.rotation.set(0, 0, 0);
    for (let i = 0; i < this.spearCount; i++) {
      const idx = i * 6;
      const sx = this.spearData[idx];
      const sy = this.spearData[idx + 1];
      let sz = this.spearData[idx + 2] + travelSpeed * this.spearData[idx + 3] * dt;
      if (sz > 0.1) sz -= 0.4;
      this.spearData[idx + 2] = sz;
      const width = this.spearData[idx + 4] * (0.85 + activeEnergy * 0.45);
      const len = baseLen * this.spearData[idx + 5] * this.spearData[idx + 3];
      _dummy.position.set(sx, sy, sz);
      _dummy.scale.set(width, width, len);
      _dummy.updateMatrix();
      this.spearsMesh.setMatrixAt(i, _dummy.matrix);
    }
    this.spearsMesh.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    this.group.traverse((obj) => {
      const m = obj;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else if (mat) mat.dispose();
    });
  }
}
export {
  HyperdriveVisual
};
