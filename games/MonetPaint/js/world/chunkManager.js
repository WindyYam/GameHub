import * as THREE from "three";
import {
  CHUNK_SIZE,
  WATER_LEVEL,
  JEAN_POSITION,
  baseTerrainHeightAt,
  baseTerrainInfoAt,
  sampleBridgeSurface,
  sampleRiverInfo,
  samplePondInfo,
  sampleWaterMask,
  sampleBiome,
  sampleFlowerField,
  getVillageHubsNear,
  getBridgesNear,
  getPondsNear,
  seededRand,
  hash2,
  fbm2,
} from "./worldGen.js";
import {
  applyImpressionistShading,
  createPainterlyFoliageMaterial,
} from "../scene/painterlyShaders.js";

function createCurvedFoliageClusterGeometry(width, height, curveBack, crossed = true, segY = 4) {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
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
      positions.push(-cosA * halfW - sinA * bow, y, -sinA * halfW + cosA * bow);
      normals.push(0, 0.92, 0.38);
      uvs.push(0, v);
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
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Helper: builds a tapered curved 3D wooden branch tube along a CatmullRomCurve3
 * with optional root-buttress bark fluting and vertex-baked bark/moss/crotch shading!
 */
function createTaperedBranchGeo(points, rStart, rEnd, tubularSegs = 8, radialSegs = 6, opts = {}) {
  const fluteAmp = opts.fluteAmp ?? 0;
  const fluteFreq = opts.fluteFreq ?? 5;
  const baseDark = opts.baseDark ?? 0.62;
  const topBright = opts.topBright ?? 1.04;
  const uvScale = opts.uvScale ?? 2.6;

  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const positions = [];
  const normals = [];
  const uvs = [];
  const colors = [];
  const indices = [];
  const pt = new THREE.Vector3();
  const nrm = new THREE.Vector3();

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    curve.getPointAt(t, pt);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const baseR = THREE.MathUtils.lerp(rStart, rEnd, Math.pow(t, 0.84));
    // Flared collar + organic root fluting near base of main trunks
    const flare = fluteAmp > 0 ? Math.pow(1 - t, 2.4) : 0;
    for (let j = 0; j <= radialSegs; j++) {
      const u = j / radialSegs;
      const ang = u * Math.PI * 2;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      const flute = fluteAmp > 0 ? Math.sin(ang * fluteFreq + t * 2.2) * fluteAmp * flare : 0;
      const r = baseR * (1 + flare * 0.24 + flute);
      nrm.set(
        cosA * N.x + sinA * B.x,
        cosA * N.y + sinA * B.y,
        cosA * N.z + sinA * B.z
      ).normalize();
      positions.push(pt.x + nrm.x * r, pt.y + nrm.y * r, pt.z + nrm.z * r);
      normals.push(nrm.x, nrm.y, nrm.z);
      uvs.push(u, t * uvScale);

      // Rich painterly bark shading: cool mossy earth at ground root flare, dark underside on horizontal boughs, warm sunlit bark ridges
      const heightShade = THREE.MathUtils.lerp(baseDark, topBright, Math.pow(t, 0.68));
      const underBough = THREE.MathUtils.lerp(0.76, 1.08, THREE.MathUtils.clamp(nrm.y * 0.5 + 0.55, 0, 1));
      const fluteCrevice = 1 + flute * 0.55;
      const mossMix = flare * 0.34;
      const lum = heightShade * underBough * fluteCrevice;
      const cr = THREE.MathUtils.clamp(lum * (1.02 - mossMix * 0.28), 0.32, 1.18);
      const cg = THREE.MathUtils.clamp(lum * (0.98 + mossMix * 0.14), 0.36, 1.18);
      const cb = THREE.MathUtils.clamp(lum * (0.94 - mossMix * 0.18), 0.32, 1.15);
      colors.push(cr, cg, cb);
    }
  }
  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  return geo;
}

/**
 * Helper: builds a curved 3D volumetric bouquet of painterly leaf-spray cards around a crown center.
 * Combines:
 * - 2x2 botanical foliage atlas UV tiles (for varied core, outer oak, airy twig-spray, and poplar clusters!)
 * - Blended sculptural normals (cohesive 3D crown volume + crisp individual bough-clump lighting)
 * - Baked 3D Ambient Occlusion + sunlit top gradient + per-cluster Monet hue variation in vertex colors!
 */
function createVolumetricFoliageCrown(cardSpecs, crownCenter, droopCurve = 0.16, crownRadii = { rx: 2.4, ry: 2.2 }, segX = 2, segY = 2) {
  const parts = [];
  const v = new THREE.Vector3();
  const radialN = new THREE.Vector3();
  const localN = new THREE.Vector3();
  const cx = typeof crownCenter === "number" ? 0 : crownCenter.x;
  const cy = typeof crownCenter === "number" ? crownCenter : crownCenter.y;
  const cz = typeof crownCenter === "number" ? 0 : crownCenter.z;

  for (const spec of cardSpecs) {
    const g = new THREE.PlaneGeometry(spec.w, spec.h, segX, segY);
    const p = g.attributes.position;
    const uvAttr = g.attributes.uv;
    const hasTile = spec.tileX !== undefined && spec.tileY !== undefined;
    const pad = 0.012;
    const uMin = hasTile ? spec.tileX * 0.5 + pad : 0;
    const uSpan = hasTile ? 0.5 - pad * 2 : 1;
    const vMin = hasTile ? spec.tileY * 0.5 + pad : 0;
    const vSpan = hasTile ? 0.5 - pad * 2 : 1;

    for (let i = 0; i < p.count; i++) {
      const lx = p.getX(i);
      const ly = p.getY(i);
      const nx = lx / (spec.w * 0.5);
      const ny = ly / (spec.h * 0.5);
      // Cup each leaf cluster organically outward with subtle natural ripple so cards never read paper-flat
      const cup = -(nx * nx + ny * ny) * droopCurve * Math.min(spec.w, spec.h)
                + Math.sin(nx * 2.4 + ny * 1.8) * 0.035 * Math.min(spec.w, spec.h);
      p.setZ(i, cup);

      if (hasTile) {
        const u0 = spec.flipU ? 1 - uvAttr.getX(i) : uvAttr.getX(i);
        const v0 = uvAttr.getY(i);
        uvAttr.setXY(i, uMin + u0 * uSpan, vMin + v0 * vSpan);
      }
    }
    g.computeVertexNormals();
    g.rotateX(spec.rx);
    g.rotateY(spec.ry);
    g.rotateZ(spec.rz);
    g.translate(spec.x, spec.y, spec.z);

    // Blend radial crown normal with card-local curved normal + bake 3D internal AO & sunlit top warmth!
    const nAttr = g.attributes.normal;
    const colors = new Float32Array(p.count * 3);
    const aoBias = spec.ao ?? 1.0;
    const tintR = spec.tintR ?? 1.0;
    const tintG = spec.tintG ?? 1.0;
    const tintB = spec.tintB ?? 1.0;

    for (let i = 0; i < p.count; i++) {
      v.set(p.getX(i), p.getY(i), p.getZ(i));
      const dx = (v.x - cx) / crownRadii.rx;
      const dy = (v.y - cy) / crownRadii.ry;
      const dz = (v.z - cz) / crownRadii.rx;
      radialN.set(v.x - cx, (v.y - cy) * 0.92 + 0.52, v.z - cz).normalize();
      localN.set(nAttr.getX(i), nAttr.getY(i), nAttr.getZ(i));
      // Ensure local card normal faces outward relative to radial crown vector
      if (localN.dot(radialN) < 0) localN.negate();
      radialN.lerp(localN, 0.34).normalize();
      nAttr.setXYZ(i, radialN.x, radialN.y, radialN.z);

      // Deep Prussian-emerald interior canopy shadow cavity -> vibrant sunlit upper/outer leaf crests!
      const shellDist = THREE.MathUtils.clamp(Math.sqrt(dx * dx + dy * dy * 0.85 + dz * dz), 0, 1.35);
      const heightGrad = THREE.MathUtils.clamp(dy * 0.52 + 0.54, 0, 1);
      const innerAO = THREE.MathUtils.lerp(0.46, 1.05, THREE.MathUtils.smoothstep(shellDist, 0.14, 0.96));
      const topSun = THREE.MathUtils.lerp(0.68, 1.18, Math.pow(heightGrad, 0.95));
      const shade = THREE.MathUtils.clamp(innerAO * topSun * aoBias, 0.34, 1.24);
      // Cool blue-teal tint in deep shadow cavities, warm sunlit golden-green on upper outer tips!
      const shadowCool = (1 - THREE.MathUtils.clamp((shade - 0.38) / 0.55, 0, 1));
      const sunWarm = THREE.MathUtils.clamp((shade - 0.84) / 0.36, 0, 1);
      colors[i * 3] = THREE.MathUtils.clamp(shade * tintR * (1 - shadowCool * 0.22 + sunWarm * 0.10), 0.24, 1.28);
      colors[i * 3 + 1] = THREE.MathUtils.clamp(shade * tintG * (1 - shadowCool * 0.06 + sunWarm * 0.04), 0.30, 1.26);
      colors[i * 3 + 2] = THREE.MathUtils.clamp(shade * tintB * (1 + shadowCool * 0.18 - sunWarm * 0.12), 0.24, 1.22);
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    parts.push(g);
  }
  return mergeSimpleGeometries(parts);
}

/**
 * Builds high-detail close-up 3D Monet trees: gnarled fluted bark trunks with flared buttress roots,
 * multi-tier branching limbs & visible dark twigs + articulated volumetric 3D leaf-spray bouquet crowns
 * with baked internal shadow cavities & sunlit golden tips (Normandy Oak, Argenteuil Poplar, Weeping Willow).
 */
function createHighDetailTreeGeometries() {
  const rand = seededRand(4817);

  // -------------------------------------------------------------------------
  // 1. NORMANDY OAK / ELM (Gnarled fluted trunk, 5 buttress roots, 6 primary boughs,
  //    12 forked limbs & visible dark outer twigs + 58-card multi-tier leaf crown!)
  // -------------------------------------------------------------------------
  const oakTrunkParts = [];
  // Main gnarled fluted trunk
  oakTrunkParts.push(
    createTaperedBranchGeo(
      [
        new THREE.Vector3(0, -0.32, 0),
        new THREE.Vector3(0.08, 0.85, -0.05),
        new THREE.Vector3(-0.07, 2.05, 0.08),
        new THREE.Vector3(0.05, 3.25, 0.03),
        new THREE.Vector3(-0.04, 4.15, -0.06),
      ],
      0.38,
      0.11,
      9,
      7,
      { fluteAmp: 0.13, fluteFreq: 5, baseDark: 0.56, topBright: 1.0, uvScale: 3.2 }
    )
  );
  // 5 sculpted surface root buttresses gripping the hillside
  for (let r = 0; r < 5; r++) {
    const ang = (r / 5) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.24;
    const reach = 0.56 + rand() * 0.22;
    oakTrunkParts.push(
      createTaperedBranchGeo(
        [
          new THREE.Vector3(Math.cos(ang) * 0.15, 0.78, Math.sin(ang) * 0.15),
          new THREE.Vector3(Math.cos(ang) * reach * 0.62, 0.16, Math.sin(ang) * reach * 0.62),
          new THREE.Vector3(Math.cos(ang) * reach, -0.28, Math.sin(ang) * reach),
        ],
        0.15,
        0.045,
        4,
        5,
        { fluteAmp: 0.06, baseDark: 0.52, topBright: 0.85, uvScale: 1.6 }
      )
    );
  }
  // 6 spreading primary boughs + 12 secondary forks + fine dark outer twigs peeking through airy gaps!
  const oakOuterTips = [];
  const oakCoreNodes = [];
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.18;
    const hStart = 1.92 + (b % 3) * 0.48;
    const reach = 1.75 + (b % 2) * 0.55 + rand() * 0.25;
    const hEnd = hStart + 1.42 + (b % 2) * 0.48 + rand() * 0.25;
    const p0 = new THREE.Vector3(Math.cos(ang) * 0.08, hStart, Math.sin(ang) * 0.08);
    const mid = new THREE.Vector3(
      Math.cos(ang + 0.12) * reach * 0.52,
      hStart + (hEnd - hStart) * 0.58 + 0.18,
      Math.sin(ang + 0.12) * reach * 0.52
    );
    const tip = new THREE.Vector3(Math.cos(ang) * reach, hEnd, Math.sin(ang) * reach);
    oakTrunkParts.push(
      createTaperedBranchGeo([p0, mid, tip], 0.155, 0.042, 6, 5, { baseDark: 0.68, topBright: 0.98, uvScale: 2.4 })
    );
    oakCoreNodes.push(mid.clone().lerp(p0, 0.28));
    oakOuterTips.push({ pos: tip, isTop: hEnd > 4.1 });

    // Two articulated secondary forks per primary bough
    for (let s = 0; s < 2; s++) {
      const forkBase = s === 0 ? mid : mid.clone().lerp(tip, 0.48);
      const subAng = ang + (s === 0 ? 0.58 : -0.54) + (rand() - 0.5) * 0.22;
      const subReach = 0.85 + rand() * 0.42;
      const subMid = new THREE.Vector3(
        forkBase.x + Math.cos(subAng) * subReach * 0.54,
        forkBase.y + 0.42 + rand() * 0.22,
        forkBase.z + Math.sin(subAng) * subReach * 0.54
      );
      const subTip = new THREE.Vector3(
        forkBase.x + Math.cos(subAng) * subReach,
        forkBase.y + 0.72 + rand() * 0.42,
        forkBase.z + Math.sin(subAng) * subReach
      );
      oakTrunkParts.push(
        createTaperedBranchGeo([forkBase, subMid, subTip], 0.085, 0.024, 4, 4, { baseDark: 0.66, topBright: 0.92, uvScale: 1.6 })
      );
      oakOuterTips.push({ pos: subTip, isTop: subTip.y > 4.25 });

      // Slender outer dark twig extending visibly into the lacy crown edge
      if (s === 0) {
        const twAng = subAng + (b % 2 ? -0.45 : 0.45);
        const twTip = new THREE.Vector3(
          subTip.x + Math.cos(twAng) * 0.58,
          subTip.y + 0.46,
          subTip.z + Math.sin(twAng) * 0.58
        );
        oakTrunkParts.push(
          createTaperedBranchGeo([subMid, twTip], 0.036, 0.012, 2, 3, { baseDark: 0.58, topBright: 0.82, uvScale: 1.0 })
        );
      }
    }
  }
  // Upper crown leader branches
  const leaderTips = [
    new THREE.Vector3(0.08, 5.25, -0.06),
    new THREE.Vector3(0.68, 4.78, -0.45),
    new THREE.Vector3(-0.62, 4.72, 0.52),
    new THREE.Vector3(-0.35, 4.95, -0.58),
  ];
  for (const lt of leaderTips) {
    oakTrunkParts.push(
      createTaperedBranchGeo([new THREE.Vector3(0, 3.85, 0), lt], 0.085, 0.022, 3, 4, { baseDark: 0.70, topBright: 0.96 })
    );
    oakOuterTips.push({ pos: lt, isTop: true });
  }
  const oakTrunkGeo = mergeSimpleGeometries(oakTrunkParts);

  const oakCards = [];
  // Tier A: Deep shaded interior bough-core clusters (Tile 0,0 -> rich dark shadow cavities!)
  for (const core of oakCoreNodes) {
    oakCards.push({
      x: core.x * 0.88,
      y: core.y + 0.12,
      z: core.z * 0.88,
      w: 1.85 + rand() * 0.45,
      h: 1.70 + rand() * 0.42,
      rx: (rand() - 0.5) * 0.72,
      ry: rand() * Math.PI * 2,
      rz: (rand() - 0.5) * 0.48,
      tileX: 0,
      tileY: 0,
      flipU: rand() < 0.5,
      ao: 0.76,
      tintR: 0.88,
      tintG: 0.94,
      tintB: 1.02,
    });
  }
  // Tier B & C: Articulated outer bough puffs + lacy sunlit twig-spray silhouette cards!
  for (const tipObj of oakOuterTips) {
    const tip = tipObj.pos;
    const cardsPerTip = tipObj.isTop ? 3 : 2;
    for (let k = 0; k < cardsPerTip; k++) {
      const jAng = rand() * Math.PI * 2;
      const jRad = 0.18 + rand() * 0.48;
      const isLacyEdge = k === cardsPerTip - 1 || rand() < 0.42;
      // Subtle sun-kissed warm golden-ochre leaf cluster accents (like the reference painting!)
      const isWarmTip = tipObj.isTop && rand() < 0.28;
      oakCards.push({
        x: tip.x + Math.cos(jAng) * jRad,
        y: tip.y + (rand() - 0.34) * 0.52,
        z: tip.z + Math.sin(jAng) * jRad,
        w: (isLacyEdge ? 1.55 : 1.72) + rand() * 0.62,
        h: (isLacyEdge ? 1.48 : 1.62) + rand() * 0.55,
        rx: (rand() - 0.5) * 0.92,
        ry: (k / cardsPerTip) * Math.PI + rand() * 0.78,
        rz: (rand() - 0.5) * 0.52,
        tileX: isLacyEdge ? 1 : 0,
        tileY: 1,
        flipU: rand() < 0.5,
        ao: isLacyEdge ? 1.04 : 0.96,
        tintR: isWarmTip ? 1.14 : 0.95 + rand() * 0.12,
        tintG: isWarmTip ? 1.06 : 0.96 + rand() * 0.10,
        tintB: isWarmTip ? 0.78 : 0.92 + rand() * 0.12,
      });
    }
  }
  const oakCrownGeo = createVolumetricFoliageCrown(
    oakCards,
    new THREE.Vector3(0, 3.85, 0),
    0.24,
    { rx: 2.55, ry: 2.15 }
  );

  // -------------------------------------------------------------------------
  // 2. ARGENTEUIL LOMBARDY POPLAR (Tall slender curved trunk, flared roots,
  //    visible ascending branches & airy tiered vertical leaf plumes!)
  // -------------------------------------------------------------------------
  const popTrunkParts = [
    createTaperedBranchGeo(
      [
        new THREE.Vector3(0, -0.3, 0),
        new THREE.Vector3(0.06, 1.9, -0.04),
        new THREE.Vector3(-0.06, 4.3, 0.05),
        new THREE.Vector3(0.03, 6.95, -0.02),
      ],
      0.27,
      0.038,
      9,
      6,
      { fluteAmp: 0.10, fluteFreq: 4, baseDark: 0.58, topBright: 1.0, uvScale: 4.0 }
    ),
  ];
  for (let r = 0; r < 4; r++) {
    const ang = (r / 4) * Math.PI * 2 + 0.5;
    popTrunkParts.push(
      createTaperedBranchGeo(
        [
          new THREE.Vector3(Math.cos(ang) * 0.10, 0.55, Math.sin(ang) * 0.10),
          new THREE.Vector3(Math.cos(ang) * 0.36, -0.24, Math.sin(ang) * 0.36),
        ],
        0.10,
        0.035,
        3,
        4,
        { baseDark: 0.52, topBright: 0.84, uvScale: 1.2 }
      )
    );
  }
  const popBranchTips = [];
  for (let b = 0; b < 11; b++) {
    const t = b / 10;
    const ang = b * 2.39996 + (rand() - 0.5) * 0.25;
    const h0 = 1.45 + t * 4.55;
    const env = Math.sin(0.28 + t * 2.48);
    const reach = 0.42 + env * 0.72;
    const rise = 0.92 + env * 0.48;
    const mid = new THREE.Vector3(Math.cos(ang) * reach * 0.52, h0 + rise * 0.55, Math.sin(ang) * reach * 0.52);
    const tip = new THREE.Vector3(Math.cos(ang) * reach, h0 + rise, Math.sin(ang) * reach);
    popTrunkParts.push(
      createTaperedBranchGeo(
        [new THREE.Vector3(0, h0, 0), mid, tip],
        0.075 * (1 - t * 0.42),
        0.018,
        4,
        4,
        { baseDark: 0.64, topBright: 0.94, uvScale: 1.5 }
      )
    );
    popBranchTips.push({ pos: tip, t, env, ang });
  }
  const poplarTrunkGeo = mergeSimpleGeometries(popTrunkParts);

  const popCards = [];
  // Inner core shadow depth along stem so tall poplars have rich dark crevices between airy tiers!
  for (let c = 0; c < 8; c++) {
    const t = (c + 0.5) / 8;
    const y = 2.0 + t * 4.7;
    const ang = c * 2.4;
    popCards.push({
      x: Math.cos(ang) * 0.18,
      y,
      z: Math.sin(ang) * 0.18,
      w: 1.05 + Math.sin(t * Math.PI) * 0.45,
      h: 1.25 + Math.sin(t * Math.PI) * 0.45,
      rx: (rand() - 0.5) * 0.45,
      ry: ang,
      rz: (rand() - 0.5) * 0.25,
      tileX: 0,
      tileY: 0,
      flipU: rand() < 0.5,
      ao: 0.74,
      tintR: 0.88,
      tintG: 0.94,
      tintB: 1.02,
    });
  }
  // Articulated ascending outer leaf plumes clustered around visible branches
  for (let i = 0; i < 36; i++) {
    const t = i / 35;
    const y = 1.78 + t * 6.05;
    // Slight organic scalloped tier modulation so silhouette breaks gracefully instead of a smooth sausage!
    const tierWave = 0.84 + 0.28 * Math.sin(t * 14.5 + 0.6);
    const env = Math.sin(0.22 + t * 2.58) * tierWave;
    const rad = (0.20 + Math.max(0.08, env) * 0.76) * (0.72 + rand() * 0.48);
    const ang = i * 2.39996 + (rand() - 0.5) * 0.22;
    const useTwigSpray = rand() < 0.34;
    const isSunTip = t > 0.62 && rand() < 0.45;
    popCards.push({
      x: Math.cos(ang) * rad,
      y: y + (rand() - 0.5) * 0.25,
      z: Math.sin(ang) * rad,
      w: (0.95 + Math.max(0.1, env) * 0.78) * (0.82 + rand() * 0.34),
      h: (1.28 + Math.max(0.1, env) * 0.82) * (0.82 + rand() * 0.34),
      rx: (rand() - 0.5) * 0.55,
      ry: ang + rand() * 0.65,
      rz: (rand() - 0.5) * 0.30,
      tileX: 1,
      tileY: useTwigSpray ? 1 : 0, // Poplar plume (1,0) & airy twig spray (1,1)
      flipU: rand() < 0.5,
      ao: useTwigSpray ? 1.05 : 0.98,
      tintR: isSunTip ? 1.10 : 0.94 + rand() * 0.12,
      tintG: isSunTip ? 1.08 : 0.97 + rand() * 0.08,
      tintB: isSunTip ? 0.84 : 0.94 + rand() * 0.10,
    });
  }
  const poplarCrownGeo = createVolumetricFoliageCrown(
    popCards,
    new THREE.Vector3(0, 4.45, 0),
    0.20,
    { rx: 1.38, ry: 3.1 }
  );

  // -------------------------------------------------------------------------
  // 3. GIVERNY GARDEN WEEPING WILLOW
  //    Stout leaning trunk -> 6 limbs arching up & over inside the crown -> an umbrella
  //    dome of narrow frond strips hung in concentric rings. Each strip hangs FROM the
  //    dome surface (top edge on the canopy) and stops above the ground, so the trunk
  //    reads underneath and the silhouette is a soft weeping umbrella, not a box.
  // -------------------------------------------------------------------------
  const wilCx = 0.3; // crown sits over the trunk's lean
  const domeTop = 5.6;
  const domeFall = 0.24;
  const domeY = (r) => domeTop - domeFall * r * r;
  const wilTrunkParts = [
    createTaperedBranchGeo(
      [
        new THREE.Vector3(0, -0.38, 0),
        new THREE.Vector3(0.1, 0.95, 0.05),
        new THREE.Vector3(0.24, 1.85, 0.02),
        new THREE.Vector3(wilCx, 2.5, 0),
      ],
      0.34,
      0.17,
      8,
      8,
      { fluteAmp: 0.14, fluteFreq: 6, baseDark: 0.54, topBright: 0.96, uvScale: 3.0 }
    ),
  ];
  // 5 gnarled surface buttress roots gripping the pond or riverbank
  for (let r = 0; r < 5; r++) {
    const ang = (r / 5) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.18;
    const reach = 0.82 + rand() * 0.22;
    wilTrunkParts.push(
      createTaperedBranchGeo(
        [
          new THREE.Vector3(Math.cos(ang) * 0.2, 0.62, Math.sin(ang) * 0.2),
          new THREE.Vector3(Math.cos(ang) * reach * 0.58, 0.08, Math.sin(ang) * reach * 0.58),
          new THREE.Vector3(Math.cos(ang) * reach, -0.34, Math.sin(ang) * reach),
        ],
        0.16,
        0.045,
        4,
        5,
        { fluteAmp: 0.07, baseDark: 0.5, topBright: 0.84, uvScale: 1.6 }
      )
    );
  }
  // Limbs rise steeply, then arch over and droop — always staying inside the frond shell.
  const limbCount = 6;
  for (let b = 0; b < limbCount; b++) {
    const ang = (b / limbCount) * Math.PI * 2 + 0.3 + (rand() - 0.5) * 0.3;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const p0 = new THREE.Vector3(wilCx + ca * 0.08, 2.2 + (b % 2) * 0.22, sa * 0.08);
    const p1 = new THREE.Vector3(wilCx + ca * 0.6, 3.35 + rand() * 0.2, sa * 0.6);
    const p2 = new THREE.Vector3(wilCx + ca * 1.15, domeY(1.15) - 0.78, sa * 1.15);
    const p3 = new THREE.Vector3(wilCx + ca * 1.72, domeY(1.72) - 0.92, sa * 1.72);
    wilTrunkParts.push(
      createTaperedBranchGeo([p0, p1, p2, p3], 0.17, 0.045, 7, 5, { baseDark: 0.64, topBright: 0.94, uvScale: 2.2 })
    );
    const subAng = ang + (b % 2 ? 0.55 : -0.55);
    const subTip = new THREE.Vector3(
      wilCx + Math.cos(subAng) * 1.95,
      domeY(1.95) - 1.15,
      Math.sin(subAng) * 1.95
    );
    wilTrunkParts.push(
      createTaperedBranchGeo([p2, p2.clone().lerp(subTip, 0.5).setY(p2.y + 0.05), subTip], 0.07, 0.02, 4, 4, {
        baseDark: 0.62,
        topBright: 0.88,
        uvScale: 1.4,
      })
    );
  }

  const wilCards = [];
  // [ring radius, strip count, hem height min, hem height max, ao, width]
  // Keep strips airy & separated so slender weeping tendrils and inner boughs read cleanly!
  const frondRings = [
    [2.62, 14, 0.85, 1.65, 1.04, 0.90],
    [1.92, 10, 1.55, 2.40, 0.92, 0.86],
    [1.18, 6, 2.60, 3.35, 0.80, 0.84],
  ];
  for (let ri = 0; ri < frondRings.length; ri++) {
    const [ringR, count, hemMin, hemMax, ao, baseW] = frondRings[ri];
    const ringPhase = rand() * Math.PI * 2;
    for (let k = 0; k < count; k++) {
      const theta = ringPhase + (k / count) * Math.PI * 2 + (rand() - 0.5) * (1.4 / count);
      const r = ringR * (0.94 + rand() * 0.1);
      const top = domeY(r) + 0.24 + rand() * 0.16;
      const lobe = 0.5 + 0.5 * Math.sin(theta * 3 + ringPhase) * Math.sin(theta * 5 - 0.7);
      const hem = hemMin + (hemMax - hemMin) * (0.65 * rand() + 0.35 * lobe);
      const h = Math.max(0.95, top - hem);
      const sunTop = ri === 0 && rand() < 0.35;
      wilCards.push({
        x: wilCx + Math.cos(theta) * r,
        y: top - h * 0.5,
        z: Math.sin(theta) * r,
        w: baseW * (0.85 + rand() * 0.26),
        h,
        rx: -0.08 + (rand() - 0.5) * 0.08,
        ry: Math.PI * 0.5 - theta + (rand() - 0.5) * 0.35,
        rz: (rand() - 0.5) * 0.06,
        ao: ao * (0.82 + rand() * 0.24),
        tintR: (sunTop ? 1.02 : 0.84) + rand() * 0.12,
        tintG: (sunTop ? 1.02 : 0.94) + rand() * 0.08,
        tintB: (sunTop ? 0.82 : 0.94) + rand() * 0.10,
      });
    }
  }
  const willowTrunkGeo = mergeSimpleGeometries(wilTrunkParts);
  // Airy domed cap (14 cards instead of 42 so sky light filters naturally through top)
  const capRings = [
    [0.0, 2, 1.35],
    [0.95, 5, 1.35],
    [1.85, 7, 1.25],
  ];
  for (const [capR, count, cardH] of capRings) {
    const phase = rand() * Math.PI * 2;
    for (let k = 0; k < count; k++) {
      const theta = phase + (k / count) * Math.PI * 2 + (rand() - 0.5) * 0.3;
      const r = capR + (capR > 0 ? (rand() - 0.5) * 0.2 : 0.25);
      const tilt = Math.atan2(1, 2 * domeFall * Math.max(r, 0.15)); // angle from vertical
      wilCards.push({
        x: wilCx + Math.cos(theta) * r,
        y: domeY(r) + 0.1,
        z: Math.sin(theta) * r,
        w: 1.15 + rand() * 0.3,
        h: cardH * (0.9 + rand() * 0.2),
        rx: -tilt + (rand() - 0.5) * 0.12,
        ry: Math.PI * 0.5 - theta,
        rz: (rand() - 0.5) * 0.1,
        ao: 1.1,
        tintR: 1.06 + rand() * 0.06,
        tintG: 1.05 + rand() * 0.04,
        tintB: 0.84 + rand() * 0.06,
      });
    }
  }
  const willowCrownGeo = createVolumetricFoliageCrown(
    wilCards,
    new THREE.Vector3(wilCx, 3.5, 0),
    0.1,
    { rx: 2.85, ry: 2.4 },
    1,
    3
  );

  return {
    oakTrunkGeo,
    oakCrownGeo,
    poplarTrunkGeo,
    poplarCrownGeo,
    willowTrunkGeo,
    willowCrownGeo,
    dispose: () => {
      oakTrunkGeo.dispose();
      oakCrownGeo.dispose();
      poplarTrunkGeo.dispose();
      poplarCrownGeo.dispose();
      willowTrunkGeo.dispose();
      willowCrownGeo.dispose();
    },
  };
}

