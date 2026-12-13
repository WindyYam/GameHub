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
function createSpearGeometry(count) {
  const geo = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry();
  geo.setIndex(quad.index);
  geo.setAttribute("position", quad.attributes.position);
  geo.instanceCount = count;
  const paths = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4);
  const styles = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
  const tints = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
  const palette = ["#65eeff", "#52bdff", "#7a92ff", "#ac80ff", "#ffc481", "#defaff"].map(hex => new THREE.Color(hex));
  for (let i = 0; i < count; i++) {
    // Fine, slow pinstripes give the closer, faster flybys a sense of depth.
    const bright = Math.random() ** 3;
    const radius = 0.014 + 0.105 * Math.random() ** 1.35;
    const speed = 0.65 + 0.65 * Math.random() + 0.38 * bright;
    paths.setXYZW(i, i * 2.399963, radius, Math.random(), speed);
    styles.setXYZ(i, 0.00042 + 0.00081 * bright, (0.42 + 0.85 * Math.random()) * speed, 0.38 + 0.62 * bright);
    const r = Math.random();
    const color = palette[r < 0.28 ? 0 : r < 0.52 ? 1 : r < 0.70 ? 2 : r < 0.82 ? 3 : r < 0.87 ? 4 : 5];
    tints.setXYZ(i, color.r, color.g, color.b);
  }
  geo.setAttribute("aPath", paths);
  geo.setAttribute("aStyle", styles);
  geo.setAttribute("aTint", tints);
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
  travel = 0;
  jumpBurst = 0;
  constructor() {
    this.group = new THREE.Group();
    this.group.visible = false;
    const outerGeo = new THREE.CylinderGeometry(0.036, 0.125, 0.46, 64, 12, true);
    outerGeo.rotateX(Math.PI * 0.5);
    this.outerTunnelMat = createHyperWarpOuterMaterial();
    this.outerTunnelMesh = new THREE.Mesh(outerGeo, this.outerTunnelMat);
    this.outerTunnelMesh.position.z = -0.1;
    this.outerTunnelMesh.frustumCulled = false;
    this.outerTunnelMesh.renderOrder = 810;
    this.group.add(this.outerTunnelMesh);
    const innerGeo = new THREE.CylinderGeometry(0.017, 0.056, 0.38, 64, 12, true);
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
    const spearGeo = createSpearGeometry(420);
    this.spearMat = createWarpSpearMaterial();
    this.spearsMesh = new THREE.Mesh(spearGeo, this.spearMat);
    this.spearsMesh.frustumCulled = false;
    this.spearsMesh.renderOrder = 814;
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
    // Integrate speed rather than multiplying the whole session clock by the current throttle.
    this.travel += dt * (0.18 + 1.24 * hyperFactor ** 1.4 + 0.85 * this.jumpBurst);
    this.outerTunnelMat.uniforms.uTime.value = this.travel;
    this.outerTunnelMat.uniforms.uIntensity.value = vp.tunnelOpacity;
    this.outerTunnelMat.uniforms.uBurst.value = this.jumpBurst;
    this.innerTunnelMat.uniforms.uTime.value = this.travel;
    this.innerTunnelMat.uniforms.uIntensity.value = vp.tunnelOpacity;
    this.innerTunnelMat.uniforms.uBurst.value = this.jumpBurst;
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
    this.spearMat.uniforms.uTravel.value = this.travel;
    this.spearMat.uniforms.uLength.value = 0.004 + vp.spearLengthScale * 0.128;
    this.spearMat.uniforms.uOpacity.value = Math.min(1, hyperFactor ** 0.85 * 0.9 + this.jumpBurst * 0.62);
    this.spearMat.uniforms.uBurst.value = this.jumpBurst;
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
