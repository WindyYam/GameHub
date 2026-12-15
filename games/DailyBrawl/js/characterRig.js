// ===========================================================================
// SCULPTED COMIC-BOOK ANATOMICAL CHARACTER RIGS
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    createStylizedMat, addHullOutline, makeLathePart, makeCanvasTex,
    faceTexCache, torsoTexCache, pantsTexCache, sleeveTexCache,
  } = DB;

// Soft ambient-occlusion blob: radial alpha falloff in warm dark brown-violet (no hard disc edge)
const shadowDiscTex = (() => {
  const size = 128;
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = size;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.00, 'rgba(46, 28, 44, 1.00)');
  g.addColorStop(0.25, 'rgba(46, 28, 44, 0.84)');
  g.addColorStop(0.50, 'rgba(46, 28, 44, 0.46)');
  g.addColorStop(0.75, 'rgba(46, 28, 44, 0.14)');
  g.addColorStop(1.00, 'rgba(46, 28, 44, 0.00)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(cv);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
})();
const shadowDiscGeo = new THREE.CircleGeometry(0.74, 32);
const shadowDiscMat = new THREE.MeshBasicMaterial({
  color: 0xffffff, map: shadowDiscTex, transparent: true, opacity: 0.66, depthWrite: false,
  polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
});

const TAU = Math.PI * 2;
const clampN = (v, lo, hi) => (v < lo ? lo : (v > hi ? hi : v));

// Damped spring integrated in small fixed sub-steps (frame-rate independent, stable for dt <= 0.05)
function stepSpring(s, target, freq, zeta, dt) {
  const w = freq * TAU;
  const n = Math.max(1, Math.ceil(dt / 0.006));
  const h = dt / n;
  for (let i = 0; i < n; i++) {
    s.v += (w * w * (target - s.x) - 2 * zeta * w * s.v) * h;
    s.x += s.v * h;
  }
  if (!Number.isFinite(s.x) || !Number.isFinite(s.v)) { s.x = target; s.v = 0; }
}

// Keeps an angle spring within PI of its target so wrap-arounds never cause a huge lag
function trackAngle(s, target) {
  let d = target - s.x;
  d -= Math.round(d / TAU) * TAU;
  s.x = target - d;
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function makeHairLockGeo(w, h, d) {
  const shape = new THREE.Shape();
  shape.moveTo(-w * 0.5, 0);
  shape.quadraticCurveTo(-w * 0.28, h * 0.65, 0, h);
  shape.quadraticCurveTo(w * 0.34, h * 0.55, w * 0.5, 0);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 2 });
  geo.translate(0, 0, -d * 0.5);
  return geo;
}

// Asymmetric Anatomical Multi-Section Loft Builder (replaces round tubes/cylinders with chiseled comic planes!)
// sections: [{ y, rx, rz, cx=0, cz=0, sq=0, frontFlat=0, frontCrease=0, backPinch=0 }, ...] sorted bottom -> top
function makeLoftedGeo(sections, segs = 18) {
  const rings = sections.slice().sort((a, b) => a.y - b.y);
  const R = rings.length;
  const stride = segs + 1;
  const positions = [];
  const uvs = [];
  const indices = [];

  const yMin = rings[0].y;
  const ySpan = Math.max(0.001, rings[R - 1].y - yMin);

  for (let r = 0; r < R; r++) {
    const s = rings[r];
    const v = (s.y - yMin) / ySpan;
    const sq = (s.sq || 0) * 0.8; // superellipse squareness (softened 20%): 0=oval, 0.5=angular plane
    const p = 1.0 - sq * 0.45;
    const cx = s.cx || 0;
    const cz = s.cz || 0;
    const fFlat = s.frontFlat || 0;
    const fCrease = s.frontCrease || 0;
    const bPinch = s.backPinch || 0;

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      // Angle such that u = 0.5 is dead-center FRONT (+Z), u = 0 & 1 is BACK (-Z)!
      const ang = (u - 0.5) * Math.PI * 2;
      const sa = Math.sin(ang);
      const ca = Math.cos(ang);
      const sx = Math.sign(sa) * Math.pow(Math.abs(sa), p);
      const sz = Math.sign(ca) * Math.pow(Math.abs(ca), p);

      let x = cx + sx * s.rx;
      let z = cz + sz * s.rz;

      // Subtle sculpted chest/front plane flattening or trouser crease ridge
      if (ca > 0) {
        if (fFlat > 0) z -= fFlat * ca * ca * s.rz * (0.45 + 0.55 * Math.cos(ang * 2.0));
        if (fCrease > 0) z += fCrease * Math.pow(ca, 6) * s.rz;
      } else if (bPinch > 0) {
        x *= (1.0 - bPinch * (-ca) * 0.22);
      }

      positions.push(x, s.y, z);
      uvs.push(u, v);
    }
  }

  // Guaranteed outward-facing CCW winding (bottom-to-top rings, ang increasing from -PI to +PI around Y)
  for (let r = 0; r < R - 1; r++) {
    for (let i = 0; i < segs; i++) {
      const a = r * stride + i;
      const b = a + 1;
      const c = (r + 1) * stride + i;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  // Closed bottom & top caps so outlines never tear
  const botCenterIdx = positions.length / 3;
  positions.push(rings[0].cx || 0, rings[0].y, rings[0].cz || 0);
  uvs.push(0.5, 0);
  for (let i = 0; i < segs; i++) {
    indices.push(botCenterIdx, i + 1, i);
  }

  const topStart = (R - 1) * stride;
  const topCenterIdx = positions.length / 3;
  positions.push(rings[R - 1].cx || 0, rings[R - 1].y, rings[R - 1].cz || 0);
  uvs.push(0.5, 1);
  for (let i = 0; i < segs; i++) {
    indices.push(topCenterIdx, topStart + i, topStart + i + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Chiseled Realistic Comic-Book Human Head (broad masculine jawline, flat-bottomed square chin, integrated 3D nose, brow ridge, cheekbones!)
function makeSculptedHeadGeo(jawBulk = 1.0) {
  const geo = new THREE.SphereGeometry(1.0, 48, 36);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const ux = pos.getX(i);
    const uy = pos.getY(i);
    const uz = pos.getZ(i);

    let x = ux * 0.108 * jawBulk;
    let y = uy * 0.146;
    let z = uz * 0.122;

    // Smooth egg-shaped cranium: rounded skull, soft cheeks, tapered jaw, gently rounded chin
    const g2 = (v, c, w) => Math.exp(-Math.pow((v - c) / w, 2));

    // 1. Fuller rounded back of skull, slightly narrower crown
    if (uz < 0) { z *= 1.08 - 0.05 * Math.max(0, uy); }
    if (uy > 0.35) { x *= 1.0 - (uy - 0.35) * 0.10; }

    // 2. Cheek / jaw fullness (soft, no hard planes)
    x *= 1.0 + 0.07 * g2(uy, -0.30, 0.34) * jawBulk;

    // 3. Soft brow ridge + shallow eye sockets
    if (uz > 0.35) {
      z += 0.006 * g2(uy, 0.24, 0.10) * g2(ux, 0, 0.7);
      z -= 0.003 * g2(uy, 0.06, 0.10) * (g2(ux, 0.34, 0.18) + g2(ux, -0.34, 0.18));
      // 4. Smooth nose bridge + rounded tip
      const nose = g2(ux, 0, 0.13) * g2(uy, -0.10, 0.20) * 0.010 + g2(ux, 0, 0.14) * g2(uy, -0.22, 0.08) * 0.010;
      z += nose * uz;
    }

    // 5. Taper toward chin: rounded, slightly forward, no pinched flat bottom
    if (uy < -0.15) {
      const t = Math.min(1, (-uy - 0.15) / 0.85);
      x *= 1.0 - 0.20 * t * t;
      if (uz > 0.0) {
        z += 0.010 * g2(uy, -0.78, 0.22) * g2(ux, 0, 0.55) * uz;
        z *= 1.0 + 0.04 * t;
      } else {
        z *= 1.0 - t * 0.35;
      }
      if (y < -0.128) y = -0.128 + (y + 0.128) * 0.55;
    }

    pos.setXYZ(i, x, y, z);

    // Seamless front-hemisphere facial UV mapping
    let u;
    if (z >= -0.025) {
      const ang = Math.atan2(x, Math.max(0.012, z));
      u = 0.5 + ang / (Math.PI * 0.92);
      u = Math.max(0.02, Math.min(0.98, u));
    } else {
      u = x >= 0 ? 0.985 : 0.015;
    }
    const v = Math.max(0.015, Math.min(0.985, 0.5 + (y / 0.144) * 0.47));
    uv.setXY(i, u, v);
  }
  geo.computeVertexNormals();
  return geo;
}

// Sculpted 5-Finger Clenched Comic Fist (flat knuckle back, 4 curled finger blocks, angled thumb — NOT a ball!)
function makeSculptedFistGroup(fistMat, sideSign, wScale = 1.0) {
  const g = new THREE.Group();
  // Back of hand (metacarpal wedge)
  const palm = new THREE.Mesh(
    makeLoftedGeo([
      { y: -0.068, rx: 0.044 * wScale, rz: 0.036 * wScale, sq: 0.62 },
      { y: -0.030, rx: 0.048 * wScale, rz: 0.038 * wScale, sq: 0.68 },
      { y:  0.008, rx: 0.038 * wScale, rz: 0.026 * wScale, sq: 0.55 }
    ], 12),
    fistMat
  );
  addHullOutline(palm, true);
  g.add(palm);

  // Curled finger ridges block on front/bottom of fist
  const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.088 * wScale, 0.048 * wScale, 0.044 * wScale), fistMat);
  fingers.position.set(0, -0.056 * wScale, 0.026 * wScale);
  fingers.rotation.x = 0.25;
  addHullOutline(fingers, true);
  g.add(fingers);

  // Angled thumb tucked firmly across front of curled fingers!
  const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.056 * wScale, 0.028 * wScale, 0.030 * wScale), fistMat);
  thumb.position.set(-sideSign * 0.026 * wScale, -0.036 * wScale, 0.044 * wScale);
  thumb.rotation.set(0.15, sideSign * 0.35, sideSign * 0.25);
  addHullOutline(thumb, true);
  g.add(thumb);
  return g;
}

