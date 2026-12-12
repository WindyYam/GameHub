import * as THREE from "three";
import { createPRNG } from "./prng.js";
import {
  createBlackHoleAccretionMaterial,
  createBlackHoleLensMaterial,
  createCometComaMaterial,
  createCometTailMaterial,
  createRelativisticJetMaterial,
  createSolarCoronaMaterial,
  createStarSurfaceMaterial
} from "./shaders.js";
class BlackHoleVisual {
  group;
  diskMat;
  lensMat;
  lensBillboard;
  jetMat;
  diskMesh;
  innerHazeMesh;
  jetNorth;
  jetSouth;
  constructor(star) {
    this.group = new THREE.Group();
    this.group.rotation.z = 0.16;
    const horizonGeo = new THREE.SphereGeometry(star.radius, 64, 48);
    const horizonMat = new THREE.MeshBasicMaterial({
      color: 0,
      toneMapped: false
    });
    const horizonMesh = new THREE.Mesh(horizonGeo, horizonMat);
    horizonMesh.renderOrder = 2;
    this.group.add(horizonMesh);
    const diskGeo = new THREE.RingGeometry(star.radius * 1.48, star.radius * 5.8, 128, 8);
    this.diskMat = createBlackHoleAccretionMaterial(star);
    this.diskMesh = new THREE.Mesh(diskGeo, this.diskMat);
    this.diskMesh.rotation.x = Math.PI * 0.5;
    this.diskMesh.renderOrder = 4;
    this.group.add(this.diskMesh);
    const innerHazeGeo = new THREE.RingGeometry(star.radius * 1.48, star.radius * 4.4, 96, 4);
    this.innerHazeMesh = new THREE.Mesh(innerHazeGeo, this.diskMat);
    this.innerHazeMesh.rotation.x = Math.PI * 0.5 + 0.04;
    this.innerHazeMesh.renderOrder = 4;
    this.group.add(this.innerHazeMesh);
    const lensSize = star.radius * 8.4;
    const lensGeo = new THREE.PlaneGeometry(lensSize, lensSize);
    this.lensMat = createBlackHoleLensMaterial(star);
    this.lensBillboard = new THREE.Mesh(lensGeo, this.lensMat);
    this.lensBillboard.renderOrder = 5;
    this.group.add(this.lensBillboard);
    this.jetMat = createRelativisticJetMaterial("#66c8ff");
    const jetLen = star.radius * 10.5;
    const jetNorthGeo = new THREE.CylinderGeometry(star.radius * 1.15, star.radius * 0.16, jetLen, 28, 1, true);
    jetNorthGeo.translate(0, star.radius * 1.05 + jetLen * 0.5, 0);
    const uvN = jetNorthGeo.attributes.uv;
    for (let i = 0; i < uvN.count; i++) {
      uvN.setY(i, 1 - uvN.getY(i));
    }
    this.jetNorth = new THREE.Mesh(jetNorthGeo, this.jetMat);
    this.jetNorth.renderOrder = 3;
    this.group.add(this.jetNorth);
    this.jetSouth = new THREE.Mesh(jetNorthGeo.clone(), this.jetMat);
    this.jetSouth.rotation.x = Math.PI;
    this.jetSouth.renderOrder = 3;
    this.group.add(this.jetSouth);
  }
  setRenderOrder(baseOrder) {
    this.jetNorth.renderOrder = baseOrder + 2;
    this.jetSouth.renderOrder = baseOrder + 2;
    this.diskMesh.renderOrder = baseOrder + 3;
    this.innerHazeMesh.renderOrder = baseOrder + 3;
    this.lensBillboard.renderOrder = baseOrder + 4;
  }
  update(relPos, cameraQuaternion, simTimeS) {
    this.group.position.copy(relPos);
    this.diskMat.uniforms.uTime.value = simTimeS;
    this.lensMat.uniforms.uTime.value = simTimeS;
    this.jetMat.uniforms.uTime.value = simTimeS;
    this.lensBillboard.quaternion.copy(this.group.quaternion).invert().multiply(cameraQuaternion);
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
class PulsarVisual {
  group;
  coreMat;
  coronaMat;
  coronaMesh;
  beamPivot;
  jetMat;
  northBeam;
  southBeam;
  constructor(star) {
    this.group = new THREE.Group();
    this.coreMat = createStarSurfaceMaterial(star);
    const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(star.radius, 48, 32), this.coreMat);
    this.group.add(coreMesh);
    this.coronaMat = createSolarCoronaMaterial(star);
    this.coronaMesh = new THREE.Mesh(new THREE.PlaneGeometry(star.radius * 10.5, star.radius * 10.5), this.coronaMat);
    this.coronaMesh.renderOrder = 3;
    this.group.add(this.coronaMesh);
    this.beamPivot = new THREE.Group();
    const beamTilt = new THREE.Group();
    beamTilt.rotation.z = 0.58;
    this.beamPivot.add(beamTilt);
    this.jetMat = createRelativisticJetMaterial("#4ae4ff");
    const jetLen = star.radius * 18;
    const beamGeo = new THREE.CylinderGeometry(star.radius * 1.9, star.radius * 0.22, jetLen, 24, 1, true);
    beamGeo.translate(0, star.radius * 0.95 + jetLen * 0.5, 0);
    const uv = beamGeo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setY(i, 1 - uv.getY(i));
    }
    this.northBeam = new THREE.Mesh(beamGeo, this.jetMat);
    this.northBeam.renderOrder = 4;
    beamTilt.add(this.northBeam);
    this.southBeam = new THREE.Mesh(beamGeo.clone(), this.jetMat);
    this.southBeam.rotation.x = Math.PI;
    this.southBeam.renderOrder = 4;
    beamTilt.add(this.southBeam);
    this.group.add(this.beamPivot);
  }
  setRenderOrder(baseOrder) {
    this.coronaMesh.renderOrder = baseOrder + 2;
    this.northBeam.renderOrder = baseOrder + 3;
    this.southBeam.renderOrder = baseOrder + 3;
  }
  update(relPos, cameraQuaternion, simTimeS) {
    this.group.position.copy(relPos);
    this.coreMat.uniforms.uTime.value = simTimeS;
    this.coronaMat.uniforms.uTime.value = simTimeS;
    this.jetMat.uniforms.uTime.value = simTimeS;
    this.coronaMesh.quaternion.copy(cameraQuaternion);
    this.beamPivot.rotation.y = simTimeS * 2.4;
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
class CometTailVisual {
  group;
  tailPivot;
  comaMat;
  ionMat;
  dustMat;
  comaMesh;
  ionMesh;
  ionCoreMesh;
  dustMesh;
  upAxis = new THREE.Vector3(0, 1, 0);
  antiSun = new THREE.Vector3();
  constructor(nucleusRadiusKm, config) {
    this.group = new THREE.Group();
    this.tailPivot = new THREE.Group();
    this.group.add(this.tailPivot);
    this.comaMat = createCometComaMaterial(config.ionColorHex);
    const comaGeo = new THREE.SphereGeometry(nucleusRadiusKm * config.comaRadius, 32, 24);
    this.comaMesh = new THREE.Mesh(comaGeo, this.comaMat);
    this.comaMesh.renderOrder = 1;
    this.group.add(this.comaMesh);
    const tailLen = config.tailLengthKm;
    const ionGeo = new THREE.CylinderGeometry(nucleusRadiusKm * 4.6, nucleusRadiusKm * 1.15, tailLen, 24, 1, true);
    ionGeo.translate(0, tailLen * 0.5, 0);
    const uvI = ionGeo.attributes.uv;
    for (let i = 0; i < uvI.count; i++) {
      uvI.setY(i, 1 - uvI.getY(i));
    }
    this.ionMat = createCometTailMaterial(config.ionColorHex, 0.92);
    this.ionMesh = new THREE.Mesh(ionGeo, this.ionMat);
    this.ionMesh.renderOrder = 3;
    this.tailPivot.add(this.ionMesh);
    const ionCoreGeo = new THREE.CylinderGeometry(nucleusRadiusKm * 1.9, nucleusRadiusKm * 0.6, tailLen * 0.68, 18, 1, true);
    ionCoreGeo.translate(0, tailLen * 0.34, 0);
    const uvC = ionCoreGeo.attributes.uv;
    for (let i = 0; i < uvC.count; i++) {
      uvC.setY(i, 1 - uvC.getY(i));
    }
    this.ionCoreMesh = new THREE.Mesh(ionCoreGeo, this.ionMat);
    this.ionCoreMesh.renderOrder = 4;
    this.tailPivot.add(this.ionCoreMesh);
    const dustLen = tailLen * 0.82;
    const dustGeo = new THREE.CylinderGeometry(nucleusRadiusKm * 8.2, nucleusRadiusKm * 1.5, dustLen, 24, 1, true);
    dustGeo.translate(0, dustLen * 0.5, 0);
    const uvD = dustGeo.attributes.uv;
    for (let i = 0; i < uvD.count; i++) {
      uvD.setY(i, 1 - uvD.getY(i));
    }
    this.dustMat = createCometTailMaterial(config.dustColorHex, 0.76);
    this.dustMesh = new THREE.Mesh(dustGeo, this.dustMat);
    this.dustMesh.rotation.z = 0.24;
    this.dustMesh.renderOrder = 2;
    this.tailPivot.add(this.dustMesh);
  }
  setRenderOrder(baseOrder) {
    this.comaMesh.renderOrder = baseOrder + 1;
    this.dustMesh.renderOrder = baseOrder + 2;
    this.ionMesh.renderOrder = baseOrder + 3;
    this.ionCoreMesh.renderOrder = baseOrder + 4;
  }
  update(sunDirWorld, simTimeS) {
    this.comaMat.uniforms.uTime.value = simTimeS;
    this.ionMat.uniforms.uTime.value = simTimeS;
    this.dustMat.uniforms.uTime.value = simTimeS;
    this.antiSun.copy(sunDirWorld).negate().normalize();
    if (this.antiSun.lengthSq() > 1e-3) {
      this.tailPivot.quaternion.setFromUnitVectors(this.upAxis, this.antiSun);
    }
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
// IcosahedronGeometry is non-indexed, so computeVertexNormals() gives every triangle its own
// flat normal. Average the normals of coincident vertices so the rock shades smoothly.
function computeSmoothVertexNormals(geo) {
  geo.computeVertexNormals();
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const keyOf = (i) => `${pos.getX(i).toFixed(5)},${pos.getY(i).toFixed(5)},${pos.getZ(i).toFixed(5)}`;
  const sums = new Map();
  for (let i = 0; i < pos.count; i++) {
    const k = keyOf(i);
    let s = sums.get(k);
    if (!s) {
      s = [0, 0, 0];
      sums.set(k, s);
    }
    s[0] += nor.getX(i);
    s[1] += nor.getY(i);
    s[2] += nor.getZ(i);
  }
  for (let i = 0; i < pos.count; i++) {
    const s = sums.get(keyOf(i));
    const len = Math.hypot(s[0], s[1], s[2]) || 1;
    nor.setXYZ(i, s[0] / len, s[1] / len, s[2] / len);
  }
  nor.needsUpdate = true;
}
class AsteroidBeltVisual {
  group;
  instanced;
  angularRate;
  constructor(belt, isSoftwareGl = false, textures = null) {
    this.group = new THREE.Group();
    const rng = createPRNG(belt.seed);
    const geo = new THREE.IcosahedronGeometry(1, 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const vz = pos.getZ(i);
      const jitter = 0.72 + 0.44 * Math.abs(Math.sin(vx * 4.3 + vy * 3.1) * Math.cos(vz * 5.2));
      pos.setXYZ(i, vx * jitter, vy * jitter * 0.78, vz * jitter);
    }
    // Tile the rock texture a few times over each rock so grain stays fine.
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.5, uv.getY(i) * 2.5);
    computeSmoothVertexNormals(geo);
    const metallic = belt.composition === "metallic";
    const mat = new THREE.MeshStandardMaterial({
      color: 16777215,
      map: textures?.rockAlbedo ?? null,
      normalMap: textures?.rockNormal ?? null,
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughnessMap: textures?.terrainDetailRoughness ?? null,
      roughness: belt.composition === "icy" ? 0.46 : metallic ? 0.5 : 0.88,
      metalness: metallic ? 0.3 : belt.composition === "icy" ? 0.08 : 0.12,
      envMapIntensity: 0.45
    });
    const instanceCount = isSoftwareGl ? Math.min(200, belt.count) : belt.count;
    this.instanced = new THREE.InstancedMesh(geo, mat, instanceCount);
    this.instanced.frustumCulled = false;
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    const spanR = belt.outerRadiusKm - belt.innerRadiusKm;
    for (let i = 0; i < instanceCount; i++) {
      const angle = rng() * Math.PI * 2;
      const r = belt.innerRadiusKm + rng() * spanR;
      const y = (rng() - 0.5) * belt.thicknessKm;
      dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      dummy.rotation.set(rng() * Math.PI * 2, rng() * Math.PI * 2, rng() * Math.PI * 2);
      const baseScale = 260 + Math.pow(rng(), 2.6) * 850;
      dummy.scale.set(
        baseScale * (0.75 + rng() * 0.55),
        baseScale * (0.55 + rng() * 0.45),
        baseScale * (0.75 + rng() * 0.55)
      );
      dummy.updateMatrix();
      this.instanced.setMatrixAt(i, dummy.matrix);
      const v = 0.55 + rng() * 0.45;
      if (belt.composition === "icy") {
        tint.setRGB(0.68 * v, 0.82 * v, 0.96 * v);
      } else if (belt.composition === "metallic") {
        tint.setRGB(0.64 * v, 0.62 * v, 0.58 * v);
      } else {
        tint.setRGB(0.56 * v, 0.48 * v, 0.42 * v);
      }
      this.instanced.setColorAt(i, tint);
    }
    this.instanced.instanceMatrix.needsUpdate = true;
    if (this.instanced.instanceColor) this.instanced.instanceColor.needsUpdate = true;
    this.group.add(this.instanced);
    const midR = (belt.innerRadiusKm + belt.outerRadiusKm) * 0.5;
    this.angularRate = 18 / Math.max(1e4, midR);
  }
  update(starRelPos, simTimeS) {
    this.group.position.copy(starRelPos);
    this.group.rotation.y = simTimeS * this.angularRate;
  }
  dispose() {
    this.instanced.geometry.dispose();
    this.instanced.material.dispose();
  }
}
class GalacticNeighborsVisual {
  points;
  spriteTex;
  constructor(currentNode, sectorNodes) {
    const others = sectorNodes.filter((n) => n.id !== currentNode.id);
    const positions = new Float32Array(others.length * 3);
    const colors = new Float32Array(others.length * 3);
    const c = new THREE.Color();
    const skyRadius = 15e5;
    for (let i = 0; i < others.length; i++) {
      const n = others[i];
      const dx = n.galacticPosLy[0] - currentNode.galacticPosLy[0];
      const dy = n.galacticPosLy[1] - currentNode.galacticPosLy[1];
      const dz = n.galacticPosLy[2] - currentNode.galacticPosLy[2];
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      positions[i * 3] = dx / len * skyRadius;
      positions[i * 3 + 1] = dy / len * skyRadius;
      positions[i * 3 + 2] = dz / len * skyRadius;
      c.set(n.isBlackHole ? n.coronaColorHex : n.colorHex);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    this.spriteTex = null;
    if (typeof document !== "undefined") {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
        grad.addColorStop(0, "rgba(255,255,255,1.0)");
        grad.addColorStop(0.18, "rgba(255,255,255,0.92)");
        grad.addColorStop(0.42, "rgba(255,255,255,0.32)");
        grad.addColorStop(1, "rgba(255,255,255,0.0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
        this.spriteTex = new THREE.CanvasTexture(canvas);
        this.spriteTex.needsUpdate = true;
      }
    }
    const mat = new THREE.PointsMaterial({
      size: 11.5,
      sizeAttenuation: false,
      map: this.spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      alphaTest: 0.01,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = -50;
  }
  dispose() {
    this.points.geometry.dispose();
    this.points.material.dispose();
    if (this.spriteTex) this.spriteTex.dispose();
  }
}
export {
  AsteroidBeltVisual,
  BlackHoleVisual,
  CometTailVisual,
  GalacticNeighborsVisual,
  PulsarVisual
};