function mergeSimpleGeometries(geoms) {
  let totalVerts = 0;
  let totalIdx = 0;
  let hasColor = false;
  for (const g of geoms) {
    totalVerts += g.attributes.position.count;
    totalIdx += g.index ? g.index.count : g.attributes.position.count;
    if (g.attributes.color) hasColor = true;
  }
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = hasColor ? new Float32Array(totalVerts * 3) : null;
  const indices = new Uint32Array(totalIdx);

  let vOff = 0;
  let iOff = 0;
  for (const g of geoms) {
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const u = g.attributes.uv;
    const c = g.attributes.color;
    positions.set(p.array, vOff * 3);
    if (n) normals.set(n.array, vOff * 3);
    if (u) uvs.set(u.array, vOff * 2);
    if (colors) {
      if (c) {
        colors.set(c.array, vOff * 3);
      } else {
        colors.fill(1, vOff * 3, (vOff + p.count) * 3);
      }
    }
    if (g.index) {
      const idx = g.index.array;
      for (let k = 0; k < idx.length; k++) {
        indices[iOff + k] = idx[k] + vOff;
      }
      iOff += idx.length;
    } else {
      for (let k = 0; k < p.count; k++) {
        indices[iOff + k] = vOff + k;
      }
      iOff += p.count;
    }
    vOff += p.count;
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  merged.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  merged.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  if (colors) merged.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}

/**
 * Static batching: collapses every plain (non-instanced) mesh under `group` into one merged
 * mesh per (material, shadow flags, renderOrder). Villages & bridges are built from ~100–1000
 * tiny parts each; batching turns thousands of draw calls (x2 with the shadow pass) into a few
 * dozen. Transforms are baked relative to `group`; mirrored parts get their winding flipped.
 */
const _batchInv = new THREE.Matrix4();
const _batchMat = new THREE.Matrix4();
function batchStaticGroup(group) {
  group.updateMatrixWorld(true);
  _batchInv.copy(group.matrixWorld).invert();
  const buckets = new Map();
  const consumed = [];
  group.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || Array.isArray(o.material)) return;
    if (!o.geometry || !o.geometry.attributes.position || o.morphTargetInfluences) return;
    const key = `${o.material.uuid}|${o.castShadow ? 1 : 0}${o.receiveShadow ? 1 : 0}|${o.renderOrder}`;
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { material: o.material, castShadow: o.castShadow, receiveShadow: o.receiveShadow, renderOrder: o.renderOrder, geoms: [] };
      buckets.set(key, bucket);
    }
    _batchMat.multiplyMatrices(_batchInv, o.matrixWorld);
    const g = o.geometry.clone();
    for (const name of Object.keys(g.attributes)) {
      if (name !== "position" && name !== "normal" && name !== "uv" && name !== "color") g.deleteAttribute(name);
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.applyMatrix4(_batchMat);
    if (_batchMat.determinant() < 0) {
      if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
      const idx = g.index.array;
      for (let i = 0; i + 2 < idx.length; i += 3) {
        const t = idx[i + 1];
        idx[i + 1] = idx[i + 2];
        idx[i + 2] = t;
      }
    }
    bucket.geoms.push(g);
    consumed.push(o);
  });
  if (consumed.length < 2) {
    for (const b of buckets.values()) b.geoms.forEach((g) => g.dispose());
    return group;
  }
  for (const o of consumed) {
    o.parent.remove(o);
    o.geometry.dispose();
  }
  // Drop now-empty helper groups so traversal stays cheap.
  const prune = (node) => {
    for (const child of [...node.children]) {
      prune(child);
      if (child.type === "Group" && child.children.length === 0) node.remove(child);
    }
  };
  prune(group);
  for (const b of buckets.values()) {
    const merged = mergeSimpleGeometries(b.geoms);
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, b.material);
    mesh.castShadow = b.castShadow;
    mesh.receiveShadow = b.receiveShadow;
    mesh.renderOrder = b.renderOrder;
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
  }
  return group;
}

function createLowPolyTreeGeometries() {
  const bakeCrownColors = (geom, crownCenter, crownRadii, tintMul = [1, 1, 1]) => {
    const pos = geom.attributes.position;
    const nrm = geom.attributes.normal;
    const colors = new Float32Array(pos.count * 3);
    const v = new THREE.Vector3();
    const radialN = new THREE.Vector3();
    const localN = new THREE.Vector3();
    const cx = crownCenter.x;
    const cy = crownCenter.y;
    const cz = crownCenter.z;

    for (let i = 0; i < pos.count; i++) {
      v.set(pos.getX(i), pos.getY(i), pos.getZ(i));
      const dx = (v.x - cx) / crownRadii.rx;
      const dy = (v.y - cy) / crownRadii.ry;
      const dz = (v.z - cz) / crownRadii.rx;
      radialN.set(v.x - cx, (v.y - cy) * 0.92 + 0.52, v.z - cz).normalize();
      localN.set(nrm.getX(i), nrm.getY(i), nrm.getZ(i));
      if (localN.dot(radialN) < 0) localN.negate();
      radialN.lerp(localN, 0.35).normalize();
      nrm.setXYZ(i, radialN.x, radialN.y, radialN.z);

      const shellDist = THREE.MathUtils.clamp(Math.sqrt(dx * dx + dy * dy * 0.85 + dz * dz), 0, 1.35);
      const heightGrad = THREE.MathUtils.clamp(dy * 0.52 + 0.54, 0, 1);
      const innerAO = THREE.MathUtils.lerp(0.56, 1.04, THREE.MathUtils.smoothstep(shellDist, 0.14, 0.96));
      const topSun = THREE.MathUtils.lerp(0.68, 1.18, Math.pow(heightGrad, 0.95));
      const shade = THREE.MathUtils.clamp(innerAO * topSun, 0.36, 1.24);
      const shadowCool = 1 - THREE.MathUtils.clamp((shade - 0.38) / 0.55, 0, 1);
      const sunWarm = THREE.MathUtils.clamp((shade - 0.84) / 0.36, 0, 1);
      colors[i * 3] = THREE.MathUtils.clamp(shade * tintMul[0] * (1 - shadowCool * 0.20 + sunWarm * 0.10), 0.24, 1.28);
      colors[i * 3 + 1] = THREE.MathUtils.clamp(shade * tintMul[1] * (1 - shadowCool * 0.05 + sunWarm * 0.04), 0.30, 1.26);
      colors[i * 3 + 2] = THREE.MathUtils.clamp(shade * tintMul[2] * (1 + shadowCool * 0.16 - sunWarm * 0.12), 0.24, 1.22);
    }
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geom;
  };

  // 1. Low-Poly Normandy Oak
  const oakTrunkParts = [
    createTaperedBranchGeo(
      [new THREE.Vector3(0, -0.32, 0), new THREE.Vector3(0.03, 1.85, 0.02), new THREE.Vector3(0, 3.6, 0)],
      0.36,
      0.11,
      3,
      4,
      { baseDark: 0.58, topBright: 0.96 }
    ),
  ];
  for (let b = 0; b < 3; b++) {
    const a = (b / 3) * Math.PI * 2 + 0.35;
    oakTrunkParts.push(
      createTaperedBranchGeo(
        [new THREE.Vector3(0, 2.25, 0), new THREE.Vector3(Math.cos(a) * 1.35, 3.45, Math.sin(a) * 1.35)],
        0.13,
        0.04,
        2,
        4,
        { baseDark: 0.66, topBright: 0.92 }
      )
    );
  }
  const oakTrunkLod1Geo = mergeSimpleGeometries(oakTrunkParts);

  const oakLobes = [
    [0, 4.05, 0, 1.72, 1.08, 0.94, 1.08],
    [1.32, 3.45, 0.55, 1.26, 1.05, 0.90, 1.05],
    [-1.25, 3.55, 0.68, 1.24, 1.05, 0.92, 1.05],
    [-0.18, 3.42, -1.32, 1.28, 1.06, 0.90, 1.06],
    [0.12, 4.88, -0.08, 1.22, 1.08, 0.88, 1.08],
  ];
  const oakCrownParts = oakLobes.map(([x, y, z, r, sx, sy, sz]) => {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.scale(sx, sy, sz);
    g.translate(x, y, z);
    return g;
  });
  const oakCrownLod1Geo = bakeCrownColors(
    mergeSimpleGeometries(oakCrownParts),
    new THREE.Vector3(0, 3.85, 0),
    { rx: 2.55, ry: 2.15 },
    [0.98, 1.0, 0.95]
  );

  // 2. Low-Poly Argenteuil Poplar
  const poplarTrunkLod1Geo = createTaperedBranchGeo(
    [new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(0, 3.1, 0), new THREE.Vector3(0, 6.2, 0)],
    0.26,
    0.045,
    3,
    4,
    { baseDark: 0.58, topBright: 0.96 }
  );
  const popPlumes = [
    [0, 2.7, 0, 0.96, 1.0, 1.48, 1.0],
    [0.08, 4.4, -0.06, 1.15, 1.02, 1.62, 1.02],
    [-0.06, 6.05, 0.05, 0.98, 0.96, 1.54, 0.96],
    [0.02, 7.25, 0, 0.64, 0.85, 1.38, 0.85],
  ];
  const popCrownParts = popPlumes.map(([x, y, z, r, sx, sy, sz]) => {
    const g = new THREE.IcosahedronGeometry(r, 0);
    g.scale(sx, sy, sz);
    g.translate(x, y, z);
    return g;
  });
  const poplarCrownLod1Geo = bakeCrownColors(
    mergeSimpleGeometries(popCrownParts),
    new THREE.Vector3(0, 4.45, 0),
    { rx: 1.38, ry: 3.1 },
    [0.98, 1.02, 0.94]
  );

  // 3. Low-Poly Giverny Weeping Willow (slender leaning trunk + 12-card airy frond umbrella matching LOD0!)
  const wilCx = 0.3;
  const willowTrunkLod1Geo = createTaperedBranchGeo(
    [new THREE.Vector3(0, -0.38, 0), new THREE.Vector3(0.18, 1.2, 0.03), new THREE.Vector3(wilCx, 2.5, 0)],
    0.34,
    0.16,
    3,
    4,
    { baseDark: 0.54, topBright: 0.94 }
  );
  const wilLod1Cards = [];
  const domeTop = 5.6;
  const domeFall = 0.24;
  const domeY = (r) => domeTop - domeFall * r * r;
  for (let k = 0; k < 8; k++) {
    const theta = (k / 8) * Math.PI * 2 + 0.25;
    const r = 2.48;
    const top = domeY(r) + 0.22;
    const hem = 1.15 + (k % 2) * 0.48;
    const h = top - hem;
    wilLod1Cards.push({
      x: wilCx + Math.cos(theta) * r,
      y: top - h * 0.5,
      z: Math.sin(theta) * r,
      w: 1.32,
      h,
      rx: -0.09,
      ry: Math.PI * 0.5 - theta,
      rz: 0,
      ao: k % 2 === 0 ? 1.0 : 0.86,
      tintR: 0.92,
      tintG: 0.97,
      tintB: 0.90,
    });
  }
  for (let k = 0; k < 3; k++) {
    const theta = (k / 3) * Math.PI;
    wilLod1Cards.push({
      x: wilCx,
      y: 3.55,
      z: 0,
      w: 3.9,
      h: 4.15,
      rx: 0,
      ry: theta,
      rz: 0,
      ao: 0.92,
      tintR: 0.96,
      tintG: 0.99,
      tintB: 0.88,
    });
  }
  const willowCrownLod1Geo = createVolumetricFoliageCrown(
    wilLod1Cards,
    new THREE.Vector3(wilCx, 3.5, 0),
    0.1,
    { rx: 2.85, ry: 2.4 },
    1,
    1
  );

  return {
    oakTrunkLod1Geo,
    oakCrownLod1Geo,
    poplarTrunkLod1Geo,
    poplarCrownLod1Geo,
    willowTrunkLod1Geo,
    willowCrownLod1Geo,
    dispose: () => {
      oakTrunkLod1Geo.dispose();
      oakCrownLod1Geo.dispose();
      poplarTrunkLod1Geo.dispose();
      poplarCrownLod1Geo.dispose();
      willowTrunkLod1Geo.dispose();
      willowCrownLod1Geo.dispose();
    },
  };
}

function createSharedPropGeometries() {
  const trees = createHighDetailTreeGeometries();
  const treesLod1 = createLowPolyTreeGeometries();

  // Monet Haystack (Meules de Giverny)
  const hayBase = new THREE.CylinderGeometry(1.45, 1.62, 1.35, 14);
  hayBase.translate(0, 0.67, 0);
  const hayCone = new THREE.ConeGeometry(1.65, 1.75, 14);
  hayCone.translate(0, 2.2, 0);
  const haystackGeo = mergeSimpleGeometries([hayBase, hayCone]);

  // Low-poly Haystack LOD1
  const hayBaseLod1 = new THREE.CylinderGeometry(1.45, 1.62, 1.35, 6);
  hayBaseLod1.translate(0, 0.67, 0);
  const hayConeLod1 = new THREE.ConeGeometry(1.65, 1.75, 6);
  hayConeLod1.translate(0, 2.2, 0);
  const haystackLod1Geo = mergeSimpleGeometries([hayBaseLod1, hayConeLod1]);

  // Mossy Riverbank / Woodland Boulder
  const rockGeo = new THREE.DodecahedronGeometry(1, 1);
  const rp = rockGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    const vx = rp.getX(i), vy = rp.getY(i), vz = rp.getZ(i);
    const n = 0.85 + 0.24 * Math.sin(vx * 3.7 + vy * 2.1) * Math.cos(vz * 3.3);
    rp.setXYZ(i, vx * n, vy * n * 0.65, vz * n);
  }
  rockGeo.computeVertexNormals();

  return {
    ...trees,
    ...treesLod1,
    haystackGeo,
    haystackLod1Geo,
    rockGeo,
    dispose: () => {
      trees.dispose();
      treesLod1.dispose();
      haystackGeo.dispose();
      haystackLod1Geo.dispose();
      rockGeo.dispose();
    },
  };
}

/**
 * Builds cupped painterly lily pad geometry + multi-tier 3D Monet water lily blossom
 * geometry (3 concentric rings of curved pointed petals + golden stamen heart).
 */
function createLilyGeometries() {
  // 1. Gently cupped organic lily pad mapped 0..1 to lilyPadAlbedo
  const lilyPadGeo = new THREE.PlaneGeometry(0.76, 0.76, 3, 3);
  lilyPadGeo.rotateX(-Math.PI / 2);
  const pp = lilyPadGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) {
    const x = pp.getX(i);
    const z = pp.getZ(i);
    const r2 = (x * x + z * z) / (0.38 * 0.38);
    pp.setY(i, 0.014 * Math.min(1.2, r2));
  }
  lilyPadGeo.computeVertexNormals();

  // 2. Multi-petal 3D Monet Nymphéas blossom (21 curved pointed petals in 3 tiers!)
  const makePetal = (len, width, cup, tiltRad, yawRad, liftY) => {
    const g = new THREE.PlaneGeometry(width, len, 2, 3);
    const p = g.attributes.position;
    const u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) {
      const lx = p.getX(i);
      const ly = p.getY(i);
      const v = Math.max(0, Math.min(1, (ly / len) + 0.5)); // 0 at base, 1 at pointed tip
      // Pointed lotus petal silhouette: swells at v=0.38, tapers cleanly to point at tip
      const taper = Math.sin(Math.pow(v, 0.75) * Math.PI) * (1.0 - 0.12 * v);
      const x = lx * Math.max(0.06, taper);
      const y = v * len;
      const nx = lx / Math.max(width * 0.5, 0.001);
      // Graceful outward curve + cupped inner hollow
      const z = (v * v * len * 0.32) - (nx * nx * cup);
      p.setXYZ(i, x, y, z);
      u.setXY(i, (lx / width) + 0.5, v);
    }
    g.rotateX(tiltRad);
    g.rotateY(yawRad);
    g.translate(0, liftY, 0);
    g.computeVertexNormals();
    return g;
  };

  const petalParts = [];
  // Outer spreading tier (8 broad petals)
  for (let i = 0; i < 8; i++) {
    const yaw = (i / 8) * Math.PI * 2;
    petalParts.push(makePetal(0.185, 0.088, 0.018, 1.14, yaw, 0.012));
  }
  // Middle cupped tier (7 petals)
  for (let i = 0; i < 7; i++) {
    const yaw = ((i + 0.5) / 7) * Math.PI * 2;
    petalParts.push(makePetal(0.155, 0.072, 0.02, 0.74, yaw, 0.022));
  }
  // Inner upright crown tier (6 delicate petals)
  for (let i = 0; i < 6; i++) {
    const yaw = ((i + 0.25) / 6) * Math.PI * 2;
    petalParts.push(makePetal(0.118, 0.052, 0.016, 0.34, yaw, 0.03));
  }
  const lilyFlowerGeo = mergeSimpleGeometries(petalParts);

  // 3. Glowing golden Monet stamen heart
  const stamenParts = [];
  const centerDome = new THREE.SphereGeometry(0.034, 7, 5);
  centerDome.scale(1, 0.72, 1);
  centerDome.translate(0, 0.048, 0);
  stamenParts.push(centerDome);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const tip = new THREE.ConeGeometry(0.012, 0.055, 5);
    tip.rotateZ(-0.28);
    tip.rotateY(a);
    tip.translate(Math.cos(a) * 0.026, 0.062, Math.sin(a) * 0.026);
    stamenParts.push(tip);
  }
  const lilyStamenGeo = mergeSimpleGeometries(stamenParts);

  return {
    lilyPadGeo,
    lilyFlowerGeo,
    lilyStamenGeo,
    dispose: () => {
      lilyPadGeo.dispose();
      lilyFlowerGeo.dispose();
      lilyStamenGeo.dispose();
    },
  };
}

/**
 * Builds a grand, richly detailed French Impressionist Normandy / Giverny house or
 * village church with painterly oil-textured walls, stone plinths, corner quoins,
 * half-timbering, French casement windows, louvered shutters, wrought-iron balconies,
 * terracotta flower boxes, roof dormers, stone stoops, and climbing rose trellises!
 */