// Sculpted Comic Leather Dress Shoe / Tactical Combat Boot (continuous silhouette — NOT box + ball!)
function makeSculptedShoeGroup(shoeMat, darkMat, wScale = 1.0, isBoot = false) {
  const g = new THREE.Group();
  const upperGeo = makeLoftedGeo([
    { y: -0.020, rx: 0.062 * wScale, rz: 0.138, cz: 0.048, sq: 0.45 },
    { y:  0.015, rx: 0.058 * wScale, rz: 0.132, cz: 0.045, sq: 0.42 },
    { y:  0.048, rx: 0.052 * wScale, rz: 0.082, cz: 0.010, sq: 0.35 },
    { y: isBoot ? 0.135 : 0.072, rx: 0.054 * wScale, rz: 0.064, cz: -0.005, sq: 0.28 }
  ], 14);
  const upper = new THREE.Mesh(upperGeo, shoeMat);
  upper.castShadow = true;
  addHullOutline(upper, true);
  g.add(upper);

  // Thick contoured sole + distinct stepped heel block
  const soleGeo = makeLoftedGeo([
    { y: -0.036, rx: 0.066 * wScale, rz: 0.146, cz: 0.050, sq: 0.52 },
    { y: -0.016, rx: 0.066 * wScale, rz: 0.144, cz: 0.050, sq: 0.52 }
  ], 14);
  const sole = new THREE.Mesh(soleGeo, darkMat);
  addHullOutline(sole, true);
  g.add(sole);

  return g;
}

// Stylish Hero Fedora / Trilby Hat for Jack (pinched crown, crimson ribbon band, dipped front brim!)
function buildJackHat(rimColor) {
  const hatGroup = new THREE.Group();
  const mFelt = createStylizedMat(0x373f4c, { shadowTint: 0x1a202a, rimColor, rimStrength: 0.28, specStrength: 0.20 });
  const mBand = createStylizedMat(0xd92626, { shadowTint: 0x7e1616, rimColor: 0xff9e9e, rimStrength: 0.24, specStrength: 0.26 });

  // Sculpted pinched-front fedora crown with top center crease!
  const crownGeo = makeLoftedGeo([
    { y: 0.000, rx: 0.122, rz: 0.138, sq: 0.22 },
    { y: 0.032, rx: 0.118, rz: 0.132, sq: 0.26 },
    { y: 0.078, rx: 0.102, rz: 0.122, sq: 0.42, frontFlat: 0.26 },
    { y: 0.106, rx: 0.080, rz: 0.102, sq: 0.50, frontFlat: 0.34 }
  ], 20);
  // Pinch front sides & subtly dent top center crease for authentic detective-brawler fedora silhouette!
  const cPos = crownGeo.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    let x = cPos.getX(i), y = cPos.getY(i), z = cPos.getZ(i);
    if (y > 0.045 && z > 0.02) {
      const pinch = Math.min(1, (y - 0.045) / 0.06) * Math.min(1, z / 0.10);
      x *= (1.0 - 0.24 * pinch);
    }
    if (y > 0.095) {
      y -= Math.exp(-Math.pow(x / 0.034, 2)) * 0.018;
    }
    cPos.setXYZ(i, x, y, z);
  }
  crownGeo.computeVertexNormals();
  const crown = new THREE.Mesh(crownGeo, mFelt);
  crown.castShadow = true;
  addHullOutline(crown, true);
  hatGroup.add(crown);

  // Bold Crimson-Red Ribbon Hatband matching Jack's necktie!
  const bandGeo = makeLoftedGeo([
    { y: 0.004, rx: 0.124, rz: 0.140, sq: 0.22 },
    { y: 0.032, rx: 0.120, rz: 0.134, sq: 0.26 }
  ], 20);
  const band = new THREE.Mesh(bandGeo, mBand);
  addHullOutline(band, true);
  hatGroup.add(band);

  // Sculpted Curved Fedora Brim (dipped stylishly forward over brow, snapped upward at back!)
  const brimGeo = new THREE.CylinderGeometry(0.122, 0.202, 0.014, 24, 2, false);
  brimGeo.scale(0.98, 1.0, 1.12);
  const bPos = brimGeo.attributes.position;
  for (let i = 0; i < bPos.count; i++) {
    const bx = bPos.getX(i);
    let by = bPos.getY(i);
    const bz = bPos.getZ(i);
    const r = Math.hypot(bx, bz);
    if (r > 0.118) {
      const edge = (r - 0.118) / 0.095;
      // Dip front brim downward (-y) for cool shade, curl rear brim smoothly upward (+y)!
      by += (-bz * 0.22 + 0.010) * edge;
      // Gentle side curl
      by += Math.abs(bx) * 0.08 * edge;
    }
    bPos.setXYZ(i, bx, by, bz);
  }
  brimGeo.computeVertexNormals();
  const brim = new THREE.Mesh(brimGeo, mFelt);
  brim.position.y = 0.006;
  brim.castShadow = true;
  addHullOutline(brim, true);
  hatGroup.add(brim);

  return hatGroup;
}

