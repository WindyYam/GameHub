import * as THREE from "three";
import {
  WATER_LEVEL,
  baseTerrainHeightAt,
  sampleWaterMask,
  sampleBiome,
  getPondsNear,
} from "../world/worldGen.js";
import { applyImpressionistShading } from "./painterlyShaders.js";

function mergeColoredGeoms(parts) {
  let totalVerts = 0;
  let totalIdx = 0;
  for (const g of parts) {
    totalVerts += g.attributes.position.count;
    totalIdx += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(totalVerts * 3);
  const nrm = new Float32Array(totalVerts * 3);
  const col = new Float32Array(totalVerts * 3);
  const idx = new Uint32Array(totalIdx);

  let vOff = 0;
  let iOff = 0;
  for (const g of parts) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const c = g.attributes.color;
    pos.set(p.array, vOff * 3);
    if (n) nrm.set(n.array, vOff * 3);
    if (c) col.set(c.array, vOff * 3);
    else col.fill(1, vOff * 3, (vOff + p.count) * 3);

    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[iOff + k] = gi[k] + vOff;
      iOff += gi.length;
    } else {
      for (let k = 0; k < p.count; k++) idx[iOff + k] = vOff + k;
      iOff += p.count;
    }
    vOff += p.count;
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(nrm, 3));
  merged.setAttribute("color", new THREE.BufferAttribute(col, 3));
  merged.setIndex(new THREE.BufferAttribute(idx, 1));
  return merged;
}

function paintVertexColor(geo, hex) {
  const c = new THREE.Color(hex);
  const count = geo.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(arr, 3));
  return geo;
}

function createButterflyGeometry() {
  // Left & right sculpted forewing + hindwing + slender dark body
  const shape = new THREE.Shape();
  shape.moveTo(0.008, 0.02);
  shape.bezierCurveTo(0.055, 0.095, 0.115, 0.085, 0.105, 0.025);
  shape.bezierCurveTo(0.095, -0.008, 0.045, -0.005, 0.028, -0.012);
  shape.bezierCurveTo(0.072, -0.025, 0.075, -0.082, 0.025, -0.078);
  shape.bezierCurveTo(0.01, -0.072, 0.008, -0.03, 0.008, -0.01);
  shape.closePath();

  const rightWing = new THREE.ShapeGeometry(shape, 5);
  rightWing.rotateX(-Math.PI / 2);
  paintVertexColor(rightWing, "#ffffff");

  const leftWing = rightWing.clone();
  leftWing.scale(-1, 1, 1);
  // Flip triangle winding for mirrored left wing
  const lIdx = leftWing.index.array;
  for (let i = 0; i < lIdx.length; i += 3) {
    const tmp = lIdx[i + 1];
    lIdx[i + 1] = lIdx[i + 2];
    lIdx[i + 2] = tmp;
  }
  leftWing.computeVertexNormals();

  const body = new THREE.CylinderGeometry(0.005, 0.004, 0.075, 5);
  body.rotateX(Math.PI / 2);
  paintVertexColor(body, "#2e2824");

  return mergeColoredGeoms([rightWing, leftWing, body]);
}

function createBirdGeometry() {
  // Graceful swept swallow/countryside bird silhouette
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0.015, 0.06);
  wingShape.bezierCurveTo(0.14, 0.11, 0.30, 0.06, 0.44, -0.06);
  wingShape.bezierCurveTo(0.28, -0.05, 0.14, -0.03, 0.015, -0.06);
  wingShape.closePath();

  const rightWing = new THREE.ShapeGeometry(wingShape, 4);
  rightWing.rotateX(-Math.PI / 2);
  paintVertexColor(rightWing, "#495361");

  const leftWing = rightWing.clone();
  leftWing.scale(-1, 1, 1);
  const lIdx = leftWing.index.array;
  for (let i = 0; i < lIdx.length; i += 3) {
    const tmp = lIdx[i + 1];
    lIdx[i + 1] = lIdx[i + 2];
    lIdx[i + 2] = tmp;
  }
  leftWing.computeVertexNormals();

  const body = new THREE.ConeGeometry(0.036, 0.24, 6);
  body.rotateX(Math.PI / 2);
  paintVertexColor(body, "#3b434f");

  const tail = new THREE.ConeGeometry(0.048, 0.11, 3);
  tail.rotateX(-Math.PI / 2);
  tail.scale(1.2, 0.25, 1.0);
  tail.translate(0, 0, -0.14);
  paintVertexColor(tail, "#2f3540");

  return mergeColoredGeoms([rightWing, leftWing, body, tail]);
}

