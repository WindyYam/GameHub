/**
 * High-Fidelity Articulated Bridges-Style Icelandic Snow-Suit Porter & Weighted Locomotion Controller.
 * Features:
 * - Procedural PBR CanvasTextures (ripstop Gore-Tex snow-suit fabric + normal map, ribbed titanium Bridges cargo
 *   with hazard tape, woven coyote-tan Cordura backpack cover, and weathered male face with beard stubble)
 * - Anatomically proportioned human build (sculpted LatheGeometry snow parka & pants, hooded head with storm collar,
 *   iridescent wrap-around ski/snow goggles, respirator gaiter, chest BB-pod, active power-skeleton thigh exoskeleton,
 *   utility pouches, lugged arctic boots, modular stacked cargo backpack, and 3-joint Odradek terrain scanner)
 * - Full-body physically grounded animation: counter-rotating pelvis/spine, asymmetric stance/swing knee & ankle
 *   kinematics, slope-adaptive climbing/bracing lean, wading gait, airborne/weighted landing compression, turn
 *   banking, secondary backpack spring-damper physics, natural idle breathing/look-around, and Odradek scan gesture.
 */
import * as THREE from 'three';
import { clamp, mix, smoothstep } from './noise.js';
import {
  getTerrainHeight,
  getTerrainNormal,
  sampleWorld,
  sampleCaveState,
  resolveCaveCollision,
  getRiverCaveState
} from './world.js';
import { enhanceMaterialWithAtmo, ATMO_UNIFORMS } from './atmosphere.js';
import { getSurvivalItemTextures, createTiedGrassSheafGeometry } from './textures.js';

/** Build realistic matte technical Gore-Tex / expedition snow-suit fabric texture + subtle cloth weave bump map. */
function createSuitFabricTextures(baseHex, accentHex, seamHex) {
  const size = 256;
  const colC = document.createElement('canvas');
  colC.width = size;
  colC.height = size;
  const ctx = colC.getContext('2d');

  const bumpC = document.createElement('canvas');
  bumpC.width = size;
  bumpC.height = size;
  const bctx = bumpC.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Organic weathered Gore-Tex cloth mottling & soft draped fabric crease shading (NO grid/plaid look!)
  for (let i = 0; i < 240; i++) {
    const x = (i * 73) % size;
    const y = (i * 137) % size;
    const r = 10 + (i % 24);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.032)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle diagonal cloth tension folds (authentic draped snow-parka & heavy technical trouser wrinkles!)
  for (let i = 0; i < 22; i++) {
    const y0 = (i * 23) % size;
    const x0 = (i * 59) % size;
    const len = 45 + (i % 40);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(0,0,0,0.065)' : 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 4 + (i % 4);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(x0 + len * 0.5, y0 + ((i % 3) - 1) * 8, x0 + len, y0 + 5);
    ctx.stroke();

    bctx.strokeStyle = i % 2 === 0 ? 'rgba(95,95,95,0.45)' : 'rgba(165,165,165,0.45)';
    bctx.lineWidth = 5;
    bctx.beginPath();
    bctx.moveTo(x0, y0);
    bctx.quadraticCurveTo(x0 + len * 0.5, y0 + ((i % 3) - 1) * 8, x0 + len, y0 + 5);
    bctx.stroke();
  }

  // Ultra-fine technical ripstop nylon micro-grain
  ctx.strokeStyle = 'rgba(255,255,255,0.018)';
  ctx.lineWidth = 1;
  bctx.strokeStyle = 'rgba(145,145,145,0.20)';
  bctx.lineWidth = 1;
  for (let p = 0; p < size; p += 4) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
    if (p % 8 === 0) {
      bctx.beginPath();
      bctx.moveTo(p, 0);
      bctx.lineTo(p, size);
      bctx.moveTo(0, p);
      bctx.lineTo(size, p);
      bctx.stroke();
    }
  }

  // Subtle single tailored panel seam (not a dense grid!)
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.14;
  ctx.fillRect(0, 0, size, 24);
  ctx.globalAlpha = 1.0;

  ctx.strokeStyle = seamHex;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.lineTo(size, 128);
  ctx.stroke();
  ctx.globalAlpha = 1.0;

  const map = new THREE.CanvasTexture(colC);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/** Build ribbed metallic Bridges cargo container texture + bump map with yellow/black caution tape & stencil labels. */