function buildVillageCottage(house, materials) {
  const group = new THREE.Group();
  const baseY = baseTerrainHeightAt(house.x, house.z);
  group.position.set(house.x, baseY, house.z);
  group.rotation.y = house.angle;

  const s = house.scale;
  const isChurch = house.isChurch;
  const stories = house.stories ?? 2;
  const w = 1.92 * s;
  const d = 1.32 * s;
  const wallH = (isChurch ? 1.48 : stories === 2 ? 1.42 : 1.04) * s;
  const roofH = (isChurch ? 0.92 : 0.78) * s;
  const plinthH = 0.62;

  const wallMat = materials.plasterMats[house.plasterIdx % materials.plasterMats.length];
  const roofMat = isChurch
    ? materials.slateRoofMat
    : materials.roofMats[house.roofIdx % materials.roofMats.length];
  const shutterMat = materials.shutterMats[(house.shutterIdx ?? 0) % materials.shutterMats.length];
  const stoneMat = materials.stoneMat;
  const timberMat = materials.timberMat;

  const addBox = (bw, bh, bd, x, y, z, mat, cast = true, recv = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    group.add(m);
    return m;
  };

  // 1. Cut Normandy Limestone Foundation Plinth (soubassement) anchoring deeply into hilly slopes
  addBox(w + 0.18, plinthH + 3.8, d + 0.18, 0, (plinthH - 3.8) * 0.5, 0, stoneMat, true, true);
  // Beveled limestone water-table cap ledge
  addBox(w + 0.28, 0.11, d + 0.28, 0, plinthH + 0.03, 0, stoneMat, false, true);

  // 2. Main Painterly Stucco / Limestone Walls
  const mainWallH = wallH - plinthH;
  addBox(w, mainWallH + 0.08, d, 0, plinthH + mainWallH * 0.5, 0, wallMat, true, true);

  // 3. Alternating Cut-Limestone Corner Quoins (chaînes d'angle) on all 4 corners!
  const quoinStep = 0.44;
  const quoinCount = Math.max(4, Math.floor((wallH - plinthH - 0.12) / quoinStep));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (let q = 0; q < quoinCount; q++) {
        const longX = q % 2 === 0;
        const qw = longX ? 0.42 : 0.26;
        const qd = longX ? 0.26 : 0.42;
        const qy = plinthH + 0.24 + q * quoinStep;
        if (qy + 0.18 > wallH) break;
        addBox(
          qw,
          quoinStep * 0.86,
          qd,
          sx * (w * 0.5 - qw * 0.5 + 0.05),
          qy,
          sz * (d * 0.5 - qd * 0.5 + 0.05),
          stoneMat,
          false,
          true
        );
      }
    }
  }

  // 4. Horizontal French String-Course Molding (between floors) & Eave Cornice
  if (!isChurch && stories === 2) {
    const beltY = plinthH + mainWallH * 0.49;
    addBox(w + 0.18, 0.12, d + 0.18, 0, beltY, 0, stoneMat, false, true);
  }
  addBox(w + 0.34, 0.15, d + 0.34, 0, wallH - 0.04, 0, stoneMat, true, true);

  // 5. Pitched Gabled End-Walls (with normalized UVs matching the box walls seamlessly!)
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-d * 0.5, 0);
  roofShape.lineTo(0, roofH);
  roofShape.lineTo(d * 0.5, 0);
  roofShape.closePath();

  const gableGeo = new THREE.ExtrudeGeometry(roofShape, { depth: w, bevelEnabled: false });
  const gUv = gableGeo.attributes.uv;
  for (let i = 0; i < gUv.count; i++) {
    gUv.setXY(i, gUv.getX(i) / Math.max(d, 1), gUv.getY(i) / Math.max(mainWallH, 1));
  }
  gableGeo.rotateY(Math.PI * 0.5);
  gableGeo.translate(-w * 0.5, wallH, 0);
  const gableMesh = new THREE.Mesh(gableGeo, wallMat);
  gableMesh.castShadow = true;
  gableMesh.receiveShadow = true;
  group.add(gableMesh);

  // 6. Optional Normandy Half-Timbering (colombage) on upper story & gables (cleanly clear of shutters!)
  if (house.hasTimbering && !isChurch) {
    const timberBaseY = stories === 2 ? plinthH + mainWallH * 0.49 : plinthH + 0.1;
    const timberTopY = wallH - 0.08;
    const th = timberTopY - timberBaseY;
    for (const side of [-1, 1]) {
      const fz = side * (d * 0.5 + 0.03);
      addBox(w + 0.06, 0.14, 0.07, 0, timberBaseY + 0.06, fz, timberMat, false, true);
      addBox(w + 0.06, 0.14, 0.07, 0, timberTopY - 0.04, fz, timberMat, false, true);
      for (const u of [-0.46, -0.155, 0.155, 0.46]) {
        addBox(0.13, th, 0.07, u * w, timberBaseY + th * 0.5, fz, timberMat, false, true);
      }
    }
    // Gable-end horizontal, king-post & diagonal Normandy truss timbers
    for (const sx of [-1, 1]) {
      const fx = sx * (w * 0.5 + 0.03);
      addBox(0.07, 0.14, d + 0.06, fx, wallH + 0.04, 0, timberMat, false, true);
      addBox(0.07, roofH * 0.88, 0.13, fx, wallH + roofH * 0.44, 0, timberMat, false, true);
      addBox(0.07, 0.12, d * 0.52, fx, wallH + roofH * 0.48, 0, timberMat, false, true);
      for (const sz of [-1, 1]) {
        const gBrace = new THREE.Mesh(new THREE.BoxGeometry(0.06, roofH * 0.52, 0.1), timberMat);
        gBrace.position.set(fx, wallH + roofH * 0.24, sz * d * 0.24);
        gBrace.rotation.x = sz * 0.55;
        group.add(gBrace);
      }
    }
  }

  // 7. Steep Overhanging French Roof Panels + Ridge Tile Cap (faîtage) + Gable Bargeboards
  const overhangX = 0.44;
  const overhangZ = 0.36;
  const slopeLen = Math.hypot(d * 0.5 + overhangZ, roofH + 0.14);
  const slopeAngle = Math.atan2(roofH, d * 0.5);
  for (const side of [-1, 1]) {
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(w + overhangX * 2, 0.14, slopeLen),
      roofMat
    );
    panel.position.set(0, wallH + roofH * 0.5 + 0.02, side * (d * 0.25 + overhangZ * 0.45));
    panel.rotation.x = side * slopeAngle;
    panel.castShadow = true;
    panel.receiveShadow = true;
    group.add(panel);

    // Timber bargeboard framing both gable ends
    for (const gx of [-1, 1]) {
      const barge = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.2, slopeLen + 0.04),
        timberMat
      );
      barge.position.set(gx * (w * 0.5 + overhangX - 0.05), wallH + roofH * 0.5 - 0.02, side * (d * 0.25 + overhangZ * 0.45));
      barge.rotation.x = side * slopeAngle;
      group.add(barge);
    }
  }
  // Sculpted terracotta/slate ridge cap beam along the apex
  const ridgeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.14, w + overhangX * 2 + 0.06, 6),
    roofMat
  );
  ridgeCap.rotation.z = Math.PI * 0.5;
  ridgeCap.position.set(0, wallH + roofH + 0.09, 0);
  ridgeCap.castShadow = true;
  group.add(ridgeCap);

  // Helper to build an authentic tall French Casement Window with stone sill/lintel,
  // louvered shutters, optional wrought-iron Juliette balcony & blooming geranium flower box!
  const addFrenchWindow = (wx, wy, wz, faceSign, winW, winH, opts = {}) => {
    const rotY = faceSign < 0 ? Math.PI : 0;
    const wg = new THREE.Group();
    wg.position.set(wx, wy, wz);
    wg.rotation.y = rotY;

    // Multi-pane French casement glass & cream petits-bois mullions
    const pane = new THREE.Mesh(new THREE.BoxGeometry(winW, winH, 0.07), materials.windowMat);
    pane.position.z = 0.02;
    wg.add(pane);

    // Carved limestone lintel & projecting sill
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.24, 0.14, 0.14), stoneMat);
    lintel.position.set(0, winH * 0.5 + 0.07, 0.04);
    wg.add(lintel);

    const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.28, 0.12, 0.22), stoneMat);
    sill.position.set(0, -winH * 0.5 - 0.06, 0.08);
    wg.add(sill);

    // Louvered wooden French shutters (volets persiennes) folded open beside window
    if (opts.shutters !== false) {
      const shW = winW * 0.47;
      for (const sh of [-1, 1]) {
        const shutter = new THREE.Mesh(
          new THREE.BoxGeometry(shW, winH * 1.01, 0.055),
          shutterMat
        );
        shutter.position.set(sh * (winW * 0.5 + shW * 0.5 + 0.03), 0, 0.055);
        shutter.rotation.y = -sh * 0.08;
        shutter.castShadow = true;
        wg.add(shutter);
      }
    }

    // Wrought-iron Juliette balcony (garde-corps) on upper French windows
    if (opts.balcony) {
      const railH = Math.min(0.62, winH * 0.38);
      const railW = winW + 0.12;
      const barY = -winH * 0.5 + railH;
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.045, 0.045), materials.ironMat);
      topBar.position.set(0, barY, 0.15);
      wg.add(topBar);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.035, 0.04), materials.ironMat);
      botBar.position.set(0, -winH * 0.5 + 0.04, 0.15);
      wg.add(botBar);
      for (let b = -2; b <= 2; b++) {
        const pick = new THREE.Mesh(new THREE.BoxGeometry(0.032, railH, 0.032), materials.ironMat);
        pick.position.set((b / 2) * (railW * 0.44), -winH * 0.5 + railH * 0.5, 0.15);
        wg.add(pick);
      }
    }

    // Terracotta window flower box overflowing with Monet geraniums!
    if (opts.flowerBox) {
      const boxW = winW * 0.88;
      const fbox = new THREE.Mesh(new THREE.BoxGeometry(boxW, 0.17, 0.18), materials.terracottaMat);
      fbox.position.set(0, -winH * 0.5 + 0.08, 0.14);
      wg.add(fbox);
      const greens = new THREE.Mesh(new THREE.BoxGeometry(boxW * 0.96, 0.14, 0.2), materials.geraniumLeafMat);
      greens.position.set(0, -winH * 0.5 + 0.2, 0.15);
      wg.add(greens);
      for (let f = -2; f <= 2; f++) {
        const bloom = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.085 + (Math.abs(f) % 2) * 0.02, 0),
          f % 2 === 0 ? materials.geraniumRedMat : materials.geraniumPinkMat
        );
        bloom.position.set(f * (boxW * 0.2), -winH * 0.5 + 0.27 + (f % 2) * 0.03, 0.17);
        wg.add(bloom);
      }
    }

    group.add(wg);
  };

  if (isChurch) {
    // -----------------------------------------------------------------------
    // GRAND FRENCH VILLAGE CHURCH (Vétheuil / Vernon Normandy Style)
    // -----------------------------------------------------------------------
    // Stone nave buttresses along both long walls
    for (const side of [-1, 1]) {
      const fz = side * (d * 0.5 + 0.22);
      for (const u of [-0.42, -0.14, 0.14, 0.42]) {
        addBox(0.55, wallH * 0.86, 0.46, u * w, wallH * 0.43, fz, stoneMat, true, true);
        // Sloped stone buttress weather-cap
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.14, 0.5), stoneMat);
        cap.position.set(u * w, wallH * 0.86 + 0.05, fz - side * 0.03);
        cap.rotation.x = side * 0.42;
        group.add(cap);
      }
      // Tall arched lancet windows between buttresses
      for (const u of [-0.28, 0, 0.28]) {
        if (side === 1 && u === 0) continue; // Main church portal goes here
        addFrenchWindow(u * w, plinthH + mainWallH * 0.54, side * (d * 0.5), side, 0.72, 2.35, { shutters: false });
      }
    }

    // Grand Arched Stone Church Portal & Double Oak Doors on front facade
    const doorW = 1.68;
    const doorH = 2.65;
    const frontZ = d * 0.5;
    addBox(doorW + 0.52, doorH + 0.35, 0.34, 0, plinthH + doorH * 0.5 + 0.08, frontZ + 0.08, stoneMat, true, true);
    addBox(doorW, doorH, 0.16, 0, plinthH + doorH * 0.5, frontZ + 0.19, materials.doorMat, false, true);
    // Stone stoop steps (perron)
    addBox(doorW + 1.1, 0.34, 0.95, 0, plinthH * 0.32, frontZ + 0.52, stoneMat, false, true);
    addBox(doorW + 1.45, 0.22, 1.32, 0, plinthH * 0.1, frontZ + 0.68, stoneMat, false, true);

    // Circular Rose Window (Rosace) high above the church portal!
    const roseY = plinthH + mainWallH * 0.78;
    const roseRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.11, 8, 18), stoneMat);
    roseRing.position.set(0, roseY, frontZ + 0.06);
    group.add(roseRing);
    const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(0.58, 16), materials.windowMat);
    roseGlass.position.set(0, roseY, frontZ + 0.07);
    group.add(roseGlass);

    // Soaring Vétheuil Stone Belltower, Corner Quoins, Louvered Belfry & Tall Slate Spire!
    const towerW = 0.64 * s;
    const towerH = 2.55 * s;
    const towerX = w * 0.38;
    addBox(towerW, towerH + 3.8, towerW, towerX, (towerH - 3.8) * 0.5, 0, stoneMat, true, true);
    // Belltower cornice & stone parapet ledge
    addBox(towerW + 0.34, 0.24, towerW + 0.34, towerX, towerH - 0.1, 0, stoneMat, true, true);
    addBox(towerW + 0.22, 0.16, towerW + 0.22, towerX, towerH * 0.68, 0, stoneMat, false, true);

    // Dark recessed louvered belfry openings on all 4 sides of the tower
    for (let f = 0; f < 4; f++) {
      const ang = (f / 4) * Math.PI * 2;
      const bx = towerX + Math.sin(ang) * (towerW * 0.5 + 0.03);
      const bz = Math.cos(ang) * (towerW * 0.5 + 0.03);
      const belf = new THREE.Mesh(new THREE.BoxGeometry(towerW * 0.42, towerH * 0.18, 0.08), materials.belfryMat);
      belf.position.set(bx, towerH * 0.83, bz);
      belf.rotation.y = ang;
      group.add(belf);
    }

    // Steep faceted slate spire
    const spireH = 1.95 * s;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(towerW * 0.74, spireH, 4), materials.slateRoofMat);
    spire.rotation.y = Math.PI * 0.25;
    spire.position.set(towerX, towerH + spireH * 0.5, 0);
    spire.castShadow = true;
    group.add(spire);

    // Wrought-iron cross finial crowning the spire!
    const crossBaseY = towerH + spireH + 0.28;
    addBox(0.08, 0.85, 0.08, towerX, crossBaseY, 0, materials.ironMat, false, false);
    addBox(0.52, 0.08, 0.08, towerX, crossBaseY + 0.18, 0, materials.ironMat, false, false);
  } else {
    // -----------------------------------------------------------------------
    // GRAND FRENCH COUNTRY HOUSE / GIVERNY FARMHOUSE / NORMANDY TOWNHOUSE
    // -----------------------------------------------------------------------
    const winW = Math.min(1.08, 0.24 * s);
    const winH = Math.min(1.62, 0.38 * s);
    const groundWinY = plinthH + (stories === 2 ? mainWallH * 0.25 : mainWallH * 0.52);
    const upperWinY = plinthH + mainWallH * 0.75;

    for (const side of [-1, 1]) {
      const faceZ = side * (d * 0.5);
      // Ground floor bays
      for (const u of [-0.31, 0, 0.31]) {
        if (side === 1 && u === 0) {
          // Arched French Entry Doorway + Stone Surround + Stone Stoop Steps!
          const doorW = Math.min(1.22, w * 0.18);
          const doorH = Math.min(2.25, mainWallH * (stories === 2 ? 0.44 : 0.74));
          const doorCenterY = plinthH + doorH * 0.5;
          addBox(doorW + 0.3, doorH + 0.2, 0.16, 0, doorCenterY + 0.06, faceZ + 0.04, stoneMat, false, true);
          addBox(doorW, doorH, 0.1, 0, doorCenterY, faceZ + 0.09, materials.doorMat, false, true);
          // Transom fanlight glass above the door
          addBox(doorW * 0.86, 0.28, 0.09, 0, plinthH + doorH - 0.22, faceZ + 0.11, materials.windowMat, false, false);
          // Limestone entry stoop steps (perron)
          addBox(doorW + 0.72, 0.34, 0.75, 0, plinthH * 0.52, faceZ + 0.38, stoneMat, true, true);
          addBox(doorW + 1.02, 0.24, 1.12, 0, plinthH * 0.16, faceZ + 0.56, stoneMat, false, true);
          // Optional Giverny climbing pink rose trellis framing the front door (painterly vine sprays!)
          if (house.hasRoseTrellis) {
            for (const tx of [-1, 1]) {
              const rx = tx * (doorW * 0.5 + 0.32);
              addBox(0.07, doorH + 0.5, 0.07, rx, plinthH + (doorH + 0.5) * 0.5, faceZ + 0.16, timberMat, false, false);
              // Organic painterly climbing rose vine cards hugging each trellis post
              const vineCard = new THREE.Mesh(
                new THREE.PlaneGeometry(0.68, doorH + 0.42),
                materials.climbingRoseMat
              );
              vineCard.position.set(rx + tx * 0.04, plinthH + (doorH + 0.42) * 0.5 + 0.06, faceZ + 0.22);
              vineCard.rotation.y = tx * -0.18;
              group.add(vineCard);

              const vineSide = new THREE.Mesh(
                new THREE.PlaneGeometry(0.55, doorH + 0.28),
                materials.climbingRoseMat
              );
              vineSide.position.set(rx + tx * 0.12, plinthH + (doorH + 0.28) * 0.5 + 0.1, faceZ + 0.16);
              vineSide.rotation.y = tx * 1.15;
              group.add(vineSide);
            }
            // Trellis arch lintel overhead draped with painterly rose garland
            addBox(doorW + 0.84, 0.08, 0.2, 0, plinthH + doorH + 0.42, faceZ + 0.18, timberMat, false, false);
            const topGarland = new THREE.Mesh(
              new THREE.PlaneGeometry(0.64, doorW + 0.92),
              materials.climbingRoseMat
            );
            topGarland.rotation.z = Math.PI * 0.5;
            topGarland.position.set(0, plinthH + doorH + 0.48, faceZ + 0.25);
            group.add(topGarland);
          }
        } else {
          addFrenchWindow(u * w, groundWinY, faceZ, side, winW, winH, {
            shutters: true,
            flowerBox: side === 1,
          });
        }
      }

      // Second story tall French windows with Juliette balconies & flower boxes!
      if (stories === 2) {
        for (const u of [-0.31, 0, 0.31]) {
          addFrenchWindow(u * w, upperWinY, faceZ, side, winW * 0.96, winH * 1.04, {
            shutters: true,
            balcony: house.hasBalcony && (side === 1 || u === 0),
            flowerBox: side === 1 && u === 0,
          });
        }
      }
    }

    // Side gable-end windows (upper attic loft + middle floor)
    for (const gx of [-1, 1]) {
      const sideFaceX = gx * (w * 0.5);
      const loftY = wallH + roofH * 0.34;
      const loftWin = new THREE.Mesh(new THREE.BoxGeometry(0.07, winH * 0.58, winW * 0.72), materials.windowMat);
      loftWin.position.set(sideFaceX + gx * 0.02, loftY, 0);
      group.add(loftWin);
      const loftSill = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, winW * 0.92), stoneMat);
      loftSill.position.set(sideFaceX + gx * 0.06, loftY - winH * 0.31, 0);
      group.add(loftSill);
    }

    // Pitched French Roof Dormer Windows (lucarnes) projecting out of the front roof slope!
    if (house.hasDormers) {
      const dormerY = wallH + roofH * 0.38;
      const dormerZ = d * 0.33;
      const dormW = Math.min(1.25, w * 0.18);
      const dormH = Math.min(1.25, roofH * 0.45);
      for (const du of [-0.26, 0.26]) {
        const dx = du * w;
        // Dormer plaster box
        addBox(dormW, dormH, 1.15, dx, dormerY, dormerZ - 0.12, wallMat, true, true);
        // Mini French window on dormer face
        const dPane = new THREE.Mesh(new THREE.BoxGeometry(dormW * 0.62, dormH * 0.66, 0.07), materials.windowMat);
        dPane.position.set(dx, dormerY - 0.04, dormerZ + 0.46);
        group.add(dPane);
        // Mini pitched roof cap over dormer
        const dRoof = new THREE.Mesh(new THREE.ConeGeometry(dormW * 0.82, 0.62, 4), roofMat);
        dRoof.rotation.y = Math.PI * 0.25;
        dRoof.scale.set(1.0, 1.0, 1.25);
        dRoof.position.set(dx, dormerY + dormH * 0.5 + 0.26, dormerZ - 0.04);
        dRoof.castShadow = true;
        group.add(dRoof);
      }
    }

    // Ornate Stepped French Stone/Brick Chimney with Cornice Cap & Terracotta Chimney Pots (mitrons)!
    const chimW = Math.max(0.68, 0.17 * s);
    const chimH = roofH + 1.05;
    const chimX = -w * 0.32;
    const chimZ = -d * 0.12;
    const chimTopY = wallH + chimH * 0.62 + 0.55;
    addBox(chimW, chimH, chimW, chimX, wallH + chimH * 0.42, chimZ, materials.chimneyMat, true, true);
    // Stepped stone cornice collar at top of chimney
    addBox(chimW + 0.22, 0.16, chimW + 0.22, chimX, chimTopY, chimZ, stoneMat, true, true);
    // Twin terracotta chimney pots (mitrons)
    for (const po of [-0.16, 0.16]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 0.38, 7), materials.terracottaMat);
      pot.position.set(chimX + po, chimTopY + 0.26, chimZ);
      pot.castShadow = true;
      group.add(pot);
    }
  }

  return {
    mesh: group,
    collider: {
      type: "obb",
      x: house.x,
      z: house.z,
      cosA: Math.cos(-house.angle),
      sinA: Math.sin(-house.angle),
      hx: w * 0.5 + 0.24,
      hz: d * 0.5 + 0.32,
    },
  };
}

/**
 * Helper: builds a curved vertical arch ribbon/girder following the exact bridge arch equation.
 */