class SculptedFighterRig {
  constructor(archetype, scale = 1.0) {
    this.archetype = archetype;
    this.root = new THREE.Group();
    this.scale = scale;

    const pal = {
      jack:     { skin: 0xf4c29c, skinShad: 0xdca88a, shirt: 0xffffff, pants: 0xffffff, shoe: 0x734226, hair: 0x6c3b20, rim: 0xfff0cc },
      guard:    { skin: 0xf2bf99, skinShad: 0xd8a486, shirt: 0xffffff, pants: 0xffffff, shoe: 0x1a1f28, hair: 0x203960, rim: 0xc2e2ff },
      tactical: { skin: 0x9c643b, skinShad: 0xa27456, shirt: 0xffffff, pants: 0xffffff, shoe: 0x161b23, hair: 0x253345, rim: 0xeeff8a },
      heavy:    { skin: 0xeeb992, skinShad: 0xd4a082, shirt: 0xffffff, pants: 0xffffff, shoe: 0x191d25, hair: 0x1e3557, rim: 0xffd9ab },
      boss:     { skin: 0xebb48c, skinShad: 0xd09c7e, shirt: 0xffffff, pants: 0xffffff, shoe: 0x14171f, hair: 0x172647, rim: 0x80e5ff },
      granny:   { skin: 0xf4c7a8, skinShad: 0xdba082, shirt: 0xffffff, pants: 0xffffff, shoe: 0x7a4862, hair: 0xd0d7e2, rim: 0xffe4f2 },
      pajama:   { skin: 0xeec09d, skinShad: 0xcf9474, shirt: 0xffffff, pants: 0xffffff, shoe: 0x45709c, hair: 0x5c402c, rim: 0xffe8c2 },
      brute:    { skin: 0xe8b38d, skinShad: 0xc68b67, shirt: 0xffffff, pants: 0xffffff, shoe: 0xe6edf4, hair: 0x3a2417, rim: 0xffcfa8 },
      janitor:  { skin: 0xedb995, skinShad: 0xc68864, shirt: 0xffffff, pants: 0xffffff, shoe: 0x382820, hair: 0x4f3524, rim: 0xeeff8a },
      delivery: { skin: 0xf0be99, skinShad: 0xca8a64, shirt: 0xffffff, pants: 0xffffff, shoe: 0xc62828, hair: 0xd82c2c, rim: 0xffb8a8 },
      fatty:    { skin: 0xf3c19b, skinShad: 0xcb8d68, shirt: 0xffffff, pants: 0xffffff, shoe: 0x3a2a24, hair: 0x3a2417, rim: 0xffd2a8 },
      police:   { skin: 0xf1be98, skinShad: 0xc88a64, shirt: 0xffffff, pants: 0xffffff, shoe: 0x161a22, hair: 0x1b2944, rim: 0x80d8ff },
      hotdogger:{ skin: 0xf1be98, skinShad: 0xc88a64, shirt: 0xffffff, pants: 0xffffff, shoe: 0x26262e, hair: 0xd62828, rim: 0xffc860 },
      skewer:   { skin: 0xe6ad84, skinShad: 0xbd7c56, shirt: 0xffffff, pants: 0xffffff, shoe: 0x2a1a12, hair: 0xf4f6f8, rim: 0xff9a52 },
      workerLadder: { skin: 0xe6ab82, skinShad: 0xbc7a52, shirt: 0xffffff, pants: 0xffffff, shoe: 0x2a1e16, hair: 0x3b2618, rim: 0xffd166 },
      workerDrill:  { skin: 0xedb892, skinShad: 0xc48660, shirt: 0xffffff, pants: 0xffffff, shoe: 0x222026, hair: 0x2b211a, rim: 0xff8c42 },
      oldman:       { skin: 0xf0c29e, skinShad: 0xc8906c, shirt: 0xffffff, pants: 0xffffff, shoe: 0x2c221c, hair: 0xe2e8f0, rim: 0xc8d8e8 },
      umbrellaWoman:{ skin: 0xf4c4a2, skinShad: 0xcc8e6c, shirt: 0xffffff, pants: 0xffffff, shoe: 0x3b1828, hair: 0x7a2e20, rim: 0xff70a6 },
      businessman:  { skin: 0xf1be98, skinShad: 0xc78862, shirt: 0xffffff, pants: 0xffffff, shoe: 0x161920, hair: 0x221b18, rim: 0xd0e2f5 },
      trainBoss:    { skin: 0xe2a37a, skinShad: 0xb4724e, shirt: 0xffffff, pants: 0xffffff, shoe: 0x1a1512, hair: 0x1e3a5f, rim: 0xffb347 },
      scooterBro:   { skin: 0xf0be96, skinShad: 0xc88a64, shirt: 0xffffff, pants: 0xffffff, shoe: 0xff4081, hair: 0xff4081, rim: 0x00e5ff },
      barista:      { skin: 0xecc09d, skinShad: 0xc68d68, shirt: 0xffffff, pants: 0xffffff, shoe: 0x242832, hair: 0xd97706, rim: 0x6ee7b7 },
      receptionist: { skin: 0xf4c8aa, skinShad: 0xce9474, shirt: 0xffffff, pants: 0xffffff, shoe: 0x880e4f, hair: 0x4a1c1a, rim: 0xff80ab },
      intern:       { skin: 0xf5ccb0, skinShad: 0xce9678, shirt: 0xffffff, pants: 0xffffff, shoe: 0x2a2f3a, hair: 0x6c4228, rim: 0xb3e5fc },
      towerBoss:    { skin: 0xeab48c, skinShad: 0xbf8058, shirt: 0xffffff, pants: 0xffffff, shoe: 0x1c1214, hair: 0x991b2e, rim: 0xffd54f },
      ceoBoss:      { skin: 0xf1bd94, skinShad: 0xc68760, shirt: 0xffffff, pants: 0xffffff, shoe: 0x181a24, hair: 0xe2e8f0, rim: 0xffe066 }
    }[archetype];

    const bulk = archetype === 'fatty' ? 1.52 : (archetype === 'trainBoss' ? 1.38 : (archetype === 'ceoBoss' ? 1.34 : (archetype === 'towerBoss' ? 1.32 : ((archetype === 'heavy' || archetype === 'brute')
      ? 1.26
      : (archetype === 'boss' ? 1.22 : (archetype === 'granny' || archetype === 'umbrellaWoman' || archetype === 'receptionist' ? 0.94 : (archetype === 'oldman' || archetype === 'intern' ? 0.98 : (archetype === 'tactical' || archetype === 'workerLadder' || archetype === 'workerDrill' ? 1.09 : 1.04))))))));
    const jawBulk = archetype === 'fatty' ? 1.30 : (archetype === 'trainBoss' || archetype === 'ceoBoss' ? 1.26 : (archetype === 'towerBoss' ? 1.22 : ((archetype === 'heavy' || archetype === 'brute')
      ? 1.18
      : (archetype === 'boss' ? 1.14 : (archetype === 'granny' || archetype === 'umbrellaWoman' || archetype === 'receptionist' ? 0.94 : (archetype === 'oldman' || archetype === 'intern' ? 0.98 : 1.02))))));

    // Ground contact shadow
    this.shadow = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.025;
    this.root.add(this.shadow);

    this.body = new THREE.Group();
    this.body.rotation.order = 'YXZ';
    this.body.scale.setScalar(scale);
    this.root.add(this.body);

    // High-Contrast Graphic-Novel Materials
    const mSkin  = createStylizedMat(pal.skin,  { shadowTint: pal.skinShad, rimColor: pal.rim, rimStrength: 0.24, specStrength: 0.14 });
    const mShirt = createStylizedMat(pal.shirt, { map: torsoTexCache[archetype], shadowTint: 0x5a6c8a, rimColor: pal.rim, rimStrength: 0.26, specStrength: 0.14 });
    const mSleeve = createStylizedMat(0xffffff, { map: sleeveTexCache[archetype], shadowTint: 0x566886, rimColor: pal.rim, rimStrength: 0.26, specStrength: 0.14 });
    const mPants = createStylizedMat(pal.pants, { map: pantsTexCache[archetype], shadowTint: 0x4b5972, rimColor: pal.rim, rimStrength: 0.22, specStrength: 0.12 });
    const mShoe  = createStylizedMat(pal.shoe,  { shadowTint: 0x48362e, rimColor: pal.rim, rimStrength: 0.28, specStrength: 0.56, specPower: 28 });
    const mHair  = createStylizedMat(pal.hair,  { shadowTint: 0x4b3126, rimColor: pal.rim, rimStrength: 0.28, specStrength: 0.48, specPower: 22 });
    const mMetal = createStylizedMat(0xffd54f,  { shadowTint: 0x8f661d, rimColor: 0xffffff, rimStrength: 0.32, specStrength: 0.80, specPower: 36 });
    const mDark  = createStylizedMat(0x202633,  { shadowTint: 0x424d60, rimColor: pal.rim, rimStrength: 0.24, specStrength: 0.42, specPower: 26 });
    const mWhite = createStylizedMat(0xf5f7fb,  { shadowTint: 0x627490, rimColor: pal.rim, rimStrength: 0.24, specStrength: 0.14 });

    // ---- TAILORED PELVIS & BELT (angular tailored hips, NOT a cylinder!) ----
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 1.12;
    this.body.add(this.pelvis);

    const pelvisGeo = makeLoftedGeo([
      { y: -0.10, rx: 0.165 * bulk, rz: 0.105 * bulk, sq: 0.35 },
      { y: -0.01, rx: 0.198 * bulk, rz: 0.128 * bulk, sq: 0.42, frontFlat: 0.18 },
      { y:  0.10, rx: 0.186 * bulk, rz: 0.120 * bulk, sq: 0.45, frontFlat: 0.20 }
    ], 18);
    const pelvisMesh = new THREE.Mesh(pelvisGeo, mPants);
    pelvisMesh.castShadow = true;
    addHullOutline(pelvisMesh, false);
    this.pelvis.add(pelvisMesh);

    const beltGeo = makeLoftedGeo([
      { y: 0.068, rx: 0.194 * bulk, rz: 0.128 * bulk, sq: 0.46 },
      { y: 0.125, rx: 0.198 * bulk, rz: 0.130 * bulk, sq: 0.46 }
    ], 18);
    const belt = new THREE.Mesh(beltGeo, mDark);
    addHullOutline(belt, true);
    this.pelvis.add(belt);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.062, 0.036), mMetal);
    buckle.position.set(0, 0.098, 0.135 * bulk);
    addHullOutline(buckle, true);
    this.pelvis.add(buckle);

    if (archetype === 'guard' || archetype === 'tactical' || archetype === 'heavy' || archetype === 'boss' || archetype === 'police') {
      [-1, 1].forEach((side) => {
        const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.105, 0.072), mDark);
        pouch.position.set(side * 0.195 * bulk, 0.08, 0.04);
        addHullOutline(pouch, true);
        this.pelvis.add(pouch);
      });
    }

    // ---- SCULPTED ATHLETIC V-TAPER TORSO (squared masculine shoulders, pectoral plane & shirt drape!) ----
    this.torso = new THREE.Group();
    this.torso.position.y = 0.11;
    this.pelvis.add(this.torso);

    const isHeavy = archetype === 'heavy' || archetype === 'fatty';
    const torsoGeo = makeLoftedGeo([
      { y: 0.00, rx: 0.174 * bulk, rz: (isHeavy ? 0.141 : 0.114) * bulk, sq: 0.42, frontFlat: 0.12 },
      // Subtle bloused dress-shirt / uniform overhang above belt
      { y: 0.06, rx: 0.188 * bulk, rz: (isHeavy ? 0.154 : 0.124) * bulk, sq: 0.40, frontFlat: 0.14 },
      { y: 0.24, rx: 0.208 * bulk, rz: (isHeavy ? 0.163 : 0.136) * bulk, sq: 0.46, frontFlat: 0.18, backPinch: 0.18 },
      // Broad sculpted pectoral chest & lats!
      { y: 0.45, rx: 0.278 * bulk, rz: 0.158 * bulk, cz: 0.008, sq: 0.52, frontFlat: 0.26, backPinch: 0.15 },
      // Squared athletic shoulder shelf
      { y: 0.55, rx: 0.258 * bulk, rz: 0.128 * bulk, sq: 0.50, frontFlat: 0.20 },
      // Muscular trapezius tapering cleanly into neck!
      { y: 0.62, rx: 0.102 * bulk, rz: 0.086 * bulk, sq: 0.22 }
    ], 20);
    const chestMesh = new THREE.Mesh(torsoGeo, mShirt);
    chestMesh.castShadow = true;
    addHullOutline(chestMesh, false);
    this.torso.add(chestMesh);

    // Fatty: big round belly bulging over the belt
    if (archetype === 'fatty') {
      const belly = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14), mShirt);
      belly.scale.set(1.45, 1.05, 1.0);
      belly.position.set(0, 0.10, 0.17);
      belly.castShadow = true;
      addHullOutline(belly, true);
      this.torso.add(belly);
    }

    // Character-specific torso details
    this.tieSegs = [];
    if (archetype === 'jack') {
      // Crisp open dress-shirt collar flaps (sleek & thin like comic art!)
      [-1, 1].forEach((s) => {
        const collar = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.062, 0.018), mWhite);
        collar.position.set(s * 0.074, 0.562, 0.118);
        collar.rotation.set(0.24, -s * 0.42, s * 0.45);
        addHullOutline(collar, true);
        this.torso.add(collar);
      });

      // Clipped ID Badge on left chest
      const badgeTex = makeCanvasTex(64, 80, (ctx) => {
        ctx.fillStyle = '#f8fbff'; ctx.fillRect(0, 0, 64, 80);
        ctx.fillStyle = '#2979ff'; ctx.fillRect(0, 0, 64, 16);
        ctx.fillStyle = '#f2be97'; ctx.fillRect(10, 24, 20, 24);
        ctx.fillStyle = '#373f4c'; ctx.fillRect(8, 19, 24, 8);
        ctx.fillStyle = '#546e7a'; ctx.fillRect(34, 26, 22, 5); ctx.fillRect(34, 36, 18, 5);
        ctx.fillRect(10, 56, 44, 5); ctx.fillRect(10, 66, 30, 5);
      });
      const badge = new THREE.Mesh(
        new THREE.BoxGeometry(0.088, 0.115, 0.016),
        createStylizedMat(0xffffff, { map: badgeTex, specStrength: 0.25 })
      );
      badge.position.set(0.140, 0.37, 0.162);
      badge.rotation.y = 0.22;
      addHullOutline(badge, true);
      this.torso.add(badge);
      this.chestProps = [{ obj: badge, x: 0.140, ry: 0.22 }];

      // Sleek physics-animated 3-segment crimson necktie with neat knot & pointed blade
      const mTie = createStylizedMat(0xe52828, { shadowTint: 0x942424, rimColor: 0xffa69e, specStrength: 0.24 });
      const knotGeo = makeLoftedGeo([
        { y: -0.022, rx: 0.020, rz: 0.012, sq: 0.55 },
        { y:  0.024, rx: 0.032, rz: 0.016, sq: 0.55 }
      ], 10);
      const knot = new THREE.Mesh(knotGeo, mTie);
      knot.position.set(0, 0.532, 0.150);
      addHullOutline(knot, true);
      this.torso.add(knot);

      let parent = this.torso;
      for (let i = 0; i < 3; i++) {
        const pivot = new THREE.Group();
        pivot.position.set(0, i === 0 ? 0.518 : -0.155, i === 0 ? 0.158 : 0);
        const seg = i < 2
          ? new THREE.Mesh(
              makeLoftedGeo([
                { y: -0.160, rx: i === 0 ? 0.029 : 0.036, rz: 0.007, sq: 0.65 },
                { y:  0.000, rx: i === 0 ? 0.022 : 0.029, rz: 0.007, sq: 0.65 }
              ], 10),
              mTie
            )
          : new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.135, 4), mTie);
        if (i === 2) {
          seg.position.y = -0.068;
          seg.rotation.x = Math.PI; seg.rotation.y = Math.PI / 4; seg.scale.set(1.0, 1.0, 0.22);
        }
        addHullOutline(seg, true);
        pivot.add(seg);
        parent.add(pivot);
        this.tieSegs.push(pivot);
        parent = pivot;
      }
    } else if (archetype === 'tactical') {
      const radio = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.135, 0.065), mDark);
      radio.position.set(0.175 * bulk, 0.46, 0.135 * bulk);
      radio.rotation.y = 0.25;
      addHullOutline(radio, true);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.20, 6), mDark);
      ant.position.set(0.022, 0.15, 0);
      radio.add(ant);
      this.torso.add(radio);
      this.chestProps = [{ obj: radio, x: 0.175 * bulk, ry: 0.25 }];
    } else if (archetype === 'guard' || archetype === 'heavy' || archetype === 'boss' || archetype === 'police') {
      const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.038, 0.022, 6), mMetal);
      badge.rotation.x = Math.PI / 2;
      badge.position.set(-0.135 * bulk, 0.41, 0.162 * bulk);
      addHullOutline(badge, true);
      this.torso.add(badge);
      this.chestProps = [{ obj: badge, x: -0.135 * bulk, ry: 0 }];

      if (archetype === 'boss') {
        [-1, 1].forEach((side) => {
          const pad = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.18), mDark);
          pad.position.set(side * 0.27 * bulk, 0.55, 0);
          pad.rotation.z = -side * 0.28;
          addHullOutline(pad, true);
          this.torso.add(pad);
        });
      }
    } else if (archetype === 'towerBoss') {
      // Gold concierge epaulettes + chest sash medallion
      [-1, 1].forEach((side) => {
        const ep = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 0.16), mMetal);
        ep.position.set(side * 0.26 * bulk, 0.555, 0);
        ep.rotation.z = -side * 0.25;
        addHullOutline(ep, true);
        this.torso.add(ep);
      });
    } else if (archetype === 'ceoBoss') {
      // Executive gold shoulder trim + crisp crimson lapel tie
      [-1, 1].forEach((side) => {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.06, 0.19), mMetal);
        pad.position.set(side * 0.275 * bulk, 0.555, 0);
        pad.rotation.z = -side * 0.22;
        addHullOutline(pad, true);
        this.torso.add(pad);
      });
      const ceoTie = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.34, 0.02), createStylizedMat(0xdc2626, { shadowTint: 0x7f1d1d }));
      ceoTie.position.set(0, 0.37, 0.155 * bulk);
      addHullOutline(ceoTie, true);
      this.torso.add(ceoTie);
    }

    // ---- STRONG MUSCULAR NECK & CHISELED COMIC-BOOK HEAD (grounded heroic posture, zero toy-head!) ----
    this.head = new THREE.Group();
    this.head.position.y = 0.585;
    this.torso.add(this.head);

    // Athletic thick neck blending firmly from trapezius into jaw!
    const neckGeo = makeLoftedGeo([
      { y: -0.02, rx: 0.088 * bulk, rz: 0.076 * bulk, cz: -0.006, sq: 0.22 },
      { y:  0.05, rx: 0.074 * jawBulk, rz: 0.068 * jawBulk, cz: 0.002, sq: 0.22 },
      { y:  0.11, rx: 0.066 * jawBulk, rz: 0.064 * jawBulk, cz: 0.006, sq: 0.22 }
    ], 14);
    const neck = new THREE.Mesh(neckGeo, mSkin);
    addHullOutline(neck, true);
    this.head.add(neck);

    // Seamless Chiseled Human Cranium + Broad Angular Jaw + Flat Square Chin + Integrated 3D Nose!
    this.faceMat = createStylizedMat(0xffffff, {
      map: faceTexCache[archetype].idle,
      shadowTint: pal.skinShad,
      rimColor: pal.rim,
      rimStrength: 0.18,
      specStrength: 0.06
    });
    const sculptedHeadGeo = makeSculptedHeadGeo(jawBulk);
    const headMesh = new THREE.Mesh(sculptedHeadGeo, this.faceMat);
    headMesh.position.y = 0.180;
    headMesh.castShadow = true;
    addHullOutline(headMesh, true);
    this.head.add(headMesh);

    // Sculpted Realistic Ears tucked naturally beside temples
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), mSkin);
      ear.scale.set(0.45, 1.0, 0.75);
      ear.position.set(s * 0.108 * jawBulk, 0.178, -0.006);
      ear.rotation.y = -s * 0.22;
      addHullOutline(ear, true);
      this.head.add(ear);
    });

    // ---- HEADGEAR & HAIR: JACK WEARS HIS STYLISH CHARCOAL & CRIMSON FEDORA HAT! ----
    if (archetype === 'jack') {
      // Tousled brown comic hair framing temples, sideburns & nape beneath the hat brim!
      const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.186, 0.112, 0.094), mHair);
      hairBack.position.set(0, 0.186, -0.082);
      addHullOutline(hairBack, true);
      this.head.add(hairBack);

      [-1, 1].forEach((s) => {
        const sb = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.086, 0.044), mHair);
        sb.position.set(s * 0.106, 0.204, 0.008);
        addHullOutline(sb, true);
        this.head.add(sb);
      });

      // Subtle tousled comic hair locks peeking from under the front & back brim!
      const lockGeo = makeHairLockGeo(0.042, 0.070, 0.020);
      const locks = [
        { p: [-0.082, 0.252, 0.064], r: [1.15, 0.32, -0.75], s: [0.95, 0.85, 0.9] },
        { p: [0.078,  0.249, 0.064], r: [1.18, -0.28, -1.05], s: [0.92, 0.82, 0.9] },
        { p: [-0.060, 0.210, -0.094], r: [-1.25, 0.22, 0.30], s: [0.92, 0.84, 0.85] },
        { p: [0.0,    0.220, -0.100], r: [-1.28, 0.0, 0.0],   s: [1.0, 0.88, 0.85] },
        { p: [0.060,  0.210, -0.094], r: [-1.25, -0.22, -0.30], s: [0.92, 0.84, 0.85] }
      ];
      locks.forEach((lk) => {
        const sp = new THREE.Mesh(lockGeo, mHair);
        sp.position.set(...lk.p);
        sp.rotation.set(...lk.r);
        sp.scale.set(...lk.s);
        addHullOutline(sp, true);
        this.head.add(sp);
      });

      // Stylish Pinched-Crown Fedora Hat seated snugly and heroically over Jack's brow (eyes & brows clearly visible!)
      const hat = buildJackHat(pal.rim);
      hat.position.set(0, 0.268, -0.008);
      hat.rotation.set(-0.05, 0.04, -0.06);
      this.head.add(hat);
      this.hat = hat;
    } else if (archetype === 'tactical') {
      // Deep fitted SWAT ballistic tactical helmet with side ear-guards & brow visor rim!
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.136, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), mHair);
      helmet.scale.set(1.02, 1.04, 1.12);
      helmet.position.set(0, 0.218, -0.012);
      helmet.rotation.x = -0.16;
      addHullOutline(helmet, true);
      this.head.add(helmet);

      // Side ballistic ear-cover flaps & chinstrap mounts
      [-1, 1].forEach((s) => {
        const earGuard = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.088, 0.092), mHair);
        earGuard.position.set(s * 0.128, 0.190, -0.022);
        earGuard.rotation.z = -s * 0.10;
        addHullOutline(earGuard, true);
        this.head.add(earGuard);
      });

      const helmRim = makeLathePart([[0.134, 0.0], [0.144, 0.024], [0.134, 0.034]], 18, mDark, true, [1.02, 1.0, 1.14]);
      helmRim.position.set(0, 0.228, -0.008);
      this.head.add(helmRim);
    } else if (archetype === 'granny') {
      // Fluffy silver hair crown + bun + colorful pink/blue curlers!
      const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.132, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), mHair);
      hairCap.position.set(0, 0.222, -0.018); hairCap.rotation.x = -0.22;
      addHullOutline(hairCap, true);
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), mHair);
      bun.position.set(0, 0.295, -0.095); addHullOutline(bun, true);
      const mPink = createStylizedMat(0xff78a8, { specStrength: 0.35 });
      const mCyan = createStylizedMat(0x4fc3f7, { specStrength: 0.35 });
      [[-0.065, 0.312, 0.02, mPink], [0.065, 0.312, 0.02, mCyan], [0, 0.335, -0.02, mPink]].forEach(([cx, cy, cz, cm]) => {
        const curler = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.072, 10), cm);
        curler.rotation.z = Math.PI * 0.5;
        curler.position.set(cx, cy, cz);
        addHullOutline(curler, true);
        this.head.add(curler);
      });
      this.head.add(hairCap, bun);
    } else if (archetype === 'pajama') {
      // Disheveled tousled sleepy bedhead tufts
      const backH = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.12, 0.10), mHair);
      backH.position.set(0, 0.20, -0.078); addHullOutline(backH, true);
      this.head.add(backH);
      const lockGeo = makeHairLockGeo(0.050, 0.085, 0.024);
      [
        { p: [-0.07, 0.29, 0.03], r: [0.45, 0.2, 0.45] },
        { p: [0.0, 0.30, 0.01], r: [0.30, 0, -0.15] },
        { p: [0.07, 0.29, 0.03], r: [0.48, -0.2, -0.52] },
        { p: [-0.05, 0.28, -0.06], r: [-0.55, 0.2, 0.3] },
        { p: [0.05, 0.28, -0.06], r: [-0.55, -0.2, -0.3] }
      ].forEach((lk) => {
        const sp = new THREE.Mesh(lockGeo, mHair);
        sp.position.set(...lk.p); sp.rotation.set(...lk.r);
        addHullOutline(sp, true); this.head.add(sp);
      });
    } else if (archetype === 'brute' || archetype === 'fatty') {
      // Short receding dark hairline cap & thick sideburns
      const brCap = new THREE.Mesh(new THREE.SphereGeometry(0.122, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.48), mHair);
      brCap.scale.set(jawBulk, 0.92, 1.06);
      brCap.position.set(0, 0.232, -0.032); brCap.rotation.x = -0.35;
      addHullOutline(brCap, true);
      this.head.add(brCap);
    } else if (archetype === 'janitor') {
      const janH = new THREE.Mesh(new THREE.SphereGeometry(0.126, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.50), mHair);
      janH.scale.set(jawBulk, 0.94, 1.06);
      janH.position.set(0, 0.228, -0.024); janH.rotation.x = -0.28;
      addHullOutline(janH, true);
      this.head.add(janH);
    } else if (archetype === 'delivery' || archetype === 'hotdogger') {
      // Red Cap + Curved Visor + Gold Emblem!
      const capCrown = new THREE.Mesh(new THREE.SphereGeometry(0.126 * jawBulk, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), mHair);
      capCrown.scale.set(1.04, 0.92, 1.12);
      capCrown.position.set(0, 0.228, -0.012); capCrown.rotation.x = -0.14;
      addHullOutline(capCrown, true);
      const visor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.120 * jawBulk, 0.136 * jawBulk, 0.020, 14, 1, false, -Math.PI * 0.36, Math.PI * 0.72),
        createStylizedMat(0xa81c1c, { shadowTint: 0x5c0c0c })
      );
      visor.position.set(0, 0.252, 0.072); visor.rotation.x = 0.14;
      addHullOutline(visor, true);
      const patch = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.044, 0.014), createStylizedMat(0xffd54f));
      patch.position.set(0, 0.296, 0.132); addHullOutline(patch, true);
      this.head.add(capCrown, visor, patch);
    } else if (archetype === 'skewer') {
      // Tall Puffy White Chef Toque Hat!
      const mChef = createStylizedMat(0xf8fafc, { shadowTint: 0xb8c4d4 });
      const toqueBand = new THREE.Mesh(new THREE.CylinderGeometry(0.120 * jawBulk, 0.116 * jawBulk, 0.065, 16), mChef);
      toqueBand.position.set(0, 0.268, -0.008); addHullOutline(toqueBand, true);
      const toquePuff = new THREE.Mesh(new THREE.SphereGeometry(0.146 * jawBulk, 16, 12), mChef);
      toquePuff.scale.set(1.05, 0.85, 1.05);
      toquePuff.position.set(0, 0.348, -0.010); addHullOutline(toquePuff, true);
      const neckBand = new THREE.Mesh(new THREE.CylinderGeometry(0.124 * jawBulk, 0.122 * jawBulk, 0.016, 16), createStylizedMat(0xd62828, { shadowTint: 0x7c1212 }));
      neckBand.position.set(0, 0.242, -0.008); addHullOutline(neckBand, true);
      this.head.add(toqueBand, toquePuff, neckBand);
    } else if (archetype === 'workerLadder' || archetype === 'workerDrill') {
      // Ribbed Construction Hard Hat + safety goggles (orange for drill, bright yellow for ladder)
      const isDrill = archetype === 'workerDrill';
      const hatCol = isDrill ? 0xff7b00 : 0xffcf26;
      const hatShad = isDrill ? 0xa84300 : 0xb8860b;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.178 * jawBulk, 0.184 * jawBulk, 0.022, 18), createStylizedMat(hatCol, { shadowTint: hatShad, specStrength: 0.55 }));
      brim.position.set(0, 0.228, 0.010); brim.scale.set(1.0, 1.0, 1.18); addHullOutline(brim, true);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.156 * jawBulk, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), createStylizedMat(hatCol, { shadowTint: hatShad, specStrength: 0.65 }));
      dome.position.set(0, 0.232, -0.004); addHullOutline(dome, true);
      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.22), createStylizedMat(hatCol, { shadowTint: hatShad }));
      crest.position.set(0, 0.365, -0.004); addHullOutline(crest, true);
      const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.126 * jawBulk, 12, 10, 0, Math.PI * 2, Math.PI * 0.44, Math.PI * 0.52), createStylizedMat(pal.hair));
      hairBack.position.set(0, 0.145, -0.028); addHullOutline(hairBack, true);
      this.head.add(hairBack, brim, dome, crest);
      if (isDrill) {
        const gogL = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.034, 0.028), createStylizedMat(0x88e8ff, { specStrength: 0.9 }));
        gogL.position.set(-0.042, 0.172, 0.128 * jawBulk); addHullOutline(gogL, true);
        const gogR = gogL.clone(); gogR.position.x = 0.042;
        const gogBridge = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.016, 0.02), createStylizedMat(0x222730));
        gogBridge.position.set(0, 0.172, 0.130 * jawBulk);
        this.head.add(gogL, gogR, gogBridge);
      }
    } else if (archetype === 'oldman') {
      // Balding crown with silver side hair tufts + bushy silver-white handlebar mustache + round spectacles
      const hairMat = createStylizedMat(0xe2e8f0, { shadowTint: 0x94a3b8 });
      const backFringe = new THREE.Mesh(new THREE.CylinderGeometry(0.134 * jawBulk, 0.136 * jawBulk, 0.058, 16, 1, false, Math.PI * 0.55, Math.PI * 0.90), hairMat);
      backFringe.position.set(0, 0.168, -0.024); addHullOutline(backFringe, true);
      const tuftL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), hairMat);
      tuftL.position.set(-0.122 * jawBulk, 0.178, -0.01); tuftL.scale.set(0.65, 1.0, 1.3); addHullOutline(tuftL, true);
      const tuftR = tuftL.clone(); tuftR.position.x = 0.122 * jawBulk;
      const stache = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.026, 0.032), hairMat);
      stache.position.set(0, 0.098, 0.126 * jawBulk); addHullOutline(stache, true);
      const rimMat = createStylizedMat(0xd4a448, { specStrength: 0.8 });
      const specL = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.005, 6, 14), rimMat);
      specL.position.set(-0.040, 0.162, 0.128 * jawBulk);
      const specR = specL.clone(); specR.position.x = 0.040;
      this.head.add(backFringe, tuftL, tuftR, stache, specL, specR);
    } else if (archetype === 'umbrellaWoman') {
      // Stylish wavy auburn bob + pearl headband
      const hairMat = createStylizedMat(0x7a2e20, { shadowTint: 0x3b120b, specStrength: 0.45 });
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.146 * jawBulk, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
      cap.position.set(0, 0.186, -0.012); addHullOutline(cap, true);
      const bobL = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), hairMat);
      bobL.position.set(-0.114 * jawBulk, 0.118, -0.026); bobL.scale.set(0.75, 1.35, 1.15); addHullOutline(bobL, true);
      const bobR = bobL.clone(); bobR.position.x = 0.114 * jawBulk;
      const bobBack = new THREE.Mesh(new THREE.BoxGeometry(0.22 * jawBulk, 0.16, 0.09), hairMat);
      bobBack.position.set(0, 0.115, -0.085); addHullOutline(bobBack, true);
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.140 * jawBulk, 0.012, 8, 18, Math.PI), createStylizedMat(0xffd6e6, { specStrength: 0.7 }));
      band.position.set(0, 0.185, 0.015); band.rotation.set(-0.35, 0, 0);
      this.head.add(cap, bobL, bobR, bobBack, band);
    } else if (archetype === 'businessman') {
      const hairMat = createStylizedMat(0x221b18, { shadowTint: 0x100c0a, specStrength: 0.35 });
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.50), hairMat);
      cap.scale.set(jawBulk, 0.94, 1.06);
      cap.position.set(0, 0.228, -0.022); cap.rotation.x = -0.26; addHullOutline(cap, true);
      const backH = new THREE.Mesh(new THREE.BoxGeometry(0.19 * jawBulk, 0.12, 0.08), hairMat);
      backH.position.set(0, 0.145, -0.082); addHullOutline(backH, true);
      this.head.add(cap, backH);
    } else if (archetype === 'trainBoss') {
      // Big sculpted full 3D beard + handlebar mustache + bushy brows + Peaked Conductor Engineer Cap!
      const beardMat = createStylizedMat(0x2d2422, { shadowTint: 0x161110, specStrength: 0.20 });
      const beardCore = new THREE.Mesh(new THREE.CylinderGeometry(0.142 * jawBulk, 0.106 * jawBulk, 0.145, 14), beardMat);
      beardCore.position.set(0, 0.032, 0.042 * jawBulk); beardCore.scale.set(1.02, 1.0, 0.86); addHullOutline(beardCore, true);
      const beardChin = new THREE.Mesh(new THREE.SphereGeometry(0.108 * jawBulk, 12, 10), beardMat);
      beardChin.position.set(0, -0.024, 0.055 * jawBulk); beardChin.scale.set(0.98, 0.92, 0.88); addHullOutline(beardChin, true);
      const stache = new THREE.Mesh(new THREE.BoxGeometry(0.145 * jawBulk, 0.032, 0.046), beardMat);
      stache.position.set(0, 0.092, 0.128 * jawBulk); addHullOutline(stache, true);
      const capBand = makeLathePart([[0.124 * jawBulk, 0.0], [0.128 * jawBulk, 0.042]], 18, mDark, true, [1.04, 1.0, 1.10]);
      capBand.position.set(0, 0.252, -0.008);
      const capCrown = makeLathePart([
        [0.128 * jawBulk, 0.0], [0.162 * jawBulk, 0.062], [0.148 * jawBulk, 0.096], [0.01, 0.112]
      ], 18, mHair, true, [1.06, 1.0, 1.16]);
      capCrown.position.set(0, 0.282, -0.016); capCrown.rotation.x = -0.10;
      const visor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.128 * jawBulk, 0.145 * jawBulk, 0.020, 16, 1, false, -Math.PI * 0.38, Math.PI * 0.76),
        mDark
      );
      visor.position.set(0, 0.254, 0.075); visor.rotation.x = 0.12; addHullOutline(visor, true);
      const wingBadge = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.032, 0.018), mMetal);
      wingBadge.position.set(0, 0.320, 0.148 * jawBulk); addHullOutline(wingBadge, true);
      this.head.add(beardCore, beardChin, stache, capBand, capCrown, visor, wingBadge);
    } else if (archetype === 'scooterBro') {
      // Backwards neon snapback cap!
      const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.132 * jawBulk, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), mHair);
      capDome.position.set(0, 0.228, -0.008); addHullOutline(capDome, true);
      const backVisor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.120 * jawBulk, 0.138 * jawBulk, 0.020, 14, 1, false, Math.PI * 0.64, Math.PI * 0.72),
        createStylizedMat(0x00e5ff, { shadowTint: 0x008ba3 })
      );
      backVisor.position.set(0, 0.236, -0.078); backVisor.rotation.x = -0.18;
      addHullOutline(backVisor, true);
      this.head.add(capDome, backVisor);
    } else if (archetype === 'barista') {
      // Cozy knit coffee beanie + side ponytail
      const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.138 * jawBulk, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), mHair);
      beanie.position.set(0, 0.226, -0.014); beanie.rotation.x = -0.18; addHullOutline(beanie, true);
      const cuff = makeLathePart([[0.132 * jawBulk, 0], [0.138 * jawBulk, 0.045]], 16, createStylizedMat(0xb45309), true);
      cuff.position.set(0, 0.222, -0.014);
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), mHair);
      puff.position.set(0, 0.365, -0.045); addHullOutline(puff, true);
      this.head.add(beanie, cuff, puff);
    } else if (archetype === 'receptionist') {
      // Towering auburn beehive bun + glam cat-eye glasses
      const hairMat = createStylizedMat(0x4a1c1a, { shadowTint: 0x240b0a });
      const baseH = new THREE.Mesh(new THREE.SphereGeometry(0.138 * jawBulk, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
      baseH.position.set(0, 0.214, -0.015); addHullOutline(baseH, true);
      const hive = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), hairMat);
      hive.scale.set(0.95, 1.35, 0.98);
      hive.position.set(0, 0.345, -0.035); addHullOutline(hive, true);
      this.head.add(baseH, hive);
    } else if (archetype === 'intern') {
      // Frazzled spiky hair + white athletic sweatband
      const band = makeLathePart([[0.130 * jawBulk, 0], [0.132 * jawBulk, 0.042]], 16, mWhite, true);
      band.position.set(0, 0.224, -0.004);
      const lockGeo = makeHairLockGeo(0.046, 0.085, 0.022);
      [[-0.07, 0.295, 0.03, 0.4, 0.2, 0.45], [0, 0.315, 0.01, 0.25, 0, -0.1], [0.07, 0.295, 0.03, 0.4, -0.2, -0.45], [0, 0.28, -0.08, -0.5, 0, 0]].forEach(([px, py, pz, rx, ry, rz]) => {
        const sp = new THREE.Mesh(lockGeo, mHair);
        sp.position.set(px, py, pz); sp.rotation.set(rx, ry, rz);
        addHullOutline(sp, true); this.head.add(sp);
      });
      this.head.add(band);
    } else if (archetype === 'towerBoss') {
      // Crimson-and-gold pillbox concierge cap + giant 3D handlebar mustache!
      const pill = new THREE.Mesh(new THREE.CylinderGeometry(0.125 * jawBulk, 0.130 * jawBulk, 0.095, 16), mHair);
      pill.position.set(0, 0.295, -0.008); addHullOutline(pill, true);
      const goldBand = new THREE.Mesh(new THREE.CylinderGeometry(0.132 * jawBulk, 0.133 * jawBulk, 0.028, 16), mMetal);
      goldBand.position.set(0, 0.262, -0.008); addHullOutline(goldBand, true);
      const stache = new THREE.Mesh(new THREE.BoxGeometry(0.165 * jawBulk, 0.032, 0.044), createStylizedMat(0x362119));
      stache.position.set(0, 0.096, 0.126 * jawBulk); addHullOutline(stache, true);
      this.head.add(pill, goldBand, stache);
    } else if (archetype === 'ceoBoss') {
      // Sculpted gleaming silver billionaire pompadour!
      const pompMat = createStylizedMat(0xe2e8f0, { shadowTint: 0x7c8ca0, specStrength: 0.65 });
      const backH = new THREE.Mesh(new THREE.SphereGeometry(0.136 * jawBulk, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), pompMat);
      backH.position.set(0, 0.214, -0.022); backH.rotation.x = -0.22; addHullOutline(backH, true);
      const wave = new THREE.Mesh(new THREE.SphereGeometry(0.115 * jawBulk, 14, 10), pompMat);
      wave.scale.set(0.96, 0.65, 1.32);
      wave.position.set(0, 0.295, 0.038); wave.rotation.x = -0.18; addHullOutline(wave, true);
      this.head.add(backH, wave);
    } else {
      // Bold Classic Peaked Security Police Cap (broad crown, glossy dark visor, gold emblem!)
      const capBand = makeLathePart([[0.118 * jawBulk, 0.0], [0.122 * jawBulk, 0.038]], 18, mDark, true, [1.02, 1.0, 1.08]);
      capBand.position.set(0, 0.254, -0.008);
      this.head.add(capBand);

      const capCrown = makeLathePart([
        [0.122 * jawBulk, 0.0],
        [0.156 * jawBulk, 0.058],
        [0.142 * jawBulk, 0.090],
        [0.01,            0.104]
      ], 18, mHair, true, [1.04, 1.0, 1.14]);
      capCrown.position.set(0, 0.280, -0.016);
      capCrown.rotation.x = -0.10;
      this.head.add(capCrown);

      const visor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.122 * jawBulk, 0.138 * jawBulk, 0.018, 16, 1, false, -Math.PI * 0.38, Math.PI * 0.76),
        mDark
      );
      visor.position.set(0, 0.256, 0.072);
      visor.rotation.x = 0.12;
      addHullOutline(visor, true);
      this.head.add(visor);

      const capBadge = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.024, 0.016, 6), mMetal);
      capBadge.rotation.x = Math.PI / 2;
      capBadge.position.set(0, 0.316, 0.140);
      addHullOutline(capBadge, true);
      this.head.add(capBadge);
    }

    // ---- SCULPTED NON-TUBE ARMS + 5-FINGER CLENCHED FISTS ----
    const forearmMat = (archetype === 'tactical') ? mSleeve : mSkin;
    const gloveMat = (archetype === 'tactical' || archetype === 'trainBoss') ? mDark : mSkin;
    this.armL = this.buildSculptedArm(-0.275 * bulk, mSleeve, forearmMat, gloveMat, archetype === 'jack', archetype === 'tactical', bulk);
    this.armR = this.buildSculptedArm(0.275 * bulk, mSleeve, forearmMat, gloveMat, archetype === 'jack', archetype === 'tactical', bulk);
    this.torso.add(this.armL.shoulder, this.armR.shoulder);

    // Dynamic swappable hand weapon mount (broom, newspaper, plunger, baton, shockbaton!)
    this.weaponMount = new THREE.Group();
    this.weaponMount.position.set(0, -0.35, 0.04);
    this.weaponMount.rotation.x = 2.25;
    this.armR.forearm.add(this.weaponMount);
    this.currentWeapon = null;

    if (archetype === 'jack') {
      this.heldStapler = DB.buildStaplerMesh();
      this.heldStapler.position.set(0, -0.35, 0.14);
      this.heldStapler.visible = false;
      this.armR.forearm.add(this.heldStapler);
    }

    // ---- TAILORED TROUSER LEGS (angular cloth drape + flared hem cuff + sculpted shoes/boots!) ----
    const wearsBoots = archetype === 'guard' || archetype === 'tactical' || archetype === 'heavy' || archetype === 'boss' || archetype === 'police' || archetype === 'workerLadder' || archetype === 'workerDrill' || archetype === 'trainBoss' || archetype === 'towerBoss';
    this.legL = this.buildSculptedLeg(-0.114 * bulk, mPants, mShoe, archetype === 'tactical', mDark, bulk, wearsBoots);
    this.legR = this.buildSculptedLeg(0.114 * bulk, mPants, mShoe, archetype === 'tactical', mDark, bulk, wearsBoots);
    this.pelvis.add(this.legL.hip, this.legR.hip);

    // Collect all stylized ShaderMaterials for hit flash
    this.celMats = [];
    this.body.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.material.uniforms && obj.material.uniforms.uFlash) {
        this.celMats.push(obj.material);
      }
    });

    this.tieAngle = 0;
    this.tieVel = 0;
    this.currentExpr = 'idle';
    this.mirrorState = null;
    this._initLife();
  }

  // ---- Secondary motion / idle life / squash & stretch state ----
  _initLife() {
    const h = hashStr(this.archetype);
    const slow = (this.archetype === 'fatty' || this.archetype === 'trainBoss' || this.archetype === 'ceoBoss' || this.archetype === 'towerBoss' || this.archetype === 'heavy' || this.archetype === 'brute' || this.archetype === 'boss') ? 0.86
      : ((this.archetype === 'granny' || this.archetype === 'oldman') ? 0.92 : 1.0);
    this._lifePhase = ((h & 1023) / 1023) * TAU;
    this._lifePhase2 = (((h >>> 10) & 1023) / 1023) * TAU;
    this._tempo = (0.86 + (((h >>> 20) & 255) / 255) * 0.30) * slow;
    this._lt = 0;
    this._calm = 1;
    this.lifeAmt = 1; // 0..1 multiplier for idle breathing/weight shift, set by the owner each frame
    this.poseBias = null; // one-shot additive pose layer: { pelvisY, torsoX, kneeX, legX }
    this._pendingDt = null;
    this._lastT = 0;
    this._lifeInit = false;

    this._offs = [];
    const ch = (t, a) => { const c = { t, a, v: 0 }; this._offs.push(c); return c; };
    this._c = {
      pPX: ch(this.pelvis.position, 'x'), pPY: ch(this.pelvis.position, 'y'), pRZ: ch(this.pelvis.rotation, 'z'),
      tRX: ch(this.torso.rotation, 'x'), tRZ: ch(this.torso.rotation, 'z'), tPY: ch(this.torso.position, 'y'),
      hRX: ch(this.head.rotation, 'x'), hRY: ch(this.head.rotation, 'y'), hRZ: ch(this.head.rotation, 'z'),
      sLPY: ch(this.armL.shoulder.position, 'y'), sRPY: ch(this.armR.shoulder.position, 'y'),
      fLRX: ch(this.armL.forearm.rotation, 'x'), fRRX: ch(this.armR.forearm.rotation, 'x'),
    };
    const sp = () => ({ x: 0, v: 0 });
    this._sp = {
      hx: sp(), hy: sp(), hz: sp(), hatX: sp(), hatZ: sp(), hatY: sp(),
      fl: sp(), fr: sp(), wl: sp(), wr: sp(), vx: sp(), q: sp(),
    };
    this._prev = { rootX: 0, bodyY: 0, pelY: 0, yaw: 0, vyb: 0, air: false };
  }

  // Optional: owner passes the frame dt before applyPose so lerps and springs are frame-rate independent
  beginFrame(dt) {
    this._pendingDt = Number.isFinite(dt) ? clampN(dt, 0, 0.05) : null;
    this.poseBias = null;
  }

  _stripOffsets() {
    const o = this._offs;
    for (let i = 0; i < o.length; i++) {
      const c = o[i];
      if (c.v !== 0) { c.t[c.a] -= c.v; c.v = 0; }
    }
  }

  _addOffset(c, v) {
    if (!Number.isFinite(v)) v = 0;
    c.t[c.a] += v;
    c.v = v;
  }

  _updateLife(dt) {
    const c = this._c, sp = this._sp, pv = this._prev;
    const step = dt > 0;
    const pel = this.pelvis, tor = this.torso, hd = this.head, body = this.body;
    const aL = this.armL, aR = this.armR;
    const bx = pel.rotation.x + tor.rotation.x + body.rotation.x;
    const by = pel.rotation.y + tor.rotation.y + body.rotation.y;
    const bz = pel.rotation.z + tor.rotation.z + body.rotation.z;
    const pelY = pel.position.y;
    const bodyY = body.position.y;
    const rootX = this.root.position.x;
    const yawBase = pel.rotation.y + tor.rotation.y;

    if (!this._lifeInit) {
      this._lifeInit = true;
      sp.hx.x = bx; sp.hy.x = by; sp.hz.x = bz;
      sp.hatX.x = bx + hd.rotation.x; sp.hatZ.x = bz + hd.rotation.z; sp.hatY.x = bodyY + pelY;
      sp.fl.x = aL.shoulder.rotation.x; sp.fr.x = aR.shoulder.rotation.x;
      sp.wl.x = aL.forearm.rotation.x; sp.wr.x = aR.forearm.rotation.x;
      pv.rootX = rootX; pv.bodyY = bodyY; pv.pelY = pelY; pv.yaw = yawBase;
    }

    let vxw = 0, vyb = pv.vyb, vp = 0, vyaw = 0;
    if (step) {
      vxw = clampN((rootX - pv.rootX) / dt, -16, 16);
      vyb = clampN((bodyY - pv.bodyY) / dt, -30, 30);
      vp = clampN((pelY - pv.pelY) / dt, -8, 8);
      vyaw = clampN((yawBase - pv.yaw) / dt, -30, 30);

      trackAngle(sp.hx, bx); trackAngle(sp.hy, by); trackAngle(sp.hz, bz);
      trackAngle(sp.hatX, bx + hd.rotation.x); trackAngle(sp.hatZ, bz + hd.rotation.z);
      stepSpring(sp.hx, bx, 4.5, 0.50, dt);
      stepSpring(sp.hy, by, 4.0, 0.55, dt);
      stepSpring(sp.hz, bz, 4.5, 0.50, dt);
      stepSpring(sp.hatX, bx + hd.rotation.x, 5.5, 0.32, dt);
      stepSpring(sp.hatZ, bz + hd.rotation.z, 5.5, 0.32, dt);
      stepSpring(sp.hatY, bodyY + pelY, 6.5, 0.30, dt);
      stepSpring(sp.fl, aL.shoulder.rotation.x, 6.0, 0.36, dt);
      stepSpring(sp.fr, aR.shoulder.rotation.x, 6.0, 0.36, dt);
      stepSpring(sp.wl, aL.forearm.rotation.x, 7.0, 0.30, dt);
      stepSpring(sp.wr, aR.forearm.rotation.x, 7.0, 0.30, dt);
      stepSpring(sp.vx, vxw, 3.0, 0.80, dt);

      // Squash & stretch: stretch while rising/falling fast or on pose-driven pelvis thrusts, squash on landing & crouches
      const air = bodyY > 0.06;
      if (pv.air && !air) sp.q.v -= clampN(-Math.min(pv.vyb, vyb) * 0.28, 0, 2.4);
      pv.air = air;
      const airStretch = air ? Math.min(0.05, Math.abs(vyb) * 0.005) : 0;
      const punch = clampN((Math.abs(vyaw) - 4) * 0.004, 0, 0.03);
      stepSpring(sp.q, clampN(airStretch + vp * 0.03 + punch, -0.05, 0.06), 6.0, 0.40, dt);

      this._calm += (clampN(this.lifeAmt, 0, 1) - this._calm) * (1 - Math.exp(-5 * dt));
      this._lt += dt * this._tempo;
    }
    pv.rootX = rootX; pv.bodyY = bodyY; pv.pelY = pelY; pv.yaw = yawBase; pv.vyb = vyb;

    // ---- Overlapping action: head lags torso rotation, accelerating body drags head/hat back ----
    const psi = body.rotation.y;
    const acc = clampN((vxw - sp.vx.x) * 0.012, -0.12, 0.12);
    const accX = -acc * Math.sin(psi);
    const accZ = acc * Math.cos(psi);
    const lagX = clampN((sp.hx.x - bx) * 0.5, -0.26, 0.26);
    const lagY = clampN((sp.hy.x - by) * 0.4, -0.30, 0.30);
    const lagZ = clampN((sp.hz.x - bz) * 0.5, -0.20, 0.20);

    // ---- Breathing, weight shift & head drift (fade out in fast poses) ----
    const calm = this._calm;
    const w = this._lt, ph = this._lifePhase, ph2 = this._lifePhase2;
    const breath = Math.sin(w * 1.9 + ph) + 0.22 * Math.sin(w * 3.8 + ph);
    const shift = Math.sin(w * 0.62 + ph2);
    const drift1 = Math.sin(w * 0.47 + ph2 * 1.7);
    const drift2 = Math.sin(w * 0.71 + ph);

    this._addOffset(c.pPX, 0.014 * shift * calm);
    this._addOffset(c.pPY, 0.006 * breath * calm);
    this._addOffset(c.pRZ, 0.022 * shift * calm);
    this._addOffset(c.tRX, -0.016 * breath * calm - accX * 0.5);
    this._addOffset(c.tRZ, -0.012 * shift * calm - accZ * 0.5);
    this._addOffset(c.tPY, 0.004 * breath * calm);
    this._addOffset(c.hRX, lagX + accX + 0.018 * drift2 * calm);
    this._addOffset(c.hRY, lagY + 0.040 * drift1 * calm);
    this._addOffset(c.hRZ, lagZ + accZ - 0.008 * shift * calm + 0.012 * drift1 * calm);
    this._addOffset(c.sLPY, 0.008 * breath * calm);
    this._addOffset(c.sRPY, 0.008 * (breath * 0.92 + 0.08) * calm);

    // ---- Forearm whip with overshoot (elbow never hyper-extends) ----
    const elbow = (base, off) => Math.max(-2.5 - base, Math.min(off, Math.max(0, 0.02 - base)));
    const fOffL = elbow(aL.forearm.rotation.x, clampN((sp.fl.x - aL.shoulder.rotation.x) * 0.85, -0.5, 0.5));
    const fOffR = elbow(aR.forearm.rotation.x, clampN((sp.fr.x - aR.shoulder.rotation.x) * 0.85, -0.5, 0.5));
    this._addOffset(c.fLRX, fOffL);
    this._addOffset(c.fRRX, fOffR);
    // Wrist/fist whip follows the (un-offset) forearm angle
    aL.fist.rotation.x = clampN((sp.wl.x - (aL.forearm.rotation.x - fOffL)) * 0.8, -0.5, 0.5);
    aR.fist.rotation.x = clampN((sp.wr.x - (aR.forearm.rotation.x - fOffR)) * 0.8, -0.5, 0.5);

    // ---- Hat follow-through ----
    if (this.hat) {
      const ms = this.mirrorState ? -1 : 1;
      const hOffX = clampN((sp.hatX.x - (bx + hd.rotation.x)) * 0.7, -0.30, 0.30) + accX * 0.6;
      const hOffZ = clampN((sp.hatZ.x - (bz + hd.rotation.z)) * 0.7, -0.30, 0.30) + accZ * 0.6;
      const hBob = clampN((sp.hatY.x - (bodyY + pelY)) * 0.12, -0.03, 0.03);
      this.hat.rotation.set(-0.05 + hOffX, 0.04 * ms, -0.06 * ms + hOffZ);
      this.hat.position.y = 0.268 + hBob;
    }

    // ---- Volume-preserving squash & stretch about the feet; base scale is always kept ----
    const lying = clampN(Math.abs(body.rotation.x) / 0.7, 0, 1);
    const q = clampN(sp.q.x, -0.06, 0.06) * (1 - lying);
    const sy = 1 + q;
    const sxz = 1 / Math.sqrt(sy);
    const sc = this.scale;
    body.scale.set(sc * sxz, sc * sy, sc * sxz);
  }

  buildSculptedArm(xOff, sleeveMat, forearmMat, fistMat, rolledCuff, hasElbowPad, bulk = 1.0) {
    const wScale = 0.94 + (bulk - 1.0) * 0.6;
    const sideSign = xOff < 0 ? -1 : 1;
    const shoulder = new THREE.Group();
    shoulder.position.set(xOff, 0.49, 0);

    // Seamless contoured sleeve/upper-arm loft (integrated shoulder cap -> angular bicep -> open sleeve cuff — ZERO ball joint!)
    const upperGeo = makeLoftedGeo([
      { y: -0.33, rx: (rolledCuff ? 0.072 : 0.068) * wScale, rz: (rolledCuff ? 0.076 : 0.072) * wScale, sq: 0.38 },
      { y: -0.26, rx: (rolledCuff ? 0.080 : 0.074) * wScale, rz: (rolledCuff ? 0.082 : 0.076) * wScale, sq: 0.42 },
      { y: -0.14, rx: 0.078 * wScale, rz: 0.082 * wScale, sq: 0.36, frontCrease: 0.12 },
      { y: -0.02, rx: 0.084 * wScale, rz: 0.082 * wScale, cx: -sideSign * 0.012, sq: 0.35 },
      { y:  0.06, rx: 0.066 * wScale, rz: 0.064 * wScale, cx: -sideSign * 0.028, sq: 0.30 }
    ], 14);
    const upper = new THREE.Mesh(upperGeo, sleeveMat);
    upper.castShadow = true;
    addHullOutline(upper, true);
    shoulder.add(upper);

    const forearm = new THREE.Group();
    forearm.position.y = -0.32;
    shoulder.add(forearm);

    // Seamless overlap elbow cap (NO interior dark ring seam!)
    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.056 * wScale, 10, 8), hasElbowPad ? fistMat : forearmMat);
    if (hasElbowPad) addHullOutline(elbow, true);
    forearm.add(elbow);

    // Sculpted muscular forearm tapering from wide flexor muscle down to a REAL FLAT WRIST (rx != rz!)
    const lowerGeo = makeLoftedGeo([
      { y: -0.32, rx: 0.044 * wScale, rz: 0.032 * wScale, sq: 0.48 },
      { y: -0.22, rx: 0.052 * wScale, rz: 0.044 * wScale, sq: 0.38 },
      { y: -0.09, rx: 0.064 * wScale, rz: 0.062 * wScale, sq: 0.34, frontCrease: 0.14 },
      { y:  0.00, rx: 0.058 * wScale, rz: 0.056 * wScale, sq: 0.30 }
    ], 14);
    const lower = new THREE.Mesh(lowerGeo, forearmMat);
    lower.castShadow = true;
    addHullOutline(lower, true);
    forearm.add(lower);

    // Sculpted 5-Finger Clenched Comic Fist!
    const fistGroup = makeSculptedFistGroup(fistMat, sideSign, wScale * 0.9);
    fistGroup.position.set(0, -0.318, 0.006);
    forearm.add(fistGroup);

    return { shoulder, forearm, fist: fistGroup };
  }

  buildSculptedLeg(xOff, pantsMat, shoeMat, isTactical, darkMat, bulk = 1.0, isBoot = false) {
    const wScale = 0.94 + (bulk - 1.0) * 0.55;
    const hip = new THREE.Group();
    hip.position.set(xOff, -0.05, 0);

    // Seamless hip overlap (NO black seam ring!)
    const hipCap = new THREE.Mesh(new THREE.SphereGeometry(0.100 * wScale, 10, 8), pantsMat);
    hipCap.scale.set(0.96, 1.0, 1.05);
    hip.add(hipCap);

    // Tailored Angular Trouser Thigh (vertical front crease ridge + fabric fullness — NOT a cylinder!)
    const thighGeo = makeLoftedGeo([
      { y: -0.54, rx: 0.076 * wScale, rz: 0.082 * wScale, sq: 0.42, frontCrease: 0.16 },
      { y: -0.34, rx: 0.094 * wScale, rz: 0.104 * wScale, sq: 0.38, frontCrease: 0.18 },
      { y: -0.14, rx: 0.106 * wScale, rz: 0.114 * wScale, sq: 0.35, frontCrease: 0.12 },
      { y:  0.02, rx: 0.104 * wScale, rz: 0.110 * wScale, sq: 0.32 }
    ], 16);
    const thigh = new THREE.Mesh(thighGeo, pantsMat);
    thigh.castShadow = true;
    addHullOutline(thigh, true);
    hip.add(thigh);

    // Tactical thigh holster & straps
    if (isTactical) {
      const strap = new THREE.Mesh(
        makeLoftedGeo([
          { y: -0.31, rx: 0.106 * wScale, rz: 0.114 * wScale, sq: 0.38 },
          { y: -0.22, rx: 0.108 * wScale, rz: 0.116 * wScale, sq: 0.38 }
        ], 14),
        darkMat
      );
      addHullOutline(strap, true);
      hip.add(strap);
    }

    const knee = new THREE.Group();
    knee.position.y = -0.54;
    hip.add(knee);

    // Seamless knee joint (tactical gets armored knee pad; others blend cleanly with zero ball-joint ring!)
    if (isTactical) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.115 * wScale, 0.12, 0.08), darkMat);
      pad.position.set(0, 0.0, 0.055);
      addHullOutline(pad, true);
      knee.add(pad);
    } else {
      const kCap = new THREE.Mesh(new THREE.SphereGeometry(0.072 * wScale, 10, 8), pantsMat);
      knee.add(kCap);
    }

    // Tailored Trouser Shin with angular calf drape & FLARED TROUSER HEM CUFF over the shoe!
    const shinGeo = makeLoftedGeo([
      { y: -0.47, rx: 0.076 * wScale, rz: 0.088 * wScale, cz: 0.008, sq: 0.48, frontCrease: 0.18 },
      { y: -0.40, rx: 0.068 * wScale, rz: 0.078 * wScale, sq: 0.44, frontCrease: 0.16 },
      { y: -0.18, rx: 0.084 * wScale, rz: 0.092 * wScale, cz: -0.008, sq: 0.40, frontCrease: 0.16 },
      { y:  0.00, rx: 0.076 * wScale, rz: 0.082 * wScale, sq: 0.40, frontCrease: 0.14 }
    ], 16);
    const shin = new THREE.Mesh(shinGeo, pantsMat);
    shin.castShadow = true;
    addHullOutline(shin, true);
    knee.add(shin);

    // Sculpted Continuous Leather Dress Shoe / Combat Boot!
    const foot = makeSculptedShoeGroup(shoeMat, darkMat, wScale, isBoot);
    foot.position.set(0, -0.495, 0.015);
    foot.scale.set(0.94, 0.96, 0.92);
    knee.add(foot);

    return { hip, knee, foot };
  }

  setBikeVisible(flag, spin = 0) {
    if (!this.bikeGroup && flag && DB.buildElectricBikeMesh) {
      this.bikeGroup = DB.buildElectricBikeMesh();
      this.body.add(this.bikeGroup);
    }
    if (this.bikeGroup) {
      this.bikeGroup.visible = Boolean(flag);
      if (flag && this.bikeGroup.userData.wheelF) {
        this.bikeGroup.userData.wheelF.rotation.x += spin;
        this.bikeGroup.userData.wheelR.rotation.x += spin;
      }
    }
  }

  setExpression(expr) {
    const mapped = faceTexCache[this.archetype][expr] ? expr : 'idle';
    this.currentExpr = mapped;
    const tex = faceTexCache[this.archetype][mapped];
    if (this.faceMat.uniforms.uMap.value !== tex) {
      this.faceMat.uniforms.uMap.value = tex;
    }
  }

  setFlash(val) {
    for (let i = 0; i < this.celMats.length; i++) {
      this.celMats[i].uniforms.uFlash.value = val;
    }
  }

  setWeapon(weaponType) {
    while (this.weaponMount.children.length > 0) {
      this.weaponMount.remove(this.weaponMount.children[0]);
    }
    this.currentWeapon = weaponType || null;
    if (weaponType) {
      const mesh = DB.buildWeaponMesh(weaponType);
      if (weaponType === 'ebike') {
        mesh.scale.setScalar(0.78);
        mesh.position.set(0, 0.34, 0.12);
        mesh.rotation.set(-1.35, 0.45, 0);
      }
      this.weaponMount.add(mesh);
      this.weaponMount.visible = true;
    } else {
      this.weaponMount.visible = false;
    }
  }

  setMirror(isLeft) {
    if (this.mirrorState === isLeft) return;
    this.mirrorState = isLeft;
    const s = isLeft ? -1 : 1;
    if (this.weaponMount) (isLeft ? this.armL.forearm : this.armR.forearm).add(this.weaponMount);
    if (this.heldStapler) (isLeft ? this.armL.forearm : this.armR.forearm).add(this.heldStapler);
    if (this.chestProps) {
      for (let i = 0; i < this.chestProps.length; i++) {
        const cp = this.chestProps[i];
        cp.obj.position.x = cp.x * s;
        cp.obj.rotation.y = cp.ry * s;
      }
    }
    if (this.hat) {
      this.hat.rotation.y = 0.04 * s;
      this.hat.rotation.z = -0.06 * s;
    }
  }

  updateTie(dt, vx, facing, extraKick = 0) {
    if (!this.tieSegs.length) return;
    const dirSign = facing >= 0 ? 1 : -1;
    const target = Math.max(-1.05, Math.min(1.05, -vx * 0.11 * facing + extraKick + Math.sin(performance.now() * 0.008) * 0.08));
    this.tieVel += ((target - this.tieAngle) * 85 - this.tieVel * 9.0) * dt;
    this.tieAngle += this.tieVel * dt;
    this.tieSegs.forEach((seg, i) => {
      seg.rotation.x = -Math.min(0.26, Math.abs(this.tieAngle) * 0.24) - i * 0.04;
      seg.rotation.z = dirSign * this.tieAngle * (0.48 + i * 0.24);
    });
  }

  applyPose(p, k = 0.30, mirror = false, dt) {
    if (dt === undefined) {
      dt = this._pendingDt;
      this._pendingDt = null;
      if (dt === null) {
        const now = performance.now();
        dt = this._lastT ? clampN((now - this._lastT) / 1000, 0, 0.05) : 1 / 60;
        this._lastT = now;
      }
    }
    dt = Number.isFinite(dt) ? clampN(dt, 0, 0.05) : 0;
    this._stripOffsets();
    const bias = this.poseBias;
    this.poseBias = null;
    const bPelY = bias ? (bias.pelvisY || 0) : 0;
    const bTorsoX = bias ? (bias.torsoX || 0) : 0;
    const bKnee = bias ? (bias.kneeX || 0) : 0;
    const bLeg = bias ? (bias.legX || 0) : 0;

    // Frame-rate independent blend: identical to the authored k at 60fps
    const kk = dt > 0 ? 1 - Math.pow(1 - Math.min(k, 0.999), dt * 60) : k;
    const L = (a, b) => a + (b - a) * kk;
    const kneeT = (v) => clampN(v + bKnee, 0.03, 2.5);
    const s = mirror ? -1 : 1;
    this.pelvis.position.y = L(this.pelvis.position.y, (p.pelvisY ?? 1.12) + bPelY);
    this.pelvis.rotation.x = L(this.pelvis.rotation.x, p.pelvisX ?? 0);
    this.pelvis.rotation.y = L(this.pelvis.rotation.y, (p.pelvisYRot ?? 0) * s);
    this.pelvis.rotation.z = L(this.pelvis.rotation.z, (p.pelvisZ ?? 0) * s);

    this.torso.rotation.x  = L(this.torso.rotation.x,  (p.torsoX ?? 0) + bTorsoX);
    this.torso.rotation.y  = L(this.torso.rotation.y,  (p.torsoY ?? 0) * s);
    this.torso.rotation.z  = L(this.torso.rotation.z,  (p.torsoZ ?? 0) * s);

    this.head.rotation.x   = L(this.head.rotation.x,   p.headX ?? 0);
    this.head.rotation.y   = L(this.head.rotation.y,   (p.headY ?? 0) * s);
    this.head.rotation.z   = L(this.head.rotation.z,   (p.headZ ?? 0) * s);

    const aLX = mirror ? p.armRX : p.armLX;
    const aLY = mirror ? p.armRY : p.armLY;
    const aLZ = mirror ? -(p.armRZ ?? 0.15) : (p.armLZ ?? -0.15);
    const fLX = mirror ? p.foreRX : p.foreLX;
    const fLZ = mirror ? p.foreRZ : p.foreLZ;

    const aRX = mirror ? p.armLX : p.armRX;
    const aRY = mirror ? p.armLY : p.armRY;
    const aRZ = mirror ? -(p.armLZ ?? -0.15) : (p.armRZ ?? 0.15);
    const fRX = mirror ? p.foreLX : p.foreRX;
    const fRZ = mirror ? p.foreLZ : p.foreRZ;

    this.armL.shoulder.rotation.x = L(this.armL.shoulder.rotation.x, aLX ?? 0);
    this.armL.shoulder.rotation.y = L(this.armL.shoulder.rotation.y, (aLY ?? 0) * s);
    this.armL.shoulder.rotation.z = L(this.armL.shoulder.rotation.z, aLZ);
    this.armL.forearm.rotation.x  = L(this.armL.forearm.rotation.x,  fLX ?? -0.5);
    this.armL.forearm.rotation.z  = L(this.armL.forearm.rotation.z,  (fLZ ?? 0) * s);

    this.armR.shoulder.rotation.x = L(this.armR.shoulder.rotation.x, aRX ?? 0);
    this.armR.shoulder.rotation.y = L(this.armR.shoulder.rotation.y, (aRY ?? 0) * s);
    this.armR.shoulder.rotation.z = L(this.armR.shoulder.rotation.z, aRZ);
    this.armR.forearm.rotation.x  = L(this.armR.forearm.rotation.x,  fRX ?? -0.5);
    this.armR.forearm.rotation.z  = L(this.armR.forearm.rotation.z,  (fRZ ?? 0) * s);

    const lLX = mirror ? p.legRX : p.legLX;
    const lLY = mirror ? p.legRY : p.legLY;
    const lLZ = mirror ? -(p.legRZ ?? 0.08) : (p.legLZ ?? -0.08);
    const kLX = mirror ? p.kneeRX : p.kneeLX;
    const ftLX = mirror ? p.footRX : p.footLX;
    const ftLZ = mirror ? p.footRZ : p.footLZ;

    const lRX = mirror ? p.legLX : p.legRX;
    const lRY = mirror ? p.legLY : p.legRY;
    const lRZ = mirror ? -(p.legLZ ?? -0.08) : (p.legRZ ?? 0.08);
    const kRX = mirror ? p.kneeLX : p.kneeRX;
    const ftRX = mirror ? p.footLX : p.footRX;
    const ftRZ = mirror ? p.footLZ : p.footRZ;

    this.legL.hip.rotation.x      = L(this.legL.hip.rotation.x,      (lLX ?? 0) + bLeg);
    this.legL.hip.rotation.y      = L(this.legL.hip.rotation.y,      (lLY ?? 0) * s);
    this.legL.hip.rotation.z      = L(this.legL.hip.rotation.z,      lLZ);
    this.legL.knee.rotation.x     = L(this.legL.knee.rotation.x,     kneeT(kLX ?? 0.14));
    this.legL.foot.rotation.x     = L(this.legL.foot.rotation.x,     ftLX ?? 0);
    this.legL.foot.rotation.z     = L(this.legL.foot.rotation.z,     (ftLZ ?? 0) * s);

    this.legR.hip.rotation.x      = L(this.legR.hip.rotation.x,      (lRX ?? 0) + bLeg);
    this.legR.hip.rotation.y      = L(this.legR.hip.rotation.y,      (lRY ?? 0) * s);
    this.legR.hip.rotation.z      = L(this.legR.hip.rotation.z,      lRZ);
    this.legR.knee.rotation.x     = L(this.legR.knee.rotation.x,     kneeT(kRX ?? 0.14));
    this.legR.foot.rotation.x     = L(this.legR.foot.rotation.x,     ftRX ?? 0);
    this.legR.foot.rotation.z     = L(this.legR.foot.rotation.z,     (ftRZ ?? 0) * s);

    this.body.rotation.x          = L(this.body.rotation.x,          p.bodyX ?? 0);
    this.body.rotation.z          = L(this.body.rotation.z,          (p.bodyZ ?? 0) * s);

    this._updateLife(dt);
  }
}

  DB.shadowDiscGeo = shadowDiscGeo;
  DB.shadowDiscMat = shadowDiscMat;
  DB.SculptedFighterRig = SculptedFighterRig;
})(window.DailyBrawl);