function createCargoCaseTextures(bodyHex, ribHex, hasCautionBand = true) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  const b = document.createElement('canvas');
  b.width = size;
  b.height = size;
  const bctx = b.getContext('2d');

  ctx.fillStyle = bodyHex;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Horizontal structural titanium corrugation ribs
  for (let y = 18; y < size - 18; y += 22) {
    ctx.fillStyle = ribHex;
    ctx.fillRect(14, y, size - 28, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(14, y, size - 28, 2);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(14, y + 9, size - 28, 2);

    bctx.fillStyle = '#c8c8c8';
    bctx.fillRect(14, y, size - 28, 10);
    bctx.fillStyle = '#383838';
    bctx.fillRect(14, y + 10, size - 28, 3);
  }

  // Heavy dark anodized edge frame & corner bumpers
  ctx.strokeStyle = '#181c20';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, size - 14, size - 14);

  // Iconic Bridges yellow/black hazard caution band across case center
  if (hasCautionBand) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(14, 104, size - 28, 24);
    ctx.clip();
    ctx.fillStyle = '#c89b24';
    ctx.fillRect(14, 104, size - 28, 24);
    ctx.fillStyle = '#1a1c1e';
    for (let x = -24; x < size + 24; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 104);
      ctx.lineTo(x + 11, 104);
      ctx.lineTo(x - 3, 128);
      ctx.lineTo(x - 14, 128);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Subtle white stencil cargo ID barcode & scuff wear
  ctx.fillStyle = 'rgba(225,232,238,0.68)';
  ctx.fillRect(28, 142, 46, 5);
  ctx.fillRect(28, 151, 30, 3);
  for (let bx = 92; bx < 146; bx += 5) {
    ctx.fillRect(bx, 140, (bx % 3 === 0) ? 3 : 1.5, 16);
  }
  for (let i = 0; i < 65; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect((i * 47) % size, (i * 89) % size, 12 + (i % 14), 2);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

/** Build heavy coyote-tan weatherproof Cordura backpack cover texture with webbing straps & Bridges patch. */
function createCorduraPackTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#86704b';
  ctx.fillRect(0, 0, size, size);

  // Heavy canvas cross-weave texture
  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(0, y, size, 1.5);
  }
  for (let x = 0; x < size; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)';
    ctx.fillRect(x, 0, 1.5, size);
  }

  // Dark reinforced seam binding around pack cover
  ctx.strokeStyle = '#24272b';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, size - 10, size - 10);

  // Vertical black tactical webbing straps & cinch ladder loops
  for (const sx of [56, 200]) {
    ctx.fillStyle = '#1d2024';
    ctx.fillRect(sx - 10, 0, 20, size);
    ctx.fillStyle = '#4e545c';
    for (let ly = 26; ly < size; ly += 42) {
      ctx.fillRect(sx - 9, ly, 18, 5);
    }
  }

  // Subtle dark stencil expedition emblem on center panel
  ctx.strokeStyle = 'rgba(28,32,36,0.58)';
  ctx.lineWidth = 3;
  ctx.strokeRect(94, 58, 68, 44);
  ctx.fillStyle = 'rgba(28,32,36,0.62)';
  ctx.fillRect(104, 68, 48, 6);
  ctx.fillRect(108, 80, 40, 4);
  ctx.fillRect(114, 90, 28, 4);

  // Lower weathered mud/rain dust gradient
  const grad = ctx.createLinearGradient(0, size * 0.65, 0, size);
  grad.addColorStop(0, 'rgba(30,26,22,0)');
  grad.addColorStop(1, 'rgba(24,22,18,0.34)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, size * 0.65, size, size * 0.35);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

/** Build realistic weathered male skin texture (eyes, brows, lips, light stubble) for the head mesh. */
function createMaleFaceTexture() {
  const w = 512;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.scale(0.25, 0.25); // design in 512x256 space, stored at 128x64
  const cx = w * 0.5;

  ctx.fillStyle = '#c99a80';
  ctx.fillRect(0, 0, w, h);

  const blush = (x, y, r, col) => {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  blush(cx - 44, h * 0.56, 34, 'rgba(190,105,88,0.30)');
  blush(cx + 44, h * 0.56, 34, 'rgba(190,105,88,0.30)');
  blush(cx, h * 0.52, 22, 'rgba(200,120,100,0.18)');
  blush(cx - 30, h * 0.50, 16, 'rgba(110,80,90,0.22)');
  blush(cx + 30, h * 0.50, 16, 'rgba(110,80,90,0.22)');

  // Short dark-brown hair (hood covers most of it)
  ctx.fillStyle = '#2b211a';
  ctx.fillRect(0, 0, w, h * 0.30);
  ctx.fillRect(0, 0, w * 0.30, h * 0.70);
  ctx.fillRect(w * 0.70, 0, w * 0.30, h * 0.70);
  const hl = ctx.createLinearGradient(0, h * 0.28, 0, h * 0.38);
  hl.addColorStop(0, 'rgba(43,33,26,0.9)');
  hl.addColorStop(1, 'rgba(43,33,26,0)');
  ctx.fillStyle = hl;
  ctx.fillRect(w * 0.30, h * 0.28, w * 0.40, h * 0.10);

  // Short dark beard: jaw, chin, cheeks and around the mouth, with sideburns joining the hair
  ctx.fillStyle = 'rgba(38,28,22,0.88)';
  ctx.beginPath();
  ctx.ellipse(cx, h * 0.86, 84, h * 0.30, 0, 0, Math.PI * 2);
  ctx.fill();
    // cheek line: soften top of the beard into skin
  const bt = ctx.createLinearGradient(0, h * 0.58, 0, h * 0.68);
  bt.addColorStop(0, 'rgba(201,154,128,0.95)');
  bt.addColorStop(1, 'rgba(201,154,128,0)');
  ctx.fillStyle = bt;
  ctx.fillRect(cx - 62, h * 0.58, 124, h * 0.10);
  // mouth patch (slightly lighter skin-brown, no lips)
  ctx.fillStyle = 'rgba(96,62,52,0.9)';
  ctx.beginPath(); ctx.ellipse(cx, h * 0.735, 24, 6, 0, 0, Math.PI * 2); ctx.fill();

  // Eyes (visible through the translucent goggle lens)
  for (const sx of [-30, 30]) {
    const ex = cx + sx;
    const ey = h * 0.47;
    ctx.fillStyle = 'rgba(95,60,50,0.45)';
    ctx.beginPath(); ctx.ellipse(ex, ey - 3, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e9e4dc';
    ctx.beginPath(); ctx.ellipse(ex, ey, 10, 4.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4d6b78';
    ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0b0d0e';
    ctx.beginPath(); ctx.arc(ex, ey, 2.0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(40,26,20,0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(ex, ey, 10, 4.6, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }

  // Eyebrows
  ctx.strokeStyle = '#2f2219';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + sx * 15, h * 0.395);
    ctx.quadraticCurveTo(cx + sx * 31, h * 0.365, cx + sx * 47, h * 0.395);
    ctx.stroke();
  }

  // Nasolabial creases
  ctx.strokeStyle = 'rgba(110,70,58,0.30)';
  ctx.lineWidth = 2;
  for (const sx of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx + sx * 15, h * 0.62);
    ctx.quadraticCurveTo(cx + sx * 21, h * 0.68, cx + sx * 20, h * 0.73);
    ctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

/** Sculpted human head: deformed sphere with brow, cheekbones, tapered jaw and chin. Front = +X before mesh yaw. */
function createHeadGeometry() {
  const geo = new THREE.SphereGeometry(1, 48, 36);
  const pos = geo.attributes.position;
  const gauss = (v, mu, sg) => Math.exp(-((v - mu) * (v - mu)) / (2 * sg * sg));
  for (let i = 0; i < pos.count; i++) {
    const f = pos.getX(i), y = pos.getY(i), s = pos.getZ(i);
    let F = f * 0.110, Y = y * 0.118, S = s * 0.094;
    const front = Math.max(0, f);
    if (y < 0) {
      const t = -y;
      S *= 1 - 0.10 * Math.pow(t, 1.8);
      if (f > 0) F *= 1 + 0.40 * Math.pow(t, 1.1);   // keep lower face from curling under
      if (f > 0) F += 0.020 * gauss(y, -0.70, 0.22) * front;
      // square jaw corners
      S += Math.sign(s) * 0.007 * gauss(y, -0.50, 0.20) * (0.35 + front);
    }
    if (y < -0.62) { Y = (-0.62 - (-y - 0.62) * 1.25) * 0.118; S *= 1 + 0.30 * (-y - 0.62); }
    if (y > 0.30) S *= 1 - 0.20 * Math.pow(y - 0.30, 1.3);
    if (f < 0) F *= 1.03;
    F += 0.013 * gauss(y, 0.22, 0.09) * front * Math.min(1, Math.abs(s) * 4 + 0.4);
    F -= 0.005 * gauss(y, 0.10, 0.09) * gauss(Math.abs(s), 0.33, 0.12) * front;
    S += Math.sign(s) * 0.006 * gauss(y, -0.20, 0.14) * gauss(Math.abs(s), 0.70, 0.22) * front;
    F += 0.004 * gauss(y, -0.22, 0.14) * gauss(Math.abs(s), 0.50, 0.15) * front;
    if (f > 0.2) F -= 0.018 * s * s * (f - 0.2);
    pos.setXYZ(i, F, Y, S);
  }
  geo.computeVertexNormals();
  return geo;
}

/** Build an anatomically contoured LatheGeometry tube (far more lifelike than raw cylinders!). */
function createContouredLimbGeo(profilePairs, radialSegs = 14) {
  const pts = profilePairs.map(([r, y]) => new THREE.Vector2(r, y));
  const geo = new THREE.LatheGeometry(pts, radialSegs);
  geo.computeVertexNormals();
  return geo;
}

export function createPorter(scene, onFootstep) {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  scene.add(root);

  // 1. High-Fidelity Procedural PBR Materials (Matching Death Stranding Bridges Technical Arctic Gear!)
  const suitBlueTex = createSuitFabricTextures('#2b4054', '#1d2d3c', '#141d26');
  const suitCharcoalTex = createSuitFabricTextures('#23282e', '#171b20', '#101316');
  const cargoDarkTex = createCargoCaseTextures('#2b323a', '#39424d', true);
  const cargoSilverTex = createCargoCaseTextures('#858e96', '#9ca5ad', false);
  const corduraTex = createCorduraPackTexture();
  const faceTex = createMaleFaceTexture();

  // Primary Bridges technical slate-blue weatherproof snow suit
  const suitBlueMat = new THREE.MeshStandardMaterial({
    map: suitBlueTex.map,
    bumpMap: suitBlueTex.bumpMap,
    bumpScale: 0.012,
    roughness: 0.74,
    metalness: 0.08
  });

  // Reinforced charcoal tactical Cordura / neoprene panels (shoulders, knees, inner gaiters, hood)
  const suitDarkMat = new THREE.MeshStandardMaterial({
    map: suitCharcoalTex.map,
    bumpMap: suitCharcoalTex.bumpMap,
    bumpScale: 0.014,
    roughness: 0.78,
    metalness: 0.10
  });

  // Coyote-tan tactical pouches & backpack canvas cover
  const tanGearMat = new THREE.MeshStandardMaterial({
    map: corduraTex,
    roughness: 0.84,
    metalness: 0.04
  });

  // Matte gunmetal exoskeleton struts, latches, armor plates & helmet clips
  const metalDarkMat = new THREE.MeshStandardMaterial({
    color: 0x20252b,
    roughness: 0.38,
    metalness: 0.72
  });

  // Brushed titanium active power-skeleton struts & hardware
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x8e98a2,
    roughness: 0.34,
    metalness: 0.82
  });

  // Ribbed Bridges Cargo Containers (dark tactical + brushed alloy)
  const cargoDarkMat = new THREE.MeshStandardMaterial({
    map: cargoDarkTex.map,
    bumpMap: cargoDarkTex.bumpMap,
    bumpScale: 0.016,
    roughness: 0.46,
    metalness: 0.52
  });

  const cargoSilverMat = new THREE.MeshStandardMaterial({
    map: cargoSilverTex.map,
    bumpMap: cargoSilverTex.bumpMap,
    bumpScale: 0.016,
    roughness: 0.40,
    metalness: 0.64
  });

  // Heavy vulcanized rubber boot soles & winter glove palms
  const rubberMat = new THREE.MeshStandardMaterial({
    color: 0x16191c,
    roughness: 0.88,
    metalness: 0.05
  });

  // Realistic weathered male skin & beard face material
  const skinMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.68,
    metalness: 0.02
  });

  // Iridescent reflective amber-bronze alpine snow goggle lens
  // Mirrored gold-amber goggle lens: smooth baked environment gradient, soft glare, edge vignette,
  // plus a physical clear-coat so the sun/IBL produce a crisp specular highlight.
  const lensCv = document.createElement('canvas');
  lensCv.width = 128;
  lensCv.height = 64;
  {
    const g = lensCv.getContext('2d');
    // Sky (pale warm) -> horizon (deep bronze) -> ground (dark olive) reflection
    const gr = g.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0.00, '#e9d2a6');
    gr.addColorStop(0.30, '#c98a3c');
    gr.addColorStop(0.52, '#6a3f19');
    gr.addColorStop(0.70, '#4a3a1c');
    gr.addColorStop(1.00, '#242b18');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 64);
    // Soft broad glare bloom (upper-left) + small hot core
    const gl = g.createRadialGradient(34, 14, 2, 34, 14, 40);
    gl.addColorStop(0, 'rgba(255,248,230,0.75)');
    gl.addColorStop(0.35, 'rgba(255,235,200,0.28)');
    gl.addColorStop(1, 'rgba(255,230,190,0)');
    g.fillStyle = gl;
    g.fillRect(0, 0, 128, 64);
    // Thin diagonal sheen band, feathered
    const sb = g.createLinearGradient(60, 0, 92, 0);
    sb.addColorStop(0, 'rgba(255,255,255,0)');
    sb.addColorStop(0.5, 'rgba(255,255,255,0.22)');
    sb.addColorStop(1, 'rgba(255,255,255,0)');
    g.save();
    g.transform(1, 0, -0.55, 1, 20, 0);
    g.fillStyle = sb;
    g.fillRect(40, 0, 60, 64);
    g.restore();
    // Crisp specular glints: bright hot core + long thin streak (sun reflection on curved lens)
    const hot = g.createRadialGradient(30, 16, 0, 30, 16, 11);
    hot.addColorStop(0, 'rgba(255,255,255,1)');
    hot.addColorStop(0.35, 'rgba(255,252,240,0.85)');
    hot.addColorStop(1, 'rgba(255,245,220,0)');
    g.fillStyle = hot;
    g.fillRect(0, 0, 128, 64);
    g.save();
    g.translate(30, 16);
    g.rotate(-0.55);
    const st = g.createLinearGradient(0, -2, 0, 2);
    st.addColorStop(0, 'rgba(255,255,255,0)');
    st.addColorStop(0.5, 'rgba(255,255,255,0.95)');
    st.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = st;
    g.fillRect(-4, -2, 56, 4);
    g.restore();
    // Edge vignette (lens darkens toward the temples and rim)
    const vg = g.createLinearGradient(0, 0, 128, 0);
    vg.addColorStop(0, 'rgba(10,6,2,0.55)');
    vg.addColorStop(0.18, 'rgba(10,6,2,0)');
    vg.addColorStop(0.82, 'rgba(10,6,2,0)');
    vg.addColorStop(1, 'rgba(10,6,2,0.55)');
    g.fillStyle = vg;
    g.fillRect(0, 0, 128, 64);
  }
  const lensTex = new THREE.CanvasTexture(lensCv);
  lensTex.colorSpace = THREE.SRGBColorSpace;
  lensTex.anisotropy = 4;
  const goggleLensMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: lensTex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: lensTex,
    emissiveIntensity: 0.28,
    roughness: 0.08,
    metalness: 0.85,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    iridescence: 0.35,
    iridescenceIOR: 1.6,
    iridescenceThicknessRange: [180, 420],
    specularIntensity: 1.0,
    envMapIntensity: 1.8,
    side: THREE.DoubleSide
  });

  // Warm translucent amber BB-pod glass capsule (subtle realistic glass glow, not neon lightbulb!)
  const bbGlassMat = new THREE.MeshStandardMaterial({
    color: 0xb86e22,
    emissive: new THREE.Color(0xd97618),
    emissiveIntensity: 0.28,
    roughness: 0.16,
    metalness: 0.22
  });

  // Weathered hemp/nylon climbing rope accent
  const ropeMat = new THREE.MeshStandardMaterial({
    color: 0x916c46,
    roughness: 0.92,
    metalness: 0.02
  });

  // Double-sided insulated hood material (exterior snow blue + clean shadow inside hood opening)
  const hoodMat = suitBlueMat.clone();
  hoodMat.side = THREE.DoubleSide;

  const cyanLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 1.35, 1.75) });
  const amberLedMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 0.88, 0.18) });

  [
    suitBlueMat, suitDarkMat, tanGearMat, metalDarkMat, titaniumMat,
    cargoDarkMat, cargoSilverMat, rubberMat, skinMat, goggleLensMat, bbGlassMat, ropeMat, hoodMat
  ].forEach((m, idx) => enhanceMaterialWithAtmo(m, { cacheKey: `ls_porter_v3_${idx}`, wetnessBoost: 0.78, snow: false }));

  // 2. Hierarchical Anatomical Skeleton
  // root (world pos/yaw) -> pelvisGroup (hip bounce/sway/pitch/yaw) -> upperTorsoGroup (lumbar counter-twist/lean) -> headGroup, arms, packGroup
  const pelvisGroup = new THREE.Group();
  pelvisGroup.position.set(0, 0.94, 0);
  root.add(pelvisGroup);

  // --- PELVIS, SNOW-PANT HIPS, TACTICAL UTILITY BELT & HIP POUCHES ---
  const pelvisGeo = createContouredLimbGeo([
    [0.145, -0.10],
    [0.172, -0.04],
    [0.176, 0.03],
    [0.160, 0.10]
  ], 16);
  const pelvisMesh = new THREE.Mesh(pelvisGeo, suitBlueMat);
  pelvisMesh.scale.set(1.08, 1.0, 0.76);
  pelvisMesh.castShadow = true;
  pelvisGroup.add(pelvisMesh);

  // Heavy tactical belt & hip harness
  const beltMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.174, 0.178, 0.068, 18), suitDarkMat);
  beltMesh.scale.set(1.10, 1.0, 0.78);
  beltMesh.position.y = 0.055;
  beltMesh.castShadow = true;
  pelvisGroup.add(beltMesh);

  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.052, 0.024), titaniumMat);
  beltBuckle.position.set(0, 0.055, 0.138);
  pelvisGroup.add(beltBuckle);

  // Left & Right Hip Utility Pouches (matching Death Stranding tan/charcoal waist pouches!)
  for (const side of [-1, 1]) {
    const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.115, 0.095), side === 1 ? tanGearMat : suitDarkMat);
    pouch.position.set(side * 0.195, 0.01, 0.02);
    pouch.rotation.z = -side * 0.08;
    pouch.castShadow = true;
    pelvisGroup.add(pouch);

    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.042, 0.098), metalDarkMat);
    flap.position.set(side * 0.197, 0.055, 0.02);
    pelvisGroup.add(flap);

    // Active Power-Skeleton Hip Servo Motor Housing
    const hipServo = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.048, 12), titaniumMat);
    hipServo.rotation.z = Math.PI * 0.5;
    hipServo.position.set(side * 0.192, -0.055, -0.02);
    pelvisGroup.add(hipServo);

    const servoLed = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.052, 8), cyanLedMat);
    servoLed.rotation.z = Math.PI * 0.5;
    servoLed.position.set(side * 0.192, -0.055, -0.02);
    pelvisGroup.add(servoLed);
  }

  // Rear canteen & carabiner clipped on lower back belt
  const canteen = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.115, 10), titaniumMat);
  canteen.position.set(-0.11, 0.01, -0.145);
  canteen.rotation.z = 0.18;
  pelvisGroup.add(canteen);

  // --- UPPER TORSO / INSULATED BRIDGES SNOW PARKA & CHEST RIG ---
  const upperTorsoGroup = new THREE.Group();
  upperTorsoGroup.position.set(0, 0.09, 0); // Lumbar pivot (world y = 1.03)
  pelvisGroup.add(upperTorsoGroup);

  // Anatomically contoured insulated snow jacket (tapered waist -> broad chest -> flared parka hem!)
  const jacketGeo = createContouredLimbGeo([
    [0.182, -0.09], // lower storm-parka hem overhanging belt
    [0.168, 0.01],  // waist cinch
    [0.184, 0.14],  // mid ribcage baffle
    [0.206, 0.28],  // broad athletic chest & lats
    [0.214, 0.37],  // upper shoulder yoke
    [0.140, 0.44],  // trapezius slope
    [0.095, 0.47]   // collar base
  ], 18);
  const jacketMesh = new THREE.Mesh(jacketGeo, suitBlueMat);
  jacketMesh.scale.set(1.12, 1.0, 0.74);
  jacketMesh.castShadow = true;
  upperTorsoGroup.add(jacketMesh);

  // Reinforced dark weatherproof shoulder yoke mantle (classic alpine snow parka two-tone!)
  const yokeGeo = createContouredLimbGeo([
    [0.208, 0.27],
    [0.220, 0.36],
    [0.155, 0.435],
    [0.105, 0.465]
  ], 16);
  const yokeMesh = new THREE.Mesh(yokeGeo, suitDarkMat);
  yokeMesh.scale.set(1.14, 1.0, 0.77);
  yokeMesh.castShadow = true;
  upperTorsoGroup.add(yokeMesh);

  // Front storm zipper flap & waterproof pocket tabs
  const stormFlap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.46, 0.022), suitDarkMat);
  stormFlap.position.set(0, 0.18, 0.150);
  upperTorsoGroup.add(stormFlap);

  // Padded Heavy Backpack Harness Straps crossing front chest & sternum clasp
  const fpChestHarnessParts = [];
  for (const side of [-1, 1]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.42, 0.028), suitDarkMat);
    strap.position.set(side * 0.115, 0.21, 0.145);
    strap.rotation.z = -side * 0.07;
    strap.rotation.x = -0.06;
    strap.castShadow = true;
    upperTorsoGroup.add(strap);

    // Metallic shoulder D-ring & strap buckle
    const dRing = new THREE.Mesh(new THREE.TorusGeometry(0.017, 0.004, 6, 10), titaniumMat);
    dRing.position.set(side * 0.118, 0.30, 0.162);
    upperTorsoGroup.add(dRing);

    const strapClip = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.026, 0.032), metalDarkMat);
    strapClip.position.set(side * 0.112, 0.16, 0.152);
    upperTorsoGroup.add(strapClip);

    fpChestHarnessParts.push(strap, dRing, strapClip);
  }

  const sternumBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.030, 0.024), metalDarkMat);
  sternumBar.position.set(0, 0.26, 0.158);
  upperTorsoGroup.add(sternumBar);

  // Iconic Death Stranding Chest BB-Pod / Thermal Bio-Pod (curved dark housing + glowing warm amber capsule!)
  const podGroup = new THREE.Group();
  podGroup.position.set(0, 0.14, 0.168);
  podGroup.rotation.x = 0.08;
  upperTorsoGroup.add(podGroup);

  const podCradle = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.185, 0.068), metalDarkMat);
  podCradle.castShadow = true;
  podGroup.add(podCradle);

  const podGlass = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.062, 6, 12), bbGlassMat);
  podGlass.position.set(0, 0, 0.026);
  podGlass.scale.set(1.05, 1.0, 0.72);
  podGroup.add(podGlass);

  const podCapTop = new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.056, 0.028, 12), titaniumMat);
  podCapTop.position.set(0, 0.085, 0.015);
  podGroup.add(podCapTop);

  // Protective roll-cage ribs across BB pod glass (authentic Death Stranding industrial detail!)
  for (const py of [-0.036, 0.036]) {
    const cageBar = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.010, 0.014), metalDarkMat);
    cageBar.position.set(0, py, 0.062);
    podGroup.add(cageBar);
  }

  const podStatusLed = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.009, 0.010), cyanLedMat);
  podStatusLed.position.set(0.042, 0.072, 0.036);
  podGroup.add(podStatusLed);

  // Chest Radio Transceiver & Headlamp Housing on Upper Chest Straps
  const radioUnit = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.086, 0.032), metalDarkMat);
  radioUnit.position.set(0.118, 0.34, 0.164);
  upperTorsoGroup.add(radioUnit);

  const radioAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.004, 0.14, 6), metalDarkMat);
  radioAnt.position.set(0.132, 0.44, 0.162);
  upperTorsoGroup.add(radioAnt);

  const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.024, 0.034, 10), titaniumMat);
  lampHousing.rotation.x = Math.PI * 0.5;
  lampHousing.position.set(-0.115, 0.34, 0.168);
  upperTorsoGroup.add(lampHousing);

  const lampLens = new THREE.Mesh(new THREE.CircleGeometry(0.016, 10), cyanLedMat);
  lampLens.position.set(-0.115, 0.34, 0.186);
  upperTorsoGroup.add(lampLens);

  // Night & subterranean cave chest headlamp SpotLight
  const chestLamp = new THREE.SpotLight(0xdff4ff, 0.0, 64, Math.PI * 0.28, 0.58, 1.15);
  chestLamp.position.set(-0.115, 0.34, 0.20);
  const lampTarget = new THREE.Object3D();
  lampTarget.position.set(0, -0.25, 8.0);
  upperTorsoGroup.add(chestLamp);
  upperTorsoGroup.add(lampTarget);
  chestLamp.target = lampTarget;

  // Thick Insulated Snow-Parka Storm Collar & Thermal Neck Gaiter
  const stormCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.136, 0.095, 16), suitBlueMat);
  stormCollar.position.set(0, 0.465, -0.012);
  stormCollar.castShadow = true;
  upperTorsoGroup.add(stormCollar);

  const neckGaiter = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.086, 0.095, 14), suitDarkMat);
  neckGaiter.position.set(0, 0.495, 0.005);
  upperTorsoGroup.add(neckGaiter);

  // --- REALISTIC MAN'S HEAD, BEARDED FACE, INSULATED SNOW HOOD & ALPINE SNOW GOGGLES ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.50, 0.005); // Neck pivot (world y = 1.53)
  upperTorsoGroup.add(headGroup);

  // Sculpted male head (front = +X in geometry space, mesh yaw -90deg puts it on +Z)
  const cranium = new THREE.Mesh(createHeadGeometry(), skinMat);
  cranium.rotation.y = -Math.PI * 0.5;
  cranium.position.set(0, 0.112, 0.014);
  cranium.castShadow = true;
  headGroup.add(cranium);

  const skinPlainMat = new THREE.MeshStandardMaterial({
    color: 0xc29072,
    roughness: 0.72,
    metalness: 0.02
  });
  enhanceMaterialWithAtmo(skinPlainMat, { cacheKey: 'ls_porter_v3_nose', wetnessBoost: 0.45, snow: false });

  // Nose: bridge, tip and nostril wings
  const noseBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0145, 0.060, 8), skinPlainMat);
  noseBridge.rotation.x = -0.32;
  noseBridge.position.set(0, 0.100, 0.122);
  headGroup.add(noseBridge);
  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.0140, 10, 8), skinPlainMat);
  noseTip.scale.set(0.95, 0.85, 1.1);
  noseTip.position.set(0, 0.076, 0.138);
  headGroup.add(noseTip);
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.0078, 8, 6), skinPlainMat);
    wing.scale.set(0.8, 0.8, 0.9);
    wing.position.set(side * 0.0125, 0.074, 0.131);
    headGroup.add(wing);
  }

  // Ears
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), skinPlainMat);
    ear.scale.set(0.35, 1.0, 0.65);
    ear.position.set(side * 0.089, 0.108, 0.004);
    ear.rotation.z = side * -0.12;
    headGroup.add(ear);
  }

  // Pulled-up Insulated Arctic Snow-Parka Hood wrapping back/crown/sides with WIDE OPEN FACE WINDOW at +Z!
  // SphereGeometry phi=PI/2 is +Z (front face), phi=3PI/2 is -Z (back) -> phiStart=0.82PI, phiLength=1.36PI leaves +Z wide open!
  const hoodBack = new THREE.Mesh(
    new THREE.SphereGeometry(0.132, 20, 14, Math.PI * 0.82, Math.PI * 1.36, 0.0, Math.PI * 0.86),
    hoodMat
  );
  hoodBack.scale.set(0.98, 1.13, 1.08);
  hoodBack.position.set(0, 0.120, -0.006);
  hoodBack.castShadow = true;
  headGroup.add(hoodBack);

  // Dark fleece-lined hood rim framing the face cleanly around cheeks & forehead (never covering face!)
  const hoodTrim = new THREE.Mesh(new THREE.TorusGeometry(0.120, 0.011, 8, 28), suitDarkMat);
  hoodTrim.scale.set(1.0, 1.16, 1.0);
  hoodTrim.position.set(0, 0.118, 0.040);
  headGroup.add(hoodTrim);

  // Lower insulated neck gaiter tucked cleanly around throat (leaving rugged bearded jaw & chin visible!)
  const chinGuard = new THREE.Mesh(
    new THREE.CylinderGeometry(0.088, 0.098, 0.056, 14, 1, false, -1.05, 2.1),
    suitDarkMat
  );
  chinGuard.position.set(0, -0.060, 0.018);
  headGroup.add(chinGuard);

  // Wrap-Around Expedition Alpine Snow Goggles sitting cleanly OVER the brow/eyes & nose bridge!
  const goggleGroup = new THREE.Group();
  goggleGroup.position.set(0, 0.136, 0.014);
  headGroup.add(goggleGroup);

  // Elliptical arc (hugs head cross-section): x radius rx, z radius rz, arc centred on +Z
  const gogArc = (rx, rz, hgt, arc, mat) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, hgt, 28, 1, true, -arc, arc * 2), mat);
    m.scale.set(rx, 1, rz);
    return m;
  };
  const gogRx = 0.114, gogRz = 0.138;
  // Dark foam/rubber frame (slightly taller than the lens so it forms a border)
  goggleGroup.add(gogArc(gogRx, gogRz, 0.068, 1.42, rubberMat));
  // Reflective amber lens, a hair proud of the frame
  goggleGroup.add(gogArc(gogRx + 0.004, gogRz + 0.004, 0.054, 1.34, goggleLensMat));
  // Top & bottom frame lips
  for (const sy of [-1, 1]) {
    const lip = gogArc(gogRx + 0.006, gogRz + 0.006, 0.008, 1.42, metalDarkMat);
    lip.position.y = sy * 0.032;
    goggleGroup.add(lip);
  }
  // Elastic strap running around the back of the head (full ellipse, hidden behind hood)
  const goggleStrap = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 0.040, 28, 1, true, 1.42, Math.PI * 2 - 2.84),
    rubberMat
  );
  goggleStrap.scale.set(gogRx + 0.002, 1, gogRz + 0.002);
  goggleGroup.add(goggleStrap);

  for (const side of [-1, 1]) {
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.044, 0.022), titaniumMat);
    buckle.position.set(side * (gogRx * Math.sin(1.42) + 0.004), 0, gogRz * Math.cos(1.42));
    buckle.rotation.y = side * 1.42;
    goggleGroup.add(buckle);
  }

  // --- HEAVY BRIDGES MODULAR BACKPACK & EXPEDITION CARGO STACK (with Secondary Bounce/Sway!) ---
  const packGroup = new THREE.Group();
  packGroup.position.set(0, 0.21, -0.175);
  upperTorsoGroup.add(packGroup);

  // Twin tubular titanium exo-frame rails & top roll-bar
  for (const side of [-1, 1]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.68, 8), titaniumMat);
    rail.position.set(side * 0.155, 0.06, 0.01);
    rail.castShadow = true;
    packGroup.add(rail);
  }
  const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 8), titaniumMat);
  topBar.rotation.z = Math.PI * 0.5;
  topBar.position.set(0, 0.40, 0.01);
  packGroup.add(topBar);

  const backPlate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.62, 0.035), metalDarkMat);
  backPlate.position.set(0, 0.04, 0.015);
  backPlate.castShadow = true;
  packGroup.add(backPlate);

  // Iconic Coyote-Tan Weatherproof Cordura Backpack Base Unit (matching Death Stranding reference!)
  const corduraPack = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.34, 0.16), tanGearMat);
  corduraPack.position.set(0, -0.08, -0.075);
  corduraPack.castShadow = true;
  packGroup.add(corduraPack);

  // Rolled waterproof insulated shelter tarp strapped underneath the backpack
  const tarpRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.34, 12), suitDarkMat);
  tarpRoll.rotation.z = Math.PI * 0.5;
  tarpRoll.position.set(0, -0.285, -0.075);
  tarpRoll.castShadow = true;
  packGroup.add(tarpRoll);

  // Stacked Ribbed Bridges Cargo Containers strapped above the tan pack!
  const lowerCargo = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.20, 0.185), cargoDarkMat);
  lowerCargo.position.set(0, 0.19, -0.088);
  lowerCargo.castShadow = true;
  packGroup.add(lowerCargo);

  const upperCargo = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.155, 0.165), cargoSilverMat);
  upperCargo.position.set(0, 0.37, -0.078);
  upperCargo.castShadow = true;
  packGroup.add(upperCargo);

  // Elastic cargo tie-down straps & corner clamps locking the stack
  for (const sx of [-0.11, 0.11]) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.64, 0.014), rubberMat);
    tie.position.set(sx, 0.13, -0.182);
    packGroup.add(tie);
  }

  // Multi-coil weathered expedition climbing rope bundle bound with dark cinch strap on right flank!
  const ropeGroup = new THREE.Group();
  ropeGroup.position.set(-0.184, -0.06, -0.075);
  packGroup.add(ropeGroup);
  for (let rc = -1; rc <= 1; rc++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.009, 7, 16), ropeMat);
    coil.rotation.y = Math.PI * 0.5;
    coil.position.x = rc * 0.012;
    coil.scale.set(0.82, 1.18, 1.0);
    coil.castShadow = true;
    ropeGroup.add(coil);
  }
  const ropeStrap = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.022, 0.036), rubberMat);
  ropeStrap.position.set(0, 0.068, 0);
  ropeGroup.add(ropeStrap);

  const slungPole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.78, 8), metalDarkMat);
  slungPole.position.set(0.192, 0.12, -0.055);
  slungPole.rotation.z = -0.09;
  slungPole.castShadow = true;
  packGroup.add(slungPole);

  const poleTip = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.065, 6), titaniumMat);
  poleTip.position.set(0.228, -0.28, -0.055);
  poleTip.rotation.z = Math.PI - 0.09;
  packGroup.add(poleTip);

  // Pinpoint Bridges telemetry status LEDs on cargo stack
  const spineLed = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.010, 0.010), cyanLedMat);
  spineLed.position.set(0, 0.25, -0.183);
  packGroup.add(spineLed);

  const cargoTagLed = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.012, 0.010), amberLedMat);
  cargoTagLed.position.set(-0.115, 0.12, -0.184);
  packGroup.add(cargoTagLed);

  // --- ARTICULATED 3-JOINT SHOULDER ODRADEK TERRAIN SCANNER (Left Shoulder Mounted!) ---
  const odradekBase = new THREE.Group();
  odradekBase.position.set(0.215, 0.40, -0.135);
  upperTorsoGroup.add(odradekBase);

  const odradekMount = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.055, 0.065), metalDarkMat);
  odradekBase.add(odradekMount);

  const odradekLowerArm = new THREE.Group();
  odradekLowerArm.rotation.z = -0.32;
  odradekLowerArm.rotation.x = -0.10;
  odradekBase.add(odradekLowerArm);

  const lowerBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.24, 8), titaniumMat);
  lowerBoom.position.y = 0.12;
  odradekLowerArm.add(lowerBoom);

  const odradekUpperArm = new THREE.Group();
  odradekUpperArm.position.y = 0.24;
  odradekUpperArm.rotation.z = 0.24;
  odradekLowerArm.add(odradekUpperArm);

  const elbowServo = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), metalDarkMat);
  odradekUpperArm.add(elbowServo);

  const upperBoom = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.011, 0.20, 8), metalDarkMat);
  upperBoom.position.y = 0.10;
  odradekUpperArm.add(upperBoom);

  const odradekEndLevel = new THREE.Group();
  odradekEndLevel.position.set(0, 0.21, 0.01);
  odradekUpperArm.add(odradekEndLevel);

  const odradekEndYaw = new THREE.Group();
  odradekEndLevel.add(odradekEndYaw);

  const odradekEndPitch = new THREE.Group();
  odradekEndYaw.add(odradekEndPitch);

  const odradekHead = new THREE.Group();
  odradekEndPitch.add(odradekHead);

  const odradekHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.026, 10), metalDarkMat);
  odradekHousing.rotation.x = Math.PI * 0.5;
  odradekHead.add(odradekHousing);

  const odradekCore = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), cyanLedMat);
  odradekCore.position.z = 0.010;
  odradekHead.add(odradekCore);

  const petals = [];
  for (let i = 0; i < 5; i++) {
    const pPivot = new THREE.Group();
    const a = (i / 5) * Math.PI * 2;
    pPivot.rotation.z = a;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.095, 0.008), titaniumMat);
    blade.position.y = 0.068;
    const tipLed = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.016, 0.010), cyanLedMat);
    tipLed.position.y = 0.112;
    pPivot.add(blade);
    pPivot.add(tipLed);
    odradekHead.add(pPivot);
    petals.push(pPivot);
  }

  // Precomputed upper-body parts hidden in First-Person View to prevent head/pack/chest near-plane clipping
  const fpHiddenParts = [
    headGroup,
    packGroup,
    stormCollar,
    neckGaiter,
    jacketMesh,
    yokeMesh,
    stormFlap,
    sternumBar,
    podGroup,
    radioUnit,
    radioAnt,
    lampHousing,
    lampLens,
    ...fpChestHarnessParts
  ];

  // --- ANATOMICALLY SCULPTED ARMS, INSULATED SLEEVES, CUFF-LINK & WINTER GLOVES ---
  const upperArmGeo = createContouredLimbGeo([
    [0.056, -0.28], // elbow cuff
    [0.062, -0.20],
    [0.068, -0.10], // insulated bicep/deltoid fullness
    [0.074, -0.02],
    [0.058, 0.04]
  ], 14);

  const forearmGeo = createContouredLimbGeo([
    [0.042, -0.25], // wrist snow-gauntlet cuff
    [0.048, -0.17],
    [0.055, -0.07], // forearm muscle & sleeve fold
    [0.052, 0.0]
  ], 14);

  function createArm(side) {
    const shoulder = new THREE.Group();
    shoulder.rotation.order = 'YXZ';
    shoulder.position.set(side * 0.218, 0.372, -0.006);
    upperTorsoGroup.add(shoulder);

    // Smooth blended insulated parka shoulder cap (natural human slope, zero robotic ball joint!)
    const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.074, 14, 10), suitBlueMat);
    deltoid.scale.set(0.96, 0.94, 0.96);
    deltoid.castShadow = true;
    shoulder.add(deltoid);

    const upper = new THREE.Mesh(upperArmGeo, suitBlueMat);
    upper.castShadow = true;
    shoulder.add(upper);

    // Upper sleeve tactical zip pocket & weatherproof arm patch
    const armPocket = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.095, 0.064), suitDarkMat);
    armPocket.position.set(side * 0.062, -0.12, 0);
    shoulder.add(armPocket);

    const elbow = new THREE.Group();
    elbow.position.y = -0.285;
    shoulder.add(elbow);

    const elbowPad = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.052, 0.085, 10, 1, false, Math.PI * 0.65, Math.PI * 0.70), suitDarkMat);
    elbowPad.position.set(0, 0, -0.006);
    elbow.add(elbowPad);

    const fore = new THREE.Mesh(forearmGeo, suitDarkMat);
    fore.castShadow = true;
    elbow.add(fore);

    // Iconic Bridges glowing cyan Cuff-Link telemetry bracelet on left wrist (side === 1)
    if (side === 1) {
      const cuffLink = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.026, 12), titaniumMat);
      cuffLink.position.y = -0.22;
      elbow.add(cuffLink);
      const cuffLed = new THREE.Mesh(new THREE.TorusGeometry(0.047, 0.005, 6, 14), cyanLedMat);
      cuffLed.rotation.x = Math.PI * 0.5;
      cuffLed.position.y = -0.22;
      elbow.add(cuffLed);
    }

    // Articulated Wrist & Sculpted Insulated Winter Glove (gauntlet + palm + fingers + distinct thumb!)
    const wrist = new THREE.Group();
    wrist.position.y = -0.255;
    elbow.add(wrist);

    const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.043, 0.045, 10), rubberMat);
    gauntlet.position.y = -0.01;
    wrist.add(gauntlet);

    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.072, 0.068), rubberMat);
    palm.position.set(0, -0.055, 0.006);
    palm.castShadow = true;
    wrist.add(palm);

    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.052, 0.060), suitDarkMat);
    fingers.position.set(-side * 0.006, -0.105, 0.012);
    fingers.rotation.z = -side * 0.14;
    wrist.add(fingers);

    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.030, 4, 6), rubberMat);
    thumb.position.set(-side * 0.020, -0.058, 0.044);
    thumb.rotation.x = 0.55;
    thumb.rotation.z = side * 0.25;
    wrist.add(thumb);

    return { shoulder, elbow, wrist };
  }

  const leftArm = createArm(1);
  const rightArm = createArm(-1);

  // --- HELD IN HAND ITEMS (Tree trunk log, Dry Grass wrap patch, Raw/Cooked Meat in right hand) ---
  const itemTex = getSurvivalItemTextures();
  const heldItemGroup = new THREE.Group();
  heldItemGroup.position.set(0.02, -0.075, 0.055);
  rightArm.wrist.add(heldItemGroup);

  const heldWoodGroup = new THREE.Group();
  const heldLogMat = new THREE.MeshStandardMaterial({
    color: 0xd8ccb8,
    map: itemTex.trunkBarkMap,
    normalMap: itemTex.trunkBarkNormalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughness: 0.9,
    metalness: 0.02
  });
  enhanceMaterialWithAtmo(heldLogMat, { cacheKey: 'ls_held_wood_v2', wetnessBoost: 0.6, snow: false });
  const heldTrunkMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.056, 0.44, 10), heldLogMat);
  heldTrunkMesh.rotation.x = Math.PI * 0.5 + 0.06;
  heldTrunkMesh.position.set(0.0, 0.01, 0.02);
  heldTrunkMesh.castShadow = true;
  heldWoodGroup.add(heldTrunkMesh);
  heldWoodGroup.visible = false;
  heldItemGroup.add(heldWoodGroup);

  const heldGrassGroup = new THREE.Group();
  const heldGrassMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    map: itemTex.grassWrapMap,
    normalMap: itemTex.grassWrapNormalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  enhanceMaterialWithAtmo(heldGrassMat, { cacheKey: 'ls_held_grass_v3', wetnessBoost: 0.4, snow: false });
  const heldSheafGeo = createTiedGrassSheafGeometry({
    height: 0.42,
    bladeCount: 30,
    waistRadius: 0.036,
    baseRadius: 0.095,
    topRadius: 0.155,
    waistFrac: 0.30,
    centerOffsetY: -0.126,
    seed: 211
  });
  const heldSheafMesh = new THREE.Mesh(heldSheafGeo, heldGrassMat);
  heldSheafMesh.rotation.set(Math.PI * 0.5 - 0.15, 0.1, 0.08);
  heldSheafMesh.position.set(0.0, 0.005, 0.02);
  heldSheafMesh.castShadow = true;
  heldGrassGroup.add(heldSheafMesh);
  heldGrassGroup.visible = false;
  heldItemGroup.add(heldGrassGroup);

  const heldRawMeatGroup = new THREE.Group();
  const heldRawFleshMat = new THREE.MeshStandardMaterial({
    color: 0xc92c34,
    map: itemTex.meatMap,
    normalMap: itemTex.meatNormalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.42,
    metalness: 0.04
  });
  const heldRawFatMat = new THREE.MeshStandardMaterial({ color: 0xebd7c7, roughness: 0.48, metalness: 0.02 });
  const heldBoneMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.58, metalness: 0.02 });
  {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.032, 0.082), heldRawFleshMat);
    slab.position.set(0, 0.005, 0.015);
    slab.castShadow = true;
    heldRawMeatGroup.add(slab);
    const lobe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.046, 0.030, 10), heldRawFleshMat);
    lobe.position.set(0.035, 0.005, 0.022);
    heldRawMeatGroup.add(lobe);
    const fat = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.012, 0.018), heldRawFatMat);
    fat.position.set(0, 0.010, -0.022);
    heldRawMeatGroup.add(fat);
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.011, 0.035, 8), heldBoneMat);
    bone.position.set(-0.038, 0.005, -0.005);
    heldRawMeatGroup.add(bone);
  }
  heldRawMeatGroup.visible = false;
  heldItemGroup.add(heldRawMeatGroup);

  const heldFoodGroup = new THREE.Group();
  const heldCookedFleshMat = new THREE.MeshStandardMaterial({
    color: 0x7c3e1e,
    map: itemTex.meatMap,
    normalMap: itemTex.meatNormalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.68,
    metalness: 0.03
  });
  const heldCookedFatMat = new THREE.MeshStandardMaterial({ color: 0xc99652, roughness: 0.55, metalness: 0.04 });
  const heldCharMat = new THREE.MeshStandardMaterial({ color: 0x261209, roughness: 0.85, metalness: 0.0 });
  {
    const steak = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.030, 0.078), heldCookedFleshMat);
    steak.position.set(0, 0.005, 0.015);
    steak.castShadow = true;
    heldFoodGroup.add(steak);
    const lobe = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.044, 0.028, 10), heldCookedFleshMat);
    lobe.position.set(0.032, 0.005, 0.020);
    heldFoodGroup.add(lobe);
    const fat = new THREE.Mesh(new THREE.BoxGeometry(0.100, 0.011, 0.016), heldCookedFatMat);
    fat.position.set(0, 0.010, -0.020);
    heldFoodGroup.add(fat);
    for (const cz of [-0.01, 0.018]) {
      const charLine = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.004, 0.007), heldCharMat);
      charLine.position.set(0.004, 0.021, cz);
      charLine.rotation.y = 0.25;
      heldFoodGroup.add(charLine);
    }
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.010, 0.033, 8), heldBoneMat);
    bone.position.set(-0.036, 0.005, -0.004);
    heldFoodGroup.add(bone);
  }
  heldFoodGroup.visible = false;
  heldItemGroup.add(heldFoodGroup);

  // --- ANATOMICALLY SCULPTED LEGS, ACTIVE POWER SKELETON EXOSKELETON & HEAVY SNOW BOOTS ---
  const thighGeo = createContouredLimbGeo([
    [0.074, -0.42], // knee gather
    [0.084, -0.28], // mid thigh snow-pant fold
    [0.095, -0.12], // athletic quad/hamstring fullness
    [0.098, 0.0]
  ], 14);

  const shinGeo = createContouredLimbGeo([
    [0.056, -0.39], // boot cuff tuck
    [0.065, -0.26], // waterproof ankle gaiter
    [0.078, -0.12], // muscular calf contour
    [0.074, 0.0]
  ], 14);

  function createLeg(side) {
    const hip = new THREE.Group();
    hip.rotation.order = 'YXZ';
    hip.position.set(side * 0.104, -0.03, 0); // World y = 0.91
    pelvisGroup.add(hip);

    const thigh = new THREE.Mesh(thighGeo, suitBlueMat);
    thigh.scale.set(0.96, 1.0, 1.04);
    thigh.castShadow = true;
    hip.add(thigh);

    // Thigh tactical cargo pocket
    const thighPocket = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.145, 0.105), suitDarkMat);
    thighPocket.position.set(side * 0.086, -0.19, 0.01);
    hip.add(thighPocket);

    // Active Power Skeleton Exoskeleton Thigh Strut + Straps (iconic Death Stranding detail!)
    const exoStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.011, 0.38, 8), titaniumMat);
    exoStrut.position.set(side * 0.104, -0.20, -0.012);
    exoStrut.castShadow = true;
    hip.add(exoStrut);

    const exoBand = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.009, 6, 14), metalDarkMat);
    exoBand.rotation.x = Math.PI * 0.5;
    exoBand.position.y = -0.24;
    hip.add(exoBand);

    const knee = new THREE.Group();
    knee.position.y = -0.42; // World y = 0.49
    hip.add(knee);

    // Contoured wrap-around tactical snow-pant knee guard & exoskeleton knee hinge (flush, not spherical ball!)
    const kneePad = new THREE.Mesh(new THREE.CylinderGeometry(0.080, 0.076, 0.115, 12, 1, false, -0.95, 1.90), suitDarkMat);
    kneePad.position.set(0, 0.0, 0.008);
    kneePad.castShadow = true;
    knee.add(kneePad);

    const kneeServo = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.032, 10), titaniumMat);
    kneeServo.rotation.z = Math.PI * 0.5;
    kneeServo.position.set(side * 0.086, 0, -0.008);
    knee.add(kneeServo);

    const shin = new THREE.Mesh(shinGeo, suitDarkMat);
    shin.castShadow = true;
    knee.add(shin);

    // Lower exoskeleton calf brace strut
    const calfStrut = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.009, 0.34, 8), titaniumMat);
    calfStrut.position.set(side * 0.078, -0.175, -0.014);
    knee.add(calfStrut);

    // Articulated Ankle Pivot & Multi-Part Lugged Arctic Snow Boot (sole bottom sits cleanly at world y = 0.00!)
    const ankle = new THREE.Group();
    ankle.position.y = -0.39; // World y = 0.10
    knee.add(ankle);

    // Padded ankle collar
    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.058, 0.095, 12), suitDarkMat);
    bootCuff.position.set(0, 0.015, 0.0);
    ankle.add(bootCuff);

    // Boot upper vamp & armored toe cap
    const bootVamp = new THREE.Mesh(new THREE.BoxGeometry(0.106, 0.072, 0.215), suitDarkMat);
    bootVamp.position.set(0, -0.044, 0.042);
    bootVamp.castShadow = true;
    ankle.add(bootVamp);

    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), rubberMat);
    toeCap.scale.set(0.96, 0.64, 1.18);
    toeCap.position.set(0, -0.054, 0.132);
    toeCap.castShadow = true;
    ankle.add(toeCap);

    // Thick heavy lugged snow-boot rubber sole & heel block (bottom at local y = -0.10 -> world y = 0.00!)
    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.114, 0.032, 0.270), rubberMat);
    bootSole.position.set(0, -0.084, 0.048);
    bootSole.castShadow = true;
    ankle.add(bootSole);

    // Metallic lace-hook bridge accent across boot instep
    const lacePlate = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.022, 0.075), titaniumMat);
    lacePlate.position.set(0, -0.016, 0.072);
    lacePlate.rotation.x = 0.34;
    ankle.add(lacePlate);

    return { hip, knee, ankle };
  }

  const leftLeg = createLeg(1);
  const rightLeg = createLeg(-1);

  // 3. Physics, Secondary Spring Dynamics & Animation State
  const state = {
    pos: new THREE.Vector3(-7.6, 20, 13.0),
    smoothBodyY: 20,
    vel: new THREE.Vector3(),
    yaw: 0.24,
    prevYaw: 0.24,
    turnRate: 0,
    speed: 0,
    isMoving: false,
    isSprinting: false,
    grounded: true,
    wasGrounded: true,
    airTime: 0,
    landSquash: 0,
    landSquashVel: 0,
    packBounceY: 0,
    packBounceVel: 0,
    packSwayZ: 0,
    slopeLean: 0,
    gaitPhase: 0,
    gaitBlend: 0,
    sprintBlend: 0,
    wadeBlend: 0,
    lastStepHalf: 0,
    scanActive: false,
    scanAge: 0,
    scanDuration: 2.8,
    laserPrintActive: false,
    laserTarget: new THREE.Vector3(),
    armAimActive: false,
    armAimTarget: new THREE.Vector3(),
    plasmaRecoilAge: 99.0,
    heldItem: 'none', // 'none' | 'wood' | 'grass'
    isEating: false,
    eatAge: 0.0,
    eatDuration: 2.4,
    eatTargetPos: new THREE.Vector3(),
    isSitting: false,
    sitBlend: 0.0,
    wetness: 0.0,     // 0..1
    stamina: 100.0,   // 0..100
    shiverFactor: 0.0,
    isDead: false,
    deathTime: 0.0,
    deathFallSide: 1,
    isRiding: false,
    firstPersonMode: false,
    surfaceType: 'moss'
  };

  // Drip anchor nodes spanning the Porter's entire body (head -> chest/pack -> arms/hands -> legs/boots)
  const _dripNodes = [
    { obj: headGroup, off: new THREE.Vector3(0, 0.16, 0.06) },
    { obj: headGroup, off: new THREE.Vector3(0.08, 0.06, 0.02) },
    { obj: headGroup, off: new THREE.Vector3(-0.08, 0.06, 0.02) },
    { obj: upperTorsoGroup, off: new THREE.Vector3(0.18, 0.36, 0.05) },
    { obj: upperTorsoGroup, off: new THREE.Vector3(-0.18, 0.36, 0.05) },
    { obj: upperTorsoGroup, off: new THREE.Vector3(0, 0.14, 0.19) },
    { obj: packGroup, off: new THREE.Vector3(0.16, -0.18, -0.16) },
    { obj: packGroup, off: new THREE.Vector3(-0.16, -0.18, -0.16) },
    { obj: packGroup, off: new THREE.Vector3(0, 0.36, -0.15) },
    { obj: leftArm.elbow, off: new THREE.Vector3(0.04, -0.10, 0.02) },
    { obj: leftArm.wrist, off: new THREE.Vector3(0, -0.08, 0.02) },
    { obj: rightArm.elbow, off: new THREE.Vector3(-0.04, -0.10, 0.02) },
    { obj: rightArm.wrist, off: new THREE.Vector3(0, -0.08, 0.02) },
    { obj: leftLeg.knee, off: new THREE.Vector3(0.05, -0.14, 0.04) },
    { obj: leftLeg.ankle, off: new THREE.Vector3(0, -0.03, 0.06) },
    { obj: rightLeg.knee, off: new THREE.Vector3(-0.05, -0.14, 0.04) },
    { obj: rightLeg.ankle, off: new THREE.Vector3(0, -0.03, 0.06) }
  ];
  const _dripTmpVec = new THREE.Vector3();

  const _moveDir = new THREE.Vector3();
  const _groundNorm = new THREE.Vector3();
  const _pelvisQuat = new THREE.Quaternion();
  const _invPelvisQuat = new THREE.Quaternion();
  const _hipWorld = new THREE.Vector3();
  const _footTarget = new THREE.Vector3();
  const _armTargetLocal = new THREE.Vector3();
  const _pegLocal = new THREE.Vector3();
  const _invRootMat = new THREE.Matrix4();
  const _invTorsoMat = new THREE.Matrix4();
  const _laserLocal = new THREE.Vector3();
  const _tmpSample = {
    height: 0, moss: 0, cliff: 0, path: 0, scree: 0,
    riverDepth: 0, riverMask: 0, lakeDepth: 0, lakeMask: 0, lakeWaterY: 16, lakeShoreDist: -9999,
    flowX: 0, flowZ: 1, snow: 0, glacier: 0, wetness: 0, hummockAO: 0.5
  };

  function placeAt(x, z, yaw = state.yaw, refY = null) {
    const baseSurfY = getTerrainHeight(x, z);
    const checkY = typeof refY === 'number' ? refY : baseSurfY;
    const cInfo = sampleCaveState(x, checkY, z);
    state.pos.set(x, cInfo.inCave ? cInfo.floorY : baseSurfY, z);
    if (cInfo.inCave) {
      resolveCaveCollision(state.pos, null, 0.40, 1.72, state.pos.y);
      const cAfter = sampleCaveState(state.pos.x, state.pos.y, state.pos.z);
      if (cAfter.inCave) state.pos.y = cAfter.floorY;
    }
    state.smoothBodyY = state.pos.y;
    state.vel.set(0, 0, 0);
    state.yaw = yaw;
    state.prevYaw = yaw;
    state.turnRate = 0;
    state.grounded = true;
    state.wasGrounded = true;
    state.landSquash = 0;
    state.landSquashVel = 0;
    root.quaternion.identity();
    root.position.copy(state.pos);
    root.rotation.set(0, yaw, 0);
  }

  function triggerScan() {
    state.scanActive = true;
    state.scanAge = 0.001;
    ATMO_UNIFORMS.uScanOrigin.value.copy(state.pos);
    ATMO_UNIFORMS.uScanRadius.value = 0.0;
    ATMO_UNIFORMS.uScanStrength.value = 1.0;
  }

  function setArmLaserTarget(worldPos, active) {
    state.laserPrintActive = !!active;
    if (active && worldPos) {
      state.laserTarget.copy(worldPos);
    }
  }

  function setArmAimTarget(worldPos, active) {
    state.armAimActive = !!active;
    if (active && worldPos) {
      state.armAimTarget.copy(worldPos);
    }
  }

  function triggerPlasmaRecoil() {
    state.plasmaRecoilAge = 0.0;
  }

  function setHeldItem(kind) {
    const next = (kind === 'wood' || kind === 'grass' || kind === 'rawMeat' || kind === 'cookedMeat') ? kind : 'none';
    state.heldItem = next;
    if (!state.isEating) {
      heldWoodGroup.visible = next === 'wood';
      heldGrassGroup.visible = next === 'grass';
      heldRawMeatGroup.visible = next === 'rawMeat';
      heldFoodGroup.visible = next === 'cookedMeat';
    }
  }

  function startEating(targetWorldPos) {
    if (state.isDead || state.isRiding || state.isEating) return false;
    state.isSitting = false;
    state.isEating = true;
    state.eatAge = 0.0;
    state.armAimActive = false;
    if (targetWorldPos) {
      state.eatTargetPos.set(targetWorldPos.x, targetWorldPos.y || 0, targetWorldPos.z);
    } else {
      state.eatTargetPos.set(
        state.pos.x + Math.sin(state.yaw),
        state.pos.y,
        state.pos.z + Math.cos(state.yaw)
      );
    }
    heldWoodGroup.visible = false;
    heldGrassGroup.visible = false;
    heldRawMeatGroup.visible = false;
    heldFoodGroup.visible = true;
    return true;
  }

  function setFirstPersonMode(enabled) {
    const next = !!enabled;
    if (state.firstPersonMode === next) return;
    state.firstPersonMode = next;
    for (let i = 0; i < fpHiddenParts.length; i++) {
      if (fpHiddenParts[i]) fpHiddenParts[i].visible = !next;
    }
  }

  function setSitting(sitting) {
    const next = !!sitting;
    if (next && (state.isDead || state.isRiding || state.isEating || !state.grounded)) return false;
    state.isSitting = next;
    return true;
  }

  function getBodyDripAnchors(outList) {
    root.updateMatrixWorld(true);
    for (let i = 0; i < _dripNodes.length; i++) {
      const n = _dripNodes[i];
      _dripTmpVec.copy(n.off).applyMatrix4(n.obj.matrixWorld);
      if (!outList[i]) outList[i] = new THREE.Vector3();
      outList[i].copy(_dripTmpVec);
    }
    outList.length = _dripNodes.length;
    return outList;
  }

  function die() {
    if (state.isDead) return;
    state.isDead = true;
    state.isEating = false;
    state.isSitting = false;
    state.sitBlend = 0.0;
    heldFoodGroup.visible = false;
    heldRawMeatGroup.visible = false;
    state.deathTime = 0.0;
    state.deathFallSide = Math.random() < 0.5 ? 1 : -1;
    state.isSprinting = false;
    state.armAimActive = false;
    state.scanActive = false;
    setHeldItem('none');
  }

  function revive() {
    state.isDead = false;
    state.isEating = false;
    state.isSitting = false;
    state.sitBlend = 0.0;
    heldFoodGroup.visible = false;
    heldRawMeatGroup.visible = false;
    state.deathTime = 0.0;
    state.stamina = 100.0;
    state.wetness = 0.0;
    state.shiverFactor = 0.0;
    root.quaternion.identity();
    root.rotation.order = 'YXZ';
    root.rotation.set(0, state.yaw, 0);
  }

  function getArmEmitterWorldPos(outVec) {
    root.updateMatrixWorld(true);
    odradekCore.getWorldPosition(outVec);
    return outVec;
  }

  function getArmAimInfo() {
    root.updateMatrixWorld(true);
    const ePos = new THREE.Vector3();
    const eFwd = new THREE.Vector3(0, 0, 1);
    odradekCore.getWorldPosition(ePos);
    const q = new THREE.Quaternion();
    odradekEndPitch.getWorldQuaternion(q);
    eFwd.applyQuaternion(q).normalize();
    const toTgt = new THREE.Vector3().subVectors(state.armAimTarget, ePos).normalize();
    return {
      dotToTarget: Number(eFwd.dot(toTgt).toFixed(4)),
      endYaw: Number(odradekEndYaw.rotation.y.toFixed(3)),
      endPitch: Number(odradekEndPitch.rotation.x.toFixed(3)),
      armLowerPitch: Number(odradekLowerArm.rotation.x.toFixed(3)),
      armUpperPitch: Number(odradekUpperArm.rotation.x.toFixed(3)),
      baseYaw: Number(odradekBase.rotation.y.toFixed(3))
    };
  }

  function setRiding(riding) {
    state.isRiding = !!riding;
    if (state.isRiding) state.isSitting = false;
    if (!state.isRiding) {
      root.quaternion.identity();
      root.rotation.order = 'YXZ';
      root.rotation.set(0, state.yaw, 0);
      leftArm.shoulder.rotation.y = 0;
      rightArm.shoulder.rotation.y = 0;
    }
  }

  function update(dt, input, cameraYaw, terrainSystem, landmarkSystem, waterSystem = null) {
    const safeDt = Math.min(dt, 0.05);

    if (state.isEating) {
      state.eatAge += safeDt;
      if (state.eatAge >= state.eatDuration) {
        state.isEating = false;
        state.eatAge = 0.0;
        heldWoodGroup.visible = state.heldItem === 'wood';
        heldGrassGroup.visible = state.heldItem === 'grass';
        heldRawMeatGroup.visible = state.heldItem === 'rawMeat';
        heldFoodGroup.visible = state.heldItem === 'cookedMeat';
      } else {
        const dxEat = state.eatTargetPos.x - state.pos.x;
        const dzEat = state.eatTargetPos.z - state.pos.z;
        if (dxEat * dxEat + dzEat * dzEat > 0.01) {
          const aimYaw = Math.atan2(dxEat, dzEat);
          let yawDiff = aimYaw - state.yaw;
          while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
          while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
          state.yaw += yawDiff * clamp(safeDt * 10.0, 0, 1);
        }
      }
    }

    // Camera-relative movement direction (+Z forward in local model)
    const moveLocked = state.isDead || state.isEating;
    let moveX = moveLocked ? 0 : (input.analogX || 0);
    let moveZ = moveLocked ? 0 : (input.analogY || 0);
    if (!moveLocked) {
      if (input.forward) moveZ -= 1;
      if (input.backward) moveZ += 1;
      if (input.left) moveX -= 1;
      if (input.right) moveX += 1;
    }

    const rawMag = Math.hypot(moveX, moveZ);
    const hasInput = !state.isDead && rawMag > 0.08;
    if (state.isSitting && (hasInput || input.jump || state.isEating || !state.grounded)) {
      state.isSitting = false;
    }
    state.sitBlend = mix(state.sitBlend, (!state.isDead && state.isSitting) ? 1.0 : 0.0, clamp(safeDt * 8.5, 0, 1));
    state.isSprinting = hasInput && (input.sprint || rawMag > 0.85 && (input.analogX || input.analogY));
    const speedScale = (input.analogX || input.analogY) ? clamp(rawMag, 0.25, 1.0) : 1.0;
    const maxSpeed = (state.isSprinting ? 7.4 : 3.45) * speedScale;

    state.prevYaw = state.yaw;
    if (hasInput) {
      const len = Math.hypot(moveX, moveZ);
      moveX /= len;
      moveZ /= len;

      const sinY = Math.sin(cameraYaw);
      const cosY = Math.cos(cameraYaw);
      const worldMoveX = moveX * cosY + moveZ * sinY;
      const worldMoveZ = -moveX * sinY + moveZ * cosY;

      _moveDir.set(worldMoveX, 0, worldMoveZ).normalize();
      const targetYaw = state.firstPersonMode ? (cameraYaw + Math.PI) : Math.atan2(_moveDir.x, _moveDir.z);

      let diff = targetYaw - state.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      state.yaw += diff * Math.min(1, safeDt * (state.firstPersonMode ? 14.0 : 9.5));

      const accel = state.grounded ? 16.0 : 5.5;
      state.vel.x = mix(state.vel.x, _moveDir.x * maxSpeed, clamp(safeDt * accel, 0, 1));
      state.vel.z = mix(state.vel.z, _moveDir.z * maxSpeed, clamp(safeDt * accel, 0, 1));
    } else {
      if (state.firstPersonMode && !state.isDead && !state.isEating && !state.isSitting) {
        const targetYaw = cameraYaw + Math.PI;
        let diff = targetYaw - state.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        state.yaw += diff * Math.min(1, safeDt * 14.0);
      }
      const decel = state.grounded ? 13.0 : 2.5;
      state.vel.x = mix(state.vel.x, 0, clamp(safeDt * decel, 0, 1));
      state.vel.z = mix(state.vel.z, 0, clamp(safeDt * decel, 0, 1));
    }

    // Track angular turn velocity for subtle, natural body banking into turns
    let yawDelta = state.yaw - state.prevYaw;
    while (yawDelta > Math.PI) yawDelta -= Math.PI * 2;
    while (yawDelta < -Math.PI) yawDelta += Math.PI * 2;
    const rawTurnRate = safeDt > 0.0001 ? clamp(yawDelta / safeDt, -3.2, 3.2) : 0;
    state.turnRate = mix(state.turnRate, rawTurnRate, clamp(safeDt * 6.5, 0, 1));

    if (!state.isDead && input.jump && state.grounded) {
      state.vel.y = 6.2;
      state.grounded = false;
      state.packBounceVel -= 0.85; // Heavy pack lags momentarily on takeoff
    }

    // Gravity
    state.vel.y -= 18.5 * safeDt;

    const nextX = state.pos.x + state.vel.x * safeDt;
    const nextZ = state.pos.z + state.vel.z * safeDt;
    const nextCave = sampleCaveState(nextX, state.pos.y, nextZ);
    if (nextCave.inCave || nextCave.inPortalZone) {
      _groundNorm.set(nextCave.normX, nextCave.normY, nextCave.normZ);
    } else {
      getTerrainNormal(nextX, nextZ, _groundNorm, 0.7);
    }

    // Steep cliff blocking & sliding (uses true cave floor normal when entering or walking inside caves!)
    if (_groundNorm.y < 0.48 && state.grounded) {
      const pushDot = state.vel.x * _groundNorm.x + state.vel.z * _groundNorm.z;
      if (pushDot < 0) {
        state.vel.x -= _groundNorm.x * pushDot * 1.15;
        state.vel.z -= _groundNorm.z * pushDot * 1.15;
      }
      state.pos.x += state.vel.x * safeDt;
      state.pos.z += state.vel.z * safeDt;
    } else {
      state.pos.x = nextX;
      state.pos.z = nextZ;
    }

    // Smooth 3D cave wall & closed end-chamber capsule pushback (prevents clipping walls or snapping onto mountain roof!)
    resolveCaveCollision(state.pos, state.vel, 0.40, 1.72, state.pos.y);

    // Boulder & village building collision resolution (supports both circles and precise oriented wall boxes)
    const resolveCols = (cols) => {
      const playerR = 0.38;
      for (const c of cols) {
        if (c.rideOnly) continue;
        if (c.doorRef && c.doorRef.openProgress > 0.65) continue;
        // Skip surface rocks/spires sitting far overhead on top of a mountain while exploring caves below!
        if (c.baseY !== undefined && (state.pos.y < c.baseY - 2.6 || state.pos.y > c.baseY + (c.h || 2.0) + 1.8)) continue;
        if (c.kind === 'box') {
          const dx = state.pos.x - c.x;
          const dz = state.pos.z - c.z;
          const lx = dx * c.cosY - dz * c.sinY;
          const lz = dx * c.sinY + dz * c.cosY;
          const cx = Math.max(-c.hx, Math.min(c.hx, lx));
          const cz = Math.max(-c.hz, Math.min(c.hz, lz));
          const dlx = lx - cx;
          const dlz = lz - cz;
          const dist = Math.hypot(dlx, dlz);
          let plx = 0;
          let plz = 0;
          if (dist > 0.0001 && dist < playerR) {
            const push = (playerR - dist) / dist;
            plx = dlx * push;
            plz = dlz * push;
          } else if (dist <= 0.0001) {
            const ox = c.hx - Math.abs(lx);
            const oz = c.hz - Math.abs(lz);
            if (ox < oz) plx = (lx >= 0 ? 1 : -1) * (ox + playerR);
            else plz = (lz >= 0 ? 1 : -1) * (oz + playerR);
          }
          if (plx !== 0 || plz !== 0) {
            state.pos.x += plx * c.cosY + plz * c.sinY;
            state.pos.z += -plx * c.sinY + plz * c.cosY;
          }
          continue;
        }
        const dx = state.pos.x - c.x;
        const dz = state.pos.z - c.z;
        const d = Math.hypot(dx, dz);
        const minR = c.r + 0.45;
        if (d > 0.001 && d < minR) {
          const push = (minR - d) / d;
          state.pos.x += dx * push;
          state.pos.z += dz * push;
        }
      }
    };
    if (terrainSystem) resolveCols(terrainSystem.getCollidersNear(state.pos.x, state.pos.z, 3.5));
    if (landmarkSystem) resolveCols(landmarkSystem.getCollidersNear(state.pos.x, state.pos.z, 6.5));

    state.pos.y += state.vel.y * safeDt;
    sampleWorld(state.pos.x, state.pos.z, _tmpSample);
    const caveInfo = sampleCaveState(state.pos.x, state.pos.y, state.pos.z);
    let groundY = caveInfo.inCave ? caveInfo.floorY : _tmpSample.height;
    if (landmarkSystem && landmarkSystem.getFloorHeightAt) {
      const bFloor = landmarkSystem.getFloorHeightAt(state.pos.x, state.pos.z, state.pos.y);
      if (bFloor !== null) groundY = Math.max(groundY, bFloor);
    }
    // Buoyant wading floor in deep glacial lakes so the porter floats/wades smoothly at chest depth instead of sinking 30m!
    const lakeSubmerge = _tmpSample.lakeDepth || 0;
    if (lakeSubmerge > 1.12) {
      groundY = Math.max(groundY, _tmpSample.lakeWaterY - 1.12);
    }

    // Cave ceiling head-clearance clamp when jumping inside low grottos or near cave haunches
    if (caveInfo.inCave && caveInfo.ceilingY < 1e5 && state.pos.y + 1.78 > caveInfo.ceilingY) {
      state.pos.y = Math.max(groundY, caveInfo.ceilingY - 1.78);
      if (state.vel.y > 0.0) state.vel.y = -0.35;
    }

    state.wasGrounded = state.grounded;
    // Allow slope/bump step-down snapping when previously grounded and not jumping upward
    // so walking down slopes or over moss hummocks doesn't flicker into the airborne/drop state
    const snapMargin = (state.wasGrounded && state.vel.y <= 0.0)
      ? (0.22 + Math.min(0.16, state.speed * 0.025))
      : 0.03;
    if (state.pos.y <= groundY + snapMargin) {
      if (!state.wasGrounded && state.vel.y < -2.2) {
        // Trigger weighted landing crouch & heavy backpack settle impulse!
        const impact = clamp(-state.vel.y / 9.5, 0.15, 1.0);
        state.landSquashVel -= impact * 2.8;
        state.packBounceVel -= impact * 1.6;
        if (onFootstep) onFootstep(state.surfaceType, true);
      }
      state.pos.y = groundY;
      state.vel.y = 0;
      state.grounded = true;
      state.airTime = 0;
    } else {
      state.grounded = false;
      state.airTime += safeDt;
    }

    // Smooth upper-body vertical reference (acts as chassis height while legs act as suspension)
    const bodyDiff = state.pos.y - state.smoothBodyY;
    const absBodyDiff = Math.abs(bodyDiff);
    const bodyFollowRate = state.grounded
      ? mix(4.0, 12.0, clamp((absBodyDiff - 0.10) / 0.30, 0, 1))
      : 16.0;
    state.smoothBodyY = mix(state.smoothBodyY, state.pos.y, 1.0 - Math.exp(-bodyFollowRate * safeDt));
    const suspOffset = clamp(state.smoothBodyY - state.pos.y, -0.22, 0.09);
    state.smoothBodyY = state.pos.y + suspOffset;

    // Classify ground surface & actual water contact (dry riverbeds & gravel bars stay dry until feet touch water!)
    let isWading = false;
    if (waterSystem && waterSystem.getWaterSurfaceYAt) {
      const wSurfY = waterSystem.getWaterSurfaceYAt(state.pos.x, state.pos.z, state.pos.y);
      isWading = wSurfY > state.pos.y + 0.04;
    } else {
      isWading = (caveInfo.inCave ? (caveInfo.waterY > state.pos.y + 0.04) : false) || (lakeSubmerge > 0.16 && _tmpSample.lakeWaterY > state.pos.y + 0.04);
    }
    if (isWading) state.surfaceType = 'water';
    else if (caveInfo.inCave || _tmpSample.scree > 0.45 || _tmpSample.path > 0.35) state.surfaceType = 'gravel';
    else state.surfaceType = 'moss';

    state.speed = Math.hypot(state.vel.x, state.vel.z);
    state.isMoving = state.speed > 0.22;

    // Smooth locomotion blend weights (eliminates abrupt animation snapping!)
    const targetMoveBlend = state.grounded ? clamp(state.speed / 2.8, 0, 1) : 0;
    const targetSprintBlend = state.grounded && state.isSprinting ? clamp((state.speed - 3.0) / 3.8, 0, 1) : 0;
    state.gaitBlend = mix(state.gaitBlend, targetMoveBlend, clamp(safeDt * 9.5, 0, 1));
    state.sprintBlend = mix(state.sprintBlend, targetSprintBlend, clamp(safeDt * 7.0, 0, 1));
    state.wadeBlend = mix(state.wadeBlend, isWading ? 1.0 : 0.0, clamp(safeDt * 5.0, 0, 1));

    // Measure forward terrain slope along facing vector for uphill lean / downhill bracing
    const fwdX = Math.sin(state.yaw);
    const fwdZ = Math.cos(state.yaw);
    const slopeAhead = clamp(-(_groundNorm.x * fwdX + _groundNorm.z * fwdZ), -0.55, 0.55);
    state.slopeLean = mix(state.slopeLean, slopeAhead, clamp(safeDt * 6.0, 0, 1));

    // Secondary spring-damper integration (landing squash + heavy backpack bounce)
    state.landSquashVel += (-state.landSquash * 58.0 - state.landSquashVel * 11.5) * safeDt;
    state.landSquash = clamp(state.landSquash + state.landSquashVel * safeDt, -0.22, 0.06);

    state.packBounceVel += (-state.packBounceY * 68.0 - state.packBounceVel * 9.5) * safeDt;
    state.packBounceY = clamp(state.packBounceY + state.packBounceVel * safeDt, -0.055, 0.045);

    const t = ATMO_UNIFORMS.uTime.value;
    state.plasmaRecoilAge += safeDt;
    const plasmaPulse = Math.max(0, 1.0 - state.plasmaRecoilAge / 0.32);

    // Wet suit sheen & slight fabric darkening when soaked (returns to dry look only after shelter fire!)
    const wWet = clamp(state.wetness, 0, 1);
    suitBlueMat.roughness = mix(0.74, 0.22, wWet);
    suitDarkMat.roughness = mix(0.78, 0.24, wWet);
    hoodMat.roughness = mix(0.74, 0.22, wWet);
    tanGearMat.roughness = mix(0.84, 0.32, wWet);
    const wetTint = 1.0 - wWet * 0.24;
    suitBlueMat.color.setRGB(wetTint, wetTint, wetTint);
    suitDarkMat.color.setRGB(wetTint, wetTint, wetTint);
    hoodMat.color.setRGB(wetTint, wetTint, wetTint);
    tanGearMat.color.setRGB(wetTint, wetTint, wetTint);

    // 4. (Mechanical arm solver runs after root/torso pose below so transforms are frame-exact)

    // 5. Full-Body Physically Grounded Procedural Animation (2-Bone Analytical Leg IK)
    const sp = state.sprintBlend;
    const wd = state.wadeBlend;
    const halfStride = mix(0.54, 0.76, sp) * mix(1.0, 0.84, wd);
    const stanceFrac = mix(0.54, 0.42, sp);

    if (state.gaitBlend > 0.02 && state.grounded) {
      // Long, weighty porter stride matched to ground speed
      const cycleRate = (state.speed * stanceFrac) / Math.max(0.2, 2.0 * halfStride * 1.25);
      const freq = clamp(cycleRate * Math.PI * 2.0, 2.8, 12.5) * mix(1.0, 0.88, wd);
      state.gaitPhase += safeDt * freq;

      const stepHalf = Math.floor(state.gaitPhase / Math.PI);
      if (stepHalf !== state.lastStepHalf) {
        state.lastStepHalf = stepHalf;
        // Subtle heavy backpack downward jolt on every footfall!
        state.packBounceVel -= mix(0.22, 0.52, state.sprintBlend);
        if (onFootstep) onFootstep(state.surfaceType, state.isSprinting);
      }
    }

    const g = state.gaitBlend;
    const ph = state.gaitPhase;

    // Idle relaxed asymmetric stance (realistic breathing + slow natural weight shift & head vista scanning!)
    const breathe = Math.sin(t * 1.65);
    const weightShift = Math.sin(t * 0.55) * 0.018;
    const idleLookYaw = Math.sin(t * 0.38) * 0.22 + Math.sin(t * 0.83) * 0.08;
    const idleLookPitch = Math.sin(t * 0.52 + 1.1) * 0.05 - 0.02;

    // Delay drop/fall pose slightly unless jumping upward so brief terrain micro-drops never flicker
    const airAnimTime = state.vel.y > 0.5 ? state.airTime : Math.max(0, state.airTime - 0.14);
    const airBlend = state.grounded ? 0.0 : clamp(airAnimTime * 6.5, 0, 1);

    // Pelvis motion: double-frequency vertical arc (lowest at double-support, highest at mid-stance), sway, yaw & banking
    const strideBounce = -Math.cos(ph * 2.0) * mix(0.022, 0.048, sp) - mix(0.025, 0.045, sp);
    const walkHipSwayX = Math.cos(ph) * mix(0.014, 0.022, sp);
    const walkHipDropZ = Math.sin(ph) * mix(0.036, 0.054, sp);
    const walkHipYawY = Math.cos(ph) * mix(0.085, 0.13, sp);
    const turnBank = state.turnRate * g * mix(0.012, 0.024, sp);

    const sb = state.sitBlend;
    const targetPelvisY = mix(
      mix(0.92, 0.90, g) + suspOffset + mix(breathe * 0.006, strideBounce, g) + state.landSquash * 0.65 - airBlend * 0.04,
      0.24 + breathe * 0.004,
      sb
    );
    const targetPelvisX = mix(mix(weightShift, walkHipSwayX, g), 0.0, sb);
    const targetPelvisZ = mix(0, -0.08, sb);

    pelvisGroup.position.set(targetPelvisX, targetPelvisY, targetPelvisZ);
    pelvisGroup.rotation.y = mix(mix(weightShift * 1.4, walkHipYawY, g), 0.0, sb);
    pelvisGroup.rotation.z = mix(mix(-weightShift * 1.2, walkHipDropZ, g) - turnBank, 0.0, sb);
    pelvisGroup.rotation.x = mix(
      mix(0.03, mix(0.07, 0.14, sp), g) + Math.max(0, state.slopeLean) * 0.20 - state.landSquash * 0.55,
      -0.14,
      sb
    );

    // Upper Torso: natural counter-rotation against pelvis + heavy-pack forward climb lean + subtle storm gale bracing
    const galeFactor = smoothstep(1.05, 1.75, ATMO_UNIFORMS.uWindStrength.value);
    const galeBuffet = galeFactor * Math.sin(t * 6.5 + Math.sin(t * 2.1) * 1.4) * 0.012;
    const torsoCounterYaw = -walkHipYawY * 1.42;
    const torsoForwardLean = mix(
      mix(0.05 + breathe * 0.014, mix(0.11, 0.26, sp), g) +
        state.slopeLean * 0.34 -
        state.landSquash * 0.85 +
        airBlend * 0.16 +
        galeFactor * 0.065,
      0.24 + breathe * 0.016,
      sb
    );

    upperTorsoGroup.rotation.y = mix(idleLookYaw * 0.22, torsoCounterYaw, g) * (1.0 - sb * 0.65);
    upperTorsoGroup.rotation.x = torsoForwardLean;
    upperTorsoGroup.rotation.z = mix(weightShift * 1.1, -walkHipDropZ * 0.72, g) * (1.0 - sb) - turnBank * 0.55 + galeBuffet;
    upperTorsoGroup.position.y = 0.09 + breathe * 0.005 * (1.0 - g * 0.5);

    // Head stabilization: keeps eyes naturally level on the horizon & tracks turns/scans!
    const eating = !state.isDead && state.isEating;
    const eatWave = eating ? (0.5 - 0.5 * Math.cos(state.eatAge * Math.PI * 3.0)) : 0.0;
    const chewBob = eating ? Math.sin(state.eatAge * 19.0) * 0.035 * eatWave : 0.0;
    const scanHeadYaw = state.scanActive ? Math.sin(state.scanAge * 2.6) * 0.28 : 0;
    const targetHeadYaw = eating
      ? Math.sin(state.eatAge * 2.2) * 0.06
      : (mix(idleLookYaw * 0.78, -torsoCounterYaw * 0.65 + clamp(state.turnRate * 0.12, -0.28, 0.28), g) + scanHeadYaw);
    const targetHeadPitch = eating
      ? (0.26 - eatWave * 0.08 + chewBob)
      : (mix(idleLookPitch, -torsoForwardLean * 0.62 - state.slopeLean * 0.15, g) - (state.scanActive ? 0.08 : 0));
    headGroup.rotation.y = mix(headGroup.rotation.y, targetHeadYaw, clamp(safeDt * 8.0, 0, 1));
    headGroup.rotation.x = mix(headGroup.rotation.x, targetHeadPitch, clamp(safeDt * 10.0, 0, 1));
    headGroup.rotation.z = -upperTorsoGroup.rotation.z * 0.65;

    // Secondary heavy backpack inertia bounce & lateral sway
    const targetPackSway = -walkHipDropZ * 0.85 - turnBank * 0.7;
    state.packSwayZ = mix(state.packSwayZ, targetPackSway, clamp(safeDt * 7.5, 0, 1));
    packGroup.position.y = 0.21 + state.packBounceY;
    packGroup.rotation.z = state.packSwayZ;
    packGroup.rotation.x = -state.packBounceY * 1.4;

    // Foot trajectory in root space + 2-bone analytical IK (zero ground slip & automatic leg suspension!)
    const stepHeight = mix(0.14, 0.28, sp) + wd * 0.12;
    function evalFootTarget(phaseRad, side) {
      const u = (((phaseRad / (Math.PI * 2.0)) % 1.0) + 1.0) % 1.0;
      let fz = 0;
      let fy = 0;
      let inStance = true;
      let stanceT = 0;
      let swingT = 0;

      if (u < stanceFrac) {
        stanceT = u / stanceFrac;
        fz = mix(halfStride, -halfStride, stanceT);
        fy = 0;
        inStance = true;
      } else {
        swingT = (u - stanceFrac) / (1.0 - stanceFrac);
        fz = mix(-halfStride, halfStride, 0.5 - 0.5 * Math.cos(Math.PI * swingT));
        fy = Math.sin(Math.PI * swingT) * stepHeight;
        inStance = false;
      }

      const idleZ = side * 0.04;
      const targetZ = mix(idleZ, fz, g);
      const targetLift = fy * g;

      let groundRelY = 0;
      if (state.grounded && !caveInfo.inCave) {
        const rightX = Math.cos(state.yaw);
        const rightZ = -Math.sin(state.yaw);
        const sampleY = getTerrainHeight(
          state.pos.x + rightX * (side * 0.105) + fwdX * targetZ,
          state.pos.z + rightZ * (side * 0.105) + fwdZ * targetZ
        );
        groundRelY = clamp(sampleY - state.pos.y, -0.14, 0.18);
      }

      return {
        x: side * 0.105,
        y: groundRelY + targetLift + 0.10, // +0.10 = ankle height above boot sole bottom
        z: targetZ,
        inStance,
        stanceT,
        swingT
      };
    }

    const lFoot = evalFootTarget(ph, 1);
    const rFoot = evalFootTarget(ph + Math.PI, -1);

    _pelvisQuat.setFromEuler(pelvisGroup.rotation);
    _invPelvisQuat.copy(_pelvisQuat).invert();
    const L1 = 0.42;
    const L2 = 0.39;

    function solveLegIK(side, foot) {
      // Exact hip socket position in root space
      _hipWorld.set(side * 0.104, -0.03, 0).applyQuaternion(_pelvisQuat).add(pelvisGroup.position);
      // Vector from hip to ankle target, transformed into pelvis local space so pelvis roll/pitch/yaw never pull the foot!
      _footTarget.set(foot.x, foot.y, foot.z).sub(_hipWorld).applyQuaternion(_invPelvisQuat);

      const dx = _footTarget.x;
      const dy = _footTarget.y;
      const dz = _footTarget.z;

      const r = Math.hypot(dx, Math.max(0.15, -dy));
      const d = clamp(Math.hypot(r, dz), 0.18, L1 + L2 - 0.004);

      const cosKnee = clamp((L1 * L1 + L2 * L2 - d * d) / (2.0 * L1 * L2), -1, 1);
      const kneeX = Math.PI - Math.acos(cosKnee);

      const cosAlpha = clamp((L1 * L1 + d * d - L2 * L2) / (2.0 * L1 * d), -1, 1);
      const alpha = Math.acos(cosAlpha);
      const targetPitch = Math.atan2(dz, r);
      const hipX = -(targetPitch + alpha);
      const hipZ = clamp(Math.atan2(dx, Math.max(0.45, Math.hypot(-dy, dz))), -0.22, 0.22);

      // Keep boot sole flat on terrain during stance, with natural heel-strike & toe-off roll
      const flatAnkleX = -(hipX + kneeX + pelvisGroup.rotation.x * 0.85);
      let anklePitchOffset = 0;
      if (g > 0.05) {
        if (foot.inStance) {
          const heelStrike = Math.max(0, 1.0 - foot.stanceT * 4.0) * -0.16;
          const toeOff = Math.max(0, (foot.stanceT - 0.72) / 0.28) * 0.28;
          anklePitchOffset = (heelStrike + toeOff) * g;
        } else {
          anklePitchOffset = (0.18 * (1.0 - foot.swingT) - 0.20 * Math.sin(Math.PI * foot.swingT)) * g;
        }
      }
      const ankleX = flatAnkleX + anklePitchOffset;
      const ankleZ = -(hipZ + pelvisGroup.rotation.z);

      return { hipX, hipZ, kneeX, ankleX, ankleZ };
    }

    const lIK = solveLegIK(1, lFoot);
    const rIK = solveLegIK(-1, rFoot);

    const lHipAir = -0.52;
    const rHipAir = 0.26;
    const lKneeAir = 0.78;
    const rKneeAir = 0.36;
    const lAnkleAir = 0.28;
    const rAnkleAir = 0.35;

    leftLeg.hip.rotation.x = mix(mix(lIK.hipX, lHipAir, airBlend), -1.68, sb);
    rightLeg.hip.rotation.x = mix(mix(rIK.hipX, rHipAir, airBlend), -1.68, sb);
    leftLeg.hip.rotation.z = mix(mix(lIK.hipZ, 0.04, airBlend), 0.12, sb);
    rightLeg.hip.rotation.z = mix(mix(rIK.hipZ, -0.04, airBlend), -0.12, sb);
    leftLeg.hip.rotation.y = mix(-pelvisGroup.rotation.y * 0.9, 0.32, sb);
    rightLeg.hip.rotation.y = mix(-pelvisGroup.rotation.y * 0.9, -0.32, sb);

    leftLeg.knee.rotation.x = mix(mix(lIK.kneeX, lKneeAir, airBlend), 0.72, sb);
    rightLeg.knee.rotation.x = mix(mix(rIK.kneeX, rKneeAir, airBlend), 0.72, sb);

    leftLeg.ankle.rotation.x = mix(mix(lIK.ankleX, lAnkleAir, airBlend), 0.88, sb);
    rightLeg.ankle.rotation.x = mix(mix(rIK.ankleX, rAnkleAir, airBlend), 0.88, sb);
    leftLeg.ankle.rotation.z = mix(mix(lIK.ankleZ, 0, airBlend), -0.10, sb);
    rightLeg.ankle.rotation.z = mix(mix(rIK.ankleZ, 0, airBlend), 0.10, sb);

    // Arms: opposite-phase weighted swing + elbow inertia + subtle strap-stabilizing posture on sprints/climbs!
    const armSwingAmp = mix(0.38, 0.74, sp);
    const climbStrapGrip = clamp(state.slopeLean * 0.8 + sp * 0.22, 0, 0.45);
    const sArm = Math.cos(ph);

    const lArmIdleX = 0.06 + breathe * 0.015;
    const rArmIdleX = -0.05 + breathe * 0.015;
    const lArmWalkX = sArm * armSwingAmp - climbStrapGrip * 0.35;
    const rArmWalkX = -sArm * armSwingAmp - climbStrapGrip * 0.35;
    const lArmAirX = -0.45;
    const rArmAirX = -0.30;

    const lElbowWalkX = -mix(0.30, 0.92, sp) - Math.max(0, -sArm) * 0.35 - climbStrapGrip * 0.45;
    const rElbowWalkX = -mix(0.30, 0.92, sp) - Math.max(0, sArm) * 0.35 - climbStrapGrip * 0.45;

    const armLerp = clamp(safeDt * 14.0, 0, 1);
    const holdingItem = state.heldItem !== 'none';
    const rCarryShoulderX = -0.52 + breathe * 0.015 + g * Math.sin(ph) * 0.06;
    const rCarryElbowX = -0.82 - g * 0.08;
    const rCarryShoulderZ = -0.18;

    if (eating) {
      const eatArmLerp = clamp(safeDt * 16.0, 0, 1);
      leftArm.shoulder.rotation.x = mix(leftArm.shoulder.rotation.x, -0.34 + eatWave * 0.08, eatArmLerp);
      leftArm.shoulder.rotation.z = mix(leftArm.shoulder.rotation.z, 0.16, eatArmLerp);
      leftArm.shoulder.rotation.y = mix(leftArm.shoulder.rotation.y, -0.18, eatArmLerp);
      leftArm.elbow.rotation.x = mix(leftArm.elbow.rotation.x, -0.68, eatArmLerp);
      leftArm.wrist.rotation.x = mix(leftArm.wrist.rotation.x, 0.12, eatArmLerp);

      rightArm.shoulder.rotation.x = mix(rightArm.shoulder.rotation.x, -0.88 - eatWave * 0.64, eatArmLerp);
      rightArm.shoulder.rotation.z = mix(rightArm.shoulder.rotation.z, -0.04 + eatWave * 0.25, eatArmLerp);
      rightArm.shoulder.rotation.y = mix(rightArm.shoulder.rotation.y, 0.24 + eatWave * 0.18, eatArmLerp);
      rightArm.elbow.rotation.x = mix(rightArm.elbow.rotation.x, -1.08 - eatWave * 0.62, eatArmLerp);
      rightArm.wrist.rotation.x = mix(rightArm.wrist.rotation.x, 0.26 - eatWave * 0.34, eatArmLerp);
    } else {
      const sitArmWave = Math.sin(t * 2.1) * 0.035 * sb;
      leftArm.shoulder.rotation.x = mix(leftArm.shoulder.rotation.x, mix(mix(mix(lArmIdleX, lArmWalkX, g), lArmAirX, airBlend), -0.46 + sitArmWave, sb), armLerp);
      rightArm.shoulder.rotation.x = mix(
        rightArm.shoulder.rotation.x,
        holdingItem ? rCarryShoulderX : mix(mix(mix(rArmIdleX, rArmWalkX, g), rArmAirX, airBlend), -0.46 - sitArmWave, sb),
        armLerp
      );

      leftArm.shoulder.rotation.z = mix(mix(0.11 + breathe * 0.012, 0.14 + sp * 0.08 + wd * 0.10, g) + airBlend * 0.32, 0.12, sb);
      rightArm.shoulder.rotation.z = mix(
        rightArm.shoulder.rotation.z,
        holdingItem ? rCarryShoulderZ : mix(mix(-0.11 - breathe * 0.012, -0.14 - sp * 0.08 - wd * 0.10, g) - airBlend * 0.32, -0.12, sb),
        armLerp
      );

      leftArm.elbow.rotation.x = mix(leftArm.elbow.rotation.x, mix(mix(mix(-0.26, lElbowWalkX, g), -0.65, airBlend), -0.88, sb), armLerp);
      rightArm.elbow.rotation.x = mix(
        rightArm.elbow.rotation.x,
        holdingItem ? rCarryElbowX : mix(mix(mix(-0.22, rElbowWalkX, g), -0.55, airBlend), -0.88, sb),
        armLerp
      );

      leftArm.wrist.rotation.x = mix(mix(-0.08, -0.16 - sp * 0.14, g), -0.12, sb);
      rightArm.wrist.rotation.x = holdingItem ? 0.18 : mix(mix(-0.08, -0.16 - sp * 0.14, g), -0.12, sb);
      leftArm.shoulder.rotation.y = mix(leftArm.shoulder.rotation.y, mix(0, -0.22, sb), armLerp);
      rightArm.shoulder.rotation.y = mix(rightArm.shoulder.rotation.y, holdingItem ? -0.14 : mix(0, 0.22, sb), armLerp);
    }

    // Cold shivering micro-tremor when freezing / cold & wet
    if (!state.isDead && state.shiverFactor > 0.02) {
      const shiv = state.shiverFactor * 0.028;
      upperTorsoGroup.rotation.z += Math.sin(t * 28.0) * shiv;
      headGroup.rotation.y += Math.sin(t * 34.0 + 0.7) * shiv * 0.9;
      leftArm.elbow.rotation.x -= state.shiverFactor * (0.28 + Math.sin(t * 24.0) * 0.04);
      if (!holdingItem) {
        rightArm.elbow.rotation.x -= state.shiverFactor * (0.28 + Math.cos(t * 24.0) * 0.04);
      }
    }

    // Automatic night, subterranean cave & indoor building chest-lamp activation!
    const lampNeed = state.isDead
      ? 0.0
      : Math.max(
        smoothstep(0.35, 0.85, ATMO_UNIFORMS.uNightFactor.value),
        caveInfo.darkness || 0,
        ATMO_UNIFORMS.uInsideBuilding.value * 0.85,
        ATMO_UNIFORMS.uIndoorDarkness.value
      );
    chestLamp.intensity = lampNeed * 14.0;

    if (state.isDead) {
      state.deathTime += safeDt;
      const buckleT = smoothstep(0.0, 0.35, state.deathTime);
      const fallT = smoothstep(0.18, 1.05, state.deathTime);
      const side = state.deathFallSide;

      // Buckle knees & slump forward/sideways onto the ground cleanly
      pelvisGroup.position.set(0, mix(0.92, 0.74, buckleT), 0);
      pelvisGroup.rotation.set(mix(0.05, 0.28, buckleT), 0, side * fallT * 0.12);
      upperTorsoGroup.rotation.set(mix(0.08, 0.38, fallT), side * fallT * 0.18, side * fallT * 0.15);
      headGroup.rotation.set(mix(0, 0.30, fallT), -side * 0.45 * fallT, side * 0.24 * fallT);

      leftLeg.hip.rotation.set(-0.35 * buckleT, 0, 0.08 * fallT);
      rightLeg.hip.rotation.set(-0.22 * buckleT, 0, -0.10 * fallT);
      leftLeg.knee.rotation.x = 0.65 * buckleT;
      rightLeg.knee.rotation.x = 0.45 * buckleT;
      leftLeg.ankle.rotation.x = 0.25 * buckleT;
      rightLeg.ankle.rotation.x = 0.30 * buckleT;

      // Arms flop forward/outward onto the ground
      leftArm.shoulder.rotation.set(-1.15 * fallT, 0.15 * fallT, 0.48 * fallT);
      rightArm.shoulder.rotation.set(-1.05 * fallT, -0.15 * fallT, -0.52 * fallT);
      leftArm.elbow.rotation.x = -0.45 * fallT;
      rightArm.elbow.rotation.x = -0.52 * fallT;

      // Align fallen body angle with terrain slope ahead so the Porter lies cleanly ON TOP of slopes
      const headGroundY = caveInfo.inCave
        ? state.pos.y
        : getTerrainHeight(state.pos.x + Math.sin(state.yaw) * 1.15, state.pos.z + Math.cos(state.yaw) * 1.15);
      const slopeFallPitch = clamp(Math.atan2(state.pos.y - headGroundY, 1.15), -0.55, 0.55);
      const liftY = fallT * (0.20 + Math.max(0, headGroundY - state.pos.y) * 0.25);
      root.position.set(state.pos.x, state.pos.y + liftY, state.pos.z);
      root.rotation.order = 'YXZ';
      root.rotation.set(fallT * (1.42 + slopeFallPitch), state.yaw, side * fallT * 0.24);
    } else {
      root.position.copy(state.pos);
      root.rotation.order = 'YXZ';
      root.rotation.set(0, state.yaw, 0);
    }

    // 4. Articulated Mechanical Arm (Pitch rotates the arm, Yaw rotates the end toward crosshair!)
    if (state.isDead) {
      odradekBase.rotation.y = mix(odradekBase.rotation.y, 0.15, clamp(safeDt * 4, 0, 1));
      odradekLowerArm.rotation.z = mix(odradekLowerArm.rotation.z, -0.58, clamp(safeDt * 4, 0, 1));
      odradekLowerArm.rotation.x = mix(odradekLowerArm.rotation.x, -0.42, clamp(safeDt * 4, 0, 1));
      odradekUpperArm.rotation.z = mix(odradekUpperArm.rotation.z, 0.45, clamp(safeDt * 4, 0, 1));
      odradekUpperArm.rotation.x = mix(odradekUpperArm.rotation.x, -0.25, clamp(safeDt * 4, 0, 1));
      odradekEndLevel.rotation.set(0, 0, 0);
      odradekEndYaw.rotation.y = mix(odradekEndYaw.rotation.y, 0, clamp(safeDt * 4, 0, 1));
      odradekEndPitch.rotation.x = mix(odradekEndPitch.rotation.x, 0, clamp(safeDt * 4, 0, 1));
      for (let i = 0; i < petals.length; i++) {
        petals[i].rotation.x = mix(petals[i].rotation.x, 0.35, clamp(safeDt * 5, 0, 1));
      }
      cyanLedMat.color.setRGB(0.06, 0.22, 0.28);
    } else if (state.laserPrintActive || (state.armAimActive && !state.scanActive)) {
      const tgt = state.laserPrintActive ? state.laserTarget : state.armAimTarget;
      upperTorsoGroup.updateMatrixWorld(true);
      _invTorsoMat.copy(upperTorsoGroup.matrixWorld).invert();
      _laserLocal.copy(tgt).applyMatrix4(_invTorsoMat).sub(odradekBase.position);
      const horizD = Math.hypot(_laserLocal.x, _laserLocal.z);
      const armAimPitch = clamp(Math.atan2(-(_laserLocal.y - 0.36), Math.max(0.20, horizD)), -0.85, 1.05);

      // Pitch rotates the arm (lower & upper booms stay over shoulder, zero head clipping)
      const recoilKick = plasmaPulse * 0.16;
      const lowerPitchTgt = clamp(0.24 + armAimPitch * 0.45 - recoilKick, -0.28, 0.88);
      const upperPitchTgt = clamp(-0.24 + armAimPitch * 0.55 - recoilKick * 0.7, -0.82, 0.65);
      odradekBase.rotation.y = mix(odradekBase.rotation.y, 0.0, clamp(safeDt * 12, 0, 1));
      odradekLowerArm.rotation.z = mix(odradekLowerArm.rotation.z, -0.14, clamp(safeDt * 12, 0, 1));
      odradekLowerArm.rotation.x = mix(odradekLowerArm.rotation.x, lowerPitchTgt, clamp(safeDt * 16, 0, 1));
      odradekUpperArm.rotation.z = mix(odradekUpperArm.rotation.z, 0.14, clamp(safeDt * 12, 0, 1));
      odradekUpperArm.rotation.x = mix(odradekUpperArm.rotation.x, upperPitchTgt, clamp(safeDt * 16, 0, 1));

      // Keep end turret level with torso, then Yaw rotates the end directly toward crosshair target!
      odradekEndLevel.rotation.x = -(odradekLowerArm.rotation.x + odradekUpperArm.rotation.x);
      odradekEndLevel.rotation.z = -(odradekLowerArm.rotation.z + odradekUpperArm.rotation.z);
      odradekEndLevel.updateMatrixWorld(true);
      _invTorsoMat.copy(odradekEndLevel.matrixWorld).invert();
      _laserLocal.copy(tgt).applyMatrix4(_invTorsoMat);

      const endYawTgt = Math.atan2(_laserLocal.x, _laserLocal.z);
      const endHoriz = Math.hypot(_laserLocal.x, _laserLocal.z);
      const endPitchTgt = clamp(Math.atan2(-_laserLocal.y, Math.max(0.05, endHoriz)), -1.15, 1.15);

      let yawDiff = endYawTgt - odradekEndYaw.rotation.y;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      odradekEndYaw.rotation.y += yawDiff * clamp(safeDt * 22, 0, 1);
      odradekEndPitch.rotation.x = mix(odradekEndPitch.rotation.x, endPitchTgt, clamp(safeDt * 22, 0, 1));
      odradekHead.rotation.x = 0;
      odradekHead.rotation.z += safeDt * (state.laserPrintActive ? 18.0 : 3.5 + plasmaPulse * 24.0);
      for (let i = 0; i < petals.length; i++) {
        petals[i].rotation.x = mix(petals[i].rotation.x, state.laserPrintActive ? -0.58 : -0.30 - plasmaPulse * 0.35, clamp(safeDt * 14, 0, 1));
      }
      cyanLedMat.color.setRGB(
        mix(0.22, 1.85, plasmaPulse),
        mix(1.35, 1.65, plasmaPulse),
        mix(1.75, 2.40, plasmaPulse)
      );
    } else if (state.scanActive) {
      cyanLedMat.color.setRGB(0.22, 1.35, 1.75);
      state.scanAge += safeDt;
      const p = state.scanAge / state.scanDuration;
      ATMO_UNIFORMS.uScanRadius.value = p * 125.0;
      ATMO_UNIFORMS.uScanStrength.value = Math.sin(clamp(p, 0, 1) * Math.PI);
      odradekBase.rotation.y = mix(odradekBase.rotation.y, 0, clamp(safeDt * 8, 0, 1));
      odradekLowerArm.rotation.z = mix(odradekLowerArm.rotation.z, -0.14, clamp(safeDt * 10, 0, 1));
      odradekLowerArm.rotation.x = mix(odradekLowerArm.rotation.x, 0.28, clamp(safeDt * 10, 0, 1));
      odradekUpperArm.rotation.z = mix(odradekUpperArm.rotation.z, 0.08, clamp(safeDt * 10, 0, 1));
      odradekUpperArm.rotation.x = mix(odradekUpperArm.rotation.x, 0, clamp(safeDt * 8, 0, 1));
      odradekEndLevel.rotation.set(0, 0, 0);
      odradekEndYaw.rotation.y = mix(odradekEndYaw.rotation.y, 0, clamp(safeDt * 8, 0, 1));
      odradekEndPitch.rotation.x = mix(odradekEndPitch.rotation.x, 0, clamp(safeDt * 8, 0, 1));
      odradekHead.rotation.x = mix(odradekHead.rotation.x, 0, clamp(safeDt * 8, 0, 1));
      odradekHead.rotation.z += safeDt * 15.0;
      for (let i = 0; i < petals.length; i++) {
        petals[i].rotation.x = mix(petals[i].rotation.x, -0.35, clamp(safeDt * 12, 0, 1));
      }
      if (p >= 1.0) {
        state.scanActive = false;
        ATMO_UNIFORMS.uScanStrength.value = 0.0;
        ATMO_UNIFORMS.uScanRadius.value = -10.0;
      }
    } else {
      cyanLedMat.color.setRGB(0.22, 1.35, 1.75);
      const idleWave = Math.sin(t * 1.4) * 0.04;
      odradekBase.rotation.y = mix(odradekBase.rotation.y, 0, clamp(safeDt * 5, 0, 1));
      odradekLowerArm.rotation.z = mix(odradekLowerArm.rotation.z, -0.32 + idleWave, clamp(safeDt * 5, 0, 1));
      odradekLowerArm.rotation.x = mix(odradekLowerArm.rotation.x, -0.08 + state.sprintBlend * 0.16, clamp(safeDt * 5, 0, 1));
      odradekUpperArm.rotation.z = mix(odradekUpperArm.rotation.z, 0.24 - idleWave * 0.8, clamp(safeDt * 5, 0, 1));
      odradekUpperArm.rotation.x = mix(odradekUpperArm.rotation.x, 0, clamp(safeDt * 5, 0, 1));
      odradekEndLevel.rotation.set(0, 0, 0);
      odradekEndYaw.rotation.y = mix(odradekEndYaw.rotation.y, 0, clamp(safeDt * 5, 0, 1));
      odradekEndPitch.rotation.x = mix(odradekEndPitch.rotation.x, 0, clamp(safeDt * 5, 0, 1));
      odradekHead.rotation.x = mix(odradekHead.rotation.x, 0, clamp(safeDt * 6, 0, 1));
      odradekHead.rotation.z += safeDt * (state.isMoving ? 2.1 : 0.48);
      for (let i = 0; i < petals.length; i++) {
        petals[i].rotation.x = mix(petals[i].rotation.x, 0.05, clamp(safeDt * 6, 0, 1));
      }
    }
  }

  /**
   * Lock the Porter anatomically onto the Bridges RT-04 motorcycle saddle with live 2-bone IK
   * connecting both gloved hands to the steering handlebar grips and both arctic boots to the footpegs!
   */
  function syncRidingPose(dt, bikeData) {
    const safeDt = Math.min(dt, 0.05);
    const t = ATMO_UNIFORMS.uTime.value;

    state.pos.copy(bikeData.bikePos);
    state.smoothBodyY = bikeData.bikePos.y;
    state.yaw = bikeData.bikeYaw;
    state.speed = Math.abs(bikeData.bikeSpeed);
    state.isMoving = state.speed > 0.3;
    state.grounded = true;
    state.wasGrounded = true;

    root.position.copy(bikeData.seatWorldPos);
    root.quaternion.copy(bikeData.seatWorldQuat);

    const speedRatio = clamp(state.speed / 22.0, 0, 1);
    const boostTuck = bikeData.boosting ? 0.14 : 0.0;
    const breathe = Math.sin(t * 2.2) * 0.008;

    // Seated pelvis squarely on the motorcycle saddle (local y = 0.87 matches saddle height 0.84)
    pelvisGroup.position.set(0, 0.87, 0.01);
    pelvisGroup.rotation.set(0.14, 0, 0);

    // Forward aerodynamic riding lean + subtle turn lean-in & boost crouch
    const torsoPitch = 0.34 + speedRatio * 0.10 + boostTuck + breathe;
    upperTorsoGroup.position.set(0, 0.09, 0);
    upperTorsoGroup.rotation.set(torsoPitch, bikeData.steerAngle * 0.18, -bikeData.steerAngle * 0.14);

    // Head looks cleanly ahead down the trail & subtly into corners
    headGroup.rotation.x = mix(headGroup.rotation.x, -torsoPitch * 0.78, clamp(safeDt * 10, 0, 1));
    headGroup.rotation.y = mix(headGroup.rotation.y, bikeData.steerAngle * 0.55, clamp(safeDt * 10, 0, 1));
    headGroup.rotation.z = -upperTorsoGroup.rotation.z * 0.6;

    // Smooth suspension-coupled backpack settle (zero high-frequency vibration!)
    const targetPackY = 0.21 + clamp(-(bikeData.suspVel || 0) * 0.009, -0.024, 0.024);
    packGroup.position.y = mix(packGroup.position.y, targetPackY, clamp(safeDt * 10, 0, 1));
    packGroup.rotation.z = -bikeData.steerAngle * 0.12;
    packGroup.rotation.x = 0.05;

    // Keep Odradek terrain scanner fully functional while riding!
    if (state.scanActive) {
      state.scanAge += safeDt;
      const p = state.scanAge / state.scanDuration;
      ATMO_UNIFORMS.uScanRadius.value = p * 125.0;
      ATMO_UNIFORMS.uScanStrength.value = Math.sin(clamp(p, 0, 1) * Math.PI);
      odradekBase.rotation.y = mix(odradekBase.rotation.y, 0, clamp(safeDt * 8, 0, 1));
      odradekLowerArm.rotation.z = mix(odradekLowerArm.rotation.z, -0.14, clamp(safeDt * 10, 0, 1));
      odradekLowerArm.rotation.x = mix(odradekLowerArm.rotation.x, 0.28, clamp(safeDt * 10, 0, 1));
      odradekUpperArm.rotation.z = mix(odradekUpperArm.rotation.z, 0.08, clamp(safeDt * 10, 0, 1));
      odradekUpperArm.rotation.x = mix(odradekUpperArm.rotation.x, 0, clamp(safeDt * 8, 0, 1));
      odradekEndLevel.rotation.set(0, 0, 0);
      odradekEndYaw.rotation.y = mix(odradekEndYaw.rotation.y, 0, clamp(safeDt * 8, 0, 1));
      odradekEndPitch.rotation.x = mix(odradekEndPitch.rotation.x, 0, clamp(safeDt * 8, 0, 1));
      odradekHead.rotation.z += safeDt * 15.0;
      for (let i = 0; i < petals.length; i++) {
        petals[i].rotation.x = mix(petals[i].rotation.x, -0.35, clamp(safeDt * 12, 0, 1));
      }
      if (p >= 1.0) {
        state.scanActive = false;
        ATMO_UNIFORMS.uScanStrength.value = 0.0;
        ATMO_UNIFORMS.uScanRadius.value = -10.0;
      }
    } else {
      odradekBase.rotation.y = mix(odradekBase.rotation.y, 0, clamp(safeDt * 5, 0, 1));
      odradekLowerArm.rotation.z = mix(odradekLowerArm.rotation.z, -0.34, clamp(safeDt * 5, 0, 1));
      odradekLowerArm.rotation.x = mix(odradekLowerArm.rotation.x, -0.16 - speedRatio * 0.14, clamp(safeDt * 5, 0, 1));
      odradekUpperArm.rotation.z = mix(odradekUpperArm.rotation.z, 0.28, clamp(safeDt * 5, 0, 1));
      odradekUpperArm.rotation.x = mix(odradekUpperArm.rotation.x, 0, clamp(safeDt * 5, 0, 1));
      odradekEndLevel.rotation.set(0, 0, 0);
      odradekEndYaw.rotation.y = mix(odradekEndYaw.rotation.y, 0, clamp(safeDt * 5, 0, 1));
      odradekEndPitch.rotation.x = mix(odradekEndPitch.rotation.x, 0, clamp(safeDt * 5, 0, 1));
      odradekHead.rotation.x = mix(odradekHead.rotation.x, 0, clamp(safeDt * 6, 0, 1));
      odradekHead.rotation.z += safeDt * (1.2 + speedRatio * 3.5);
      for (let i = 0; i < petals.length; i++) {
        petals[i].rotation.x = mix(petals[i].rotation.x, 0.12, clamp(safeDt * 6, 0, 1));
      }
    }

    // Update matrices so world-to-local transforms for exact handlebar & footpeg IK are frame-accurate
    root.updateMatrixWorld(true);
    _invRootMat.copy(root.matrixWorld).invert();
    _invTorsoMat.copy(upperTorsoGroup.matrixWorld).invert();

    // 2-Bone Leg IK onto motorcycle left/right footpegs (knees naturally straddling tank!)
    _pelvisQuat.setFromEuler(pelvisGroup.rotation);
    _invPelvisQuat.copy(_pelvisQuat).invert();
    const L1 = 0.42;
    const L2 = 0.39;

    function solveRidingLeg(leg, side, pegWorld) {
      _pegLocal.copy(pegWorld).applyMatrix4(_invRootMat);
      _hipWorld.set(side * 0.104, -0.03, 0).applyQuaternion(_pelvisQuat).add(pelvisGroup.position);
      _footTarget.copy(_pegLocal).sub(_hipWorld).applyQuaternion(_invPelvisQuat);

      const dx = _footTarget.x + side * 0.04;
      const dy = _footTarget.y + 0.08;
      const dz = _footTarget.z;
      const r = Math.hypot(dx, Math.max(0.12, -dy));
      const d = clamp(Math.hypot(r, dz), 0.22, L1 + L2 - 0.01);

      const cosKnee = clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1);
      const kneeX = Math.PI - Math.acos(cosKnee);
      const cosAlpha = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
      const alpha = Math.acos(cosAlpha);
      const targetPitch = Math.atan2(dz, r);

      leg.hip.rotation.x = -(targetPitch + alpha);
      leg.hip.rotation.z = side * 0.25; // Clean knee straddle around fuel tank
      leg.hip.rotation.y = side * 0.08;
      leg.knee.rotation.x = kneeX;
      leg.ankle.rotation.x = -(leg.hip.rotation.x + kneeX) * 0.65 + 0.18;
      leg.ankle.rotation.z = -side * 0.14;
    }

    solveRidingLeg(leftLeg, 1, bikeData.leftPegWorld);
    solveRidingLeg(rightLeg, -1, bikeData.rightPegWorld);

    // 2-Bone Arm IK locking gloved hands precisely onto the steering handlebar grips!
    const La = 0.285;
    const Lb = 0.315;
    function solveRidingArm(arm, side, gripWorld) {
      _armTargetLocal.copy(gripWorld).applyMatrix4(_invTorsoMat).sub(arm.shoulder.position);
      const dx = _armTargetLocal.x;
      const dy = _armTargetLocal.y;
      const dz = _armTargetLocal.z;
      const horizD = Math.hypot(dx, dz);
      const d = clamp(Math.hypot(horizD, dy), 0.18, La + Lb - 0.008);

      const cosElbow = clamp((La * La + Lb * Lb - d * d) / (2 * La * Lb), -1, 1);
      const elbowBend = Math.PI - Math.acos(cosElbow);
      const cosAlpha = clamp((La * La + d * d - Lb * Lb) / (2 * La * d), -1, 1);
      const alpha = Math.acos(cosAlpha);
      const basePitch = Math.atan2(horizD, -dy);

      arm.shoulder.rotation.y = Math.atan2(dx, Math.max(0.06, dz));
      arm.shoulder.rotation.x = -(basePitch - alpha);
      arm.shoulder.rotation.z = side * 0.10;
      arm.elbow.rotation.x = -elbowBend;
      arm.wrist.rotation.x = 0.22;
    }

    solveRidingArm(leftArm, 1, bikeData.leftGripWorld);
    solveRidingArm(rightArm, -1, bikeData.rightGripWorld);

    // Keep chest headlamp dimmed while riding since motorcycle headlight takes over
    chestLamp.intensity = 0.0;
  }

  const _footBoxTmp = new THREE.Box3();
  const _footVecTmp = new THREE.Vector3();
  function getFootBounds() {
    root.updateMatrixWorld(true);
    _footBoxTmp.setFromObject(leftLeg.ankle);
    const leftMinY = _footBoxTmp.min.y;
    leftLeg.ankle.getWorldPosition(_footVecTmp);
    const leftAnkleY = _footVecTmp.y;
    _footBoxTmp.setFromObject(rightLeg.ankle);
    const rightMinY = _footBoxTmp.min.y;
    rightLeg.ankle.getWorldPosition(_footVecTmp);
    const rightAnkleY = _footVecTmp.y;
    return {
      groundY: Number(state.pos.y.toFixed(4)),
      leftMinY: Number(leftMinY.toFixed(4)),
      rightMinY: Number(rightMinY.toFixed(4)),
      leftAnkleY: Number(leftAnkleY.toFixed(4)),
      rightAnkleY: Number(rightAnkleY.toFixed(4))
    };
  }

  return {
    root,
    state,
    placeAt,
    triggerScan,
    setArmLaserTarget,
    setArmAimTarget,
    triggerPlasmaRecoil,
    setHeldItem,
    startEating,
    setSitting,
    getBodyDripAnchors,
    getFootBounds,
    die,
    revive,
    getArmEmitterWorldPos,
    getArmAimInfo,
    setRiding,
    setFirstPersonMode,
    syncRidingPose,
    update
  };
}