function createCurvedBridgeRibbonGeo(halfSpan, baseDeckY, archRise, topOff, botOff, thickness, segs = 28) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const halfT = thickness * 0.5;

  const archY = (t) => baseDeckY + archRise * Math.cos(t * Math.PI * 0.5) ** 2;

  // Build extruded quad strip (front face, back face, top face, bottom face)
  for (let i = 0; i <= segs; i++) {
    const frac = i / segs;
    const t = frac * 2 - 1;
    const u = t * halfSpan;
    const y = archY(t);
    const yt = y + topOff;
    const yb = y + botOff;
    // 4 ring verts per slice: 0=topFront, 1=botFront, 2=botBack, 3=topBack
    positions.push(
      u, yt,  halfT,
      u, yb,  halfT,
      u, yb, -halfT,
      u, yt, -halfT
    );
    const uvU = frac * 4.0;
    uvs.push(uvU, 1, uvU, 0, uvU, 0, uvU, 1);
  }
  for (let i = 0; i < segs; i++) {
    const a = i * 4;
    const b = (i + 1) * 4;
    // Front (+Z)
    indices.push(a + 0, a + 1, b + 0, a + 1, b + 1, b + 0);
    // Bottom
    indices.push(a + 1, a + 2, b + 1, a + 2, b + 2, b + 1);
    // Back (-Z)
    indices.push(a + 2, a + 3, b + 2, a + 3, b + 3, b + 2);
    // Top
    indices.push(a + 3, a + 0, b + 3, a + 0, b + 0, b + 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an iconic Monet Giverny Japanese Arched Footbridge (Le Pont Japonais)
 * or a textured Normandy Stone Arch Bridge whose deck exactly matches sampleBridgeSurface(x, z)!
 */
function buildArchedBridge(spec, materials) {
  const group = new THREE.Group();
  group.position.set(spec.x, 0, spec.z);
  group.rotation.y = -spec.angle;

  const isJapanese = spec.style === "japanese" || spec.style === "giverny";
  const span = spec.halfSpan * 2;
  const deckW = spec.deckHalfWidth * 2;
  const archY = (t) => spec.baseDeckY + spec.archRise * Math.cos(t * Math.PI * 0.5) ** 2;

  if (isJapanese) {
    // -----------------------------------------------------------------------
    // ICONIC MONET GIVERNY JAPANESE ARCHED BRIDGE (Le Pont Japonais)
    // -----------------------------------------------------------------------
    const segs = 30;
    const plankLen = span / segs + 0.04;
    for (let i = 0; i < segs; i++) {
      const u0 = -spec.halfSpan + (i / segs) * span;
      const u1 = -spec.halfSpan + ((i + 1) / segs) * span;
      const uMid = (u0 + u1) * 0.5;
      const y0 = archY(u0 / spec.halfSpan);
      const y1 = archY(u1 / spec.halfSpan);
      const yMid = (y0 + y1) * 0.5;
      const pitch = Math.atan2(y1 - y0, u1 - u0);

      const plank = new THREE.Mesh(
        new THREE.BoxGeometry(plankLen, 0.14, deckW - 0.14),
        materials.bridgeWoodMat
      );
      plank.position.set(uMid, yMid - 0.075, 0);
      plank.rotation.z = pitch;
      plank.castShadow = true;
      plank.receiveShadow = true;
      group.add(plank);
    }

    // Continuous deep curved verdigris arch stringer girders & lower curbs on both sides
    for (const side of [-1, 1]) {
      const zSide = side * (spec.deckHalfWidth - 0.08);
      const girderGeo = createCurvedBridgeRibbonGeo(
        spec.halfSpan + 0.18,
        spec.baseDeckY,
        spec.archRise,
        0.04,
        -0.36,
        0.16,
        30
      );
      const girder = new THREE.Mesh(girderGeo, materials.givernyGreenMat);
      girder.position.z = zSide;
      girder.castShadow = true;
      girder.receiveShadow = true;
      group.add(girder);

      // Subtle cerulean-viridian curved soffit trim underneath girder (Monet water reflection accent!)
      const soffitGeo = createCurvedBridgeRibbonGeo(
        spec.halfSpan,
        spec.baseDeckY,
        spec.archRise,
        -0.34,
        -0.44,
        0.19,
        28
      );
      const soffit = new THREE.Mesh(soffitGeo, materials.givernyShadowMat);
      soffit.position.z = zSide;
      group.add(soffit);

      // Curved Japanese Triple-Rail Balustrade (Top kasagi rail, Middle nuki rail, Lower curb rail)
      const topPts = [];
      const midPts = [];
      const lowPts = [];
      const railSamples = 24;
      for (let i = 0; i <= railSamples; i++) {
        const frac = i / railSamples;
        const t = frac * 2 - 1;
        // Extend top handrail gracefully past the end posts with subtle upward Japanese flare!
        const flareU = (t < -0.95 ? -0.35 : t > 0.95 ? 0.35 : 0);
        const flareY = (Math.abs(t) > 0.92 ? 0.07 : 0);
        const u = t * spec.halfSpan;
        const y = archY(t);
        topPts.push(new THREE.Vector3(u + flareU, y + 0.98 + flareY, zSide));
        midPts.push(new THREE.Vector3(u + flareU * 0.45, y + 0.56, zSide));
        lowPts.push(new THREE.Vector3(u, y + 0.18, zSide));
      }

      const addCurvedRail = (pts, radius, mat) => {
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 30, radius, 8, false),
          mat
        );
        tube.castShadow = true;
        tube.receiveShadow = true;
        group.add(tube);
      };
      addCurvedRail(topPts, 0.072, materials.givernyGreenMat);
      addCurvedRail(midPts, 0.048, materials.givernyGreenMat);
      addCurvedRail(lowPts, 0.042, materials.givernyGreenMat);

      // Vertical square Japanese posts (hashira) with stepped plinth collars & rounded giboshi finials!
      const postCount = 10;
      for (let i = 0; i <= postCount; i++) {
        const t = (i / postCount) * 2 - 1;
        const u = t * spec.halfSpan;
        const y = archY(t);
        const isEnd = i === 0 || i === postCount;
        const isMajor = isEnd || i % 2 === 0;
        const pW = isEnd ? 0.16 : isMajor ? 0.13 : 0.075;
        const pH = isEnd ? 1.12 : isMajor ? 1.04 : 0.94;

        const post = new THREE.Mesh(
          new THREE.BoxGeometry(pW, pH, pW),
          materials.givernyGreenMat
        );
        post.position.set(u, y + pH * 0.5 - 0.04, zSide);
        post.castShadow = true;
        post.receiveShadow = true;
        group.add(post);

        if (isMajor) {
          // Stepped decorative Japanese post cap & rounded giboshi finial
          const collar = new THREE.Mesh(
            new THREE.BoxGeometry(pW + 0.06, 0.06, pW + 0.06),
            materials.givernyShadowMat
          );
          collar.position.set(u, y + pH - 0.02, zSide);
          group.add(collar);

          const finial = new THREE.Mesh(
            new THREE.SphereGeometry(pW * 0.56, 8, 6),
            materials.givernyFinialMat
          );
          finial.scale.set(1, 1.28, 1);
          finial.position.set(u, y + pH + (isEnd ? 0.09 : 0.06), zSide);
          finial.castShadow = true;
          group.add(finial);
        }
      }

      // Sturdy timber support pilings with cross-beams dipping gracefully into the pond/river
      for (const frac of [-0.62, -0.24, 0.24, 0.62]) {
        const u = frac * spec.halfSpan;
        const y = archY(frac);
        const pileH = Math.max(1.4, y - (WATER_LEVEL - 2.4));
        const pile = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.17, pileH, 8),
          materials.timberMat
        );
        pile.position.set(u, y - pileH * 0.5 - 0.22, side * (spec.deckHalfWidth - 0.22));
        pile.castShadow = true;
        group.add(pile);
      }

      // Painterly Monet Giverny hanging wisteria curtains draping gracefully off pond bridge corners!
      if (spec.hasWisteria) {
        for (const endSign of [-1, 1]) {
          const uBase = endSign * (spec.halfSpan - 1.05);
          const yBase = archY(endSign * 0.88);
          const wCard = new THREE.Mesh(
            new THREE.PlaneGeometry(1.95, 1.45),
            materials.wisteriaCurtainMat
          );
          wCard.position.set(uBase, yBase + 0.56, zSide + side * 0.18);
          wCard.rotation.x = side * 0.14;
          group.add(wCard);

          const wCardEnd = new THREE.Mesh(
            new THREE.PlaneGeometry(1.35, 1.25),
            materials.wisteriaCurtainMat
          );
          wCardEnd.position.set(endSign * (spec.halfSpan - 0.15), spec.baseDeckY + 0.62, zSide + side * 0.12);
          wCardEnd.rotation.y = endSign * 0.72;
          group.add(wCardEnd);
        }
      }
    }

    // Cut-limestone bank abutments seating both ends smoothly into the grassy shores
    for (const endSign of [-1, 1]) {
      const abut = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.85, deckW + 0.65),
        materials.stoneMat
      );
      abut.position.set(endSign * (spec.halfSpan + 0.32), spec.baseDeckY - 0.92, 0);
      abut.castShadow = true;
      abut.receiveShadow = true;
      group.add(abut);
    }
  } else {
    // -----------------------------------------------------------------------
    // NORMANDY CUT-STONE ARCH BRIDGE (Painted Impressionist Limestone Masonry!)
    // -----------------------------------------------------------------------
    const segs = 26;
    const plankLen = span / segs + 0.08;
    for (let i = 0; i < segs; i++) {
      const u0 = -spec.halfSpan + (i / segs) * span;
      const u1 = -spec.halfSpan + ((i + 1) / segs) * span;
      const uMid = (u0 + u1) * 0.5;
      const y0 = archY(u0 / spec.halfSpan);
      const y1 = archY(u1 / spec.halfSpan);
      const yMid = (y0 + y1) * 0.5;
      const pitch = Math.atan2(y1 - y0, u1 - u0);

      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(plankLen, 0.44, deckW),
        materials.stoneMat
      );
      slab.position.set(uMid, yMid - 0.22, 0);
      slab.rotation.z = pitch;
      slab.castShadow = true;
      slab.receiveShadow = true;
      group.add(slab);
    }

    // Sculpted arched stone parapet walls, overhanging coping slabs, voussoir rings & pilasters!
    for (const side of [-1, 1]) {
      const zSide = side * (spec.deckHalfWidth - 0.14);

      // Solid curved masonry parapet wall
      const parapetGeo = createCurvedBridgeRibbonGeo(
        spec.halfSpan + 0.2,
        spec.baseDeckY,
        spec.archRise,
        0.92,
        -0.55,
        0.3,
        28
      );
      const parapet = new THREE.Mesh(parapetGeo, materials.stoneMat);
      parapet.position.z = zSide;
      parapet.castShadow = true;
      parapet.receiveShadow = true;
      group.add(parapet);

      // Overhanging beveled stone coping cap on top of parapet
      const copingGeo = createCurvedBridgeRibbonGeo(
        spec.halfSpan + 0.28,
        spec.baseDeckY,
        spec.archRise,
        1.04,
        0.9,
        0.42,
        28
      );
      const coping = new THREE.Mesh(copingGeo, materials.stoneCopingMat);
      coping.position.z = zSide;
      coping.castShadow = true;
      coping.receiveShadow = true;
      group.add(coping);

      // Decorative protruding stone voussoirs & taller central keystone along the arch face!
      for (let v = -8; v <= 8; v++) {
        const t = v / 9.2;
        const u = t * spec.halfSpan;
        const y = archY(t);
        const yNext = archY(Math.min(1, t + 0.05));
        const slope = Math.atan2(yNext - y, 0.05 * spec.halfSpan);
        const isKey = v === 0;
        const voussoir = new THREE.Mesh(
          new THREE.BoxGeometry(isKey ? 0.48 : 0.36, isKey ? 0.56 : 0.4, 0.12),
          materials.stoneCopingMat
        );
        voussoir.position.set(u, y - 0.32, zSide + side * 0.16);
        voussoir.rotation.z = slope;
        group.add(voussoir);
      }

      // Square stone pilaster piers with pyramidal caps at ends & quarter-spans
      for (const frac of [-1.0, -0.5, 0.0, 0.5, 1.0]) {
        const u = frac * spec.halfSpan;
        const y = archY(frac);
        const isEnd = Math.abs(frac) === 1.0;
        const pW = isEnd ? 0.52 : 0.4;
        const pil = new THREE.Mesh(new THREE.BoxGeometry(pW, 1.25, pW), materials.stoneMat);
        pil.position.set(u, y + 0.54, zSide);
        pil.castShadow = true;
        pil.receiveShadow = true;
        group.add(pil);

        const cap = new THREE.Mesh(new THREE.ConeGeometry(pW * 0.78, 0.26, 4), materials.stoneCopingMat);
        cap.rotation.y = Math.PI * 0.25;
        cap.position.set(u, y + 1.28, zSide);
        group.add(cap);
      }

      // Heavy masonry river piers beneath the arch
      for (const frac of [-0.62, 0.62]) {
        const u = frac * spec.halfSpan;
        const y = archY(frac);
        const pierH = Math.max(1.8, y - (WATER_LEVEL - 2.6));
        const pier = new THREE.Mesh(
          new THREE.BoxGeometry(1.15, pierH, 0.85),
          materials.stoneMat
        );
        pier.position.set(u, y - pierH * 0.5 - 0.28, side * (spec.deckHalfWidth - 0.45));
        pier.castShadow = true;
        pier.receiveShadow = true;
        group.add(pier);
      }
    }
  }

  return group;
}

/**
 * Populates a Giverny Lilypad Pond with:
 * - Curated ring of cascading Garden-Style Weeping Willows framing the banks & Japanese bridge
 * - Dense Monet Nymphéas floating lily pad bands & multi-petal 3D water lilies with golden stamens
 * - Lush Giverny pond-bank irises & tall water sedges
 * - Mossy garden stones nestled along the shores
 */
const LOD_PLASTER_PALETTE = ["#f5e4c6", "#ebc6b6", "#ebd0a4", "#efe9dc", "#f2cfb0", "#e2d6c2"];
const LOD_ROOF_PALETTE = ["#b85437", "#c47148", "#53657b", "#9e4b3c", "#645e78"];
const LOD_TMP_COLOR = new THREE.Color();
const LOD_TMP_MAT = new THREE.Matrix4();
const LOD_TMP_POS = new THREE.Vector3();
const LOD_TMP_QUAT = new THREE.Quaternion();
const LOD_TMP_EULER = new THREE.Euler();
const LOD_TMP_SCALE = new THREE.Vector3();

function paintGeometryColor(geo, hexColor) {
  LOD_TMP_COLOR.set(hexColor);
  const count = geo.attributes.position.count;
  const cols = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    cols[i * 3] = LOD_TMP_COLOR.r;
    cols[i * 3 + 1] = LOD_TMP_COLOR.g;
    cols[i * 3 + 2] = LOD_TMP_COLOR.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  for (const attr of Object.keys(geo.attributes)) {
    if (attr !== "position" && attr !== "normal" && attr !== "uv" && attr !== "color") {
      geo.deleteAttribute(attr);
    }
  }
  if (!geo.attributes.normal) geo.computeVertexNormals();
  if (!geo.attributes.uv) {
    geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * 2), 2));
  }
  return geo;
}

function buildVillageLod1Group(hub, materials) {
  const group = new THREE.Group();
  group.name = `VillageLod1_${hub.key}`;
  const structParts = [];
  const winParts = [];

  const pushBox = (list, bw, bh, bd, lx, ly, lz, hex, houseMat, rx = 0) => {
    const g = new THREE.BoxGeometry(bw, bh, bd);
    if (rx !== 0) g.rotateX(rx);
    g.translate(lx, ly, lz);
    g.applyMatrix4(houseMat);
    paintGeometryColor(g, hex);
    list.push(g);
  };

  for (const house of hub.houses) {
    const baseY = baseTerrainHeightAt(house.x, house.z);
    LOD_TMP_EULER.set(0, house.angle, 0);
    LOD_TMP_QUAT.setFromEuler(LOD_TMP_EULER);
    LOD_TMP_POS.set(house.x, baseY, house.z);
    LOD_TMP_SCALE.set(1, 1, 1);
    const houseMat = LOD_TMP_MAT.compose(LOD_TMP_POS, LOD_TMP_QUAT, LOD_TMP_SCALE).clone();

    const s = house.scale;
    const isChurch = house.isChurch;
    const stories = house.stories ?? 2;
    const w = 1.92 * s;
    const d = 1.32 * s;
    const wallH = (isChurch ? 1.48 : stories === 2 ? 1.42 : 1.04) * s;
    const roofH = (isChurch ? 0.92 : 0.78) * s;
    const plinthH = 0.62;
    const plasterHex = LOD_PLASTER_PALETTE[house.plasterIdx % LOD_PLASTER_PALETTE.length];
    const roofHex = isChurch ? "#4a5d75" : LOD_ROOF_PALETTE[house.roofIdx % LOD_ROOF_PALETTE.length];

    // Plinth & main walls
    pushBox(structParts, w + 0.18, plinthH + 3.0, d + 0.18, 0, (plinthH - 3.0) * 0.5, 0, "#e4dccb", houseMat);
    const mainWallH = wallH - plinthH;
    pushBox(structParts, w, mainWallH + 0.08, d, 0, plinthH + mainWallH * 0.5, 0, plasterHex, houseMat);

    // Gable end prism
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-d * 0.5, 0);
    roofShape.lineTo(0, roofH);
    roofShape.lineTo(d * 0.5, 0);
    roofShape.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(roofShape, { depth: w, bevelEnabled: false });
    gableGeo.rotateY(Math.PI * 0.5);
    gableGeo.translate(-w * 0.5, wallH, 0);
    gableGeo.applyMatrix4(houseMat);
    paintGeometryColor(gableGeo, plasterHex);
    structParts.push(gableGeo);

    // Overhanging pitched roof panels
    const overhangX = 0.44;
    const overhangZ = 0.36;
    const slopeLen = Math.hypot(d * 0.5 + overhangZ, roofH + 0.14);
    const slopeAngle = Math.atan2(roofH, d * 0.5);
    for (const side of [-1, 1]) {
      pushBox(
        structParts,
        w + overhangX * 2,
        0.16,
        slopeLen,
        0,
        wallH + roofH * 0.5 + 0.02,
        side * (d * 0.25 + overhangZ * 0.45),
        roofHex,
        houseMat,
        side * slopeAngle
      );
    }

    if (isChurch) {
      const towerW = 0.64 * s;
      const towerH = 2.55 * s;
      const towerX = w * 0.38;
      pushBox(structParts, towerW, towerH + 3.0, towerW, towerX, (towerH - 3.0) * 0.5, 0, "#e4dccb", houseMat);
      pushBox(structParts, towerW + 0.06, towerH * 0.18, towerW + 0.06, towerX, towerH * 0.83, 0, "#485566", houseMat);
      const spireH = 1.95 * s;
      const spireGeo = new THREE.ConeGeometry(towerW * 0.74, spireH, 4);
      spireGeo.rotateY(Math.PI * 0.25);
      spireGeo.translate(towerX, towerH + spireH * 0.5, 0);
      spireGeo.applyMatrix4(houseMat);
      paintGeometryColor(spireGeo, "#4a5d75");
      structParts.push(spireGeo);
    } else {
      const chimW = Math.max(0.68, 0.17 * s);
      const chimH = roofH + 1.05;
      pushBox(structParts, chimW, chimH, chimW, -w * 0.32, wallH + chimH * 0.42, -d * 0.12, "#c9896b", houseMat);
    }

    // Discrete French casement windows & entry door matching LOD0 facade bays
    if (isChurch) {
      for (const side of [-1, 1]) {
        for (const u of [-0.28, 0, 0.28]) {
          if (side === 1 && u === 0) {
            pushBox(structParts, 1.68, 2.65, 0.14, 0, plinthH + 1.325, side * (d * 0.5 + 0.04), "#6e4d3a", houseMat);
            continue;
          }
          const wg = new THREE.PlaneGeometry(0.72, 2.35);
          if (side < 0) wg.rotateY(Math.PI);
          wg.translate(u * w, plinthH + mainWallH * 0.54, side * (d * 0.5 + 0.04));
          wg.applyMatrix4(houseMat);
          winParts.push(wg);
        }
      }
    } else {
      const winW = Math.min(1.08, 0.24 * s);
      const winH = Math.min(1.62, 0.38 * s);
      const groundWinY = plinthH + (stories === 2 ? mainWallH * 0.25 : mainWallH * 0.52);
      const upperWinY = plinthH + mainWallH * 0.75;
      for (const side of [-1, 1]) {
        for (const u of [-0.31, 0, 0.31]) {
          if (side === 1 && u === 0) {
            const doorW = Math.min(1.22, w * 0.18);
            const doorH = Math.min(2.25, mainWallH * (stories === 2 ? 0.44 : 0.74));
            pushBox(structParts, doorW, doorH, 0.1, 0, plinthH + doorH * 0.5, side * (d * 0.5 + 0.03), "#6e4d3a", houseMat);
          } else {
            const wg = new THREE.PlaneGeometry(winW, winH);
            if (side < 0) wg.rotateY(Math.PI);
            wg.translate(u * w, groundWinY, side * (d * 0.5 + 0.04));
            wg.applyMatrix4(houseMat);
            winParts.push(wg);
          }
          if (stories === 2) {
            const wg2 = new THREE.PlaneGeometry(winW * 0.96, winH * 1.04);
            if (side < 0) wg2.rotateY(Math.PI);
            wg2.translate(u * w, upperWinY, side * (d * 0.5 + 0.04));
            wg2.applyMatrix4(houseMat);
            winParts.push(wg2);
          }
        }
      }
    }
  }

  if (structParts.length > 0) {
    const mergedStruct = mergeSimpleGeometries(structParts);
    mergedStruct.computeBoundingSphere();
    const structMesh = new THREE.Mesh(mergedStruct, materials.lodStructureMat);
    structMesh.castShadow = false;
    structMesh.receiveShadow = true;
    structMesh.matrixAutoUpdate = false;
    group.add(structMesh);
  }
  if (winParts.length > 0) {
    const mergedWins = mergeSimpleGeometries(winParts);
    mergedWins.computeBoundingSphere();
    const winMesh = new THREE.Mesh(mergedWins, materials.windowMatLod1);
    winMesh.castShadow = false;
    winMesh.receiveShadow = false;
    winMesh.matrixAutoUpdate = false;
    group.add(winMesh);
  }
  return group;
}

function buildArchedBridgeLod1Mesh(spec, materials) {
  const isJapanese = spec.style === "japanese" || spec.style === "giverny";
  const parts = [];
  const deckW = spec.deckHalfWidth * 2;
  const deckHex = isJapanese ? "#d8ccb8" : "#e4dccb";
  const railHex = isJapanese ? "#9ec8b2" : "#efe8d8";

  const deckGeo = createCurvedBridgeRibbonGeo(spec.halfSpan, spec.baseDeckY, spec.archRise, 0.0, -0.32, deckW, 8);
  paintGeometryColor(deckGeo, deckHex);
  parts.push(deckGeo);

  for (const side of [-1, 1]) {
    const zSide = side * (spec.deckHalfWidth - 0.1);
    const railGeo = createCurvedBridgeRibbonGeo(
      spec.halfSpan + 0.15,
      spec.baseDeckY,
      spec.archRise,
      0.98,
      0.16,
      isJapanese ? 0.14 : 0.3,
      8
    );
    railGeo.translate(0, 0, zSide);
    paintGeometryColor(railGeo, railHex);
    parts.push(railGeo);
  }

  for (const endSign of [-1, 1]) {
    const abut = new THREE.BoxGeometry(1.1, 1.85, deckW + 0.55);
    abut.translate(endSign * (spec.halfSpan + 0.32), spec.baseDeckY - 0.92, 0);
    paintGeometryColor(abut, "#e4dccb");
    parts.push(abut);
  }

  const merged = mergeSimpleGeometries(parts);
  merged.computeBoundingSphere();
  const mesh = new THREE.Mesh(merged, materials.lodStructureMat);
  mesh.position.set(spec.x, 0, spec.z);
  mesh.rotation.y = -spec.angle;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.updateMatrixWorld();
  return mesh;
}

function getPondWillows(pond, randOverride = null) {
  const rand = randOverride ?? seededRand(pond.seed + 711);
  const b = pond.bridge;
  const nearBridgePath = (wx, wz, padU = 1.6, padV = 1.5) => {
    const dx = wx - b.x;
    const dz = wz - b.z;
    const u = dx * b.cosA + dz * b.sinA;
    const v = -dx * b.sinA + dz * b.cosA;
    return Math.abs(u) < b.halfSpan + padU && Math.abs(v) < b.deckHalfWidth + padV;
  };

  const willows = [];
  const willowCount = 10;
  for (let i = 0; i < willowCount; i++) {
    const theta = (i / willowCount) * Math.PI * 2 + 0.36 + (rand() - 0.5) * 0.26;
    const radScale = 1.18 + rand() * 0.24;
    const lu = Math.cos(theta) * pond.rx * radScale;
    const lv = Math.sin(theta) * pond.rz * radScale;
    const wx = pond.x + lu * pond.cosA - lv * pond.sinA;
    const wz = pond.z + lu * pond.sinA + lv * pond.cosA;

    if (nearBridgePath(wx, wz, 2.2, 2.5)) continue;
    const y = baseTerrainHeightAt(wx, wz);
    if (y < WATER_LEVEL + 0.08) continue;

    const toPondYaw = Math.atan2(pond.z - wz, pond.x - wx);
    const sc = 1.02 + rand() * 0.38;
    const sy = sc * (0.94 + rand() * 0.22);
    willows.push({
      x: wx,
      y: y - 0.16,
      z: wz,
      yaw: -toPondYaw + (rand() - 0.5) * 0.55,
      tiltZ: 0,
      sx: sc,
      sy,
      sz: sc,
      r: 0.86 + rand() * 0.18,
      g: 0.92 + rand() * 0.14,
      b: 0.84 + rand() * 0.14,
    });
  }
  return willows;
}

const _featInfo = { y: 0, riv: {}, pond: {} };
const _featBiome = {};
const _featPre = { y: 0, riv: _featInfo.riv, pond: _featInfo.pond, hubs: null };

