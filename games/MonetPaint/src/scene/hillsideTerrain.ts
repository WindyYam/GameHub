import * as THREE from 'three';
import { createCountryside } from './countryside';
import { PainterlyTextureSet } from './painterlyTextures';
import {
  applyImpressionistShading,
  createPainterlyFoliageMaterial,
  SharedPainterlyUniforms,
} from './painterlyShaders';

export const jeanPosition = { x: -0.66, z: -1.46 };

export function groundHeightAt(x: number, z: number): number {
  // Primary crest peaks around z ≈ 0.05
  const crest = Math.exp(-Math.pow((z - 0.05) * 0.22, 2)) * 1.22;
  // Gentle slope descending toward the low-angle viewer (+z) and behind the hill (-z)
  const frontSlope = -Math.max(0, z - 0.35) * 0.21;
  const backSlope = -Math.max(0, -z - 0.45) * 0.25;

  // Natural rolling meadow swell
  const roll =
    Math.sin(x * 0.14 + 0.5) * 0.24 +
    Math.cos(x * 0.08 - z * 0.1) * 0.28 +
    Math.sin(x * 0.36 + z * 0.31) * 0.06;

  const dist = Math.hypot(x, z);
  const near = crest + frontSlope + backSlope + roll * 0.42 - 0.68;
  if (dist < 6) return near;
  const ridges = Math.sin(x * 0.18 + z * 0.12) * 0.91 + Math.cos(z * 0.26 - x * 0.09) * 0.64
    + Math.sin(x * 0.07 - z * 0.09) * 1.12 + roll;
  const knolls = Math.sin(dist * 0.43 + Math.cos(z * 0.35)) * 0.41
    + Math.sin(x * 0.45 - z * 0.36) * 0.22;
  const horizon = THREE.MathUtils.smoothstep(dist, 37, 58) * (3.4 + 1.65 * Math.sin(x * 0.13 + z * 0.17));
  return THREE.MathUtils.lerp(near, ridges + knolls + horizon - 1.42, THREE.MathUtils.smoothstep(dist, 6, 22));
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Builds a gracefully arched 2-card crossed fan geometry for alpha-tested oil-brush foliage.
 * Each card is curved vertically so grass tufts bend in smooth arcs
 * instead of stiff flat billboards.
 */
function createCurvedFoliageClusterGeometry(
  width: number, height: number, curveBack: number, crossed = true, segY = 4
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const angles = crossed ? [0, Math.PI * 0.52] : [0];
  let vOffset = 0;

  for (const ang of angles) {
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    for (let s = 0; s <= segY; s++) {
      const v = s / segY;
      const y = v * height;
      const bow = v * v * curveBack;
      const halfW = width * 0.5;

      // Left edge vertex
      positions.push(-cosA * halfW - sinA * bow, y, -sinA * halfW + cosA * bow);
      normals.push(0, 0.92, 0.38);
      uvs.push(0, v);

      // Right edge vertex
      positions.push(cosA * halfW - sinA * bow, y, sinA * halfW + cosA * bow);
      normals.push(0, 0.92, 0.38);
      uvs.push(1, v);

      if (s < segY) {
        const r0 = vOffset + s * 2;
        const r1 = r0 + 2;
        indices.push(r0, r0 + 1, r1, r0 + 1, r1 + 1, r1);
      }
    }
    vOffset += (segY + 1) * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export interface HillsideMeadowBundle {
  group: THREE.Group;
  terrainMesh: THREE.Mesh;
  grassMesh: THREE.InstancedMesh;
  flowerMesh: THREE.InstancedMesh;
  dispose: () => void;
}

export function buildHillsideMeadow(
  textures: PainterlyTextureSet,
  shared: SharedPainterlyUniforms,
  softwareGl: boolean
): HillsideMeadowBundle {
  const group = new THREE.Group();
  group.name = 'ArgenteuilHillside';
  const countryside = createCountryside(textures.meadowAlbedo, shared.uSunDirection.value, groundHeightAt, seededRand(1875));
  group.add(countryside.villages);

  // Concentrate samples at the crest and stretch the outer grid beyond the fog.
  const segments = softwareGl ? 190 : 300;
  const terrainGeo = new THREE.PlaneGeometry(2, 2, segments, segments);
  terrainGeo.rotateX(-Math.PI / 2);
  const expand = (t: number) => t * (21 + 83 * t * t);

  const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(posAttr.count * 3);
  const tmpCol = new THREE.Color();

  const wheat = new THREE.Color('#ecd27c');
  const midMeadow = new THREE.Color('#91ad56');
  const shadowViridian = new THREE.Color('#285951');
  const distantSage = new THREE.Color('#608589');

  for (let i = 0; i < posAttr.count; i++) {
    const x = expand(posAttr.getX(i));
    const z = expand(posAttr.getZ(i));
    const y = groundHeightAt(x, z);
    posAttr.setXYZ(i, x, y, z);
    terrainGeo.attributes.uv.setXY(i, 0.5 + x / countryside.mapSpan, 0.5 - z / countryside.mapSpan);

    const dist = Math.hypot(x, z);
    const field = Math.sin(z * 0.63 + x * 0.38 + Math.sin(x * 0.25)) + 0.55 * Math.sin(x * 0.81 - z * 0.4);
    tmpCol.copy(midMeadow).lerp(wheat, THREE.MathUtils.smoothstep(field, 0.28, 0.82));
    tmpCol.lerp(shadowViridian, 1 - THREE.MathUtils.smoothstep(field, -1.26, -0.65));
    tmpCol.lerp(distantSage, THREE.MathUtils.smoothstep(dist, 20, 56) * 0.82);

    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }

  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = applyImpressionistShading(
    new THREE.MeshStandardMaterial({
      map: countryside.map,
      bumpMap: textures.impastoBump,
      bumpScale: 0.06,
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.0,
    }),
    shared,
    {
      cacheKey: 'hillside_terrain_v2',
      shadowChroma: 0.62,
      rimLight: 0.08,
    }
  );

  const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
  terrainMesh.receiveShadow = true;
  group.add(terrainMesh);

  // Irregular groups of poplars break up the receding field boundaries.
  const trees = new THREE.InstancedMesh(
    createCurvedFoliageClusterGeometry(1, 1, 0.04, true, 2),
    new THREE.MeshBasicMaterial({ map: textures.poplarAlbedo, side: THREE.DoubleSide, alphaTest: 0.32 }),
    780
  );
  const groveRand = seededRand(4024);
  const dummy = new THREE.Object3D();
  let treeCount = 0;
  for (let i = 0; i < trees.count; i++) {
    const row = Math.floor(i / 12);
    const angle = row * 2.4 + (i % 12) * 0.03 + groveRand() * 0.029;
    const distance = 15 + (row * 13) % 43 + groveRand() * (row % 2 ? 1.5 : 4);
    const x = Math.cos(angle) * distance;
    const z = Math.sin(angle) * distance;
    const tall = row % 3 === 0;
    const height = (tall ? 2.42 : 1.28) * (0.56 + groveRand() * 0.72);
    const width = (tall ? 0.88 : 1.66) * (0.62 + groveRand() * 0.68);
    dummy.position.set(x, groundHeightAt(x, z) - 0.11, z);
    dummy.scale.set(width, height, width);
    dummy.rotation.set(0, groveRand() * Math.PI, -groveRand() * 0.18);
    dummy.updateMatrix();
    tmpCol.setRGB(0.55 + groveRand() * 0.46, 0.68 + groveRand() * 0.3, 0.88);
    if (countryside.nearBuilding(x, z)) continue;
    trees.setMatrixAt(treeCount, dummy.matrix);
    trees.setColorAt(treeCount, tmpCol);
    treeCount++;
    countryside.castShadow(x, z, width * 0.56, height * 0.77);
  }
  trees.count = treeCount;
  group.add(trees);

  const rand = seededRand(187509);
  const grassCount = 9600;
  const grassGeo = createCurvedFoliageClusterGeometry(0.46, 0.38, 0.055, true, softwareGl ? 2 : 4);
  const grassMat = createPainterlyFoliageMaterial(shared, textures.grassBrushAtlas, false);
  const grassMesh = new THREE.InstancedMesh(grassGeo, grassMat, grassCount);
  grassMesh.frustumCulled = false;
  grassMesh.receiveShadow = true;

  // Palette tints multiplied gently over the already multi-colored grassBrushAtlas
  const grassTints = [
    new THREE.Color('#eef6e2'), // sunlit natural green
    new THREE.Color('#d8ecc8'), // rich emerald tint
    new THREE.Color('#f7f2ba'), // sunlit yellow-lime meadow
    new THREE.Color('#c8e2d6'), // cool Monet sage-teal
    new THREE.Color('#e8f0c0'), // warm chartreuse
    new THREE.Color('#b6d6c2'), // shadowed viridian
  ];

  for (let i = 0; i < grassCount; i++) {
    let x: number;
    let z: number;

    if (i < 6600) {
      // Ultra-dense prime Monet foreground & hillside crest carpet
      x = (rand() - 0.5) * 12.6;
      z = -6.4 + rand() * 13.2;
    } else if (i < 8800) {
      // Mid-ground slope & crest wrap for 360° orbit richness
      const ang = rand() * Math.PI * 2;
      const rad = 5.0 + rand() * 9.5;
      x = Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
    } else {
      // Distant meadow patches receding naturally into horizon
      const ang = rand() * Math.PI * 2;
      const rad = 12.5 + rand() * 13.0;
      x = Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
    }

    // Keep immediate hem footprint under Camille softly parted so her sweeping dress sits clearly on the crest
    const dCamille = Math.hypot(x - 0.58, z - 0.16);
    const camilleFactor = dCamille < 0.78 ? 0.52 + (dCamille / 0.78) * 0.48 : 1.0;

    // Make grass taller & lush right around Jean's legs/waist & across immediate foreground edge
    const nearJean = Math.hypot(x - jeanPosition.x, z - jeanPosition.z) < 0.8;
    const foregroundRise = 1 + 0.32 * THREE.MathUtils.smoothstep(Math.abs(z), 0.7, 3.2);
    const jeanNestle = nearJean ? 1.12 : 1.0;

    const distance = Math.hypot(x, z);
    const near = 1 - THREE.MathUtils.smoothstep(distance, 5, 16);
    const y = groundHeightAt(x, z) - 0.023 - (1 - near) * 0.06;
    const hScale = (0.62 + rand() * 0.76) * camilleFactor * foregroundRise * jeanNestle * (0.38 + near * 0.62);
    const wScale = 0.76 + rand() * 0.6;

    dummy.position.set(x, y, z);
    dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    dummy.scale.set(wScale, hScale, wScale);
    dummy.updateMatrix();
    grassMesh.setMatrixAt(i, dummy.matrix);

    grassMesh.setColorAt(i, grassTints[Math.floor(rand() * grassTints.length)]);
  }
  grassMesh.instanceMatrix.needsUpdate = true;
  if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;
  grassMesh.computeBoundingSphere();
  group.add(grassMesh);

  const flowerCount = 1620;
  const flowerGeo = createCurvedFoliageClusterGeometry(0.43, 0.54, 0.04, false, softwareGl ? 3 : 4);
  const flowerMat = createPainterlyFoliageMaterial(shared, textures.flowerSprayAtlas, true);
  const flowerMesh = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
  flowerMesh.frustumCulled = false;
  flowerMesh.receiveShadow = true;

  const colButtercupA = new THREE.Color('#f6df52');
  const colButtercupB = new THREE.Color('#e8c738');
  const colCreamDaisy = new THREE.Color('#fbf7e8');
  const colCornflower = new THREE.Color('#8da2ee');
  const colPoppyRed = new THREE.Color('#eb5438');

  for (let i = 0; i < flowerCount; i++) {
    let x: number;
    let z: number;

    if (i < 32) {
      x = 1.05 + rand() * 1.6;
      z = 1.3 + rand() * 1.5;
    } else if (i < 1260) {
      x = -5.1 + rand() * 10.2;
      z = -5.7 + rand() * 11.4;
    } else {
      // Outer hillside meadow drifts
      const ang = rand() * Math.PI * 2;
      const rad = 4.5 + rand() * 12.0;
      x = Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
    }

    const dCamille = Math.hypot(x - 0.58, z - 0.16);
    const scaleBias = dCamille < 0.72 ? 0.55 : 1.0;

    const y = groundHeightAt(x, z) - 0.03;
    const drift = Math.sin(x * 3.3 - z * 2.2) + Math.sin(z * 5 + x * 1.4);
    const distance = Math.hypot(x, z);
    const sc = (0.76 + rand() * 0.55 + drift * 0.16) * scaleBias *
      (1 - 0.65 * THREE.MathUtils.smoothstep(distance, 5, 14));

    dummy.position.set(x, y, z);
    dummy.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
    dummy.scale.set(sc, sc * (0.92 + rand() * 0.34), sc);
    dummy.updateMatrix();
    flowerMesh.setMatrixAt(i, dummy.matrix);

    const pick = rand();
    let fCol: THREE.Color;
    if (i < 19 || pick > 0.976) {
      fCol = colPoppyRed;
    } else if (pick < 0.58) {
      fCol = pick < 0.3 ? colButtercupA : colButtercupB;
    } else if (pick < 0.85) {
      fCol = colCreamDaisy;
    } else {
      fCol = colCornflower;
    }
    flowerMesh.setColorAt(i, fCol);
  }
  flowerMesh.instanceMatrix.needsUpdate = true;
  if (flowerMesh.instanceColor) flowerMesh.instanceColor.needsUpdate = true;
  flowerMesh.computeBoundingSphere();
  group.add(flowerMesh);

  // 4. Soft Grounding Contact Shadows under Camille and Jean
  const contactCanvas = document.createElement('canvas');
  contactCanvas.width = 128;
  contactCanvas.height = 128;
  const cctx = contactCanvas.getContext('2d')!;
  const grad = cctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(14, 42, 46, 0.58)');
  grad.addColorStop(0.55, 'rgba(20, 52, 54, 0.25)');
  grad.addColorStop(1, 'rgba(20, 52, 54, 0.0)');
  cctx.fillStyle = grad;
  cctx.fillRect(0, 0, 128, 128);
  const contactTex = new THREE.CanvasTexture(contactCanvas);

  const contactMat = new THREE.MeshBasicMaterial({
    map: contactTex,
    transparent: true,
    depthWrite: false,
  });

  const camilleShadowGeo = new THREE.PlaneGeometry(2.6, 2.3);
  camilleShadowGeo.rotateX(-Math.PI / 2);
  const camilleShadow = new THREE.Mesh(camilleShadowGeo, contactMat);
  camilleShadow.position.set(0.52, groundHeightAt(0.52, 0.20) + 0.025, 0.20);
  group.add(camilleShadow);

  const jeanShadowGeo = new THREE.PlaneGeometry(1.1, 1.1);
  jeanShadowGeo.rotateX(-Math.PI / 2);
  const jeanShadow = new THREE.Mesh(jeanShadowGeo, contactMat);
  jeanShadow.position.set(jeanPosition.x, groundHeightAt(jeanPosition.x, jeanPosition.z) + 0.025, jeanPosition.z);
  group.add(jeanShadow);

  return {
    group,
    terrainMesh,
    grassMesh,
    flowerMesh,
    dispose: () => {
      terrainGeo.dispose();
      terrainMat.dispose();
      countryside.map.dispose();
      countryside.villages.geometry.dispose();
      countryside.villages.material.dispose();
      trees.geometry.dispose();
      trees.material.dispose();
      trees.dispose();
      grassMesh.dispose();
      flowerMesh.dispose();
      grassGeo.dispose();
      grassMat.dispose();
      flowerGeo.dispose();
      flowerMat.dispose();
      camilleShadowGeo.dispose();
      jeanShadowGeo.dispose();
      contactMat.dispose();
      contactTex.dispose();
    },
  };
}