function createDragonflyGeometry() {
  const parts = [];
  for (const [zOff, len, w] of [
    [0.014, 0.088, 0.017],
    [-0.012, 0.076, 0.015],
  ]) {
    const rw = new THREE.PlaneGeometry(len, w);
    rw.rotateX(-Math.PI / 2);
    rw.translate(len * 0.5 + 0.004, 0.004, zOff);
    paintVertexColor(rw, "#e6f5fa");
    parts.push(rw);

    const lw = new THREE.PlaneGeometry(len, w);
    lw.rotateX(-Math.PI / 2);
    lw.translate(-len * 0.5 - 0.004, 0.004, zOff);
    paintVertexColor(lw, "#e6f5fa");
    parts.push(lw);
  }
  const thorax = new THREE.SphereGeometry(0.011, 6, 5);
  thorax.scale(0.85, 0.85, 1.4);
  paintVertexColor(thorax, "#329688");
  parts.push(thorax);

  const abdomen = new THREE.CylinderGeometry(0.005, 0.003, 0.11, 5);
  abdomen.rotateX(Math.PI / 2);
  abdomen.translate(0, 0, -0.06);
  paintVertexColor(abdomen, "#4eb8c9");
  parts.push(abdomen);

  return mergeColoredGeoms(parts);
}

function createDuckGeometry() {
  // Sculpted painterly swimming duck (tinted white or mallard via instanceColor)
  const parts = [];

  const body = new THREE.SphereGeometry(0.18, 10, 8);
  body.scale(0.86, 0.68, 1.38);
  body.translate(0, 0.06, -0.02);
  paintVertexColor(body, "#f7f3ea");
  parts.push(body);

  const tail = new THREE.ConeGeometry(0.075, 0.16, 6);
  tail.rotateX(-1.12);
  tail.translate(0, 0.12, -0.25);
  paintVertexColor(tail, "#d8cfc2");
  parts.push(tail);

  const breast = new THREE.SphereGeometry(0.11, 8, 6);
  breast.scale(0.88, 0.92, 0.92);
  breast.translate(0, 0.11, 0.14);
  paintVertexColor(breast, "#ebe2d4");
  parts.push(breast);

  const neck = new THREE.CylinderGeometry(0.048, 0.068, 0.16, 8);
  neck.rotateX(0.24);
  neck.translate(0, 0.21, 0.17);
  paintVertexColor(neck, "#eef2ea");
  parts.push(neck);

  const head = new THREE.SphereGeometry(0.068, 8, 7);
  head.scale(0.92, 0.94, 1.08);
  head.translate(0, 0.29, 0.21);
  paintVertexColor(head, "#eef2ea");
  parts.push(head);

  const bill = new THREE.ConeGeometry(0.032, 0.095, 6);
  bill.rotateX(Math.PI * 0.52);
  bill.scale(1.15, 0.52, 1.0);
  bill.translate(0, 0.275, 0.295);
  paintVertexColor(bill, "#e68e2e");
  parts.push(bill);

  return mergeColoredGeoms(parts);
}

function createLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.055);
  shape.bezierCurveTo(0.045, -0.02, 0.052, 0.025, 0, 0.062);
  shape.bezierCurveTo(-0.052, 0.025, -0.045, -0.02, 0, -0.055);
  const geo = new THREE.ShapeGeometry(shape, 3);
  geo.rotateX(-Math.PI * 0.5);
  // Gentle natural leaf cup
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, (x * x * 4.5) - (z * z * 1.8));
  }
  geo.computeVertexNormals();
  return geo;
}