function computeChunkFeatures(cx, cz) {
  const originX = cx * CHUNK_SIZE;
  const originZ = cz * CHUNK_SIZE;
  const seed = Math.abs(Math.imul(cx + 97, 73856093) ^ Math.imul(cz + 131, 19349663)) + 1875;
  const rand = seededRand(seed);

  const nearbyHubs = getVillageHubsNear(originX, originZ, CHUNK_SIZE * 0.85 + 36);
  const nearBridges = getBridgesNear(originX, originZ, CHUNK_SIZE * 0.85 + 12);
  _featPre.hubs = nearbyHubs;
  const nearAnyHouse = (wx, wz, pad = 2.6) => {
    for (let hIdx = 0; hIdx < nearbyHubs.length; hIdx++) {
      const houses = nearbyHubs[hIdx].houses;
      for (let j = 0; j < houses.length; j++) {
        const house = houses[j];
        const r = house.radius + pad;
        if ((house.x - wx) ** 2 + (house.z - wz) ** 2 < r * r) return true;
      }
    }
    return false;
  };

  const oaks = [];
  const poplars = [];
  const willows = [];
  const haystacks = [];
  const rocks = [];
  const colliders = [];
  const placedTrees = [];

  for (let i = 0; i < 54; i++) {
    const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
    const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
    const distOrigin = Math.hypot(wx, wz);

    if (distOrigin < 22) continue;
    if (wz < 6 && wz > -56 && Math.abs(wx) < 28) continue;

    baseTerrainInfoAt(wx, wz, _featInfo);
    const y = _featInfo.y;
    const riv = _featInfo.riv;
    const pond = _featInfo.pond;
    const wMask = Math.max(riv.channel, pond.basin);
    if (y < WATER_LEVEL + 0.14 && wMask > 0.04) continue;
    if (nearAnyHouse(wx, wz, 2.8)) continue;

    _featPre.y = y;
    sampleBiome(wx, wz, _featBiome, _featPre);
    if (_featBiome.pondBank > 0.22 || _featBiome.pond > 0.05) continue;

    let blocksBridge = false;
    for (let bIdx = 0; bIdx < nearBridges.length; bIdx++) {
      const b = nearBridges[bIdx];
      if (Math.hypot(wx - b.x, wz - b.z) < b.halfSpan + 2.8) {
        blocksBridge = true;
        break;
      }
    }
    if (blocksBridge) continue;

    let tooClose = false;
    for (let tIdx = 0; tIdx < placedTrees.length; tIdx++) {
      const pt = placedTrees[tIdx];
      const dx = wx - pt.x;
      const dz = wz - pt.z;
      if (dx * dx + dz * dz < pt.rSq) {
        tooClose = true;
        break;
      }
    }
    if (!tooClose) {
      for (let hIdx = 0; hIdx < haystacks.length; hIdx++) {
        const hs = haystacks[hIdx];
        const dx = wx - hs.x;
        const dz = wz - hs.z;
        if (dx * dx + dz * dz < 4.2 * 4.2) {
          tooClose = true;
          break;
        }
      }
    }

    const warmAccent = rand() < 0.22 ? 0.12 : 0.0;
    const cr = 0.78 + rand() * 0.26 + warmAccent;
    const cg = 0.84 + rand() * 0.20 + warmAccent * 0.35;
    const cb = 0.80 + rand() * 0.18 - warmAccent * 0.45;

    const inOpeningRightEdge = wz < 4 && wz > -48 && wx > 18 && wx < 44;
    const willowGrove = Math.sin(wx * 0.045 + wz * 0.038) > 0.58;
    if (!tooClose && riv.bank > 0.38 && y < WATER_LEVEL + 1.6 && willowGrove && rand() < (inOpeningRightEdge ? 0.03 : 0.10)) {
      const sc = 0.78 + rand() * 0.36;
      willows.push({
        x: wx,
        y: y - 0.14,
        z: wz,
        yaw: rand() * Math.PI * 2,
        tiltZ: (rand() - 0.5) * 0.08,
        sx: sc,
        sy: sc * (0.92 + rand() * 0.22),
        sz: sc,
        r: cr,
        g: cg,
        b: cb,
      });
      placedTrees.push({ x: wx, z: wz, rSq: 3.2 * 3.2 });
      colliders.push({ type: "circle", x: wx, z: wz, r: 0.46 * sc });
      continue;
    }

    // Gather trees densely inside forests while keeping open meadows very sparse
    const forestProb = _featBiome.forest > 0.24 ? Math.min(0.98, _featBiome.forest * 1.15) : 0;
    const sparseSingleProb = _featBiome.meadow * 0.0018;
    const spawnProb = forestProb + sparseSingleProb;
    if (!tooClose && rand() < spawnProb) {
      const isPoplar = riv.bank > 0.25 ? rand() < 0.62 : rand() < 0.42;
      if (isPoplar) {
        const sc = 0.82 + rand() * 0.56;
        poplars.push({
          x: wx,
          y: y - 0.12,
          z: wz,
          yaw: rand() * Math.PI * 2,
          tiltZ: (rand() - 0.5) * 0.06,
          sx: sc,
          sy: sc * (0.92 + rand() * 0.28),
          sz: sc,
          r: cr,
          g: cg,
          b: cb,
        });
        placedTrees.push({ x: wx, z: wz, rSq: 2.5 * 2.5 });
        colliders.push({ type: "circle", x: wx, z: wz, r: 0.32 * sc });
      } else {
        const sc = 0.85 + rand() * 0.52;
        oaks.push({
          x: wx,
          y: y - 0.12,
          z: wz,
          yaw: rand() * Math.PI * 2,
          tiltZ: (rand() - 0.5) * 0.06,
          sx: sc,
          sy: sc * (0.9 + rand() * 0.24),
          sz: sc,
          r: cr,
          g: cg,
          b: cb,
        });
        placedTrees.push({ x: wx, z: wz, rSq: 3.3 * 3.3 });
        colliders.push({ type: "circle", x: wx, z: wz, r: 0.45 * sc });
      }
    } else if (!tooClose && _featBiome.meadow > 0.72 && _featBiome.village < 0.2 && distOrigin > 32 && rand() < 0.022) {
      let nearTree = false;
      for (let tIdx = 0; tIdx < placedTrees.length; tIdx++) {
        const pt = placedTrees[tIdx];
        const dx = wx - pt.x;
        const dz = wz - pt.z;
        if (dx * dx + dz * dz < 4.2 * 4.2) {
          nearTree = true;
          break;
        }
      }
      if (!nearTree) {
        const sc = 0.85 + rand() * 0.42;
        haystacks.push({
          x: wx,
          y: y - 0.1,
          z: wz,
          yaw: rand() * Math.PI * 2,
          tiltZ: 0,
          sx: sc,
          sy: sc * (0.9 + rand() * 0.2),
          sz: sc,
        });
        colliders.push({ type: "circle", x: wx, z: wz, r: 1.5 * sc });
      }
    }
  }

  for (let i = 0; i < 5; i++) {
    const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
    const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
    if (Math.hypot(wx, wz) < 16) continue;
    baseTerrainInfoAt(wx, wz, _featInfo);
    const y = _featInfo.y;
    if (_featInfo.riv.bank > 0.38 || rand() < 0.18) {
      if (y < WATER_LEVEL - 0.35 || nearAnyHouse(wx, wz, 2.2)) continue;
      const sc = 0.32 + rand() * 0.62;
      rocks.push({
        x: wx,
        y: y - 0.12 * sc,
        z: wz,
        rx: rand() * 0.4,
        ry: rand() * Math.PI * 2,
        rz: rand() * 0.4,
        sx: sc * 1.25,
        sy: sc * 0.72,
        sz: sc,
      });
      if (sc > 0.55) colliders.push({ type: "circle", x: wx, z: wz, r: sc * 0.82 });
    }
  }

  return { cx, cz, oaks, poplars, willows, haystacks, rocks, colliders, randState: rand };
}

function writeTreeMatrix4(arr, off, item) {
  const cY = Math.cos(item.yaw);
  const sY = Math.sin(item.yaw);
  const cZ = Math.cos(item.tiltZ);
  const sZ = Math.sin(item.tiltZ);
  arr[off + 0] = cY * cZ * item.sx;
  arr[off + 1] = sZ * item.sx;
  arr[off + 2] = -sY * cZ * item.sx;
  arr[off + 3] = 0;
  arr[off + 4] = -cY * sZ * item.sy;
  arr[off + 5] = cZ * item.sy;
  arr[off + 6] = sY * sZ * item.sy;
  arr[off + 7] = 0;
  arr[off + 8] = sY * item.sz;
  arr[off + 9] = 0;
  arr[off + 10] = cY * item.sz;
  arr[off + 11] = 0;
  arr[off + 12] = item.x;
  arr[off + 13] = item.y;
  arr[off + 14] = item.z;
  arr[off + 15] = 1;
}

function writeBillboardMatrix4(arr, off, wx, wy, wz, w, h) {
  arr[off + 0] = w;
  arr[off + 1] = 0;
  arr[off + 2] = 0;
  arr[off + 3] = 0;
  arr[off + 4] = 0;
  arr[off + 5] = h;
  arr[off + 6] = 0;
  arr[off + 7] = 0;
  arr[off + 8] = 0;
  arr[off + 9] = 0;
  arr[off + 10] = w;
  arr[off + 11] = 0;
  arr[off + 12] = wx;
  arr[off + 13] = wy;
  arr[off + 14] = wz;
  arr[off + 15] = 1;
}

function writeStructureTileUv(arr, off, col, row) {
  const grid = 8;
  const pad = 0.025;
  const span = (1 - pad * 2) / grid;
  arr[off + 0] = (col + pad) / grid;
  arr[off + 1] = (grid - 1 - row + pad) / grid;
  arr[off + 2] = span;
  arr[off + 3] = span;
}

function buildGivernyPondDetails(pond, propGeos, reedGeo, irisGeo, lilyGeos, materials, softwareGl) {
  const group = new THREE.Group();
  group.name = `GivernyPond_${pond.key}`;
  const disposables = [];
  const colliders = [];
  const rand = seededRand(pond.seed + 711);
  const dummy = new THREE.Object3D();

  const b = pond.bridge;
  const nearBridgePath = (wx, wz, padU = 1.6, padV = 1.5) => {
    const dx = wx - b.x;
    const dz = wz - b.z;
    const u = dx * b.cosA + dz * b.sinA;
    const v = -dx * b.sinA + dz * b.cosA;
    return Math.abs(u) < b.halfSpan + padU && Math.abs(v) < b.deckHalfWidth + padV;
  };

  // 1. Curated Ring of Garden-Style Weeping Willows framing the pond & Japanese Bridge!
  const pondWillows = getPondWillows(pond, rand);
  const wilTransforms = [];
  const wilColors = [];
  for (const wItem of pondWillows) {
    dummy.position.set(wItem.x, wItem.y, wItem.z);
    dummy.rotation.set(0, wItem.yaw, wItem.tiltZ);
    dummy.scale.set(wItem.sx, wItem.sy, wItem.sz);
    dummy.updateMatrix();
    wilTransforms.push(dummy.matrix.clone());
    wilColors.push(new THREE.Color(wItem.r, wItem.g, wItem.b));
    colliders.push({ type: "circle", x: wItem.x, z: wItem.z, r: 0.52 * wItem.sx });
  }

  // 2. Dense Monet Nymphéas Lily Pads & Multi-Petal Water Lilies in drifting horizontal bands!
  const padMats = [];
  const padCols = [];
  const flowerMats = [];
  const flowerCols = [];

  const padTints = [
    new THREE.Color("#9ad078"),
    new THREE.Color("#79bd68"),
    new THREE.Color("#c0dc7e"),
    new THREE.Color("#68ad78"),
    new THREE.Color("#8ec882"),
    new THREE.Color("#a8c49a"),
  ];
  const blossomTints = [
    new THREE.Color("#fff6f0"), // creamy ivory-white
    new THREE.Color("#ffbfd0"), // soft Monet blush pink
    new THREE.Color("#f58cb0"), // vibrant rose pink
    new THREE.Color("#d96aa8"), // Giverny magenta-violet
    new THREE.Color("#ffdfbe"), // sunlit peach-cream
    new THREE.Color("#ff9db4"), // coral-rose
  ];

  // Create 14-24 natural floating lily clusters across both halves of the expansive pond
  const clusterCount = softwareGl ? 14 : 24;
  for (let c = 0; c < clusterCount; c++) {
    // Cluster centers arranged along both basins flanking the Japanese bridge
    const sideU = (c % 2 === 0 ? 1 : -1) * (0.18 + rand() * 0.68) * pond.rx;
    const spreadV = (rand() - 0.5) * 1.52 * pond.rz;
    const cx = pond.x + sideU * pond.cosA - spreadV * pond.sinA;
    const cz = pond.z + sideU * pond.sinA + spreadV * pond.cosA;
    if (WATER_LEVEL - baseTerrainHeightAt(cx, cz) < 0.14) continue;

    const padsInCluster = softwareGl ? 14 + Math.floor(rand() * 10) : 20 + Math.floor(rand() * 16);
    for (let k = 0; k < padsInCluster; k++) {
      // Elongated horizontal drift bands mimicking Monet's Giverny compositions
      const du = (rand() - 0.5) * 7.2;
      const dv = (rand() - 0.5) * 4.0;
      const lx = cx + du * pond.cosA - dv * pond.sinA;
      const lz = cz + du * pond.sinA + dv * pond.cosA;
      const depth = WATER_LEVEL - baseTerrainHeightAt(lx, lz);
      if (depth < 0.14) continue;

      const sc = 0.62 + rand() * 0.85;
      dummy.position.set(lx, WATER_LEVEL + 0.022 + (k % 3) * 0.004, lz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(sc * (0.9 + rand() * 0.22), 1.0, sc * (0.9 + rand() * 0.22));
      dummy.updateMatrix();
      padMats.push(dummy.matrix.clone());
      padCols.push(padTints[Math.floor(rand() * padTints.length)]);

      // ~36% of pads carry a radiant multi-petal Monet water lily blossom!
      if (rand() < 0.36) {
        const fSc = 0.85 + rand() * 0.58;
        dummy.position.set(lx + (rand() - 0.5) * 0.08, WATER_LEVEL + 0.032, lz + (rand() - 0.5) * 0.08);
        dummy.rotation.set(0, rand() * Math.PI * 2, 0);
        dummy.scale.setScalar(fSc);
        dummy.updateMatrix();
        flowerMats.push(dummy.matrix.clone());
        flowerCols.push(blossomTints[Math.floor(rand() * blossomTints.length)]);
      }
    }
  }

  // 3. Lush Giverny Pond-Bank Irises, Tall Reeds & Mossy Garden Boulders
  const irisMats = [];
  const reedMats = [];
  const rockMats = [];
  const shoreSamples = softwareGl ? 150 : 290;
  for (let i = 0; i < shoreSamples; i++) {
    const theta = (i / shoreSamples) * Math.PI * 2 + (rand() - 0.5) * 0.08;
    const radScale = 0.96 + rand() * 0.26;
    const lu = Math.cos(theta) * pond.rx * radScale;
    const lv = Math.sin(theta) * pond.rz * radScale;
    const wx = pond.x + lu * pond.cosA - lv * pond.sinA;
    const wz = pond.z + lu * pond.sinA + lv * pond.cosA;

    if (nearBridgePath(wx, wz, 0.8, 0.85)) continue;
    const y = baseTerrainHeightAt(wx, wz);
    if (y < WATER_LEVEL - 0.06 || y > WATER_LEVEL + 0.65) continue;

    const sc = 0.78 + rand() * 0.68;
    dummy.position.set(wx, y - 0.05, wz);
    dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    dummy.scale.set(sc, sc * (0.88 + rand() * 0.38), sc);
    dummy.updateMatrix();

    if (rand() < 0.55) {
      irisMats.push(dummy.matrix.clone());
    } else {
      reedMats.push(dummy.matrix.clone());
    }

    if (i % 14 === 0 && y > WATER_LEVEL + 0.02) {
      const rSc = 0.38 + rand() * 0.48;
      dummy.position.set(wx, y - 0.12 * rSc, wz);
      dummy.rotation.set(rand() * 0.3, rand() * Math.PI * 2, rand() * 0.3);
      dummy.scale.set(rSc * 1.3, rSc * 0.65, rSc);
      dummy.updateMatrix();
      rockMats.push(dummy.matrix.clone());
    }
  }

  const addInst = (geoInst, matInst, matrices, colorsArr = null, castShadow = false) => {
    if (matrices.length === 0) return;
    const mesh = new THREE.InstancedMesh(geoInst, matInst, matrices.length);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    for (let i = 0; i < matrices.length; i++) {
      mesh.setMatrixAt(i, matrices[i]);
      if (colorsArr) mesh.setColorAt(i, colorsArr[i]);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    disposables.push(mesh);
  };

  addInst(propGeos.willowTrunkGeo, materials.barkMat, wilTransforms, null, true);
  addInst(propGeos.willowCrownGeo, materials.willowFrondMat, wilTransforms, wilColors, true);
  addInst(lilyGeos.lilyPadGeo, materials.lilyPadMat, padMats, padCols, false);
  addInst(lilyGeos.lilyFlowerGeo, materials.lilyFlowerMat, flowerMats, flowerCols, false);
  addInst(lilyGeos.lilyStamenGeo, materials.lilyStamenMat, flowerMats, null, false);
  addInst(irisGeo, materials.irisMat, irisMats, null, false);
  addInst(reedGeo, materials.reedMat, reedMats, null, false);
  addInst(propGeos.rockGeo, materials.rockMat, rockMats, null, true);

  return {
    group,
    colliders,
    dispose: () => {
      disposables.forEach((d) => d.dispose?.());
    },
  };
}

function buildRowboat(materials) {
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.36, 2.75, 8), materials.boatWoodMat);
  hull.rotation.x = Math.PI * 0.5;
  hull.scale.set(1.0, 1.0, 0.52);
  hull.position.y = 0.08;
  hull.castShadow = true;
  boat.add(hull);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.06, 0.28), materials.bridgeWoodMat);
  seat.position.set(0, 0.24, 0.1);
  boat.add(seat);
  return boat;
}

/**
 * Dynamic Procedural Chunk Streaming Manager for the endless Impressionist Seine Valley.
 * Preserves the exact original Monet Argenteuil hillside meadow carpet, undulating
 * terrain aesthetic, feathery brushstroke trees, and sun-drenched pastel villages,
 * while extending infinitely with rivers, bridges, forests, and villages.
 */
export class ImpressionistWorldManager {
  constructor(textures, shared, softwareGl = false) {
    this.textures = textures;
    this.shared = shared;
    this.softwareGl = softwareGl;
    this.group = new THREE.Group();
    this.group.name = "ProceduralImpressionistWorld";

    this.chunkRadius = softwareGl ? 3 : 4;
    this.lod1ChunkRadius = softwareGl ? 9 : 12;
    this.lod2ChunkRadius = softwareGl ? 24 : 35;
    this.lod1MinR = softwareGl ? 66 : 96;
    this.lod1MaxR = softwareGl ? 270 : 380;
    this.lod2MinR = softwareGl ? 180 : 260;
    this.lod2MaxR = softwareGl ? 760 : 1120;

    this.lod0Fade = softwareGl ? new THREE.Vector4(0, 0, 72, 90) : new THREE.Vector4(0, 0, 102, 122);
    this.lod0SmallFade = softwareGl ? new THREE.Vector4(0, 0, 62, 84) : new THREE.Vector4(0, 0, 88, 116);
    this.lod1Fade = softwareGl ? new THREE.Vector4(72, 90, 230, 260) : new THREE.Vector4(102, 122, 330, 365);
    this.lod2Fade = softwareGl ? new THREE.Vector4(230, 260, 640, 740) : new THREE.Vector4(330, 365, 960, 1080);

    this.chunks = new Map();
    this.featureCache = new Map();
    this.buildQueue = [];
    this.queuedKeys = new Set();
    this.activeBridges = new Map();
    this.activeVillages = new Map();
    this.activePonds = new Map();
    this.lod1Bridges = new Map();
    this.lod1Villages = new Map();
    this.bobbingBoats = [];

    this.propGeos = createSharedPropGeometries();
    this.reedGeo = createCurvedFoliageClusterGeometry(0.58, 1.18, 0.09, true, 3);
    this.irisGeo = createCurvedFoliageClusterGeometry(0.68, 1.12, 0.08, true, 3);
    this.lilyGeos = createLilyGeometries();
    this.billboardGeo = new THREE.PlaneGeometry(1, 1);
    this.billboardGeo.translate(0, 0.5, 0);

    this.materials = this._createSharedMaterials();

    this.horizonRing = this._buildDistantHorizonRing();
    this.group.add(this.horizonRing);

    this._initLodPools();

    this.lastCenterCx = Number.NaN;
    this.lastCenterCz = Number.NaN;
    this.lastLod2Cx = Number.NaN;
    this.lastLod2Cz = Number.NaN;
    this.lastDistCx = Number.NaN;
    this.lastDistCz = Number.NaN;
    this._pendingLod1Sync = false;
    this._pendingLod2Sync = false;
    this._lod2WarmQueue = [];
    this._lod2PendingParams = null;
    this._bvBuildQueue = [];
    this._bvQueuedKeys = new Set();
    this._distStage = null;
    this._startupStreamingActive = true;

    this.update(0.62, 0.14, 0, true);
  }

