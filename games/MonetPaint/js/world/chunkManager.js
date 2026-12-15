import * as THREE from "three";
import {
  CHUNK_SIZE,
  WATER_LEVEL,
  JEAN_POSITION,
  baseTerrainHeightAt,
  sampleBridgeSurface,
  sampleRiverInfo,
  samplePondInfo,
  sampleWaterMask,
  sampleBiome,
  getVillageHubsNear,
  getBridgesNear,
  getPondsNear,
  seededRand,
  hash2,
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
      0.46,
      0.25,
      8,
      8,
      { fluteAmp: 0.16, fluteFreq: 6, baseDark: 0.54, topBright: 0.96, uvScale: 3.0 }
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
  const frondRings = [
    [2.72, 26, 0.7, 1.35, 1.06, 0.98],
    [2.08, 18, 1.45, 2.25, 0.94, 0.95],
    [1.38, 11, 2.55, 3.25, 0.8, 0.92],
    [0.62, 5, 3.6, 4.2, 0.74, 0.95],
  ];
  for (let ri = 0; ri < frondRings.length; ri++) {
    const [ringR, count, hemMin, hemMax, ao, baseW] = frondRings[ri];
    const ringPhase = rand() * Math.PI * 2;
    for (let k = 0; k < count; k++) {
      const theta = ringPhase + (k / count) * Math.PI * 2 + (rand() - 0.5) * (1.6 / count);
      const r = ringR * (0.94 + rand() * 0.1);
      // Top edge tucked slightly into the dome so the canopy reads continuous from below.
      const top = domeY(r) + 0.28 + rand() * 0.18;
      // Scalloped hem: a few long trailing lobes and shorter gaps break the cylinder outline.
      const lobe = 0.5 + 0.5 * Math.sin(theta * 3 + ringPhase) * Math.sin(theta * 5 - 0.7);
      const hem = hemMin + (hemMax - hemMin) * (0.65 * rand() + 0.35 * lobe);
      const h = Math.max(0.9, top - hem);
      const sunTop = ri === 0 && rand() < 0.35;
      wilCards.push({
        x: wilCx + Math.cos(theta) * r,
        y: top - h * 0.5,
        z: Math.sin(theta) * r,
        w: baseW * (0.85 + rand() * 0.3),
        h,
        rx: -0.07 + (rand() - 0.5) * 0.08, // hem flares slightly outward
        ry: Math.PI * 0.5 - theta + (rand() - 0.5) * 0.35,
        rz: (rand() - 0.5) * 0.06,
        // Per-strip value & hue variation (cool viridian shadows vs warm sunlit chartreuse).
        ao: ao * (0.8 + rand() * 0.26),
        tintR: (sunTop ? 1.06 : 0.86) + rand() * 0.12,
        tintG: (sunTop ? 1.04 : 0.95) + rand() * 0.08,
        tintB: (sunTop ? 0.82 : 0.95) + rand() * 0.12,
      });
    }
  }
  const willowTrunkGeo = mergeSimpleGeometries(wilTrunkParts);
  // Domed cap: frond cards laid along the canopy surface (tilted to the dome slope) so
  // the crown reads as one rounded umbrella with branchlets arching over the top.
  const capRings = [
    [0.0, 3, 1.5],
    [0.85, 8, 1.55],
    [1.65, 13, 1.5],
    [2.35, 18, 1.35],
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

function createSharedPropGeometries() {
  const trees = createHighDetailTreeGeometries();

  // Monet Haystack (Meules de Giverny)
  const hayBase = new THREE.CylinderGeometry(1.45, 1.62, 1.35, 14);
  hayBase.translate(0, 0.67, 0);
  const hayCone = new THREE.ConeGeometry(1.65, 1.75, 14);
  hayCone.translate(0, 2.2, 0);
  const haystackGeo = mergeSimpleGeometries([hayBase, hayCone]);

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
    haystackGeo,
    rockGeo,
    dispose: () => {
      trees.dispose();
      haystackGeo.dispose();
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
  const wilTransforms = [];
  const wilColors = [];
  const willowCount = 7;
  for (let i = 0; i < willowCount; i++) {
    // Place willows gracefully around the pond perimeter, framing the bridge ends without blocking the path
    const theta = (i / willowCount) * Math.PI * 2 + 0.36 + (rand() - 0.5) * 0.26;
    const radScale = 1.18 + rand() * 0.24;
    const lu = Math.cos(theta) * pond.rx * radScale;
    const lv = Math.sin(theta) * pond.rz * radScale;
    const wx = pond.x + lu * pond.cosA - lv * pond.sinA;
    const wz = pond.z + lu * pond.sinA + lv * pond.cosA;

    if (nearBridgePath(wx, wz, 2.2, 2.5)) continue;
    const y = baseTerrainHeightAt(wx, wz);
    if (y < WATER_LEVEL + 0.08) continue;

    // Orient willow lean gently inward toward the pond center so fronds drape over the water!
    const toPondYaw = Math.atan2(pond.z - wz, pond.x - wx);
    const sc = 1.02 + rand() * 0.38;
    dummy.position.set(wx, y - 0.16, wz);
    dummy.rotation.set(0, -toPondYaw + (rand() - 0.5) * 0.55, 0);
    dummy.scale.set(sc, sc * (0.94 + rand() * 0.22), sc);
    dummy.updateMatrix();
    wilTransforms.push(dummy.matrix.clone());
    // Luminous Giverny chartreuse-viridian willow tint
    wilColors.push(new THREE.Color().setRGB(
      0.86 + rand() * 0.18,
      0.92 + rand() * 0.14,
      0.84 + rand() * 0.14
    ));
    colliders.push({ type: "circle", x: wx, z: wz, r: 0.52 * sc });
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

  // Create 8-11 natural floating lily clusters across both halves of the pond
  const clusterCount = softwareGl ? 8 : 12;
  for (let c = 0; c < clusterCount; c++) {
    // Cluster centers arranged along both basins flanking the Japanese bridge
    const sideU = (c % 2 === 0 ? 1 : -1) * (0.22 + rand() * 0.62) * pond.rx;
    const spreadV = (rand() - 0.5) * 1.45 * pond.rz;
    const cx = pond.x + sideU * pond.cosA - spreadV * pond.sinA;
    const cz = pond.z + sideU * pond.sinA + spreadV * pond.cosA;
    if (WATER_LEVEL - baseTerrainHeightAt(cx, cz) < 0.14) continue;

    const padsInCluster = softwareGl ? 12 + Math.floor(rand() * 8) : 16 + Math.floor(rand() * 14);
    for (let k = 0; k < padsInCluster; k++) {
      // Elongated horizontal drift bands mimicking Monet's Giverny compositions
      const du = (rand() - 0.5) * 4.8;
      const dv = (rand() - 0.5) * 2.7;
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
  const shoreSamples = softwareGl ? 90 : 175;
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
    this.chunks = new Map();
    this.buildQueue = [];
    this.queuedKeys = new Set();
    this.activeBridges = new Map();
    this.activeVillages = new Map();
    this.activePonds = new Map();
    this.bobbingBoats = [];

    this.propGeos = createSharedPropGeometries();
    this.reedGeo = createCurvedFoliageClusterGeometry(0.58, 1.18, 0.09, true, 3);
    this.irisGeo = createCurvedFoliageClusterGeometry(0.68, 1.12, 0.08, true, 3);
    this.lilyGeos = createLilyGeometries();

    this.materials = this._createSharedMaterials();

    this.horizonRing = this._buildDistantHorizonRing();
    this.group.add(this.horizonRing);

    this.lastCenterCx = Number.NaN;
    this.lastCenterCz = Number.NaN;

    this.update(0.62, 0.14, 0, true);
  }

  _createSharedMaterials() {
    const { textures, shared } = this;

    // Seamless painterly hillside terrain (shared by active chunks AND real-heightfield distant mountains!)
    const terrainMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.meadowAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.06,
        vertexColors: true,
        roughness: 0.94,
        metalness: 0,
      }),
      shared,
      { cacheKey: "hillside_terrain_v5", shadowChroma: 0.62, rimLight: 0.08, meadowTerrain: true }
    );

    // Sculpted 3D furrowed bark + high-detail articulated 3D leaf-spray bouquet crowns (Oak, Poplar, Willow)
    const barkMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.barkAlbedo,
        bumpMap: textures.barkBump,
        bumpScale: 0.095,
        vertexColors: true,
        roughness: 0.93,
        metalness: 0,
      }),
      shared,
      {
        cacheKey: "tree_bark_hd_v5",
        treeSway: true,
        swayAmplitude: 0.11,
        leafFlutter: 0.0,
        shadowChroma: 0.56,
        rimLight: 0.14,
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
        }
      );

    const leafCrownMat = makeLeafMat(textures.leafSprayAtlas, "monet_leaf_hd_v5", 0.24, 0.95, "#a4cc52", 0.34);
    const willowFrondMat = makeLeafMat(textures.willowFrondAtlas, "monet_willow_hd_v5", 0.38, 1.45, "#b8d860", 0.30);

    const haystackMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.strawHatAlbedo,
        bumpMap: textures.impastoBump,
        bumpScale: 0.07,
        color: new THREE.Color("#e8c878"),
        roughness: 0.92,
      }),
      shared,
      { cacheKey: "haystack_v3", shadowChroma: 0.62, rimLight: 0.26 }
    );

    const rockMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#8d948a"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.06,
        roughness: 0.94,
      }),
      shared,
      { cacheKey: "mossy_rock_v3", shadowChroma: 0.55, rimLight: 0.1 }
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
        new THREE.MeshStandardMaterial({
          map: textures.plasterAlbedo,
          color: new THREE.Color(hex),
          bumpMap: textures.plasterBump,
          bumpScale: 0.055,
          roughness: 0.92,
        }),
        shared,
        { cacheKey: `village_plaster_v5_${i}`, shadowChroma: 0.56, rimLight: 0.16 }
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
        new THREE.MeshStandardMaterial({
          map: textures.roofTileAlbedo,
          color: new THREE.Color(hex),
          bumpMap: textures.roofTileBump,
          bumpScale: 0.068,
          roughness: 0.86,
        }),
        shared,
        { cacheKey: `village_roof_v5_${i}`, shadowChroma: 0.54, rimLight: 0.18 }
      )
    );

    const slateRoofMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.roofTileAlbedo,
        color: new THREE.Color("#4a5d75"),
        bumpMap: textures.roofTileBump,
        bumpScale: 0.06,
        roughness: 0.82,
      }),
      shared,
      { cacheKey: "village_slate_v5", shadowChroma: 0.58, rimLight: 0.2 }
    );

    const stoneMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.stoneMasonryAlbedo,
        color: new THREE.Color("#e4dccb"),
        bumpMap: textures.stoneMasonryBump,
        bumpScale: 0.072,
        roughness: 0.92,
      }),
      shared,
      { cacheKey: "normandy_stone_v5", shadowChroma: 0.56, rimLight: 0.15 }
    );

    const stoneCopingMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.stoneMasonryAlbedo,
        color: new THREE.Color("#efe8d8"),
        bumpMap: textures.stoneMasonryBump,
        bumpScale: 0.055,
        roughness: 0.88,
      }),
      shared,
      { cacheKey: "normandy_coping_v5", shadowChroma: 0.52, rimLight: 0.18 }
    );

    const timberMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.timberBeamAlbedo,
        color: new THREE.Color("#88705a"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.055,
        roughness: 0.88,
      }),
      shared,
      { cacheKey: "village_timber_v5", shadowChroma: 0.5, rimLight: 0.14 }
    );

    const doorMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.timberBeamAlbedo,
        color: new THREE.Color("#6e4d3a"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.05,
        roughness: 0.82,
      }),
      shared,
      { cacheKey: "french_door_v5", shadowChroma: 0.48, rimLight: 0.16 }
    );

    // Iconic Monet Giverny Japanese Bridge painted verdigris-jade timber!
    const givernyGreenMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.givernyWoodAlbedo,
        color: new THREE.Color("#e8f2ea"),
        bumpMap: textures.givernyWoodBump,
        bumpScale: 0.065,
        roughness: 0.78,
      }),
      shared,
      { cacheKey: "giverny_green_v5", shadowChroma: 0.58, rimLight: 0.24 }
    );

    const givernyShadowMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.givernyWoodAlbedo,
        color: new THREE.Color("#96c4be"),
        bumpMap: textures.givernyWoodBump,
        bumpScale: 0.055,
        roughness: 0.82,
      }),
      shared,
      { cacheKey: "giverny_shadow_v5", shadowChroma: 0.62, rimLight: 0.18 }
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
      { cacheKey: "giverny_finial_v5", shadowChroma: 0.5, rimLight: 0.32 }
    );

    const bridgeWoodMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.bridgePlankAlbedo,
        color: new THREE.Color("#d8ccb8"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.06,
        roughness: 0.88,
      }),
      shared,
      { cacheKey: "bridge_wood_v5", shadowChroma: 0.54, rimLight: 0.14 }
    );

    const boatWoodMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.timberBeamAlbedo,
        color: new THREE.Color("#7d5e48"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.045,
        roughness: 0.82,
      }),
      shared,
      { cacheKey: "boat_wood_v5", shadowChroma: 0.48, rimLight: 0.16 }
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
      { cacheKey: "french_window_v5", shadowChroma: 0.38, rimLight: 0.22 }
    );

    const belfryMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.shutterAlbedo,
        color: new THREE.Color("#485566"),
        roughness: 0.86,
      }),
      shared,
      { cacheKey: "belfry_v5", shadowChroma: 0.5, rimLight: 0.12 }
    );

    // French louvered wooden shutters (Giverny green, Provence blue, dusty sage, slate-teal)
    const shutterPalette = ["#568a6d", "#638db0", "#769472", "#517b84"];
    const shutterMats = shutterPalette.map((hex, i) =>
      applyImpressionistShading(
        new THREE.MeshStandardMaterial({
          map: textures.shutterAlbedo,
          color: new THREE.Color(hex),
          bumpMap: textures.impastoBump,
          bumpScale: 0.04,
          roughness: 0.82,
        }),
        shared,
        { cacheKey: `french_shutter_v5_${i}`, shadowChroma: 0.52, rimLight: 0.18 }
      )
    );

    const chimneyMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.stoneMasonryAlbedo,
        color: new THREE.Color("#c9896b"),
        bumpMap: textures.stoneMasonryBump,
        bumpScale: 0.06,
        roughness: 0.9,
      }),
      shared,
      { cacheKey: "french_chimney_v5", shadowChroma: 0.5, rimLight: 0.16 }
    );

    const ironMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#2b3442"),
        roughness: 0.52,
        metalness: 0.45,
      }),
      shared,
      { cacheKey: "wrought_iron_v5", shadowChroma: 0.35, rimLight: 0.26 }
    );

    const terracottaMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#c46847"),
        bumpMap: textures.impastoBump,
        bumpScale: 0.04,
        roughness: 0.86,
      }),
      shared,
      { cacheKey: "terracotta_pot_v5", shadowChroma: 0.48, rimLight: 0.2 }
    );

    const geraniumLeafMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.canopyAlbedo,
        color: new THREE.Color("#568f4c"),
        roughness: 0.85,
      }),
      shared,
      { cacheKey: "geranium_leaf_v5", shadowChroma: 0.5, rimLight: 0.2 }
    );

    const geraniumRedMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#df4943"),
        roughness: 0.72,
      }),
      shared,
      { cacheKey: "geranium_red_v5", shadowChroma: 0.4, rimLight: 0.28 }
    );

    const geraniumPinkMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        map: textures.plasterAlbedo,
        color: new THREE.Color("#f48fa8"),
        roughness: 0.72,
      }),
      shared,
      { cacheKey: "geranium_pink_v5", shadowChroma: 0.4, rimLight: 0.28 }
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
      }
    );

    const reedMat = createPainterlyFoliageMaterial(shared, textures.reedAtlas, false, {
      cacheSuffix: "reed",
    });

    const irisMat = createPainterlyFoliageMaterial(shared, textures.irisAtlas, false, {
      cacheSuffix: "giverny_iris",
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
      { cacheKey: "lily_pad_v5", shadowChroma: 0.45, rimLight: 0.22 }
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
      { cacheKey: "lily_flower_v5", shadowChroma: 0.36, rimLight: 0.36 }
    );

    const lilyStamenMat = applyImpressionistShading(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f9c93c"),
        emissive: new THREE.Color("#7a520c"),
        emissiveIntensity: 0.25,
        roughness: 0.6,
      }),
      shared,
      { cacheKey: "lily_stamen_v5", shadowChroma: 0.25, rimLight: 0.3 }
    );

    return {
      terrainMat,
      barkMat,
      leafCrownMat,
      willowFrondMat,
      haystackMat,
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
      dispose: () => {
        terrainMat.dispose();
        barkMat.dispose();
        leafCrownMat.dispose();
        willowFrondMat.dispose();
        haystackMat.dispose();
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
  _sampleTerrainColor(wx, wz, y, biome, riv, outCol) {
    if (!this._tPalette) {
      this._tPalette = {
        cWheat: new THREE.Color("#ecd27c"),
        cMidMeadow: new THREE.Color("#91ad56"),
        cShadowVirid: new THREE.Color("#285951"),
        cForestFloor: new THREE.Color("#426c4c"),
        cBank: new THREE.Color("#c2b282"),
        cRiverBed: new THREE.Color("#264a49"),
        cVillageLane: new THREE.Color("#e8d39f"),
      };
    }
    const { cWheat, cMidMeadow, cShadowVirid, cForestFloor, cBank, cRiverBed, cVillageLane } = this._tPalette;
    sampleBiome(wx, wz, biome);
    sampleRiverInfo(wx, wz, riv);

    const field =
      Math.sin(wz * 0.63 + wx * 0.38 + Math.sin(wx * 0.25)) +
      0.55 * Math.sin(wx * 0.81 - wz * 0.4);

    outCol.copy(cMidMeadow).lerp(cWheat, THREE.MathUtils.smoothstep(field, 0.28, 0.82));
    outCol.lerp(cShadowVirid, 1 - THREE.MathUtils.smoothstep(field, -1.26, -0.65));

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

  // Real-Heightfield World-Snapped Distant Mountain & Valley Terrain (±540m continuous view distance, ZERO pop-in!)
  _buildDistantHorizonRing() {
    const segs = this.softwareGl ? 56 : 84;
    const geo = new THREE.PlaneGeometry(2, 2, segs, segs);
    geo.rotateX(-Math.PI / 2);
    const vCount = geo.attributes.position.count;
    const baseGrid = new Float32Array(vCount * 2);
    const pos = geo.attributes.position;
    // Non-linear distribution: denser near active chunk edge (120..220m), smoothly reaching ±540m!
    const expandDistant = (u) => u * (150 + 390 * u * u);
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
    this._updateDistantTerrain(mesh, 0, 0);
    return mesh;
  }

  _updateDistantTerrain(mesh, centerCx, centerCz) {
    const snapX = centerCx * CHUNK_SIZE;
    const snapZ = centerCz * CHUNK_SIZE;
    if (mesh.userData.lastSnapX === snapX && mesh.userData.lastSnapZ === snapZ) return;
    mesh.userData.lastSnapX = snapX;
    mesh.userData.lastSnapZ = snapZ;

    const geo = mesh.geometry;
    const pos = geo.attributes.position;
    const normals = geo.attributes.normal;
    const uv = geo.attributes.uv;
    const colors = geo.attributes.color.array;
    const baseGrid = mesh.userData.baseGrid;
    const activeHalf = (this.chunkRadius + 0.5) * CHUNK_SIZE;
    const innerTuck = activeHalf - 18;
    const tmpCol = new THREE.Color();
    const biome = {};
    const riv = {};

    for (let i = 0; i < pos.count; i++) {
      const lx = baseGrid[i * 2];
      const lz = baseGrid[i * 2 + 1];
      const wx = snapX + lx;
      const wz = snapZ + lz;
      const rawY = baseTerrainHeightAt(wx, wz);

      // Tuck seamlessly underneath active high-res chunks so there is ZERO z-fighting and ZERO pop-in at chunk border!
      const cheb = Math.max(Math.abs(lx), Math.abs(lz));
      const tuckT = 1 - THREE.MathUtils.smoothstep(cheb, innerTuck, activeHalf + 6);
      const y = rawY - tuckT * 1.15 - 0.06 * (1 - THREE.MathUtils.smoothstep(cheb, activeHalf - 8, activeHalf + 24));
      pos.setXYZ(i, wx, y, wz);
      uv.setXY(i, wx / 9, wz / 9);

      // Scale finite-difference step gently with distance so far mountain normals read cleanly
      const eps = cheb > 220 ? 2.4 : 1.1;
      const hL = baseTerrainHeightAt(wx - eps, wz);
      const hR = baseTerrainHeightAt(wx + eps, wz);
      const hD = baseTerrainHeightAt(wx, wz - eps);
      const hU = baseTerrainHeightAt(wx, wz + eps);
      const nx = hL - hR;
      const ny = 2 * eps;
      const nz = hD - hU;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.setXYZ(i, nx / nLen, ny / nLen, nz / nLen);

      this._sampleTerrainColor(wx, wz, rawY, biome, riv, tmpCol);
      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }

    pos.needsUpdate = true;
    normals.needsUpdate = true;
    uv.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
    mesh.position.set(0, 0, 0);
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

    const tmpCol = new THREE.Color();
    const biome = {};
    const riv = {};
    const eps = 0.35;

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const wx = originX + lx;
      const wz = originZ + lz;
      const y = baseTerrainHeightAt(wx, wz);
      pos.setXYZ(i, wx, y, wz);
      // Matches original 144m / 16 tiles = 9m painterly brush repeat!
      uv.setXY(i, wx / 9, wz / 9);

      const hL = baseTerrainHeightAt(wx - eps, wz);
      const hR = baseTerrainHeightAt(wx + eps, wz);
      const hD = baseTerrainHeightAt(wx, wz - eps);
      const hU = baseTerrainHeightAt(wx, wz + eps);
      const nx = hL - hR;
      const ny = 2 * eps;
      const nz = hD - hU;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      normals.setXYZ(i, nx / nLen, ny / nLen, nz / nLen);

      this._sampleTerrainColor(wx, wz, y, biome, riv, tmpCol);
      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const terrainMesh = new THREE.Mesh(geo, this.materials.terrainMat);
    terrainMesh.receiveShadow = true;
    chunkGroup.add(terrainMesh);
    disposables.push(geo);

    const seed = Math.abs(Math.imul(cx + 97, 73856093) ^ Math.imul(cz + 131, 19349663)) + 1875;
    const rand = seededRand(seed);
    const dummy = new THREE.Object3D();

    const nearbyHubs = getVillageHubsNear(originX, originZ, CHUNK_SIZE * 0.85);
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
    const oakTransforms = [];
    const oakColors = [];
    const popTransforms = [];
    const popColors = [];
    const wilTransforms = [];
    const wilColors = [];
    const rockTransforms = [];
    const haystackTransforms = [];

    const attempts = 36;
    for (let i = 0; i < attempts; i++) {
      const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
      const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
      const distOrigin = Math.hypot(wx, wz);

      // Keep the iconic Argenteuil opening hilltop & sky horizon behind Camille 100% open & pure!
      if (distOrigin < 22) continue;
      if (wz < 6 && wz > -56 && Math.abs(wx) < 28) continue;

      const y = baseTerrainHeightAt(wx, wz);
      if (y < WATER_LEVEL + 0.14 && sampleWaterMask(wx, wz) > 0.04) continue;
      if (nearAnyHouse(wx, wz, 2.8)) continue;

      sampleBiome(wx, wz, biome);
      sampleRiverInfo(wx, wz, riv);
      // Curated garden willows & irises are placed directly around Giverny ponds
      if (biome.pondBank > 0.22 || biome.pond > 0.05) continue;

      const nearBridges = getBridgesNear(wx, wz, 10);
      let blocksBridge = false;
      for (const b of nearBridges) {
        if (Math.hypot(wx - b.x, wz - b.z) < b.halfSpan + 2.8) {
          blocksBridge = true;
          break;
        }
      }
      if (blocksBridge) continue;

      // Rich natural Monet foliage tinting (deep viridian, sunlit olive-gold, subtle warm ochre oaks!)
      const warmAccent = rand() < 0.22 ? 0.12 : 0.0;
      const tint = new THREE.Color().setRGB(
        0.78 + rand() * 0.26 + warmAccent,
        0.84 + rand() * 0.20 + warmAccent * 0.35,
        0.80 + rand() * 0.18 - warmAccent * 0.45
      );

      // Riverbank Weeping Willows (kept airy near opening horizon, lush along distant bends!)
      const inOpeningRightEdge = wz < 4 && wz > -48 && wx > 18 && wx < 44;
      if (riv.bank > 0.38 && y < WATER_LEVEL + 1.6 && rand() < (inOpeningRightEdge ? 0.12 : 0.26)) {
        const sc = 0.78 + rand() * 0.36;
        dummy.position.set(wx, y - 0.14, wz);
        dummy.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        dummy.scale.set(sc, sc * (0.92 + rand() * 0.22), sc);
        dummy.updateMatrix();
        wilTransforms.push(dummy.matrix.clone());
        wilColors.push(tint);
        colliders.push({ type: "circle", x: wx, z: wz, r: 0.46 * sc });
        continue;
      }

      // Forest Oaks & Iconic Monet Poplar Rows (high-detail 3D branching trunks + 3D leaf bouquets)
      const spawnProb = biome.forest * 0.9 + biome.meadow * 0.12 + riv.bank * 0.24;
      if (rand() < spawnProb) {
        const isPoplar = riv.bank > 0.25 ? rand() < 0.62 : rand() < 0.42;
        if (isPoplar) {
          const sc = 0.82 + rand() * 0.56;
          dummy.position.set(wx, y - 0.12, wz);
          dummy.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
          dummy.scale.set(sc, sc * (0.92 + rand() * 0.28), sc);
          dummy.updateMatrix();
          popTransforms.push(dummy.matrix.clone());
          popColors.push(tint);
          colliders.push({ type: "circle", x: wx, z: wz, r: 0.32 * sc });
        } else {
          const sc = 0.85 + rand() * 0.52;
          dummy.position.set(wx, y - 0.12, wz);
          dummy.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
          dummy.scale.set(sc, sc * (0.9 + rand() * 0.24), sc);
          dummy.updateMatrix();
          oakTransforms.push(dummy.matrix.clone());
          oakColors.push(tint);
          colliders.push({ type: "circle", x: wx, z: wz, r: 0.45 * sc });
        }
      } else if (biome.meadow > 0.72 && biome.village < 0.2 && distOrigin > 32 && rand() < 0.035) {
        const sc = 0.85 + rand() * 0.42;
        dummy.position.set(wx, y - 0.1, wz);
        dummy.rotation.set(0, rand() * Math.PI * 2, 0);
        dummy.scale.set(sc, sc * (0.9 + rand() * 0.2), sc);
        dummy.updateMatrix();
        haystackTransforms.push(dummy.matrix.clone());
        colliders.push({ type: "circle", x: wx, z: wz, r: 1.5 * sc });
      }
    }

    // Mossy riverbank & woodland stones
    for (let i = 0; i < 5; i++) {
      const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
      const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
      if (Math.hypot(wx, wz) < 16) continue;
      const y = baseTerrainHeightAt(wx, wz);
      sampleRiverInfo(wx, wz, riv);
      if (riv.bank > 0.38 || rand() < 0.18) {
        if (y < WATER_LEVEL - 0.35 || nearAnyHouse(wx, wz, 2.2)) continue;
        const sc = 0.32 + rand() * 0.62;
        dummy.position.set(wx, y - 0.12 * sc, wz);
        dummy.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.4);
        dummy.scale.set(sc * 1.25, sc * 0.72, sc);
        dummy.updateMatrix();
        rockTransforms.push(dummy.matrix.clone());
        if (sc > 0.55) colliders.push({ type: "circle", x: wx, z: wz, r: sc * 0.82 });
      }
    }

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

    addInstanced(this.propGeos.oakTrunkGeo, this.materials.barkMat, oakTransforms, null, true);
    addInstanced(this.propGeos.oakCrownGeo, this.materials.leafCrownMat, oakTransforms, oakColors, true);
    addInstanced(this.propGeos.poplarTrunkGeo, this.materials.barkMat, popTransforms, null, true);
    addInstanced(this.propGeos.poplarCrownGeo, this.materials.leafCrownMat, popTransforms, popColors, true);
    addInstanced(this.propGeos.willowTrunkGeo, this.materials.barkMat, wilTransforms, null, true);
    addInstanced(this.propGeos.willowCrownGeo, this.materials.willowFrondMat, wilTransforms, wilColors, true);
    addInstanced(this.propGeos.haystackGeo, this.materials.haystackMat, haystackTransforms, null, true);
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
      const y = baseTerrainHeightAt(wx, wz);
      if (y < WATER_LEVEL - 0.06 || y > WATER_LEVEL + 0.44) continue;
      if (sampleWaterMask(wx, wz) < 0.02) continue;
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
    const pondCheck = {};

    for (let c = 0; c < 4; c++) {
      const wx = originX + (rand() - 0.5) * CHUNK_SIZE;
      const wz = originZ + (rand() - 0.5) * CHUNK_SIZE;
      samplePondInfo(wx, wz, pondCheck);
      if (pondCheck.basin > 0.05) continue; // Pond lilies are richly managed by buildGivernyPondDetails
      if (sampleWaterMask(wx, wz) < 0.15) continue;
      const y = baseTerrainHeightAt(wx, wz);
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
        samplePondInfo(bx, bz, pondCheck);
        if (pondCheck.basin > 0.05) continue;
        if (sampleWaterMask(bx, bz) < 0.35) continue;
        const depth = WATER_LEVEL - baseTerrainHeightAt(bx, bz);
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

  _syncBridgesAndVillages(px, pz) {
    const activeDist = (this.chunkRadius + 1.5) * CHUNK_SIZE;

    const wantedBridges = new Set();
    const nearBridges = getBridgesNear(px, pz, activeDist);
    for (const spec of nearBridges) {
      wantedBridges.add(spec.key);
      if (!this.activeBridges.has(spec.key)) {
        const mesh = batchStaticGroup(buildArchedBridge(spec, this.materials));
        this.group.add(mesh);
        this.activeBridges.set(spec.key, { spec, mesh });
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
      }
    }
    for (const [key, entry] of this.activePonds) {
      if (!wantedPonds.has(key)) {
        this.group.remove(entry.group);
        entry.dispose();
        this.activePonds.delete(key);
      }
    }
  }

  update(playerX, playerZ, elapsedTime, immediate = false) {
    const cx = Math.round(playerX / CHUNK_SIZE);
    const cz = Math.round(playerZ / CHUNK_SIZE);

    if (cx !== this.lastCenterCx || cz !== this.lastCenterCz) {
      this.lastCenterCx = cx;
      this.lastCenterCz = cz;
      this._updateDistantTerrain(this.horizonRing, cx, cz);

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
            missing.push({ cx: ncx, cz: ncz, key, distSq: dx * dx + dz * dz });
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

      this._syncBridgesAndVillages(playerX, playerZ);
    }

    const budget = immediate ? (this.softwareGl ? 28 : 49) : 3;
    let built = 0;
    while (this.buildQueue.length > 0 && built < budget) {
      const next = this.buildQueue.shift();
      this.queuedKeys.delete(next.key);
      if (Math.abs(next.cx - cx) > this.chunkRadius || Math.abs(next.cz - cz) > this.chunkRadius) {
        continue;
      }
      if (!this.chunks.has(next.key)) {
        const chunk = this._buildChunk(next.cx, next.cz);
        this.chunks.set(next.key, chunk);
        built++;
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
  }

  dispose() {
    for (const chunk of this.chunks.values()) {
      chunk.dispose();
    }
    this.chunks.clear();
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
    this.propGeos.dispose();
    this.reedGeo.dispose();
    this.irisGeo.dispose();
    this.lilyGeos.dispose();
    this.horizonRing.geometry.dispose();
    this.materials.dispose();
  }
}