function attachFlapPhase(geo, count) {
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    phases[i] = Math.random() * Math.PI * 2;
  }
  geo.setAttribute("aFlapPhase", new THREE.InstancedBufferAttribute(phases, 1));
  return geo;
}

/**
 * Living Impressionist Countryside Wildlife & Seasonal Details:
 * - Meadow butterflies fluttering from blossom to blossom
 * - Swallows / countryside birds soaring above rolling hills
 * - Swimming & dabbling Monet ducks on rivers & Giverny ponds (leaving real water wakes!)
 * - Iridescent dragonflies skimming over water lilies & reeds
 * - Falling & swirling tree leaves drifting on gusts
 */
export function createCountrysideWildlifeSystem(shared, softwareGl = false) {
  const group = new THREE.Group();
  group.name = "ImpressionistCountrysideWildlife";
  const disposables = [];
  const _dummy = new THREE.Object3D();
  const _sample = { vx: 0, vy: 0, vz: 0, speed: 0, gustFactor: 0 };
  const _biome = {};

  // -------------------------------------------------------------------------
  // 1. Meadow Butterflies
  // -------------------------------------------------------------------------
  const butterflyCount = softwareGl ? 24 : 44;
  const butterflyGeo = attachFlapPhase(createButterflyGeometry(), butterflyCount);
  const butterflyMat = applyImpressionistShading(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      side: THREE.DoubleSide,
    }),
    shared,
    {
      cacheKey: "monet_butterfly_v1",
      wingFlap: true,
      flapSpeed: 16.5,
      flapAmp: 0.92,
      shadowChroma: 0.35,
      rimLight: 0.25,
    }
  );
  disposables.push(butterflyGeo, butterflyMat);

  const butterflyMesh = new THREE.InstancedMesh(butterflyGeo, butterflyMat, butterflyCount);
  butterflyMesh.frustumCulled = false;
  group.add(butterflyMesh);

  const butterflyColors = [
    new THREE.Color("#fbf6df"), // cabbage white
    new THREE.Color("#f7df5a"), // brimstone yellow
    new THREE.Color("#88b6f2"), // Adonis sky-blue
    new THREE.Color("#ef8d5b"), // painted lady coral
    new THREE.Color("#f4c454"), // swallowtail gold
  ];
  const butterflies = [];
  for (let i = 0; i < butterflyCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const r = 2.0 + Math.random() * 22.0;
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r;
    const y = Math.max(baseTerrainHeightAt(x, z), WATER_LEVEL) + 0.5 + Math.random() * 1.1;
    butterflies.push({
      x,
      y,
      z,
      yaw: Math.random() * Math.PI * 2,
      turnRate: (Math.random() - 0.5) * 1.6,
      speed: 1.05 + Math.random() * 0.75,
      hoverHeight: 0.42 + Math.random() * 1.05,
      phase: Math.random() * Math.PI * 2,
      scale: 0.8 + Math.random() * 0.55,
    });
    butterflyMesh.setColorAt(i, butterflyColors[Math.floor(Math.random() * butterflyColors.length)]);
  }
  if (butterflyMesh.instanceColor) butterflyMesh.instanceColor.needsUpdate = true;

  // -------------------------------------------------------------------------
  // 2. Soaring Countryside Birds
  // -------------------------------------------------------------------------
  const birdCount = softwareGl ? 12 : 22;
  const birdGeo = attachFlapPhase(createBirdGeometry(), birdCount);
  const birdMat = applyImpressionistShading(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      side: THREE.DoubleSide,
    }),
    shared,
    {
      cacheKey: "monet_bird_v1",
      wingFlap: true,
      flapSpeed: 8.6,
      flapAmp: 0.54,
      shadowChroma: 0.45,
      rimLight: 0.22,
    }
  );
  disposables.push(birdGeo, birdMat);

  const birdMesh = new THREE.InstancedMesh(birdGeo, birdMat, birdCount);
  birdMesh.frustumCulled = false;
  birdMesh.castShadow = false;
  group.add(birdMesh);

  const birdTints = [
    new THREE.Color("#e8eef4"), // pale dove-gull
    new THREE.Color("#b4c0cc"), // slate swallow
    new THREE.Color("#d2c6b4"), // warm lark
    new THREE.Color("#9ba8b8"), // blue-grey heron/swift
  ];
  const birds = [];
  for (let i = 0; i < birdCount; i++) {
    const flockCenterAng = ((i % 4) / 4) * Math.PI * 2;
    const flockDist = 22 + (i % 4) * 14;
    const cx = Math.cos(flockCenterAng) * flockDist;
    const cz = Math.sin(flockCenterAng) * flockDist;
    birds.push({
      centerOffsetX: cx,
      centerOffsetZ: cz,
      orbitR: 12 + Math.random() * 24,
      orbitSpeed: (0.14 + Math.random() * 0.14) * (i % 2 === 0 ? 1 : -1),
      angle: Math.random() * Math.PI * 2,
      altitude: 16 + Math.random() * 22,
      phase: Math.random() * Math.PI * 2,
      scale: 0.85 + Math.random() * 0.65,
    });
    birdMesh.setColorAt(i, birdTints[Math.floor(Math.random() * birdTints.length)]);
  }
  if (birdMesh.instanceColor) birdMesh.instanceColor.needsUpdate = true;

  // -------------------------------------------------------------------------
  // 3. Swimming & Dabbling Ducks (Rivers & Giverny Ponds)
  // -------------------------------------------------------------------------
  const duckCount = softwareGl ? 8 : 14;
  const duckGeo = createDuckGeometry();
  const duckMat = applyImpressionistShading(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
    }),
    shared,
    {
      cacheKey: "monet_duck_v1",
      shadowChroma: 0.45,
      rimLight: 0.25,
    }
  );
  disposables.push(duckGeo, duckMat);

  const duckMesh = new THREE.InstancedMesh(duckGeo, duckMat, duckCount);
  duckMesh.frustumCulled = false;
  duckMesh.castShadow = true;
  duckMesh.receiveShadow = true;
  group.add(duckMesh);

  const duckTints = [
    new THREE.Color("#fffcf4"), // snowy Giverny white duck
    new THREE.Color("#f0eadc"), // cream-ivory duck
    new THREE.Color("#8ca88c"), // muted mallard sage-plumage
    new THREE.Color("#bfa78a"), // warm russet hen duck
  ];

  const findWaterSpotNear = (cx, cz, minR = 4, maxR = 62) => {
    // Prefer visible nearby Giverny ponds first on initial spawn, otherwise any river/pond water
    const ponds = getPondsNear(cx, cz, maxR);
    if (ponds.length > 0 && Math.random() < 0.45) {
      const pond = ponds[Math.floor(Math.random() * ponds.length)];
      for (let t = 0; t < 10; t++) {
        const a = Math.random() * Math.PI * 2;
        const rx = pond.rx * (0.2 + Math.random() * 0.55);
        const rz = pond.rz * (0.2 + Math.random() * 0.55);
        const wx = pond.x + Math.cos(a) * rx * pond.cosA - Math.sin(a) * rz * pond.sinA;
        const wz = pond.z + Math.cos(a) * rx * pond.sinA + Math.sin(a) * rz * pond.cosA;
        if (sampleWaterMask(wx, wz) > 0.32 && WATER_LEVEL - baseTerrainHeightAt(wx, wz) > 0.24) {
          return { x: wx, z: wz };
        }
      }
    }
    for (let t = 0; t < 48; t++) {
      const a = Math.random() * Math.PI * 2;
      const r = minR + Math.random() * (maxR - minR);
      const wx = cx + Math.cos(a) * r;
      const wz = cz + Math.sin(a) * r;
      if (sampleWaterMask(wx, wz) > 0.32 && WATER_LEVEL - baseTerrainHeightAt(wx, wz) > 0.26) {
        return { x: wx, z: wz };
      }
    }
    return null;
  };

  const ducks = [];
  for (let i = 0; i < duckCount; i++) {
    const spot = findWaterSpotNear(0, 0, 12, 65) || { x: 35, z: -10 };
    ducks.push({
      x: spot.x,
      z: spot.z,
      yaw: Math.random() * Math.PI * 2,
      turnRate: (Math.random() - 0.5) * 0.45,
      speed: 0.42 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      dabbleTimer: 2 + Math.random() * 6,
      wakeTimer: Math.random() * 1.2,
      scale: 0.88 + Math.random() * 0.26,
      active: true,
    });
    duckMesh.setColorAt(i, duckTints[Math.floor(Math.random() * duckTints.length)]);
  }
  if (duckMesh.instanceColor) duckMesh.instanceColor.needsUpdate = true;

  // -------------------------------------------------------------------------
  // 4. Iridescent Pond & River Dragonflies
  // -------------------------------------------------------------------------
  const dragonflyCount = softwareGl ? 8 : 14;
  const dragonflyGeo = attachFlapPhase(createDragonflyGeometry(), dragonflyCount);
  const dragonflyMat = applyImpressionistShading(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.35,
      metalness: 0.25,
      side: THREE.DoubleSide,
    }),
    shared,
    {
      cacheKey: "monet_dragonfly_v1",
      wingFlap: true,
      flapSpeed: 28.0,
      flapAmp: 0.45,
      shadowChroma: 0.28,
      rimLight: 0.32,
    }
  );
  disposables.push(dragonflyGeo, dragonflyMat);

  const dragonflyMesh = new THREE.InstancedMesh(dragonflyGeo, dragonflyMat, dragonflyCount);
  dragonflyMesh.frustumCulled = false;
  group.add(dragonflyMesh);

  const dfTints = [
    new THREE.Color("#88e4f2"),
    new THREE.Color("#86eab0"),
    new THREE.Color("#9bc2ff"),
  ];
  const dragonflies = [];
  for (let i = 0; i < dragonflyCount; i++) {
    const spot = findWaterSpotNear(0, 0, 10, 58) || { x: -38, z: 22 };
    dragonflies.push({
      homeX: spot.x,
      homeZ: spot.z,
      x: spot.x,
      y: WATER_LEVEL + 0.38,
      z: spot.z,
      yaw: Math.random() * Math.PI * 2,
      phase: Math.random() * Math.PI * 2,
      scale: 0.9 + Math.random() * 0.45,
    });
    dragonflyMesh.setColorAt(i, dfTints[Math.floor(Math.random() * dfTints.length)]);
  }
  if (dragonflyMesh.instanceColor) dragonflyMesh.instanceColor.needsUpdate = true;

  // -------------------------------------------------------------------------
  // 5. Falling & Swirling Tree Leaves
  // -------------------------------------------------------------------------
  const leafCount = softwareGl ? 65 : 135;
  const leafGeo = createLeafGeometry();
  const leafMat = applyImpressionistShading(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.84,
      side: THREE.DoubleSide,
    }),
    shared,
    {
      cacheKey: "monet_falling_leaf_v1",
      shadowChroma: 0.48,
      rimLight: 0.22,
    }
  );
  disposables.push(leafGeo, leafMat);

  const leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
  leafMesh.frustumCulled = false;
  group.add(leafMesh);

  const leafPalette = [
    new THREE.Color("#8db854"), // sunlit summer leaf green
    new THREE.Color("#bdd05c"), // chartreuse willow leaf
    new THREE.Color("#e8bd4c"), // warm Monet golden leaf
    new THREE.Color("#d98544"), // early autumn russet
    new THREE.Color("#6fa04e"), // deep oak foliage green
  ];
  const leaves = [];
  for (let i = 0; i < leafCount; i++) {
    const x = (Math.random() - 0.5) * 28;
    const z = (Math.random() - 0.5) * 28;
    const gY = Math.max(baseTerrainHeightAt(x, z), WATER_LEVEL);
    leaves.push({
      x,
      y: gY + 1.0 + Math.random() * 6.0,
      z,
      vx: 0,
      vy: -(0.35 + Math.random() * 0.45),
      vz: 0,
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
      phase: Math.random() * Math.PI * 2,
      scale: 0.72 + Math.random() * 0.75,
    });
    leafMesh.setColorAt(i, leafPalette[Math.floor(Math.random() * leafPalette.length)]);
  }
  if (leafMesh.instanceColor) leafMesh.instanceColor.needsUpdate = true;

  const update = (dt, wind, weather, playerPos, onWaterWake = null) => {
    const clampedDt = Math.min(dt, 0.05);
    const t = wind.elapsedTime;
    const cx = playerPos.x;
    const cz = playerPos.z;
    const activeDay = Math.max(0.05, 1.0 - weather.nightFactor * 0.92) * Math.max(0.1, 1.0 - weather.rainIntensity * 1.25);

    // 1. Update Butterflies
    for (let i = 0; i < butterflyCount; i++) {
      const b = butterflies[i];
      if (activeDay <= 0.12) {
        _dummy.position.set(0, -999, 0);
        _dummy.scale.setScalar(0.001);
        _dummy.updateMatrix();
        butterflyMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }

      b.turnRate += (Math.sin(t * 1.9 + b.phase * 3.1) * 1.4 - b.turnRate) * clampedDt * 1.8;
      b.yaw += b.turnRate * clampedDt;

      // Gently steer back toward Camille's meadow bubble & away from water
      const dxC = b.x - cx;
      const dzC = b.z - cz;
      const distC = Math.hypot(dxC, dzC);
      if (distC > 25) {
        b.yaw = Math.atan2(cx - b.x, cz - b.z) + (Math.random() - 0.5) * 0.8;
      }
      if (distC > 34) {
        const a = Math.random() * Math.PI * 2;
        const r = 4 + Math.random() * 18;
        b.x = cx + Math.cos(a) * r;
        b.z = cz + Math.sin(a) * r;
      }

      wind.sampleWind(b.x, b.y, b.z, _sample);
      b.x += (Math.sin(b.yaw) * b.speed + _sample.vx * 0.045) * clampedDt;
      b.z += (Math.cos(b.yaw) * b.speed + _sample.vz * 0.045) * clampedDt;

      const ty = baseTerrainHeightAt(b.x, b.z);
      if (ty < WATER_LEVEL + 0.12 && sampleWaterMask(b.x, b.z) > 0.15) {
        // Turn gently back toward dry meadow if drifting over water
        b.yaw += Math.PI * 0.65 * clampedDt * 2.5;
      }
      const targetY = Math.max(ty, WATER_LEVEL + 0.15) + b.hoverHeight + Math.sin(t * 3.4 + b.phase) * 0.24;
      b.y = THREE.MathUtils.damp(b.y, targetY, 4.2, clampedDt);

      _dummy.position.set(b.x, b.y, b.z);
      _dummy.rotation.set(Math.sin(t * 4.2 + b.phase) * 0.18, b.yaw, Math.sin(t * 2.8 + b.phase) * 0.22);
      _dummy.scale.setScalar(b.scale * activeDay);
      _dummy.updateMatrix();
      butterflyMesh.setMatrixAt(i, _dummy.matrix);
    }
    butterflyMesh.instanceMatrix.needsUpdate = true;

    // 2. Update Soaring Countryside Birds
    const birdVis = Math.max(0.25, 1.0 - weather.rainIntensity * 0.75);
    for (let i = 0; i < birdCount; i++) {
      const bd = birds[i];
      bd.angle += bd.orbitSpeed * clampedDt;
      const bx = cx + bd.centerOffsetX + Math.cos(bd.angle) * bd.orbitR;
      const bz = cz + bd.centerOffsetZ + Math.sin(bd.angle) * bd.orbitR;
      const groundHere = Math.max(baseTerrainHeightAt(bx, bz), WATER_LEVEL);
      const by = groundHere + bd.altitude + Math.sin(t * 0.8 + bd.phase) * 1.8;

      const vx = -Math.sin(bd.angle) * bd.orbitSpeed * bd.orbitR;
      const vz = Math.cos(bd.angle) * bd.orbitSpeed * bd.orbitR;
      const yaw = Math.atan2(vx, vz);
      const bank = bd.orbitSpeed > 0 ? -0.24 : 0.24;

      _dummy.position.set(bx, by, bz);
      _dummy.rotation.set(Math.cos(t * 0.8 + bd.phase) * 0.08, yaw, bank);
      _dummy.scale.setScalar(bd.scale * birdVis);
      _dummy.updateMatrix();
      birdMesh.setMatrixAt(i, _dummy.matrix);
    }
    birdMesh.instanceMatrix.needsUpdate = true;

    // 3. Update Swimming Ducks on Rivers & Giverny Ponds
    for (let i = 0; i < duckCount; i++) {
      const d = ducks[i];
      const distPlayer = Math.hypot(d.x - cx, d.z - cz);
      if (!d.active || distPlayer > 78) {
        const spot = findWaterSpotNear(cx, cz, 8, 60);
        if (spot) {
          d.x = spot.x;
          d.z = spot.z;
          d.active = true;
        } else {
          d.active = false;
        }
      }

      if (!d.active) {
        _dummy.position.set(0, -999, 0);
        _dummy.scale.setScalar(0.001);
        _dummy.updateMatrix();
        duckMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }

      d.dabbleTimer -= clampedDt;
      const isDabbling = d.dabbleTimer < 0;
      if (d.dabbleTimer < -1.1) {
        d.dabbleTimer = 3.5 + Math.random() * 6.5;
      }

      const moveSpd = isDabbling ? d.speed * 0.25 : d.speed;
      d.turnRate += (Math.sin(t * 0.45 + d.phase) * 0.35 - d.turnRate) * clampedDt;
      d.yaw += d.turnRate * clampedDt;

      const nx = d.x + Math.sin(d.yaw) * moveSpd * clampedDt;
      const nz = d.z + Math.cos(d.yaw) * moveSpd * clampedDt;
      const nextDepth = WATER_LEVEL - baseTerrainHeightAt(nx, nz);
      if (nextDepth > 0.24 && sampleWaterMask(nx, nz) > 0.28) {
        d.x = nx;
        d.z = nz;
      } else {
        // Steer smoothly back toward deeper water
        d.yaw += (1.8 + Math.random() * 0.6) * clampedDt * 2.2;
      }

      d.wakeTimer -= clampedDt;
      if (d.wakeTimer <= 0 && distPlayer < 45) {
        onWaterWake?.(d.x, d.z, 0.22);
        d.wakeTimer = 0.85 + Math.random() * 0.6;
      }

      const bobY = WATER_LEVEL - 0.015 + Math.sin(t * 2.6 + d.phase) * 0.014;
      const dabblePitch = isDabbling ? Math.sin((( -d.dabbleTimer) / 1.1) * Math.PI) * 0.48 : 0;
      _dummy.position.set(d.x, bobY, d.z);
      _dummy.rotation.set(dabblePitch, d.yaw, Math.sin(t * 1.9 + d.phase) * 0.04);
      _dummy.scale.setScalar(d.scale);
      _dummy.updateMatrix();
      duckMesh.setMatrixAt(i, _dummy.matrix);
    }
    duckMesh.instanceMatrix.needsUpdate = true;

    // 4. Update Iridescent Dragonflies skimming over water
    for (let i = 0; i < dragonflyCount; i++) {
      const df = dragonflies[i];
      if (activeDay <= 0.12) {
        _dummy.position.set(0, -999, 0);
        _dummy.scale.setScalar(0.001);
        _dummy.updateMatrix();
        dragonflyMesh.setMatrixAt(i, _dummy.matrix);
        continue;
      }
      if (Math.hypot(df.homeX - cx, df.homeZ - cz) > 72) {
        const spot = findWaterSpotNear(cx, cz, 8, 56);
        if (spot) {
          df.homeX = spot.x;
          df.homeZ = spot.z;
          df.x = spot.x;
          df.z = spot.z;
        }
      }
      // Dart-and-hover Lissajous figure-eight over pond & river surface
      const orbitT = t * 0.85 + df.phase;
      const tx = df.homeX + Math.sin(orbitT * 1.3) * 2.6 + Math.cos(orbitT * 2.7) * 0.8;
      const tz = df.homeZ + Math.cos(orbitT * 1.1) * 2.3 + Math.sin(orbitT * 2.3) * 0.7;
      const ty = WATER_LEVEL + 0.34 + Math.sin(t * 3.1 + df.phase) * 0.18;

      const vx = tx - df.x;
      const vz = tz - df.z;
      if (vx * vx + vz * vz > 1e-5) {
        df.yaw = Math.atan2(vx, vz);
      }
      df.x = tx;
      df.y = ty;
      df.z = tz;

      _dummy.position.set(df.x, df.y, df.z);
      _dummy.rotation.set(0.08, df.yaw, Math.sin(t * 6.5 + df.phase) * 0.14);
      _dummy.scale.setScalar(df.scale * activeDay);
      _dummy.updateMatrix();
      dragonflyMesh.setMatrixAt(i, _dummy.matrix);
    }
    dragonflyMesh.instanceMatrix.needsUpdate = true;

    // 5. Update Falling & Swirling Tree Leaves
    const leafActivity = THREE.MathUtils.clamp(0.45 + wind.currentSpeed / 14.0 + wind.gustIntensity * 0.65, 0.45, 1.85);
    for (let i = 0; i < leafCount; i++) {
      const lf = leaves[i];
      wind.sampleWind(lf.x, lf.y, lf.z, _sample);

      const flutterX = Math.sin(t * 2.4 + lf.phase) * 0.42;
      const flutterZ = Math.cos(t * 2.1 + lf.phase * 1.3) * 0.42;
      lf.vx = THREE.MathUtils.damp(lf.vx, _sample.vx * 0.24 + flutterX, 3.2, clampedDt);
      lf.vz = THREE.MathUtils.damp(lf.vz, _sample.vz * 0.24 + flutterZ, 3.2, clampedDt);
      lf.vy = THREE.MathUtils.damp(
        lf.vy,
        -(0.48 + (i % 5) * 0.08) + Math.sin(t * 3.2 + lf.phase) * 0.18 + _sample.vy * 0.2,
        3.5,
        clampedDt
      );

      lf.x += lf.vx * clampedDt;
      lf.y += lf.vy * clampedDt;
      lf.z += lf.vz * clampedDt;
      lf.rx += (1.4 + _sample.speed * 0.12) * clampedDt;
      lf.ry += (1.9 + Math.sin(t + lf.phase)) * clampedDt;
      lf.rz += 1.1 * clampedDt;

      const gY = Math.max(baseTerrainHeightAt(lf.x, lf.z), WATER_LEVEL);
      if (
        lf.y < gY + 0.04 ||
        Math.abs(lf.x - cx) > 17 ||
        Math.abs(lf.z - cz) > 17
      ) {
        // Respawn gently up in the breeze around nearby trees / meadows
        const ang = Math.random() * Math.PI * 2;
        const dist = 2.5 + Math.random() * 14.0;
        lf.x = cx + Math.cos(ang) * dist;
        lf.z = cz + Math.sin(ang) * dist;
        sampleBiome(lf.x, lf.z, _biome);
        const startH = _biome.forest > 0.25 || _biome.bank > 0.25 ? 3.5 + Math.random() * 4.5 : 2.5 + Math.random() * 3.5;
        lf.y = Math.max(baseTerrainHeightAt(lf.x, lf.z), WATER_LEVEL) + startH;
        lf.vx = _sample.vx * 0.18;
        lf.vz = _sample.vz * 0.18;
        lf.vy = -(0.4 + Math.random() * 0.35);
      }

      _dummy.position.set(lf.x, lf.y, lf.z);
      _dummy.rotation.set(lf.rx, lf.ry, lf.rz);
      _dummy.scale.setScalar(lf.scale * Math.min(1.25, 0.75 + leafActivity * 0.25));
      _dummy.updateMatrix();
      leafMesh.setMatrixAt(i, _dummy.matrix);
    }
    leafMesh.instanceMatrix.needsUpdate = true;
  };

  const dispose = () => {
    butterflyMesh.dispose();
    birdMesh.dispose();
    duckMesh.dispose();
    dragonflyMesh.dispose();
    leafMesh.dispose();
    disposables.forEach((d) => d.dispose());
  };

  return {
    group,
    update,
    dispose,
  };
}