  _createSharedMaterials() {
    const { textures, shared, softwareGl } = this;
    const lod0Fade = this.lod0Fade;
    const lod0SmallFade = this.lod0SmallFade;
    const lod1Fade = this.lod1Fade;
    const lod2Fade = this.lod2Fade;

    // Seamless painterly hillside terrain (shared by active chunks AND real-heightfield distant mountains!)
    const terrainMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.meadowAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.06,
        vertexColors: true,
      }),
      shared,
      { cacheKey: "hillside_terrain_v5", shadowChroma: 0.62, rimLight: 0.08, meadowTerrain: true }
    );

    // Sculpted 3D furrowed bark + high-detail articulated 3D leaf-spray bouquet crowns (Oak, Poplar, Willow)
    const barkMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.barkAlbedo,
        bumpMap: textures.barkBump,
        bumpScale: 0.095,
        vertexColors: true,
      }),
      shared,
      {
        cacheKey: "tree_bark_hd_v5",
        treeSway: true,
        swayAmplitude: 0.11,
        leafFlutter: 0.0,
        shadowChroma: 0.56,
        rimLight: 0.14,
        lodFade: lod0Fade,
      }
    );

    const makeLeafMat = (mapTex, key, swayAmp, flutterAmt, transColor, alphaCutoff = 0.34) =>
      applyImpressionistShading(
        new THREE.MeshLambertMaterial({
          map: mapTex,
          alphaTest: alphaCutoff,
          vertexColors: true,
          side: THREE.DoubleSide,
        }),
        shared,
        {
          cacheKey: key,
          treeSway: true,
          swayAmplitude: swayAmp,
          leafFlutter: flutterAmt,
          translucency: 0.27,
          translucencyColor: new THREE.Color(transColor),
          shadowChroma: 0.64,
          rimLight: 0.30,
          lodFade: lod0Fade,
        }
      );

    const leafCrownMat = makeLeafMat(textures.leafSprayAtlas, "monet_leaf_hd_v5", 0.24, 0.95, "#a4cc52", 0.34);
    const willowFrondMat = makeLeafMat(textures.willowFrondAtlas, "monet_willow_hd_v5", 0.38, 1.45, "#b8d860", 0.30);

    // LOD1 Low-Poly tree materials
    const barkMatLod1 = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.barkAlbedo,
        vertexColors: true,
      }),
      shared,
      {
        cacheKey: "tree_bark_lod1_v1",
        treeSway: true,
        swayAmplitude: 0.11,
        shadowChroma: 0.56,
        rimLight: 0.12,
        lodFade: lod1Fade,
      }
    );

    const leafCrownMatLod1 = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.canopyAlbedo,
        vertexColors: true,
      }),
      shared,
      {
        cacheKey: "monet_leaf_lod1_v1",
        treeSway: true,
        swayAmplitude: 0.24,
        leafFlutter: 0.25,
        translucency: 0.20,
        translucencyColor: new THREE.Color("#a4cc52"),
        shadowChroma: 0.62,
        rimLight: 0.24,
        lodFade: lod1Fade,
      }
    );

    const willowCrownMatLod1 = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.willowFrondAtlas,
        alphaTest: 0.30,
        vertexColors: true,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "monet_willow_lod1_v2",
        treeSway: true,
        swayAmplitude: 0.36,
        leafFlutter: 0.55,
        translucency: 0.25,
        translucencyColor: new THREE.Color("#b8d860"),
        shadowChroma: 0.64,
        rimLight: 0.28,
        lodFade: lod1Fade,
      }
    );

    const haystackMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.strawHatAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.07,
        color: new THREE.Color("#e8c878"),
      }),
      shared,
      { cacheKey: "haystack_v3", shadowChroma: 0.62, rimLight: 0.26, lodFade: lod0Fade }
    );

    const haystackMatLod1 = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.strawHatAlbedo,
        color: new THREE.Color("#e8c878"),
      }),
      shared,
      { cacheKey: "haystack_lod1_v1", shadowChroma: 0.62, rimLight: 0.22, lodFade: lod1Fade }
    );

    const rockMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#8d948a"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.06,
      }),
      shared,
      { cacheKey: "mossy_rock_v3", shadowChroma: 0.55, rimLight: 0.1, lodFade: lod0SmallFade }
    );

    // Luminous French Monet stucco & plaster palette (includes iconic Giverny Rose-Pink!)
    const plasterPalette = [
      "#f5e4c6", // warm Normandy cream
      "#ebc6b6", // Giverny Monet rose-pink stucco
      "#ebd0a4", // sunlit apricot-ochre
      "#efe9dc", // pale limestone ivory
      "#f2cfb0", // Provence warm peach
      "#e2d6c2", // weathered Normandy buff
    ];
    const plasterMats = plasterPalette.map((hex, i) =>
      applyImpressionistShading(
        new THREE.MeshLambertMaterial({
          map: textures.plasterAlbedo,
          color: new THREE.Color(hex),
          bumpMap: textures.plasterBump,
          bumpScale: 0.055,
        }),
        shared,
        { cacheKey: `village_plaster_v5_${i}`, shadowChroma: 0.56, rimLight: 0.16, lodFade: lod0Fade }
      )
    );

    const roofPalette = [
      "#b85437", // warm French terracotta
      "#c47148", // sunlit sienna tile
      "#53657b", // Normandy blue-slate
      "#9e4b3c", // aged rose-clay tile
      "#645e78", // violet-slate
    ];
    const roofMats = roofPalette.map((hex, i) =>
      applyImpressionistShading(
        new THREE.MeshLambertMaterial({
          map: textures.roofTileAlbedo,
          color: new THREE.Color(hex),
          bumpMap: textures.roofTileBump,
          bumpScale: 0.068,
        }),
        shared,
        { cacheKey: `village_roof_v5_${i}`, shadowChroma: 0.54, rimLight: 0.18, lodFade: lod0Fade }
      )
    );

    const slateRoofMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.roofTileAlbedo,
        color: new THREE.Color("#4a5d75"),
        bumpMap: textures.roofTileBump,
        bumpScale: 0.06,
      }),
      shared,
      { cacheKey: "village_slate_v5", shadowChroma: 0.58, rimLight: 0.2, lodFade: lod0Fade }
    );

    const stoneMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.stoneMasonryAlbedo,
        color: new THREE.Color("#e4dccb"),
        bumpMap: textures.stoneMasonryBump,
        bumpScale: 0.072,
      }),
      shared,
      { cacheKey: "normandy_stone_v5", shadowChroma: 0.56, rimLight: 0.15, lodFade: lod0Fade }
    );

    const stoneCopingMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.stoneMasonryAlbedo,
        color: new THREE.Color("#efe8d8"),
        bumpMap: textures.stoneMasonryBump,
        bumpScale: 0.055,
      }),
      shared,
      { cacheKey: "normandy_coping_v5", shadowChroma: 0.52, rimLight: 0.18, lodFade: lod0Fade }
    );

    const timberMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.timberBeamAlbedo,
        color: new THREE.Color("#88705a"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.055,
      }),
      shared,
      { cacheKey: "village_timber_v5", shadowChroma: 0.5, rimLight: 0.14, lodFade: lod0Fade }
    );

    const doorMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.timberBeamAlbedo,
        color: new THREE.Color("#6e4d3a"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.05,
      }),
      shared,
      { cacheKey: "french_door_v5", shadowChroma: 0.48, rimLight: 0.16, lodFade: lod0Fade }
    );

    // Iconic Monet Giverny Japanese Bridge painted verdigris-jade timber!
    const givernyGreenMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.givernyWoodAlbedo,
        color: new THREE.Color("#e8f2ea"),
        bumpMap: textures.givernyWoodBump,
        bumpScale: 0.065,
      }),
      shared,
      { cacheKey: "giverny_green_v5", shadowChroma: 0.58, rimLight: 0.24, lodFade: lod0Fade }
    );

    const givernyShadowMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.givernyWoodAlbedo,
        color: new THREE.Color("#96c4be"),
        bumpMap: textures.givernyWoodBump,
        bumpScale: 0.055,
      }),
      shared,
      { cacheKey: "giverny_shadow_v5", shadowChroma: 0.62, rimLight: 0.18, lodFade: lod0Fade }
    );

    const givernyFinialMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.givernyWoodAlbedo,
        color: new THREE.Color("#c8ddc0"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.04,
        roughness: 0.58,
        metalness: 0.12,
      }),
      shared,
      { cacheKey: "giverny_finial_v5", shadowChroma: 0.5, rimLight: 0.32, lodFade: lod0Fade }
    );

    const bridgeWoodMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.bridgePlankAlbedo,
        color: new THREE.Color("#d8ccb8"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.06,
      }),
      shared,
      { cacheKey: "bridge_wood_v5", shadowChroma: 0.54, rimLight: 0.14, lodFade: lod0Fade }
    );

    const boatWoodMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.timberBeamAlbedo,
        color: new THREE.Color("#7d5e48"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.045,
      }),
      shared,
      { cacheKey: "boat_wood_v5", shadowChroma: 0.48, rimLight: 0.16, lodFade: lod0SmallFade }
    );

    // Tall French multi-pane casement windows (cream petits-bois mullions + warm candlelit panes!)
    const windowMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.frenchWindowAlbedo,
        emissive: new THREE.Color("#ffbe5c"),
        emissiveMap: textures.frenchWindowEmissive,
        emissiveIntensity: 0.0,
        roughness: 0.38,
        metalness: 0.08,
      }),
      shared,
      { cacheKey: "french_window_v5", shadowChroma: 0.38, rimLight: 0.22, lodFade: lod0Fade }
    );

    const windowMatLod1 = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.frenchWindowAlbedo,
        emissive: new THREE.Color("#ffbe5c"),
        emissiveMap: textures.frenchWindowEmissive,
        emissiveIntensity: 0.0,
      }),
      shared,
      { cacheKey: "french_window_lod1_v1", shadowChroma: 0.38, rimLight: 0.16, lodFade: lod1Fade }
    );

    const lodStructureMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.plasterAlbedo,
        vertexColors: true,
      }),
      shared,
      { cacheKey: "lod1_structure_v1", shadowChroma: 0.55, rimLight: 0.14, lodFade: lod1Fade }
    );

    const belfryMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.shutterAlbedo,
        color: new THREE.Color("#485566"),
      }),
      shared,
      { cacheKey: "belfry_v5", shadowChroma: 0.5, rimLight: 0.12, lodFade: lod0Fade }
    );

    // French louvered wooden shutters (Giverny green, Provence blue, dusty sage, slate-teal)
    const shutterPalette = ["#568a6d", "#638db0", "#769472", "#517b84"];
    const shutterMats = shutterPalette.map((hex, i) =>
      applyImpressionistShading(
        new THREE.MeshLambertMaterial({
          map: textures.shutterAlbedo,
          color: new THREE.Color(hex),
          bumpMap: textures.impastoBump,
          bumpScale: 0.04,
        }),
        shared,
        { cacheKey: `french_shutter_v5_${i}`, shadowChroma: 0.52, rimLight: 0.18, lodFade: lod0Fade }
      )
    );

    const chimneyMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.stoneMasonryAlbedo,
        color: new THREE.Color("#c9896b"),
        bumpMap: textures.stoneMasonryBump,
        bumpScale: 0.06,
      }),
      shared,
      { cacheKey: "french_chimney_v5", shadowChroma: 0.5, rimLight: 0.16, lodFade: lod0Fade }
    );

    const ironMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#2b3442"),
        roughness: 0.52,
        metalness: 0.45,
      }),
      shared,
      { cacheKey: "wrought_iron_v5", shadowChroma: 0.35, rimLight: 0.26, lodFade: lod0Fade }
    );

    const terracottaMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#c46847"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.04,
      }),
      shared,
      { cacheKey: "terracotta_pot_v5", shadowChroma: 0.48, rimLight: 0.2, lodFade: lod0Fade }
    );

    const geraniumLeafMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.canopyAlbedo,
        color: new THREE.Color("#568f4c"),
      }),
      shared,
      { cacheKey: "geranium_leaf_v5", shadowChroma: 0.5, rimLight: 0.2, lodFade: lod0Fade }
    );

    const geraniumRedMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#df4943"),
      }),
      shared,
      { cacheKey: "geranium_red_v5", shadowChroma: 0.4, rimLight: 0.28, lodFade: lod0Fade }
    );

    const geraniumPinkMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#f48fa8"),
      }),
      shared,
      { cacheKey: "geranium_pink_v5", shadowChroma: 0.4, rimLight: 0.28, lodFade: lod0Fade }
    );

    const wisteriaCurtainMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.wisteriaAtlas,
        alphaTest: 0.28,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "wisteria_curtain_v5",
        translucency: 0.24,
        translucencyColor: new THREE.Color("#c4b2f0"),
        shadowChroma: 0.48,
        rimLight: 0.3,
        lodFade: lod0Fade,
      }
    );

    const climbingRoseMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.climbingRoseAtlas,
        alphaTest: 0.28,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "climbing_rose_v5",
        translucency: 0.18,
        translucencyColor: new THREE.Color("#f6a4b8"),
        shadowChroma: 0.48,
        rimLight: 0.25,
        lodFade: lod0Fade,
      }
    );

    const reedMat = createPainterlyFoliageMaterial(shared, textures.reedAtlas, false, {
      cacheSuffix: "reed",
      fadeStart: softwareGl ? 62 : 88,
      fadeEnd: softwareGl ? 84 : 116,
    });

    const irisMat = createPainterlyFoliageMaterial(shared, textures.irisAtlas, false, {
      cacheSuffix: "giverny_iris",
      fadeStart: softwareGl ? 62 : 88,
      fadeEnd: softwareGl ? 84 : 116,
    });

    // Oil-painted Giverny floating lily pads & multi-petal water lilies
    const lilyPadMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.lilyPadAlbedo,
        alphaTest: 0.35,
        bumpMap: textures.impastoBump,
        bumpScale: 0.03,
        roughness: 0.62,
        side: THREE.DoubleSide,
      }),
      shared,
      { cacheKey: "lily_pad_v5", shadowChroma: 0.45, rimLight: 0.22, lodFade: lod0SmallFade }
    );

    const lilyFlowerMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.lilyBlossomAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.025,
        roughness: 0.56,
        side: THREE.DoubleSide,
      }),
      shared,
      { cacheKey: "lily_flower_v5", shadowChroma: 0.36, rimLight: 0.36, lodFade: lod0SmallFade }
    );

    const lilyStamenMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f9c93c"),
        emissive: new THREE.Color("#7a520c"),
        emissiveIntensity: 0.25,
        roughness: 0.6,
      }),
      shared,
      { cacheKey: "lily_stamen_v5", shadowChroma: 0.25, rimLight: 0.3, lodFade: lod0SmallFade }
    );

    // LOD2 Far Billboards (trees + atlas structures)
    const lod2OakMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.oakBrushAlbedo,
        alphaTest: 0.30,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "lod2_oak_bb_v1",
        billboard: true,
        swayAmplitude: 0.18,
        translucency: 0.14,
        translucencyColor: new THREE.Color("#a4cc52"),
        shadowChroma: 0.60,
        rimLight: 0.20,
        lodFade: lod2Fade,
      }
    );

    const lod2PoplarMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.poplarAlbedo,
        alphaTest: 0.30,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "lod2_poplar_bb_v1",
        billboard: true,
        swayAmplitude: 0.22,
        translucency: 0.14,
        translucencyColor: new THREE.Color("#a4cc52"),
        shadowChroma: 0.60,
        rimLight: 0.20,
        lodFade: lod2Fade,
      }
    );

    const lod2WillowMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.willowBrushAlbedo,
        alphaTest: 0.28,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "lod2_willow_bb_v1",
        billboard: true,
        swayAmplitude: 0.26,
        translucency: 0.16,
        translucencyColor: new THREE.Color("#b8d860"),
        shadowChroma: 0.60,
        rimLight: 0.20,
        lodFade: lod2Fade,
      }
    );

    const lod2StructureMat = applyImpressionistShading(
      new THREE.MeshLambertMaterial({
        map: textures.structureBillboardAtlas,
        emissive: new THREE.Color("#ffbe5c"),
        emissiveMap: textures.structureBillboardEmissive,
        emissiveIntensity: 0.0,
        alphaTest: 0.32,
        side: THREE.DoubleSide,
      }),
      shared,
      {
        cacheKey: "lod2_struct_bb_v1",
        billboard: true,
        billboardAtlas: true,
        swayAmplitude: 0.0,
        shadowChroma: 0.52,
        rimLight: 0.14,
        lodFade: lod2Fade,
      }
    );

    return {
      terrainMat,
      barkMat,
      leafCrownMat,
      willowFrondMat,
      barkMatLod1,
      leafCrownMatLod1,
      willowCrownMatLod1,
      haystackMat,
      haystackMatLod1,
      rockMat,
      plasterMats,
      roofMats,
      slateRoofMat,
      stoneMat,
      stoneCopingMat,
      timberMat,
      doorMat,
      givernyGreenMat,
      givernyShadowMat,
      givernyFinialMat,
      bridgeWoodMat,
      boatWoodMat,
      windowMat,
      windowMatLod1,
      lodStructureMat,
      belfryMat,
      shutterMats,
      chimneyMat,
      ironMat,
      terracottaMat,
      geraniumLeafMat,
      geraniumRedMat,
      geraniumPinkMat,
      wisteriaCurtainMat,
      climbingRoseMat,
      reedMat,
      irisMat,
      lilyPadMat,
      lilyFlowerMat,
      lilyStamenMat,
      lod2OakMat,
      lod2PoplarMat,
      lod2WillowMat,
      lod2StructureMat,
      dispose: () => {
        terrainMat.dispose();
        barkMat.dispose();
        leafCrownMat.dispose();
        willowFrondMat.dispose();
        barkMatLod1.dispose();
        leafCrownMatLod1.dispose();
        willowCrownMatLod1.dispose();
        haystackMat.dispose();
        haystackMatLod1.dispose();
        rockMat.dispose();
        plasterMats.forEach((m) => m.dispose());
        roofMats.forEach((m) => m.dispose());
        slateRoofMat.dispose();
        stoneMat.dispose();
        stoneCopingMat.dispose();
        timberMat.dispose();
        doorMat.dispose();
        givernyGreenMat.dispose();
        givernyShadowMat.dispose();
        givernyFinialMat.dispose();
        bridgeWoodMat.dispose();
        boatWoodMat.dispose();
        windowMat.dispose();
        windowMatLod1.dispose();
        lodStructureMat.dispose();
        belfryMat.dispose();
        shutterMats.forEach((m) => m.dispose());
        chimneyMat.dispose();
        ironMat.dispose();
        terracottaMat.dispose();
        geraniumLeafMat.dispose();
        geraniumRedMat.dispose();
        geraniumPinkMat.dispose();
        wisteriaCurtainMat.dispose();
        climbingRoseMat.dispose();
        reedMat.dispose();
        irisMat.dispose();
        lilyPadMat.dispose();
        lilyFlowerMat.dispose();
        lilyStamenMat.dispose();
        lod2OakMat.dispose();
        lod2PoplarMat.dispose();
        lod2WillowMat.dispose();
        lod2StructureMat.dispose();
      },
    };
  }

  _buildJeanContactShadow() {
    const cCanvas = document.createElement("canvas");
    cCanvas.width = 128;
    cCanvas.height = 128;
    const cctx = cCanvas.getContext("2d");
    const grad = cctx.createRadialGradient(64, 64, 6, 64, 64, 60);
    grad.addColorStop(0, "rgba(14, 42, 46, 0.58)");
    grad.addColorStop(0.55, "rgba(20, 52, 54, 0.25)");
    grad.addColorStop(1, "rgba(20, 52, 54, 0.0)");
    cctx.fillStyle = grad;
    cctx.fillRect(0, 0, 128, 128);
    const contactTex = new THREE.CanvasTexture(cCanvas);
    const contactMat = new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false });
    const jeanShadowGeo = new THREE.PlaneGeometry(1.1, 1.1);
    jeanShadowGeo.rotateX(-Math.PI / 2);
    const jeanShadow = new THREE.Mesh(jeanShadowGeo, contactMat);
    jeanShadow.position.set(JEAN_POSITION.x, baseTerrainHeightAt(JEAN_POSITION.x, JEAN_POSITION.z) + 0.025, JEAN_POSITION.z);
    return {
      mesh: jeanShadow,
      dispose: () => {
        jeanShadowGeo.dispose();
        contactMat.dispose();
        contactTex.dispose();
      },
    };
  }

  // Shared exact Monet hillside & mountain vertex color sampler (used by BOTH active chunks & distant mountains!)
  _sampleTerrainColor(wx, wz, y, biome, riv, outCol, precomputed = null) {
    if (!this._tPalette) {
      this._tPalette = {
        cWheat: new THREE.Color("#ecd27c"),
        cMidMeadow: new THREE.Color("#91ad56"),
        cShadowVirid: new THREE.Color("#285951"),
        cForestFloor: new THREE.Color("#426c4c"),
        cBank: new THREE.Color("#c2b282"),
        cRiverBed: new THREE.Color("#264a49"),
        cVillageLane: new THREE.Color("#e8d39f"),
        cFlowerPoppy: new THREE.Color("#d96342"),
        cFlowerBlue: new THREE.Color("#7f94cf"),
        cFlowerGold: new THREE.Color("#e4bd54"),
      };
    }
    const {
      cWheat,
      cMidMeadow,
      cShadowVirid,
      cForestFloor,
      cBank,
      cRiverBed,
      cVillageLane,
      cFlowerPoppy,
      cFlowerBlue,
      cFlowerGold,
    } = this._tPalette;
    sampleBiome(wx, wz, biome, precomputed);
    if (!precomputed?.riv) {
      sampleRiverInfo(wx, wz, riv);
    } else {
      riv = precomputed.riv;
    }

    const nearDetail = 1 - THREE.MathUtils.smoothstep(Math.hypot(wx, wz), 28, 78);
    // Wheat-gold and viridian-shadow patches come from aperiodic noise. (Sine waves here repeat
    // every ~8m and printed a regular lattice of yellow patches and dark spots across the meadow.)
    const highFreqField = Math.max(
      -1.55,
      Math.min(1.55, (fbm2(wx * 0.105 + 31.7, wz * 0.105 - 17.2, 3) - 0.5) * 6.4)
    );
    const broadField =
      (fbm2(wx * 0.016 + 11.3, wz * 0.016 - 5.7, 2) - 0.5) * 2.4 +
      (fbm2(wx * 0.0055 - 7.9, wz * 0.0055 + 23.1, 2) - 0.5) * 1.5;
    const field = broadField + highFreqField * (0.24 + 0.76 * nearDetail);

    outCol.copy(cMidMeadow).lerp(cWheat, THREE.MathUtils.smoothstep(field, 0.24, 0.85));
    outCol.lerp(cShadowVirid, (1 - THREE.MathUtils.smoothstep(field, -1.32, -0.58)) * (0.36 + 0.54 * nearDetail));

    // Distant & mid-range floral hillside glow in high-density superbloom meadows
    if (!this._flowerScratch) this._flowerScratch = { density: 0, style: 0 };
    sampleFlowerField(wx, wz, biome, this._flowerScratch);
    if (this._flowerScratch.density > 0.05) {
      const fW = this._flowerScratch.density;
      const fSt = this._flowerScratch.style;
      const tintTarget = fSt < 0.38 ? cFlowerPoppy : fSt < 0.66 ? cFlowerBlue : cFlowerGold;
      outCol.lerp(tintTarget, fW * fW * 0.44);
    }

    outCol.lerp(cForestFloor, biome.forest * 0.48);
    outCol.lerp(cVillageLane, biome.village * 0.42);
    if (biome.pondBank > 0.05) {
      outCol.lerp(cShadowVirid, biome.pondBank * 0.32);
    }

    const depth = WATER_LEVEL - y;
    const inWaterZone = riv.channel > 0.03 || riv.bank > 0.22 || biome.pond > 0.03 || biome.pondBank > 0.22;
    if (inWaterZone && depth > -0.45) {
      const shoreT = THREE.MathUtils.smoothstep(depth, -0.45, 0.12);
      outCol.lerp(cBank, shoreT * (biome.pondBank > 0.25 ? 0.25 : 0.58));
      if (depth > 0.05 && (riv.channel > 0.04 || biome.pond > 0.04)) {
        outCol.lerp(cRiverBed, THREE.MathUtils.smoothstep(depth, 0.05, 1.15) * 0.88);
      }
    }
  }

  // Real-Heightfield World-Snapped Distant Mountain & Valley Terrain (±1400m vast view distance, ZERO pop-in!)
  _buildDistantHorizonRing() {
    const segs = this.softwareGl ? 64 : 104;
    const geo = new THREE.PlaneGeometry(2, 2, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const vCount = geo.attributes.position.count;
    const baseGrid = new Float32Array(vCount * 2);
    const pos = geo.attributes.position;
    // Non-linear distribution: denser near active chunk edge (140..320m), smoothly reaching ±1400m!
    const expandDistant = (u) => u * (200 + 1200 * u * u);
    for (let i = 0; i < vCount; i++) {
      baseGrid[i * 2] = expandDistant(pos.getX(i));
      baseGrid[i * 2 + 1] = expandDistant(pos.getZ(i));
    }
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(vCount * 3), 3));
    const mesh = new THREE.Mesh(geo, this.materials.terrainMat);
    mesh.name = "DistantRealTerrain";
    mesh.frustumCulled = false;
    mesh.receiveShadow = false;
    mesh.userData.baseGrid = baseGrid;
    mesh.userData.lastSnapX = 999999;
    mesh.userData.lastSnapZ = 999999;
    mesh.userData.lastActiveRadius = -1;
    mesh.userData.stage = {
      active: false,
      cursor: 0,
      snapX: 0,
      snapZ: 0,
      activeRadiusChunks: this.chunkRadius,
      pos: new Float32Array(vCount * 3),
      normals: new Float32Array(vCount * 3),
      uv: new Float32Array(vCount * 2),
      colors: new Float32Array(vCount * 3),
    };
    return mesh;
  }

  _updateDistantTerrain(mesh, centerCx, centerCz, immediate = false, activeRadiusChunks = this.chunkRadius) {
    const snapX = centerCx * CHUNK_SIZE;
    const snapZ = centerCz * CHUNK_SIZE;
    const st = mesh.userData.stage;

    if (
      !immediate &&
      mesh.userData.lastSnapX === snapX &&
      mesh.userData.lastSnapZ === snapZ &&
      mesh.userData.lastActiveRadius === activeRadiusChunks &&
      !st.active
    ) {
      return;
    }

    if (immediate) {
      st.snapX = snapX;
      st.snapZ = snapZ;
      st.activeRadiusChunks = activeRadiusChunks;
      st.cursor = 0;
      st.active = true;
      this._stepDistantTerrain(mesh, Infinity);
      return;
    }

    if (!st.active || st.snapX !== snapX || st.snapZ !== snapZ || st.activeRadiusChunks !== activeRadiusChunks) {
      if (
        mesh.userData.lastSnapX !== snapX ||
        mesh.userData.lastSnapZ !== snapZ ||
        mesh.userData.lastActiveRadius !== activeRadiusChunks
      ) {
        st.snapX = snapX;
        st.snapZ = snapZ;
        st.activeRadiusChunks = activeRadiusChunks;
        st.cursor = 0;
        st.active = true;
      }
    }
  }

  _stepDistantTerrain(mesh, budget = 700) {
    const st = mesh.userData.stage;
    if (!st.active) return false;

    const geo = mesh.geometry;
    const vCount = geo.attributes.position.count;
    const baseGrid = mesh.userData.baseGrid;
    const activeHalf = (st.activeRadiusChunks + 0.5) * CHUNK_SIZE;
    const innerTuck = activeHalf - 18;
    const snapX = st.snapX;
    const snapZ = st.snapZ;

    if (!this._distTmpCol) {
      this._distTmpCol = new THREE.Color();
      this._distInfo = { y: 0, riv: {}, pond: {} };
      this._distBiome = {};
      this._distPre = { y: 0, riv: this._distInfo.riv, pond: this._distInfo.pond };
    }
    const tmpCol = this._distTmpCol;
    const info = this._distInfo;
    const biome = this._distBiome;
    const pre = this._distPre;

    const end = Math.min(vCount, st.cursor + budget);
    const sPos = st.pos;
    const sNormals = st.normals;
    const sUv = st.uv;
    const sColors = st.colors;

    for (let i = st.cursor; i < end; i++) {
      const lx = baseGrid[i * 2];
      const lz = baseGrid[i * 2 + 1];
      const wx = snapX + lx;
      const wz = snapZ + lz;
      baseTerrainInfoAt(wx, wz, info);
      const rawY = info.y;

      const cheb = Math.max(Math.abs(lx), Math.abs(lz));
      const tuckT = 1 - THREE.MathUtils.smoothstep(cheb, innerTuck, activeHalf + 6);
      const y = rawY - tuckT * 1.15 - 0.10 * (1 - THREE.MathUtils.smoothstep(cheb, activeHalf - 8, activeHalf + 24));
      sPos[i * 3] = wx;
      sPos[i * 3 + 1] = y;
      sPos[i * 3 + 2] = wz;
      sUv[i * 2] = wx / 9;
      sUv[i * 2 + 1] = wz / 9;

      const eps = cheb > 520 ? 4.8 : cheb > 240 ? 2.6 : 1.2;
      const hL = baseTerrainHeightAt(wx - eps, wz);
      const hR = baseTerrainHeightAt(wx + eps, wz);
      const hD = baseTerrainHeightAt(wx, wz - eps);
      const hU = baseTerrainHeightAt(wx, wz + eps);
      const nx = hL - hR;
      const ny = 2 * eps;
      const nz = hD - hU;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      sNormals[i * 3] = nx / nLen;
      sNormals[i * 3 + 1] = ny / nLen;
      sNormals[i * 3 + 2] = nz / nLen;

      pre.y = rawY;
      this._sampleTerrainColor(wx, wz, rawY, biome, info.riv, tmpCol, pre);
      sColors[i * 3] = tmpCol.r;
      sColors[i * 3 + 1] = tmpCol.g;
      sColors[i * 3 + 2] = tmpCol.b;
    }

    st.cursor = end;
    if (st.cursor >= vCount) {
      geo.attributes.position.array.set(sPos);
      geo.attributes.normal.array.set(sNormals);
      geo.attributes.uv.array.set(sUv);
      geo.attributes.color.array.set(sColors);
      geo.attributes.position.needsUpdate = true;
      geo.attributes.normal.needsUpdate = true;
      geo.attributes.uv.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
      mesh.position.set(0, 0, 0);
      mesh.userData.lastSnapX = snapX;
      mesh.userData.lastSnapZ = snapZ;
      mesh.userData.lastActiveRadius = st.activeRadiusChunks;
      st.active = false;
    }
    return true;
  }

  _initLodPools() {
    const makePool = (geo, mat, capacity, withColor = false, withAtlasUv = false, name = "LodPool") => {
      const g = withAtlasUv ? geo.clone() : geo;
      if (withAtlasUv) {
        const uvAttr = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 4), 4);
        g.setAttribute("aTileUv", uvAttr);
      }
      const mesh = new THREE.InstancedMesh(g, mat, capacity);
      mesh.name = name;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
      mesh.frustumCulled = false;
      mesh.count = 0;
      mesh.visible = false;
      if (withColor) {
        mesh.setColorAt(0, new THREE.Color(1, 1, 1));
        mesh.instanceColor.needsUpdate = true;
      }
      this.group.add(mesh);
      return { mesh, geo: g, capacity, withColor, withAtlasUv, mat, name };
    };

    const sGl = this.softwareGl;
    this.lodPools = {
      lod1OakTrunks: makePool(this.propGeos.oakTrunkLod1Geo, this.materials.barkMatLod1, sGl ? 2400 : 5000, false, false, "Lod1OakTrunks"),
      lod1OakCrowns: makePool(this.propGeos.oakCrownLod1Geo, this.materials.leafCrownMatLod1, sGl ? 2400 : 5000, true, false, "Lod1OakCrowns"),
      lod1PopTrunks: makePool(this.propGeos.poplarTrunkLod1Geo, this.materials.barkMatLod1, sGl ? 2400 : 5000, false, false, "Lod1PopTrunks"),
      lod1PopCrowns: makePool(this.propGeos.poplarCrownLod1Geo, this.materials.leafCrownMatLod1, sGl ? 2400 : 5000, true, false, "Lod1PopCrowns"),
      lod1WilTrunks: makePool(this.propGeos.willowTrunkLod1Geo, this.materials.barkMatLod1, sGl ? 1000 : 2200, false, false, "Lod1WilTrunks"),
      lod1WilCrowns: makePool(this.propGeos.willowCrownLod1Geo, this.materials.willowCrownMatLod1, sGl ? 1000 : 2200, true, false, "Lod1WilCrowns"),
      lod1Haystacks: makePool(this.propGeos.haystackLod1Geo, this.materials.haystackMatLod1, sGl ? 300 : 600, false, false, "Lod1Haystacks"),

      lod2Oaks: makePool(this.billboardGeo, this.materials.lod2OakMat, sGl ? 10000 : 22000, true, false, "Lod2OakBillboards"),
      lod2Poplars: makePool(this.billboardGeo, this.materials.lod2PoplarMat, sGl ? 10000 : 22000, true, false, "Lod2PopBillboards"),
      lod2Willows: makePool(this.billboardGeo, this.materials.lod2WillowMat, sGl ? 4000 : 9000, true, false, "Lod2WilBillboards"),
      lod2Structures: makePool(this.billboardGeo, this.materials.lod2StructureMat, sGl ? 1200 : 2800, false, true, "Lod2StructureBillboards"),
    };
  }

  _ensurePoolCapacity(poolKey, needed) {
    const pool = this.lodPools[poolKey];
    if (needed <= pool.capacity) return pool;
    const newCap = Math.ceil(needed * 1.35);
    this.group.remove(pool.mesh);
    if (pool.withAtlasUv) pool.geo.dispose();
    pool.mesh.dispose();

    const g = pool.withAtlasUv ? this.billboardGeo.clone() : pool.geo;
    if (pool.withAtlasUv) {
      g.setAttribute("aTileUv", new THREE.InstancedBufferAttribute(new Float32Array(newCap * 4), 4));
    }
    const mesh = new THREE.InstancedMesh(g, pool.mat, newCap);
    mesh.name = pool.name;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;
    mesh.count = 0;
    mesh.visible = false;
    if (pool.withColor) {
      mesh.setColorAt(0, new THREE.Color(1, 1, 1));
      mesh.instanceColor.needsUpdate = true;
    }
    this.group.add(mesh);
    pool.mesh = mesh;
    pool.geo = g;
    pool.capacity = newCap;
    return pool;
  }

  _getChunkFeatures(cx, cz) {
    const key = `${cx},${cz}`;
    let feat = this.featureCache.get(key);
    if (!feat) {
      feat = computeChunkFeatures(cx, cz);
      this.featureCache.set(key, feat);
    }
    return feat;
  }

  _pruneFeatureCache(cx, cz) {
    const maxKeep = this.lod2ChunkRadius + 5;
    for (const [key, feat] of this.featureCache) {
      if (Math.abs(feat.cx - cx) > maxKeep || Math.abs(feat.cz - cz) > maxKeep) {
        this.featureCache.delete(key);
      }
    }
  }

  _syncLod1Meshes(cx, cz, px, pz) {
    const r = this.lod1ChunkRadius;
    const minBand = this.lod1MinR - 26;
    const maxBand = this.lod1MaxR + 26;
    const minBandSq = minBand * minBand;
    const maxBandSq = maxBand * maxBand;

    const oaks = [];
    const poplars = [];
    const willows = [];
    const haystacks = [];

    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const ncx = cx + dx;
        const ncz = cz + dz;
        const cdx = ncx * CHUNK_SIZE - px;
        const cdz = ncz * CHUNK_SIZE - pz;
        const dSq = cdx * cdx + cdz * cdz;
        if (dSq < minBandSq || dSq > maxBandSq) continue;
        const feat = this._getChunkFeatures(ncx, ncz);
        for (let i = 0; i < feat.oaks.length; i++) oaks.push(feat.oaks[i]);
        for (let i = 0; i < feat.poplars.length; i++) poplars.push(feat.poplars[i]);
        for (let i = 0; i < feat.willows.length; i++) willows.push(feat.willows[i]);
        for (let i = 0; i < feat.haystacks.length; i++) haystacks.push(feat.haystacks[i]);
      }
    }

    const pondMinSq = (this.lod1MinR - 14) ** 2;
    const pondMaxSq = (this.lod1MaxR + 14) ** 2;
    const nearPonds = getPondsNear(px, pz, this.lod1MaxR + 20);
    for (let p = 0; p < nearPonds.length; p++) {
      const pWils = getPondWillows(nearPonds[p]);
      for (let i = 0; i < pWils.length; i++) {
        const w = pWils[i];
        const dSq = (w.x - px) ** 2 + (w.z - pz) ** 2;
        if (dSq >= pondMinSq && dSq <= pondMaxSq) willows.push(w);
      }
    }

    const fillTreePair = (trunkKey, crownKey, items) => {
      const tPool = this._ensurePoolCapacity(trunkKey, items.length);
      const cPool = this._ensurePoolCapacity(crownKey, items.length);
      const tMesh = tPool.mesh;
      const cMesh = cPool.mesh;
      if (items.length === 0) {
        tMesh.count = 0;
        tMesh.visible = false;
        cMesh.count = 0;
        cMesh.visible = false;
        return;
      }
      const tArr = tMesh.instanceMatrix.array;
      const cArr = cMesh.instanceMatrix.array;
      const colArr = cMesh.instanceColor.array;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        writeTreeMatrix4(tArr, i * 16, it);
        writeTreeMatrix4(cArr, i * 16, it);
        colArr[i * 3] = it.r;
        colArr[i * 3 + 1] = it.g;
        colArr[i * 3 + 2] = it.b;
      }
      tMesh.count = items.length;
      tMesh.visible = true;
      tMesh.instanceMatrix.needsUpdate = true;
      cMesh.count = items.length;
      cMesh.visible = true;
      cMesh.instanceMatrix.needsUpdate = true;
      cMesh.instanceColor.needsUpdate = true;
    };

    fillTreePair("lod1OakTrunks", "lod1OakCrowns", oaks);
    fillTreePair("lod1PopTrunks", "lod1PopCrowns", poplars);
    fillTreePair("lod1WilTrunks", "lod1WilCrowns", willows);

    const hPool = this._ensurePoolCapacity("lod1Haystacks", haystacks.length);
    const hMesh = hPool.mesh;
    if (haystacks.length === 0) {
      hMesh.count = 0;
      hMesh.visible = false;
    } else {
      const hArr = hMesh.instanceMatrix.array;
      for (let i = 0; i < haystacks.length; i++) {
        writeTreeMatrix4(hArr, i * 16, haystacks[i]);
      }
      hMesh.count = haystacks.length;
      hMesh.visible = true;
      hMesh.instanceMatrix.needsUpdate = true;
    }
  }

  _syncLod2Meshes(cx, cz, px, pz, immediate = false) {
    const r = this.lod2ChunkRadius;
    const minBand = this.lod2MinR - 26;
    const maxBand = this.lod2MaxR + 26;
    const minBandSq = minBand * minBand;
    const maxBandSq = maxBand * maxBand;

    if (!immediate) {
      this._lod2WarmQueue.length = 0;
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          const ncx = cx + dx;
          const ncz = cz + dz;
          const cdx = ncx * CHUNK_SIZE - px;
          const cdz = ncz * CHUNK_SIZE - pz;
          const dSq = cdx * cdx + cdz * cdz;
          if (dSq < minBandSq || dSq > maxBandSq) continue;
          const key = `${ncx},${ncz}`;
          if (!this.featureCache.has(key)) {
            this._lod2WarmQueue.push({ cx: ncx, cz: ncz, key });
          }
        }
      }
      this._lod2PendingParams = { cx, cz, px, pz };
      if (this._lod2WarmQueue.length > 0) return;
    }

    this._commitLod2Meshes(cx, cz, px, pz);
  }

  _stepLod2Warm(budget = 16) {
    if (!this._lod2PendingParams) return false;
    let warmed = 0;
    while (this._lod2WarmQueue.length > 0 && warmed < budget) {
      const item = this._lod2WarmQueue.pop();
      if (!this.featureCache.has(item.key)) {
        this._getChunkFeatures(item.cx, item.cz);
        warmed++;
      }
    }
    if (this._lod2WarmQueue.length === 0) {
      const { cx, cz, px, pz } = this._lod2PendingParams;
      this._lod2PendingParams = null;
      this._commitLod2Meshes(cx, cz, px, pz);
    }
    return true;
  }

  _commitLod2Meshes(cx, cz, px, pz) {
    const r = this.lod2ChunkRadius;
    const minBand = this.lod2MinR - 26;
    const maxBand = this.lod2MaxR + 26;
    const minBandSq = minBand * minBand;
    const maxBandSq = maxBand * maxBand;

    const oaks = [];
    const poplars = [];
    const willows = [];
    const haystacks = [];

    for (let dz = -r; dz <= r; dz++) {
      for (let dx = -r; dx <= r; dx++) {
        const ncx = cx + dx;
        const ncz = cz + dz;
        const cdx = ncx * CHUNK_SIZE - px;
        const cdz = ncz * CHUNK_SIZE - pz;
        const dSq = cdx * cdx + cdz * cdz;
        if (dSq < minBandSq || dSq > maxBandSq) continue;
        const feat = this._getChunkFeatures(ncx, ncz);
        for (let i = 0; i < feat.oaks.length; i++) oaks.push(feat.oaks[i]);
        for (let i = 0; i < feat.poplars.length; i++) poplars.push(feat.poplars[i]);
        for (let i = 0; i < feat.willows.length; i++) willows.push(feat.willows[i]);
        for (let i = 0; i < feat.haystacks.length; i++) haystacks.push(feat.haystacks[i]);
      }
    }

    const pondMinSq = (this.lod2MinR - 14) ** 2;
    const pondMaxSq = (this.lod2MaxR + 14) ** 2;
    const nearPonds = getPondsNear(px, pz, this.lod2MaxR + 20);
    for (let p = 0; p < nearPonds.length; p++) {
      const pWils = getPondWillows(nearPonds[p]);
      for (let i = 0; i < pWils.length; i++) {
        const w = pWils[i];
        const dSq = (w.x - px) ** 2 + (w.z - pz) ** 2;
        if (dSq >= pondMinSq && dSq <= pondMaxSq) willows.push(w);
      }
    }

    const fillTreeBillboards = (poolKey, items, baseW, baseH) => {
      const pool = this._ensurePoolCapacity(poolKey, items.length);
      const mesh = pool.mesh;
      if (items.length === 0) {
        mesh.count = 0;
        mesh.visible = false;
        return;
      }
      const mArr = mesh.instanceMatrix.array;
      const cArr = mesh.instanceColor.array;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        writeBillboardMatrix4(mArr, i * 16, it.x, it.y, it.z, baseW * it.sx, baseH * it.sy);
        cArr[i * 3] = it.r;
        cArr[i * 3 + 1] = it.g;
        cArr[i * 3 + 2] = it.b;
      }
      mesh.count = items.length;
      mesh.visible = true;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    };

    fillTreeBillboards("lod2Oaks", oaks, 6.2, 6.4);
    fillTreeBillboards("lod2Poplars", poplars, 3.5, 8.4);
    fillTreeBillboards("lod2Willows", willows, 6.5, 6.3);

    // Collect far structure billboards: haystacks, village cottages, churches, bridges
    const structs = [];
    for (let i = 0; i < haystacks.length; i++) {
      const h = haystacks[i];
      structs.push({ x: h.x, y: h.y, z: h.z, w: 3.6 * h.sx, h: 3.5 * h.sy, col: 0, row: 6 });
    }

    const structMinSq = (this.lod2MinR - 22) ** 2;
    const structMaxSq = (this.lod2MaxR + 22) ** 2;

    const farHubs = getVillageHubsNear(px, pz, this.lod2MaxR + 30);
    for (let hIdx = 0; hIdx < farHubs.length; hIdx++) {
      const hub = farHubs[hIdx];
      for (let i = 0; i < hub.houses.length; i++) {
        const house = hub.houses[i];
        const dSq = (house.x - px) ** 2 + (house.z - pz) ** 2;
        if (dSq < structMinSq || dSq > structMaxSq) continue;
        const baseY = baseTerrainHeightAt(house.x, house.z);
        const s = house.scale;
        const w = 1.92 * s;
        const d = 1.32 * s;
        if (house.isChurch) {
          const towerH = 2.55 * s;
          const spireH = 1.95 * s;
          structs.push({
            x: house.x,
            y: baseY - 0.15,
            z: house.z,
            w: w * 1.32,
            h: (towerH + spireH + 0.6) * 1.08,
            col: house.plasterIdx % 6,
            row: 5,
          });
        } else {
          const stories = house.stories ?? 2;
          const wallH = (stories === 2 ? 1.42 : 1.04) * s;
          const roofH = 0.78 * s;
          structs.push({
            x: house.x,
            y: baseY - 0.15,
            z: house.z,
            w: Math.hypot(w, d) * 1.08,
            h: (wallH + roofH + 1.1) * 1.14,
            col: house.plasterIdx % 6,
            row: house.roofIdx % 5,
          });
        }
      }
    }

    const farBridges = getBridgesNear(px, pz, this.lod2MaxR + 20);
    for (let i = 0; i < farBridges.length; i++) {
      const spec = farBridges[i];
      const dSq = (spec.x - px) ** 2 + (spec.z - pz) ** 2;
      if (dSq < structMinSq || dSq > structMaxSq) continue;
      const isJapanese = spec.style === "japanese" || spec.style === "giverny";
      structs.push({
        x: spec.x,
        y: spec.baseDeckY - 0.65,
        z: spec.z,
        w: spec.halfSpan * 2.1,
        h: (spec.archRise + 2.2) * 1.35,
        col: isJapanese ? 1 : 2,
        row: 6,
      });
    }

    const sPool = this._ensurePoolCapacity("lod2Structures", structs.length);
    const sMesh = sPool.mesh;
    if (structs.length === 0) {
      sMesh.count = 0;
      sMesh.visible = false;
    } else {
      const mArr = sMesh.instanceMatrix.array;
      const tileAttr = sMesh.geometry.attributes.aTileUv;
      const tArr = tileAttr.array;
      for (let i = 0; i < structs.length; i++) {
        const st = structs[i];
        writeBillboardMatrix4(mArr, i * 16, st.x, st.y, st.z, st.w, st.h);
        writeStructureTileUv(tArr, i * 4, st.col, st.row);
      }
      sMesh.count = structs.length;
      sMesh.visible = true;
      sMesh.instanceMatrix.needsUpdate = true;
      tileAttr.needsUpdate = true;
    }
  }

  _buildChunk(cx, cz) {
    const key = `${cx},${cz}`;
    const chunkGroup = new THREE.Group();
    chunkGroup.name = `Chunk_${key}`;
    const disposables = [];
    const colliders = [];
    const localBoats = [];

    const originX = cx * CHUNK_SIZE;
    const originZ = cz * CHUNK_SIZE;

    // -----------------------------------------------------------------------
    // 1. Seamless Chunk Terrain Mesh (EXACT original Monet vertex-color harmony!)
    //    Uniform subdivision across all chunks prevents T-junction seams & jagged shorelines.
    // -----------------------------------------------------------------------
    const segs = this.softwareGl ? 24 : 36;
    const geo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const normals = geo.attributes.normal;
    const colors = new Float32Array(pos.count * 3);

    const nearbyHubs = getVillageHubsNear(originX, originZ, CHUNK_SIZE * 0.85 + 36);
    const tmpCol = this._chunkTmpCol || (this._chunkTmpCol = new THREE.Color());
    const biome = this._chunkBiome || (this._chunkBiome = {});
    const info = this._chunkInfo || (this._chunkInfo = { y: 0, riv: {}, pond: {} });
    const pre = this._chunkPre || (this._chunkPre = { y: 0, riv: info.riv, pond: info.pond, hubs: nearbyHubs });
    pre.hubs = nearbyHubs;

    const step = CHUNK_SIZE / segs;
    const gridW = segs + 3;
    const hGridSize = gridW * gridW;
    if (!this._chunkHGrid || this._chunkHGrid.length < hGridSize) {
      this._chunkHGrid = new Float32Array(hGridSize);
    }
    const hGrid = this._chunkHGrid;
    const startX = originX - CHUNK_SIZE * 0.5 - step;
    const startZ = originZ - CHUNK_SIZE * 0.5 - step;

    for (let gzIdx = 0; gzIdx < gridW; gzIdx++) {
      const wz = startZ + gzIdx * step;
      const rowOff = gzIdx * gridW;
      const isBorderZ = gzIdx === 0 || gzIdx === segs + 2;
      for (let gxIdx = 0; gxIdx < gridW; gxIdx++) {
        const wx = startX + gxIdx * step;
        if (isBorderZ || gxIdx === 0 || gxIdx === segs + 2) {
          hGrid[rowOff + gxIdx] = baseTerrainHeightAt(wx, wz);
        } else {
          baseTerrainInfoAt(wx, wz, info);
          hGrid[rowOff + gxIdx] = info.y;
          const vIdx = (gzIdx - 1) * (segs + 1) + (gxIdx - 1);
          pre.y = info.y;
          this._sampleTerrainColor(wx, wz, info.y, biome, info.riv, tmpCol, pre);
          colors[vIdx * 3] = tmpCol.r;
          colors[vIdx * 3 + 1] = tmpCol.g;
          colors[vIdx * 3 + 2] = tmpCol.b;
        }
      }
    }

    const twoStep = 2 * step;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const wx = originX + lx;
      const wz = originZ + lz;
      const gxIdx = Math.round((lx + CHUNK_SIZE * 0.5) / step) + 1;
      const gzIdx = Math.round((lz + CHUNK_SIZE * 0.5) / step) + 1;
      const gOff = gzIdx * gridW + gxIdx;
      const y = hGrid[gOff];
      pos.setXYZ(i, wx, y, wz);
      // Matches original 144m / 16 tiles = 9m painterly brush repeat!
      uv.setXY(i, wx / 9, wz / 9);

      const nx = hGrid[gOff - 1] - hGrid[gOff + 1];
      const ny = twoStep;
      const nz = hGrid[gOff - gridW] - hGrid[gOff + gridW];
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.setXYZ(i, nx / nLen, ny / nLen, nz / nLen);
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const terrainMesh = new THREE.Mesh(geo, this.materials.terrainMat);
    terrainMesh.receiveShadow = true;
    chunkGroup.add(terrainMesh);
    disposables.push(geo);

    const seed = Math.abs(Math.imul(cx + 97, 73856093) ^ Math.imul(cz + 131, 19349663)) + 1875;
    const rand = seededRand(seed + 9973);
    const dummy = new THREE.Object3D();

    const nearAnyHouse = (wx, wz, pad = 2.6) => {
      for (const h of nearbyHubs) {
        for (const house of h.houses) {
          const r = house.radius + pad;
          if ((house.x - wx) ** 2 + (house.z - wz) ** 2 < r * r) return true;
        }
      }
      return false;
    };

    // -----------------------------------------------------------------------
    // 2. Feathered Monet Brushstroke Forests, Poplar Rows, Weeping Willows & Haystacks
    // -----------------------------------------------------------------------
    const feat = this._getChunkFeatures(cx, cz);
    for (let i = 0; i < feat.colliders.length; i++) {
      colliders.push(feat.colliders[i]);
    }

    const addFeatureInstanced = (geoInst, matInst, items, withColors = false, castShadow = true) => {
      if (items.length === 0) return;
      const mesh = new THREE.InstancedMesh(geoInst, matInst, items.length);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      const arr = mesh.instanceMatrix.array;
      for (let i = 0; i < items.length; i++) {
        writeTreeMatrix4(arr, i * 16, items[i]);
        if (withColors) {
          tmpCol.setRGB(items[i].r, items[i].g, items[i].b);
          mesh.setColorAt(i, tmpCol);
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.computeBoundingSphere();
      chunkGroup.add(mesh);
      disposables.push(mesh);
    };

    const addInstanced = (geoInst, matInst, matrices, colorsArr = null, castShadow = true) => {
      if (matrices.length === 0) return;
      const mesh = new THREE.InstancedMesh(geoInst, matInst, matrices.length);
      mesh.castShadow = castShadow;
      mesh.receiveShadow = true;
      for (let i = 0; i < matrices.length; i++) {
        mesh.setMatrixAt(i, matrices[i]);
        if (colorsArr) mesh.setColorAt(i, colorsArr[i]);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.computeBoundingSphere();
      chunkGroup.add(mesh);
      disposables.push(mesh);
    };

    const rockTransforms = [];
    for (let i = 0; i < feat.rocks.length; i++) {
      const r = feat.rocks[i];
      dummy.position.set(r.x, r.y, r.z);
      dummy.rotation.set(r.rx, r.ry, r.rz);
      dummy.scale.set(r.sx, r.sy, r.sz);
      dummy.updateMatrix();
      rockTransforms.push(dummy.matrix.clone());
    }

    addFeatureInstanced(this.propGeos.oakTrunkGeo, this.materials.barkMat, feat.oaks, false, true);
    addFeatureInstanced(this.propGeos.oakCrownGeo, this.materials.leafCrownMat, feat.oaks, true, true);
    addFeatureInstanced(this.propGeos.poplarTrunkGeo, this.materials.barkMat, feat.poplars, false, true);
    addFeatureInstanced(this.propGeos.poplarCrownGeo, this.materials.leafCrownMat, feat.poplars, true, true);
    addFeatureInstanced(this.propGeos.willowTrunkGeo, this.materials.barkMat, feat.willows, false, true);
    addFeatureInstanced(this.propGeos.willowCrownGeo, this.materials.willowFrondMat, feat.willows, true, true);
    addFeatureInstanced(this.propGeos.haystackGeo, this.materials.haystackMat, feat.haystacks, false, true);
    addInstanced(this.propGeos.rockGeo, this.materials.rockMat, rockTransforms, null, true);

    // -----------------------------------------------------------------------
    // 3. Riverside Reeds & Cattails (Meadow grass & wildflowers are managed by
    //    the ultra-dense concentric Toroidal MonetFoliageCarpet!)
    // -----------------------------------------------------------------------
    const reedMats = [];
    const maxReedAttempts = this.softwareGl ? 90 : 210;
    for (let i = 0; i < maxReedAttempts; i++) {
      const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
      const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
      baseTerrainInfoAt(wx, wz, info);
      const y = info.y;
      if (y < WATER_LEVEL - 0.06 || y > WATER_LEVEL + 0.44) continue;
      if (Math.max(info.riv.channel, info.pond.basin) < 0.02) continue;
      if (sampleBridgeSurface(wx, wz) !== null) continue;
      if (nearAnyHouse(wx, wz, 1.0)) continue;
      const sc = 0.72 + rand() * 0.68;
      dummy.position.set(wx, y - 0.05, wz);
      dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      dummy.scale.set(sc, sc * (0.88 + rand() * 0.42), sc);
      dummy.updateMatrix();
      reedMats.push(dummy.matrix.clone());
    }
    addInstanced(this.reedGeo, this.materials.reedMat, reedMats, null, false);

    // -----------------------------------------------------------------------
    // 4. Floating Monet Water Lilies (Nymphéas) on River Eddies & Rowboats
    // -----------------------------------------------------------------------
    const padMats = [];
    const padCols = [];
    const lilyBlossomMats = [];
    const lilyBlossomCols = [];
    const padPalette = [
      new THREE.Color("#8fc972"),
      new THREE.Color("#70b562"),
      new THREE.Color("#b4d578"),
      new THREE.Color("#62a370"),
    ];
    const blossomPalette = [
      new THREE.Color("#fff5ee"),
      new THREE.Color("#f9bfd0"),
      new THREE.Color("#fde4b8"),
      new THREE.Color("#f08cb0"),
      new THREE.Color("#d974b0"),
    ];

    for (let c = 0; c < 4; c++) {
      const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
      const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
      baseTerrainInfoAt(wx, wz, info);
      if (info.pond.basin > 0.05) continue; // Pond lilies are richly managed by buildGivernyPondDetails
      if (Math.max(info.riv.channel, info.pond.basin) < 0.15) continue;
      const y = info.y;
      const depth = WATER_LEVEL - y;
      if (depth > 0.22 && depth < 1.35) {
        const count = 4 + Math.floor(rand() * 6);
        for (let k = 0; k < count; k++) {
          const lx = wx + (rand() - 0.5) * 2.5;
          const lz = wz + (rand() - 0.5) * 2.5;
          if (WATER_LEVEL - baseTerrainHeightAt(lx, lz) < 0.16) continue;
          const sc = 0.62 + rand() * 0.72;
          dummy.position.set(lx, WATER_LEVEL + 0.022, lz);
          dummy.rotation.set(0, rand() * Math.PI * 2, 0);
          dummy.scale.set(sc, 1.0, sc);
          dummy.updateMatrix();
          padMats.push(dummy.matrix.clone());
          padCols.push(padPalette[Math.floor(rand() * padPalette.length)]);
          if (rand() < 0.38) {
            dummy.position.set(lx, WATER_LEVEL + 0.032, lz);
            dummy.scale.setScalar(sc * 0.95);
            dummy.updateMatrix();
            lilyBlossomMats.push(dummy.matrix.clone());
            lilyBlossomCols.push(blossomPalette[Math.floor(rand() * blossomPalette.length)]);
          }
        }
      }
    }
    addInstanced(this.lilyGeos.lilyPadGeo, this.materials.lilyPadMat, padMats, padCols, false);
    addInstanced(this.lilyGeos.lilyFlowerGeo, this.materials.lilyFlowerMat, lilyBlossomMats, lilyBlossomCols, false);
    addInstanced(this.lilyGeos.lilyStamenGeo, this.materials.lilyStamenMat, lilyBlossomMats, null, false);

    if (hash2(cx * 31 + 5, cz * 47 + 9) > 0.62) {
      for (let t = 0; t < 8; t++) {
        const bx = originX + (rand() - 0.5) * CHUNK_SIZE * 0.8;
        const bz = originZ + (rand() - 0.5) * CHUNK_SIZE * 0.8;
        baseTerrainInfoAt(bx, bz, info);
        if (info.pond.basin > 0.05) continue;
        if (Math.max(info.riv.channel, info.pond.basin) < 0.35) continue;
        const depth = WATER_LEVEL - info.y;
        if (depth > 0.45 && depth < 1.25) {
          const boat = buildRowboat(this.materials);
          boat.position.set(bx, WATER_LEVEL + 0.04, bz);
          boat.rotation.y = rand() * Math.PI * 2;
          chunkGroup.add(boat);
          const entry = { mesh: boat, baseYaw: boat.rotation.y, phase: rand() * Math.PI * 2 };
          localBoats.push(entry);
          this.bobbingBoats.push(entry);
          break;
        }
      }
    }

    this.group.add(chunkGroup);
    return {
      key,
      cx,
      cz,
      group: chunkGroup,
      colliders,
      localBoats,
      dispose: () => {
        this.group.remove(chunkGroup);
        disposables.forEach((d) => d.dispose?.());
        for (const b of localBoats) {
          const idx = this.bobbingBoats.indexOf(b);
          if (idx >= 0) this.bobbingBoats.splice(idx, 1);
        }
      },
    };
  }

  _syncBridgesAndVillages(px, pz, immediate = false) {
    const activeDist = (this.chunkRadius + 1.5) * CHUNK_SIZE;
    if (!immediate) {
      this._bvBuildQueue.length = 0;
      this._bvQueuedKeys.clear();
    }

    const enqueueBV = (kind, key, item, distSq) => {
      const qk = `${kind}:${key}`;
      if (!this._bvQueuedKeys.has(qk)) {
        this._bvQueuedKeys.add(qk);
        this._bvBuildQueue.push({ kind, key, item, distSq });
      }
    };

    const wantedBridges = new Set();
    const nearBridges = getBridgesNear(px, pz, activeDist);
    for (const spec of nearBridges) {
      wantedBridges.add(spec.key);
      if (!this.activeBridges.has(spec.key)) {
        if (immediate) {
          const mesh = batchStaticGroup(buildArchedBridge(spec, this.materials));
          this.group.add(mesh);
          this.activeBridges.set(spec.key, { spec, mesh });
        } else {
          enqueueBV("bridge", spec.key, spec, (spec.x - px) ** 2 + (spec.z - pz) ** 2);
        }
      }
    }
    for (const [key, entry] of this.activeBridges) {
      if (!wantedBridges.has(key)) {
        this.group.remove(entry.mesh);
        entry.mesh.traverse((o) => {
          if (o.isMesh && o.geometry) o.geometry.dispose();
        });
        this.activeBridges.delete(key);
      }
    }

    const wantedVillages = new Set();
    const nearHubs = getVillageHubsNear(px, pz, activeDist);
    for (const hub of nearHubs) {
      wantedVillages.add(hub.key);
      if (!this.activeVillages.has(hub.key)) {
        if (immediate) {
          const vGroup = new THREE.Group();
          vGroup.name = `Village_${hub.key}`;
          const colliders = [];
          for (const house of hub.houses) {
            const built = buildVillageCottage(house, this.materials);
            vGroup.add(built.mesh);
            colliders.push(built.collider);
          }
          batchStaticGroup(vGroup);
          this.group.add(vGroup);
          this.activeVillages.set(hub.key, { hub, group: vGroup, colliders });
        } else {
          enqueueBV("village", hub.key, hub, (hub.x - px) ** 2 + (hub.z - pz) ** 2);
        }
      }
    }
    for (const [key, entry] of this.activeVillages) {
      if (!wantedVillages.has(key)) {
        this.group.remove(entry.group);
        entry.group.traverse((o) => {
          if (o.isMesh && o.geometry) o.geometry.dispose();
        });
        this.activeVillages.delete(key);
      }
    }

    const wantedPonds = new Set();
    const nearPonds = getPondsNear(px, pz, activeDist);
    for (const pond of nearPonds) {
      wantedPonds.add(pond.key);
      if (!this.activePonds.has(pond.key)) {
        if (immediate) {
          const built = buildGivernyPondDetails(
            pond,
            this.propGeos,
            this.reedGeo,
            this.irisGeo,
            this.lilyGeos,
            this.materials,
            this.softwareGl
          );
          this.group.add(built.group);
          this.activePonds.set(pond.key, { pond, ...built });
        } else {
          enqueueBV("pond", pond.key, pond, (pond.x - px) ** 2 + (pond.z - pz) ** 2);
        }
      }
    }
    for (const [key, entry] of this.activePonds) {
      if (!wantedPonds.has(key)) {
        this.group.remove(entry.group);
        entry.dispose();
        this.activePonds.delete(key);
      }
    }

    // LOD1 Low-Poly Bridges & Villages (covering 90m..360m cleanly around player)
    const lod1MinSq = (this.lod1MinR - 28) ** 2;
    const lod1MaxSq = (this.lod1MaxR + 28) ** 2;
    const wantedLod1Bridges = new Set();
    const lod1BridgeList = getBridgesNear(px, pz, this.lod1MaxR + 24);
    for (const spec of lod1BridgeList) {
      const dSq = (spec.x - px) ** 2 + (spec.z - pz) ** 2;
      if (dSq < lod1MinSq || dSq > lod1MaxSq) continue;
      wantedLod1Bridges.add(spec.key);
      if (!this.lod1Bridges.has(spec.key)) {
        if (immediate) {
          const mesh = buildArchedBridgeLod1Mesh(spec, this.materials);
          this.group.add(mesh);
          this.lod1Bridges.set(spec.key, { spec, mesh });
        } else {
          enqueueBV("lod1Bridge", spec.key, spec, dSq);
        }
      }
    }
    for (const [key, entry] of this.lod1Bridges) {
      if (!wantedLod1Bridges.has(key)) {
        this.group.remove(entry.mesh);
        entry.mesh.geometry?.dispose();
        this.lod1Bridges.delete(key);
      }
    }

    const wantedLod1Villages = new Set();
    const lod1Hubs = getVillageHubsNear(px, pz, this.lod1MaxR + 36);
    for (const hub of lod1Hubs) {
      const dSq = (hub.x - px) ** 2 + (hub.z - pz) ** 2;
      if (dSq < (this.lod1MinR - 42) ** 2 || dSq > (this.lod1MaxR + 42) ** 2) continue;
      wantedLod1Villages.add(hub.key);
      if (!this.lod1Villages.has(hub.key)) {
        if (immediate) {
          const vGroup = buildVillageLod1Group(hub, this.materials);
          this.group.add(vGroup);
          this.lod1Villages.set(hub.key, { hub, group: vGroup });
        } else {
          enqueueBV("lod1Village", hub.key, hub, dSq);
        }
      }
    }
    for (const [key, entry] of this.lod1Villages) {
      if (!wantedLod1Villages.has(key)) {
        this.group.remove(entry.group);
        entry.group.traverse((o) => {
          if (o.isMesh && o.geometry) o.geometry.dispose();
        });
        this.lod1Villages.delete(key);
      }
    }

    if (!immediate && this._bvBuildQueue.length > 1) {
      this._bvBuildQueue.sort((a, b) => a.distSq - b.distSq);
    }
  }

  _stepBVQueue(budget = 1) {
    let done = 0;
    while (this._bvBuildQueue.length > 0 && done < budget) {
      const task = this._bvBuildQueue.shift();
      this._bvQueuedKeys.delete(`${task.kind}:${task.key}`);
      if (task.kind === "bridge" && !this.activeBridges.has(task.key)) {
        const mesh = batchStaticGroup(buildArchedBridge(task.item, this.materials));
        this.group.add(mesh);
        this.activeBridges.set(task.key, { spec: task.item, mesh });
        done++;
      } else if (task.kind === "village" && !this.activeVillages.has(task.key)) {
        const hub = task.item;
        const vGroup = new THREE.Group();
        vGroup.name = `Village_${hub.key}`;
        const colliders = [];
        for (const house of hub.houses) {
          const built = buildVillageCottage(house, this.materials);
          vGroup.add(built.mesh);
          colliders.push(built.collider);
        }
        batchStaticGroup(vGroup);
        this.group.add(vGroup);
        this.activeVillages.set(task.key, { hub, group: vGroup, colliders });
        done++;
      } else if (task.kind === "pond" && !this.activePonds.has(task.key)) {
        const pond = task.item;
        const built = buildGivernyPondDetails(
          pond,
          this.propGeos,
          this.reedGeo,
          this.irisGeo,
          this.lilyGeos,
          this.materials,
          this.softwareGl
        );
        this.group.add(built.group);
        this.activePonds.set(pond.key, { pond, ...built });
        done++;
      } else if (task.kind === "lod1Bridge" && !this.lod1Bridges.has(task.key)) {
        const mesh = buildArchedBridgeLod1Mesh(task.item, this.materials);
        this.group.add(mesh);
        this.lod1Bridges.set(task.key, { spec: task.item, mesh });
        done++;
      } else if (task.kind === "lod1Village" && !this.lod1Villages.has(task.key)) {
        const vGroup = buildVillageLod1Group(task.item, this.materials);
        this.group.add(vGroup);
        this.lod1Villages.set(task.item.key, { hub: task.item, group: vGroup });
        done++;
      }
    }
    return done > 0;
  }

  update(playerX, playerZ, elapsedTime, immediate = false) {
    const cx = Math.round(playerX / CHUNK_SIZE);
    const cz = Math.round(playerZ / CHUNK_SIZE);

    if (cx !== this.lastCenterCx || cz !== this.lastCenterCz) {
      this.lastCenterCx = cx;
      this.lastCenterCz = cz;

      if (
        immediate ||
        Number.isNaN(this.lastDistCx) ||
        Math.abs(cx - this.lastDistCx) >= 2 ||
        Math.abs(cz - this.lastDistCz) >= 2
      ) {
        this.lastDistCx = cx;
        this.lastDistCz = cz;
        const initDistRadius = immediate && this._startupStreamingActive ? 2 : this.chunkRadius;
        this._updateDistantTerrain(this.horizonRing, cx, cz, immediate, initDistRadius);
      }

      const wanted = new Set();
      const missing = [];
      const r = this.chunkRadius;
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          const ncx = cx + dx;
          const ncz = cz + dz;
          const key = `${ncx},${ncz}`;
          wanted.add(key);
          if (!this.chunks.has(key) && !this.queuedKeys.has(key)) {
            missing.push({ cx: ncx, cz: ncz, key, distSq: dx * dx + dz * dz, cheb: Math.max(Math.abs(dx), Math.abs(dz)) });
          }
        }
      }

      for (const [key, chunk] of this.chunks) {
        if (!wanted.has(key)) {
          chunk.dispose();
          this.chunks.delete(key);
        }
      }

      missing.sort((a, b) => a.distSq - b.distSq);
      for (const item of missing) {
        this.buildQueue.push(item);
        this.queuedKeys.add(item.key);
      }

      if (immediate) {
        this._syncBridgesAndVillages(playerX, playerZ, true);
        this._syncLod1Meshes(cx, cz, playerX, playerZ);
        this.lastLod2Cx = cx;
        this.lastLod2Cz = cz;
        this._syncLod2Meshes(cx, cz, playerX, playerZ, false);
        this._pruneFeatureCache(cx, cz);
      } else {
        this._syncBridgesAndVillages(playerX, playerZ, false);
        this._pendingLod1Sync = true;
        if (
          Number.isNaN(this.lastLod2Cx) ||
          Math.abs(cx - this.lastLod2Cx) >= 2 ||
          Math.abs(cz - this.lastLod2Cz) >= 2
        ) {
          this.lastLod2Cx = cx;
          this.lastLod2Cz = cz;
          this._pendingLod2Sync = true;
        }
      }
    }

    if (immediate) {
      // Build inner 5x5 (25 chunks) synchronously on startup; outer ring streams at 1/frame
      const syncChebLimit = this._startupStreamingActive ? 2 : this.chunkRadius;
      let i = 0;
      while (i < this.buildQueue.length) {
        const next = this.buildQueue[i];
        if (next.cheb <= syncChebLimit) {
          this.buildQueue.splice(i, 1);
          this.queuedKeys.delete(next.key);
          if (!this.chunks.has(next.key)) {
            const chunk = this._buildChunk(next.cx, next.cz);
            this.chunks.set(next.key, chunk);
          }
        } else {
          i++;
        }
      }
    } else {
      // Strictly amortize background streaming: at most ~1 heavy unit of work per frame!
      let didHeavy = false;
      if (this.horizonRing.userData.stage.active) {
        didHeavy = this._stepDistantTerrain(this.horizonRing, 220);
      }

      if (!didHeavy && this._bvBuildQueue.length > 0) {
        didHeavy = this._stepBVQueue(1);
      }

      if (!didHeavy && this.buildQueue.length > 0) {
        while (this.buildQueue.length > 0) {
          const next = this.buildQueue.shift();
          this.queuedKeys.delete(next.key);
          if (Math.abs(next.cx - cx) > this.chunkRadius || Math.abs(next.cz - cz) > this.chunkRadius) {
            continue;
          }
          if (!this.chunks.has(next.key)) {
            const chunk = this._buildChunk(next.cx, next.cz);
            this.chunks.set(next.key, chunk);
            didHeavy = true;
            break;
          }
        }
      }

      if (!didHeavy && this._startupStreamingActive && this.buildQueue.length === 0) {
        this._startupStreamingActive = false;
        this._updateDistantTerrain(this.horizonRing, cx, cz, false, this.chunkRadius);
      }

      if (!didHeavy && this._pendingLod1Sync) {
        this._pendingLod1Sync = false;
        this._syncLod1Meshes(cx, cz, playerX, playerZ);
        didHeavy = true;
      }

      if (!didHeavy && this._pendingLod2Sync) {
        this._pendingLod2Sync = false;
        this._syncLod2Meshes(cx, cz, playerX, playerZ, false);
        this._pruneFeatureCache(cx, cz);
        didHeavy = true;
      }

      if (!didHeavy && this._lod2PendingParams) {
        this._stepLod2Warm(32);
      }
    }

    for (let i = 0; i < this.bobbingBoats.length; i++) {
      const b = this.bobbingBoats[i];
      b.mesh.position.y = WATER_LEVEL + 0.04 + Math.sin(elapsedTime * 1.8 + b.phase) * 0.035;
      b.mesh.rotation.z = Math.sin(elapsedTime * 1.45 + b.phase) * 0.055;
      b.mesh.rotation.x = Math.cos(elapsedTime * 1.2 + b.phase) * 0.03;
    }
  }

  resolveCollisions(pos, vel, radius = 0.44) {
    const cx = Math.round(pos.x / CHUNK_SIZE);
    const cz = Math.round(pos.z / CHUNK_SIZE);

    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        const chunk = this.chunks.get(`${cx + dx},${cz + dz}`);
        if (!chunk) continue;
        for (let i = 0; i < chunk.colliders.length; i++) {
          const c = chunk.colliders[i];
          if (c.type === "circle") {
            const ox = pos.x - c.x;
            const oz = pos.z - c.z;
            const minD = c.r + radius;
            const dSq = ox * ox + oz * oz;
            if (dSq < minD * minD && dSq > 1e-6) {
              const d = Math.sqrt(dSq);
              const nx = ox / d;
              const nz = oz / d;
              const push = minD - d;
              pos.x += nx * push;
              pos.z += nz * push;
              const vn = vel.x * nx + vel.z * nz;
              if (vn < 0) {
                vel.x -= nx * vn;
                vel.z -= nz * vn;
              }
            }
          }
        }
      }
    }

    for (const entry of this.activeVillages.values()) {
      for (const c of entry.colliders) {
        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        if (dx * dx + dz * dz > (c.hx + c.hz + 2) ** 2) continue;
        const lx = dx * c.cosA - dz * c.sinA;
        const lz = dx * c.sinA + dz * c.cosA;
        const clx = Math.max(-c.hx, Math.min(c.hx, lx));
        const clz = Math.max(-c.hz, Math.min(c.hz, lz));
        const rx = lx - clx;
        const rz = lz - clz;
        const distSq = rx * rx + rz * rz;
        if (distSq < radius * radius) {
          let lnx = 0, lnz = 0, push = 0;
          if (distSq > 1e-6) {
            const dist = Math.sqrt(distSq);
            lnx = rx / dist;
            lnz = rz / dist;
            push = radius - dist;
          } else {
            const penX = c.hx - Math.abs(lx);
            const penZ = c.hz - Math.abs(lz);
            if (penX < penZ) {
              lnx = lx >= 0 ? 1 : -1;
              push = penX + radius;
            } else {
              lnz = lz >= 0 ? 1 : -1;
              push = penZ + radius;
            }
          }
          const wnx = lnx * c.cosA + lnz * c.sinA;
          const wnz = -lnx * c.sinA + lnz * c.cosA;
          pos.x += wnx * push;
          pos.z += wnz * push;
          const vn = vel.x * wnx + vel.z * wnz;
          if (vn < 0) {
            vel.x -= wnx * vn;
            vel.z -= wnz * vn;
          }
        }
      }
    }

    for (const entry of this.activePonds.values()) {
      for (let i = 0; i < entry.colliders.length; i++) {
        const c = entry.colliders[i];
        const ox = pos.x - c.x;
        const oz = pos.z - c.z;
        const minD = c.r + radius;
        const dSq = ox * ox + oz * oz;
        if (dSq < minD * minD && dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const nx = ox / d;
          const nz = oz / d;
          const push = minD - d;
          pos.x += nx * push;
          pos.z += nz * push;
          const vn = vel.x * nx + vel.z * nz;
          if (vn < 0) {
            vel.x -= nx * vn;
            vel.z -= nz * vn;
          }
        }
      }
    }

    for (const { spec } of this.activeBridges.values()) {
      const dx = pos.x - spec.x;
      const dz = pos.z - spec.z;
      const u = dx * spec.cosA + dz * spec.sinA;
      const v = -dx * spec.sinA + dz * spec.cosA;
      if (Math.abs(u) < spec.halfSpan - 0.4 && Math.abs(v) < spec.deckHalfWidth + 0.5) {
        const maxV = spec.deckHalfWidth - 0.38;
        if (Math.abs(v) > maxV && pos.y < spec.baseDeckY + spec.archRise + 0.85) {
          const clampedV = Math.sign(v) * maxV;
          const dv = clampedV - v;
          pos.x += -spec.sinA * dv;
          pos.z += spec.cosA * dv;
        }
      }
    }
  }

  setNightGlow(nightFactor, goldenFactor = 0) {
    // Warm flickering village cottage candlelight at twilight & moonlit night
    const glow = Math.max(nightFactor * 1.45, goldenFactor * 0.48);
    this.materials.windowMat.emissiveIntensity = glow;
    this.materials.windowMatLod1.emissiveIntensity = glow;
    this.materials.lod2StructureMat.emissiveIntensity = glow;
  }

  dispose() {
    for (const chunk of this.chunks.values()) {
      chunk.dispose();
    }
    this.chunks.clear();
    this.featureCache.clear();
    for (const entry of this.activeBridges.values()) {
      this.group.remove(entry.mesh);
      entry.mesh.traverse((o) => {
        if (o.isMesh && o.geometry) o.geometry.dispose();
      });
    }
    this.activeBridges.clear();
    for (const entry of this.activeVillages.values()) {
      this.group.remove(entry.group);
      entry.group.traverse((o) => {
        if (o.isMesh && o.geometry) o.geometry.dispose();
      });
    }
    this.activeVillages.clear();
    for (const entry of this.activePonds.values()) {
      this.group.remove(entry.group);
      entry.dispose();
    }
    this.activePonds.clear();
    for (const entry of this.lod1Bridges.values()) {
      this.group.remove(entry.mesh);
      entry.mesh.geometry?.dispose();
    }
    this.lod1Bridges.clear();
    for (const entry of this.lod1Villages.values()) {
      this.group.remove(entry.group);
      entry.group.traverse((o) => {
        if (o.isMesh && o.geometry) o.geometry.dispose();
      });
    }
    this.lod1Villages.clear();
    for (const pool of Object.values(this.lodPools)) {
      this.group.remove(pool.mesh);
      if (pool.withAtlasUv) pool.geo.dispose();
      pool.mesh.dispose();
    }
    this.billboardGeo.dispose();
    this.propGeos.dispose();
    this.reedGeo.dispose();
    this.irisGeo.dispose();
    this.lilyGeos.dispose();
    this.horizonRing.geometry.dispose();
    this.materials.dispose();
  }
}
