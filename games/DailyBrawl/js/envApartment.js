// ===========================================================================
// JACK'S APARTMENT ENVIRONMENT (ROUND 1: SIDE-SCROLLING LAYOUT)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    apartmentEnvGroup,
    createStylizedMat, addHullOutline, addComicEdges, makeEnvBox, makeLathePart, makeCanvasTex,
    floorAOTex, windowGlassTex, cardboardMat, buildPlant,
  } = DB;

// Warm golden-oak hardwood plank floor
const woodFloorTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#ba7d48';
  ctx.fillRect(0, 0, w, h);
  const plankH = 64;
  const shades = ['#c2864f', '#b47741', '#ca915b', '#aa6d3a'];
  for (let row = 0; row < h / plankH; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 128 + (row % 3) * 48;
    for (let col = -1; col < 3; col++) {
      const x = col * 256 + offset;
      ctx.fillStyle = shades[(row + col + 4) % shades.length];
      ctx.fillRect(x, y, 256, plankH);
      // Wood grain lines
      ctx.strokeStyle = 'rgba(84, 46, 18, 0.22)';
      ctx.lineWidth = 2;
      for (let g = 10; g < plankH - 6; g += 13) {
        ctx.beginPath();
        ctx.moveTo(x + 4, y + g);
        ctx.bezierCurveTo(x + 86, y + g + ((row + g) % 5 - 2), x + 170, y + g - ((col + g) % 5 - 2), x + 252, y + g);
        ctx.stroke();
      }
      // Plank seams
      ctx.strokeStyle = 'rgba(54, 28, 12, 0.55)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, y, 256, plankH);
    }
  }
});
woodFloorTex.wrapS = THREE.RepeatWrapping;
woodFloorTex.wrapT = THREE.RepeatWrapping;

// Angled dividing & elevator wall math (theta = -72 deg): x(z) = x0 + 0.32492 * (z + 0.35)
const WALL_THETA = -Math.PI * 0.40;
const WALL_SLOPE_XZ = Math.cos(WALL_THETA) / -Math.sin(WALL_THETA); // ~0.32492
const FLOOR_Z_BACK = -6.3;
const FLOOR_Z_FRONT = 6.7;
function wallXAtZ(x0, z) { return x0 + WALL_SLOPE_XZ * (z + 0.35); }

function makeSkewedQuad(y, xBackL, xBackR, xFrontL, xFrontR, zBack, zFront, uvScaleX, uvScaleZ, mat, doubleSide = false) {
  const geo = new THREE.BufferGeometry();
  const verts = new Float32Array([
    xBackL,  y, zBack,
    xBackR,  y, zBack,
    xFrontL, y, zFront,
    xFrontR, y, zFront
  ]);
  const uvs = new Float32Array([
    xBackL * uvScaleX,  zBack * uvScaleZ,
    xBackR * uvScaleX,  zBack * uvScaleZ,
    xFrontL * uvScaleX, zFront * uvScaleZ,
    xFrontR * uvScaleX, zFront * uvScaleZ
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(doubleSide ? [0, 2, 1, 1, 2, 3, 0, 1, 2, 1, 3, 2] : [0, 2, 1, 1, 2, 3]);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

const DIV_X0 = 20.15;
const ELEV_X0 = 66.4;
const divBackFloorX = wallXAtZ(DIV_X0, FLOOR_Z_BACK);
const divFrontFloorX = wallXAtZ(DIV_X0, FLOOR_Z_FRONT);
const elevBackFloorX = wallXAtZ(ELEV_X0, FLOOR_Z_BACK);
const elevFrontFloorX = wallXAtZ(ELEV_X0, FLOOR_Z_FRONT);

const aptFloorMesh = makeSkewedQuad(
  0, -5.0, divBackFloorX, -5.0, divFrontFloorX, FLOOR_Z_BACK, FLOOR_Z_FRONT,
  9 / 25.2, 4 / 13,
  new THREE.MeshLambertMaterial({ color: 0xffeeda, map: woodFloorTex })
);
apartmentEnvGroup.add(aptFloorMesh);

// Glossy cream ceramic tile floor for the seamless Apartment Corridor (dividing wall -> elevator wall!)
const corridorTileTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#ddd6c8';
  ctx.fillRect(0, 0, w, h);
  const cols = ['#e6dfd1', '#ded7c8', '#eae3d6', '#d8d0c1'];
  const sz = 128;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = cols[(r * 3 + c) % cols.length];
      ctx.fillRect(c * sz + 2, r * sz + 2, sz - 4, sz - 4);
      // Subtle glossy tile diagonal highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.beginPath();
      ctx.moveTo(c * sz + 6, r * sz + sz - 18);
      ctx.lineTo(c * sz + sz - 18, r * sz + 6);
      ctx.lineTo(c * sz + sz - 6, r * sz + 6);
      ctx.lineTo(c * sz + 6, r * sz + sz - 6);
      ctx.closePath(); ctx.fill();
    }
  }
  ctx.strokeStyle = 'rgba(118, 108, 92, 0.42)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 512; i += sz) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
  }
});
corridorTileTex.wrapS = THREE.RepeatWrapping;
corridorTileTex.wrapT = THREE.RepeatWrapping;

const corridorFloorMesh = makeSkewedQuad(
  0, divBackFloorX, elevBackFloorX, divFrontFloorX, elevFrontFloorX, FLOOR_Z_BACK, FLOOR_Z_FRONT,
  14 / 52, 4 / 13,
  new THREE.MeshLambertMaterial({ color: 0xf6f0e4, map: corridorTileTex })
);
apartmentEnvGroup.add(corridorFloorMesh);

const aptFloorAO = new THREE.Mesh(
  new THREE.PlaneGeometry(76, 12.6),
  new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, depthWrite: false })
);
aptFloorAO.rotation.x = -Math.PI / 2;
aptFloorAO.position.set(32.5, 0.006, 0.35);
apartmentEnvGroup.add(aptFloorAO);

// Warm morning sunlight pools on the apartment floor
const sunPoolTex = makeCanvasTex(256, 256, (ctx) => {
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 122);
  g.addColorStop(0.0, 'rgba(255, 236, 178, 0.38)');
  g.addColorStop(0.5, 'rgba(255, 222, 150, 0.16)');
  g.addColorStop(1.0, 'rgba(255, 210, 130, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
});
const sunPoolMat = new THREE.MeshBasicMaterial({
  map: sunPoolTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
});
[2.0, 6.2, 11.2, 16.5].forEach((sx) => {
  const sp = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.2), sunPoolMat);
  sp.rotation.x = -Math.PI / 2;
  sp.position.set(sx, 0.011, 0.25);
  apartmentEnvGroup.add(sp);
});

// Exposed warm red-brown brick texture
const brickTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#6c493e'; // Mortar
  ctx.fillRect(0, 0, w, h);
  const rows = 16, cols = 8;
  const bh = h / rows, bw = w / cols;
  const brickCols = ['#a35642', '#944a38', '#ad624c', '#8a4332', '#9d513d'];
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * bw + off + 3;
      const y = r * bh + 3;
      ctx.fillStyle = brickCols[(r * 7 + c * 3 + 16) % brickCols.length];
      ctx.fillRect(x, y, bw - 6, bh - 6);
      ctx.fillStyle = 'rgba(255, 220, 195, 0.12)';
      ctx.fillRect(x, y, bw - 6, 4);
      ctx.fillStyle = 'rgba(36, 16, 12, 0.18)';
      ctx.fillRect(x, y + bh - 10, bw - 6, 4);
    }
  }
  // Subtle lower grime/AO band
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, 'rgba(20, 12, 10, 0.24)');
  g.addColorStop(0.2, 'rgba(20, 12, 10, 0.0)');
  g.addColorStop(0.82, 'rgba(20, 12, 10, 0.0)');
  g.addColorStop(1.0, 'rgba(20, 12, 10, 0.34)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
brickTex.wrapS = THREE.RepeatWrapping;
brickTex.wrapT = THREE.RepeatWrapping;
brickTex.repeat.set(6, 2);

const brickWallMat = createStylizedMat(0xffffff, { map: brickTex, shadowTint: 0x5c362c, rimStrength: 0.06, specStrength: 0.04, envAO: 0.72 });
const creamWallTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#dbd2be');
  g.addColorStop(0.22, '#efe8d8');
  g.addColorStop(0.88, '#e6decb');
  g.addColorStop(1, '#c6bba4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
});
const creamWallMat = createStylizedMat(0xffffff, { map: creamWallTex, shadowTint: 0xa69b86, rimStrength: 0.04, specStrength: 0.04, envAO: 0.35 });

// Back brick walls framing two apartment windows (Bedroom window x=1.5, Living/Gym window x=11.0)
const aptBackLower = makeEnvBox(20.0, 2.02, 0.45, 0xffffff, { map: brickTex, castShadow: false, envAO: 0.85 });
aptBackLower.position.set(7.6, 1.01, -4.5);
const aptBackUpper = makeEnvBox(20.0, 1.18, 0.45, 0xffffff, { map: brickTex, castShadow: false, envAO: 0.45 });
aptBackUpper.position.set(7.6, 5.41, -4.5);
const aptWallMid1 = makeEnvBox(6.6, 2.86, 0.46, 0xffffff, { map: brickTex, castShadow: false, envAO: 0.72 });
aptWallMid1.position.set(6.25, 3.44, -4.5);
const aptWallMid2 = makeEnvBox(5.1, 2.86, 0.46, 0xffffff, { map: brickTex, castShadow: false, envAO: 0.72 });
aptWallMid2.position.set(14.95, 3.44, -4.5);
const aptWallLeftEdge = makeEnvBox(1.8, 2.86, 0.46, 0xffffff, { map: brickTex, castShadow: false, envAO: 0.72 });
aptWallLeftEdge.position.set(-1.5, 3.44, -4.5);
apartmentEnvGroup.add(aptBackLower, aptBackUpper, aptWallMid1, aptWallMid2, aptWallLeftEdge);

// Window frames & mullions for bedroom window (x=1.2) and gym window (x=11.0)
[1.2, 11.0].forEach((wx) => {
  const sillW = makeEnvBox(3.75, 0.15, 0.62, 0x5f4230, { castShadow: false });
  sillW.position.set(wx, 2.05, -4.42);
  const topW = makeEnvBox(3.75, 0.14, 0.60, 0x5f4230, { castShadow: false });
  topW.position.set(wx, 4.86, -4.42);
  const barH = makeEnvBox(3.6, 0.10, 0.48, 0x4c372a, { castShadow: false });
  barH.position.set(wx, 3.48, -4.44);
  apartmentEnvGroup.add(sillW, topW, barH);
  [-1.78, -0.6, 0.6, 1.78].forEach((ox) => {
    const mul = makeEnvBox(0.14, 2.84, 0.50, 0x4c372a, { castShadow: false });
    mul.position.set(wx + ox, 3.46, -4.44);
    apartmentEnvGroup.add(mul);
  });
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.4, 2.66),
    new THREE.MeshBasicMaterial({ map: windowGlassTex, transparent: true, depthWrite: false })
  );
  glass.position.set(wx, 3.46, -4.46);
  apartmentEnvGroup.add(glass);
});

// Warm morning sunbeams slanting down across the bed from the bedroom windows!
const sunBeamTex = makeCanvasTex(128, 256, (ctx, w, h) => {
  const g = ctx.createRadialGradient(w * 0.5, h * 0.28, 6, w * 0.5, h * 0.45, w * 0.48);
  g.addColorStop(0.0, 'rgba(255, 240, 185, 0.24)');
  g.addColorStop(0.55, 'rgba(255, 228, 160, 0.10)');
  g.addColorStop(1.0, 'rgba(255, 220, 140, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
});
const sunBeamMat = new THREE.MeshBasicMaterial({
  map: sunBeamTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
});
[0.8, 2.0].forEach((bx) => {
  const ray = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 4.5), sunBeamMat);
  ray.position.set(bx, 2.6, -2.9);
  ray.rotation.z = -0.45;
  ray.rotation.x = 0.28;
  apartmentEnvGroup.add(ray);
});

// Left Bedroom Angled Wall (framing the far-left window & poster like the reference!)
const leftAptWall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 6.0, 9.6), brickWallMat);
leftAptWall.position.set(-2.3, 3.0, 0.1);
leftAptWall.rotation.y = 0.12;
addComicEdges(leftAptWall, 20);
apartmentEnvGroup.add(leftAptWall);

// Cream drywall entryway back wall ending cleanly at dividing wall corner (x = 18.80, z = -4.5)
const divBackWallX = wallXAtZ(DIV_X0, -4.5);
const entryBackWall = new THREE.Mesh(new THREE.BoxGeometry(1.75, 6.0, 0.45), creamWallMat);
entryBackWall.position.set(divBackWallX - 0.72, 3.0, -4.5);
addComicEdges(entryBackWall, 20);
const baseboard = makeEnvBox(21.4, 0.24, 0.10, 0x5c3e2b, { castShadow: false });
baseboard.position.set(8.2, 0.12, -4.25);
apartmentEnvGroup.add(entryBackWall, baseboard);

// Apartment Ceiling matching skewed dividing line cleanly (ZERO overhang!)
const aptCeiling = makeSkewedQuad(
  5.95, -5.0, divBackFloorX, -5.0, divFrontFloorX, FLOOR_Z_BACK, FLOOR_Z_FRONT,
  1, 1,
  new THREE.MeshBasicMaterial({ color: 0xcabfaa, side: THREE.DoubleSide }),
  true
);
apartmentEnvGroup.add(aptCeiling);

[0.4, 4.8, 9.2, 13.6, 17.5].forEach((bx) => {
  const beam = makeEnvBox(0.32, 0.42, 10.6, 0x5e3e28, { shadowTint: 0x362214, castShadow: false });
  beam.position.set(bx, 5.74, 0.3);
  apartmentEnvGroup.add(beam);
});
// Structural vertical wooden post separating bedroom & living/gym zone (like reference!)
const pillar = makeEnvBox(0.34, 5.95, 0.38, 0x6b472d, { shadowTint: 0x3b2616 });
pillar.position.set(9.2, 2.975, -3.95);
// Steel conduit pipe along upper brick wall
const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 19.6, 10), createStylizedMat(0x6e7c8a, { specStrength: 0.4 }));
pipe.rotation.z = Math.PI / 2;
pipe.position.set(7.6, 5.08, -4.15);
addHullOutline(pipe, true);
apartmentEnvGroup.add(pillar, pipe);

// Industrial dome pendant lamps
[4.4, 11.4, 18.8].forEach((lx) => {
  const lamp = new THREE.Group();
  const cord = makeEnvBox(0.04, 1.45, 0.04, 0x222832, { edges: false, castShadow: false });
  cord.position.y = 0.75;
  const shade = makeLathePart([[0.08, 0.16], [0.34, 0.02], [0.38, -0.06]], 14, createStylizedMat(0x4c5864, { specStrength: 0.3 }), true);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff5c0 }));
  bulb.position.y = -0.05;
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4), sunPoolMat);
  halo.position.set(0, -0.35, 0.1);
  lamp.add(cord, shade, bulb, halo);
  lamp.position.set(lx, 4.45, -1.65);
  apartmentEnvGroup.add(lamp);
});

// ---- APARTMENT POSTERS & DECOR ----
function makePosterMesh(title, bgHex, accentHex, w = 0.95, h = 1.25) {
  const pTex = makeCanvasTex(192, 256, (ctx, cw, ch) => {
    ctx.fillStyle = bgHex; ctx.fillRect(0, 0, cw, ch);
    ctx.strokeStyle = '#181e28'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, cw - 8, ch - 8);
    ctx.fillStyle = accentHex;
    ctx.beginPath(); ctx.arc(cw * 0.5, ch * 0.56, 52, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(22, 22, cw - 44, 34);
    ctx.fillStyle = '#181e28'; ctx.font = 'bold 22px "Bangers", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(title, cw * 0.5, 47);
    ctx.fillStyle = '#243248';
    ctx.fillRect(42, 128, 36, 92); ctx.fillRect(92, 102, 42, 118); ctx.fillRect(142, 142, 24, 78);
  });
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, 0.04),
    [createStylizedMat(0x4c3422), createStylizedMat(0x4c3422), createStylizedMat(0x4c3422), createStylizedMat(0x4c3422), createStylizedMat(0xffffff, { map: pTex }), createStylizedMat(0x4c3422)]
  );
  addComicEdges(m, 20);
  return m;
}
const poster1 = makePosterMesh('HIS SPERE', '#6997ba', '#f5c470', 0.92, 1.22);
poster1.position.set(-1.35, 3.35, -4.24);
const poster2 = makePosterMesh('ACTION!', '#d99058', '#fff2b2', 0.78, 1.05);
poster2.position.set(5.85, 3.62, -4.24);
const poster3 = makePosterMesh('DELLBUT', '#3b5878', '#e5483b', 0.88, 1.16);
poster3.position.set(6.95, 3.82, -4.24);
const entryArt = makePosterMesh('HOME', '#e8dfc8', '#4d7ea8', 0.72, 0.86);
apartmentEnvGroup.add(poster1, poster2, poster3);

// Potted plant on bedroom windowsill & trash bin near nightstand
buildPlant(-0.35, -4.15, 0.62, apartmentEnvGroup, 2.12);
const trashBin = makeLathePart([[0.15, 0.0], [0.21, 0.42]], 10, createStylizedMat(0x6e7b88, { shadowTint: 0x3b444e }), true);
trashBin.position.set(-0.55, 0, -2.35);
apartmentEnvGroup.add(trashBin);

// ---- NIGHTSTAND + DESK LAMP + WATER GLASS + VIBRATING & JUMPING ALARM CLOCK ----
const nightstand = new THREE.Group();
const nsBody = makeEnvBox(0.76, 0.68, 0.66, 0x875634, { shadowTint: 0x4f301b });
nsBody.position.y = 0.34;
const nsTop = makeEnvBox(0.82, 0.06, 0.72, 0x9b653e, { shadowTint: 0x5c381f });
nsTop.position.y = 0.69;
const nsDrawer = makeEnvBox(0.62, 0.22, 0.05, 0x73482b);
nsDrawer.position.set(0, 0.48, 0.33);
const nsKnob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), createStylizedMat(0xd4a84f));
nsKnob.position.set(0, 0.48, 0.37);
// Desk lamp on nightstand
const dLampBase = makeLathePart([[0.10, 0.0], [0.10, 0.04], [0.03, 0.06]], 10, createStylizedMat(0x526478), true);
dLampBase.position.set(-0.22, 0.72, -0.14);
const dLampStem = makeEnvBox(0.04, 0.36, 0.04, 0x4a5a6c);
dLampStem.position.set(-0.22, 0.90, -0.14); dLampStem.rotation.z = -0.22;
const dLampShade = makeLathePart([[0.06, 0.14], [0.16, 0.0]], 12, createStylizedMat(0x5a7088), true);
dLampShade.position.set(-0.14, 1.04, -0.12); dLampShade.rotation.z = -0.35;
// Water glass
const waterGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.14, 10), createStylizedMat(0xbbe8ff, { specStrength: 0.65 }));
waterGlass.position.set(0.24, 0.79, -0.12); addHullOutline(waterGlass, true);
nightstand.add(nsBody, nsTop, nsDrawer, nsKnob, dLampBase, dLampStem, dLampShade, waterGlass);
nightstand.position.set(0.15, 0, -1.92);
apartmentEnvGroup.add(nightstand);

// Classic Red Twin-Bell Alarm Clock (vibrates & jumps during intro!)
const alarmFaceTex = makeCanvasTex(128, 128, (ctx, cw, ch) => {
  ctx.fillStyle = '#fffdf5'; ctx.beginPath(); ctx.arc(64, 64, 60, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44);
    ctx.lineTo(64 + Math.cos(a) * 53, 64 + Math.sin(a) * 53);
    ctx.lineWidth = i % 3 === 0 ? 5 : 2.5;
    ctx.stroke();
  }
  // 7:00 alarm hands!
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(44, 88); ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(64, 24); ctx.stroke();
  ctx.strokeStyle = '#e52c2c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(64, 64); ctx.lineTo(88, 72); ctx.stroke();
});
const alarmClockBasePos = { x: 0.25, y: 0.87, z: -1.68 };
const alarmClockGroup = new THREE.Group();
const clkRedMat = createStylizedMat(0xe52c2c, { shadowTint: 0x8a1818, specStrength: 0.45 });
const clkMetalMat = createStylizedMat(0xdce6f0, { shadowTint: 0x6c7c8e, specStrength: 0.72 });
const clkBody = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.10, 16), clkRedMat);
clkBody.rotation.x = Math.PI / 2;
addHullOutline(clkBody, true);
const clkDial = new THREE.Mesh(new THREE.CircleGeometry(0.122, 16), new THREE.MeshBasicMaterial({ map: alarmFaceTex }));
clkDial.position.z = 0.053;
const bellL = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), clkMetalMat);
bellL.position.set(-0.11, 0.135, 0); bellL.rotation.z = 0.58; addHullOutline(bellL, true);
const bellR = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), clkMetalMat);
bellR.position.set(0.11, 0.135, 0); bellR.rotation.z = -0.58; addHullOutline(bellR, true);
const footL = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, 0.055, 8), clkMetalMat);
footL.position.set(-0.08, -0.145, 0); footL.rotation.z = -0.35;
const footR = footL.clone(); footR.position.x = 0.08; footR.rotation.z = 0.35;
const alarmBellHammer = new THREE.Group();
alarmBellHammer.position.set(0, 0.13, 0);
const hammerStem = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.085, 6), clkMetalMat);
hammerStem.position.y = 0.04;
const hammerHead = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), clkMetalMat);
hammerHead.position.y = 0.085;
alarmBellHammer.add(hammerStem, hammerHead);
alarmClockGroup.add(clkBody, clkDial, bellL, bellR, footL, footR, alarmBellHammer);
alarmClockGroup.position.set(alarmClockBasePos.x, alarmClockBasePos.y, alarmClockBasePos.z);
alarmClockGroup.rotation.y = 0.25;
apartmentEnvGroup.add(alarmClockGroup);

// ---- JACK'S BED + SLIPPERS ----
const bedGroup = new THREE.Group();
const bedHeadboard = makeEnvBox(0.16, 1.32, 1.38, 0x8a5634, { shadowTint: 0x4f2e18 });
bedHeadboard.position.set(-1.14, 0.66, 0);
const bedFootboard = makeEnvBox(0.12, 0.52, 1.38, 0x8a5634, { shadowTint: 0x4f2e18 });
bedFootboard.position.set(1.16, 0.26, 0);
const bedFrame = makeEnvBox(2.34, 0.26, 1.36, 0x76472a, { shadowTint: 0x452815 });
bedFrame.position.set(0, 0.26, 0);
const mattress = makeEnvBox(2.20, 0.24, 1.26, 0xf2f4f8, { shadowTint: 0x9aa8bc });
mattress.position.set(0.02, 0.48, 0);
const pillow = makeEnvBox(0.46, 0.16, 0.88, 0xffffff, { shadowTint: 0xa6b4c8 });
pillow.position.set(-0.78, 0.64, 0); pillow.rotation.z = -0.14;
const blanket = makeEnvBox(1.42, 0.26, 1.30, 0x4b7cb0, { shadowTint: 0x264870, specStrength: 0.12 });
blanket.position.set(0.42, 0.50, 0);
const blanketFold = makeEnvBox(0.24, 0.28, 1.32, 0x7ba8d6, { shadowTint: 0x3b6390 });
blanketFold.position.set(-0.24, 0.51, 0);
bedGroup.add(bedHeadboard, bedFootboard, bedFrame, mattress, pillow, blanket, blanketFold);
bedGroup.position.set(1.95, 0, -1.85);
apartmentEnvGroup.add(bedGroup);

// Pair of grey slippers beside the bed
[-0.12, 0.14].forEach((sx, idx) => {
  const slip = makeEnvBox(0.20, 0.07, 0.34, 0x627080, { shadowTint: 0x35404c });
  slip.position.set(1.75 + sx, 0.035, -0.88 + idx * 0.06);
  slip.rotation.y = 0.2 - idx * 0.28;
  apartmentEnvGroup.add(slip);
});

// ---- WARDROBE, LAUNDRY HAMPER & BOOKSHELF ----
const wardrobe = new THREE.Group();
const wBack = makeEnvBox(1.42, 2.38, 0.72, 0x9c6c42, { shadowTint: 0x5c3c20 });
wBack.position.y = 1.19;
const wCav = makeEnvBox(1.24, 1.66, 0.06, 0x422b1a, { castShadow: false });
wCav.position.set(0, 1.38, 0.34);
const wDoorL = makeEnvBox(0.64, 2.26, 0.07, 0xae7a4c);
wDoorL.position.set(-0.82, 1.18, 0.54); wDoorL.rotation.y = 0.65;
const wDoorR = makeEnvBox(0.64, 2.26, 0.07, 0xae7a4c);
wDoorR.position.set(0.82, 1.18, 0.54); wDoorR.rotation.y = -0.65;
// Hanging shirts inside wardrobe
[[-0.36, 0xe8edf2], [-0.14, 0x5b7fa6], [0.10, 0x3c4a58], [0.34, 0xc86452]].forEach(([hx, hcol]) => {
  const sh = makeEnvBox(0.18, 0.85, 0.32, hcol);
  sh.position.set(hx, 1.56, 0.32);
  wardrobe.add(sh);
});
const wTopBox = makeEnvBox(0.56, 0.34, 0.46, 0xc49460);
wTopBox.position.set(-0.26, 2.55, 0);
wardrobe.add(wBack, wCav, wDoorL, wDoorR, wTopBox);
wardrobe.position.set(4.35, 0, -3.65);
apartmentEnvGroup.add(wardrobe);

// Laundry hamper
const hamper = makeLathePart([[0.24, 0.0], [0.31, 0.68]], 12, createStylizedMat(0xd4ba8a, { shadowTint: 0x8c744c }), true);
hamper.position.set(5.68, 0, -3.40);
const clothesPile = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), createStylizedMat(0x5278a4));
clothesPile.scale.set(1.1, 0.65, 1.0); clothesPile.position.set(5.68, 0.72, -3.40); addHullOutline(clothesPile, true);
apartmentEnvGroup.add(hamper, clothesPile);

// Bookshelf
const shelf = new THREE.Group();
const sFrame = makeEnvBox(1.32, 1.72, 0.52, 0x875632, { shadowTint: 0x4f2e18 });
sFrame.position.y = 0.86;
shelf.add(sFrame);
const bookCols = [0xe55246, 0x4588c8, 0xf2be42, 0x56a868, 0xd88842, 0x6274a8];
[0.42, 0.94, 1.42].forEach((sy, rowIdx) => {
  const niche = makeEnvBox(1.16, 0.36, 0.08, 0x3b2416, { castShadow: false });
  niche.position.set(0, sy, 0.24);
  shelf.add(niche);
  for (let b = 0; b < 7; b++) {
    const bk = makeEnvBox(0.11, 0.28 + ((b + rowIdx) % 3) * 0.03, 0.24, bookCols[(b + rowIdx * 2) % bookCols.length]);
    bk.position.set(-0.44 + b * 0.135, sy - 0.02, 0.22);
    shelf.add(bk);
  }
});
shelf.position.set(6.95, 0, -3.65);
apartmentEnvGroup.add(shelf);

// ---- TV CONSOLE + ARCADE FIGHT STICK ----
const tvTex = makeCanvasTex(256, 144, (ctx, cw, ch) => {
  const g = ctx.createLinearGradient(0, 0, 0, ch);
  g.addColorStop(0, '#2c5488'); g.addColorStop(1, '#182438');
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, ch);
  ctx.fillStyle = '#ffd54f'; ctx.font = 'bold 34px "Bangers", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('DAILY BRAWL', cw * 0.5, 68);
  ctx.fillStyle = '#64d8ff'; ctx.font = 'bold 16px "Press Start 2P", monospace';
  ctx.fillText('READY!', cw * 0.5, 106);
});
const tvStand = new THREE.Group();
const tCab = makeEnvBox(1.75, 0.62, 0.58, 0x7c4f2e, { shadowTint: 0x4a2c16 });
tCab.position.y = 0.31;
const tvBody = makeEnvBox(1.56, 0.94, 0.12, 0x202630);
tvBody.position.set(0, 1.24, -0.05);
const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.80), new THREE.MeshBasicMaterial({ map: tvTex }));
tvScreen.position.set(0, 1.24, 0.02);
const tvFoot = makeEnvBox(0.46, 0.18, 0.26, 0x202630);
tvFoot.position.set(0, 0.70, -0.05);
// Arcade fight stick beside TV stand
const fStickBox = makeEnvBox(0.42, 0.14, 0.30, 0x3b4858);
fStickBox.position.set(0.62, 0.69, 0.10);
const fStickShaft = makeEnvBox(0.03, 0.14, 0.03, 0xd8e0e8);
fStickShaft.position.set(0.50, 0.80, 0.10);
const fStickBall = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), createStylizedMat(0xe52c2c));
fStickBall.position.set(0.50, 0.88, 0.10); addHullOutline(fStickBall, true);
tvStand.add(tCab, tvBody, tvScreen, tvFoot, fStickBox, fStickShaft, fStickBall);
tvStand.position.set(8.35, 0, -3.50);
apartmentEnvGroup.add(tvStand);

// ---- INTERACTIVE RED PUNCHING BAG & WEIGHT BENCH ----
const bagMount = makeEnvBox(0.22, 0.16, 1.85, 0x262e3a);
bagMount.position.set(9.75, 3.88, -3.35);
apartmentEnvGroup.add(bagMount);

const punchingBagPivot = new THREE.Group();
punchingBagPivot.position.set(9.75, 3.82, -2.50);
const bagChain = makeEnvBox(0.05, 0.88, 0.05, 0x5c6a7a);
bagChain.position.y = -0.44;
const bagBody = makeLathePart([
  [0.01, -2.25], [0.24, -2.18], [0.28, -1.90], [0.29, -1.05], [0.25, -0.88], [0.01, -0.85]
], 16, createStylizedMat(0xd63632, { shadowTint: 0x761a18, specStrength: 0.38 }), true);
bagBody.castShadow = true;
punchingBagPivot.add(bagChain, bagBody);
apartmentEnvGroup.add(punchingBagPivot);
const punchingBagState = { angle: 0, vel: 0, x: 9.75, z: -2.50 };

// Weight bench & barbell
const bench = new THREE.Group();
const bPad = makeEnvBox(1.38, 0.14, 0.44, 0x2c3440);
bPad.position.set(0, 0.56, 0);
const bLeg1 = makeEnvBox(0.10, 0.52, 0.42, 0x3b4858); bLeg1.position.set(-0.55, 0.26, 0);
const bLeg2 = bLeg1.clone(); bLeg2.position.x = 0.55;
const rackL = makeEnvBox(0.08, 1.12, 0.08, 0x3b4858); rackL.position.set(-0.42, 0.56, -0.22);
const rackR = rackL.clone(); rackR.position.set(-0.42, 0.56, 0.22);
const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.25, 8), createStylizedMat(0xd0dae4, { specStrength: 0.7 }));
bar.rotation.x = Math.PI / 2; bar.position.set(-0.42, 1.08, 0); addHullOutline(bar, true);
[-0.52, 0.52].forEach((wz) => {
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 12), createStylizedMat(0x28303c));
  plate.rotation.x = Math.PI / 2; plate.position.set(-0.42, 1.08, wz); addHullOutline(plate, true);
  bench.add(plate);
});
bench.add(bPad, bLeg1, bLeg2, rackL, rackR, bar);
bench.position.set(11.65, 0, -3.28);
apartmentEnvGroup.add(bench);
buildPlant(13.05, -3.55, 1.05, apartmentEnvGroup, 0);

// ---- LIVING ZONE: ORNATE RUG, COFFEE TABLE WITH PIZZA, BEIGE SOFA & SLEEPING CORGI ----
const rugTex = makeCanvasTex(256, 192, (ctx, cw, ch) => {
  ctx.fillStyle = '#c89b72'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#7e302b'; ctx.lineWidth = 18; ctx.strokeRect(12, 12, cw - 24, ch - 24);
  ctx.strokeStyle = '#40566e'; ctx.lineWidth = 6; ctx.strokeRect(28, 28, cw - 56, ch - 56);
  ctx.fillStyle = '#8b3a32';
  ctx.beginPath(); ctx.ellipse(cw * 0.5, ch * 0.5, 48, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#e8d4a2'; ctx.lineWidth = 3; ctx.stroke();
});
const aptRug = new THREE.Mesh(
  new THREE.PlaneGeometry(3.6, 2.3),
  new THREE.MeshLambertMaterial({ map: rugTex })
);
aptRug.rotation.x = -Math.PI / 2;
aptRug.position.set(12.25, 0.015, -1.45);
aptRug.receiveShadow = true;
apartmentEnvGroup.add(aptRug);

// Coffee table with open pizza box & mug
const coffeeTbl = new THREE.Group();
const ctTop = makeEnvBox(1.18, 0.08, 0.68, 0x9c683d, { shadowTint: 0x5c381e });
ctTop.position.y = 0.44;
[[-0.50, -0.26], [0.50, -0.26], [-0.50, 0.26], [0.50, 0.26]].forEach(([lx, lz]) => {
  const leg = makeEnvBox(0.08, 0.42, 0.08, 0x704626);
  leg.position.set(lx, 0.21, lz);
  coffeeTbl.add(leg);
});
const pizzaBox = makeEnvBox(0.46, 0.07, 0.46, 0xf2ede0);
pizzaBox.position.set(-0.16, 0.51, 0); pizzaBox.rotation.y = 0.18;
const pizzaLid = makeEnvBox(0.46, 0.03, 0.44, 0xf2ede0);
pizzaLid.position.set(-0.20, 0.72, -0.32); pizzaLid.rotation.set(-0.98, 0.18, 0);
const pizzaPie = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.025, 12), createStylizedMat(0xf4b642, { shadowTint: 0xb6721e }));
pizzaPie.position.set(-0.16, 0.555, 0);
const ctMug = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.13, 10), createStylizedMat(0xfcfcf8));
ctMug.position.set(0.30, 0.54, 0.06); addHullOutline(ctMug, true);
coffeeTbl.add(ctTop, pizzaBox, pizzaLid, pizzaPie, ctMug);
coffeeTbl.position.set(11.45, 0, -1.45);
apartmentEnvGroup.add(coffeeTbl);

// Beige sofa with pillows
const sofa = new THREE.Group();
const sBase = makeEnvBox(1.95, 0.42, 0.88, 0xcabaa0, { shadowTint: 0x7c6e58 });
sBase.position.y = 0.28;
const sBack = makeEnvBox(1.95, 0.56, 0.24, 0xd4c4aa, { shadowTint: 0x82745e });
sBack.position.set(0, 0.68, -0.34);
const sArmL = makeEnvBox(0.22, 0.52, 0.88, 0xbca88e); sArmL.position.set(-0.92, 0.46, 0);
const sArmR = sArmL.clone(); sArmR.position.x = 0.92;
const cush1 = makeEnvBox(0.36, 0.34, 0.14, 0xd89e48); cush1.position.set(-0.56, 0.64, -0.14); cush1.rotation.set(-0.22, 0.18, 0.18);
const cush2 = makeEnvBox(0.36, 0.34, 0.14, 0xd2705a); cush2.position.set(0.56, 0.64, -0.14); cush2.rotation.set(-0.22, -0.18, -0.18);
sofa.add(sBase, sBack, sArmL, sArmR, cush1, cush2);
sofa.position.set(12.85, 0, -2.10);
sofa.rotation.y = -0.32;
apartmentEnvGroup.add(sofa);

// Sleeping dog curled up in round bed!
const dogBed = makeLathePart([[0.40, 0.0], [0.46, 0.16], [0.34, 0.18]], 16, createStylizedMat(0xb68a5e, { shadowTint: 0x704e2e }), true);
dogBed.position.set(13.85, 0, -1.25);
const sleepingDogGroup = new THREE.Group();
const dogBody = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), createStylizedMat(0xd48e4a, { shadowTint: 0x8a5022 }));
dogBody.scale.set(1.18, 0.68, 0.92);
const dogHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), createStylizedMat(0xe09c56, { shadowTint: 0x925826 }));
dogHead.position.set(-0.18, 0.08, 0.12);
[-1, 1].forEach((s) => {
  const ear = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.10, 4), createStylizedMat(0xc47a38));
  ear.position.set(-0.18 + s * 0.07, 0.21, 0.10); ear.rotation.z = -s * 0.25;
  addHullOutline(ear, true);
  sleepingDogGroup.add(ear);
});
addHullOutline(dogBody, true); addHullOutline(dogHead, true);
sleepingDogGroup.add(dogBody, dogHead);
sleepingDogGroup.position.set(13.85, 0.16, -1.25);
apartmentEnvGroup.add(dogBed, sleepingDogGroup);

// ---- KITCHEN ZONE: FRIDGE, CABINETS, STOVE & BREAKFAST BAR ----
const fridge = new THREE.Group();
const fBody = makeEnvBox(1.06, 2.32, 0.88, 0xb8cade, { shadowTint: 0x627488, specStrength: 0.34 });
fBody.position.y = 1.16;
const fSeam = makeEnvBox(1.08, 0.04, 0.90, 0x3b4858); fSeam.position.y = 1.56;
const fHandle1 = makeEnvBox(0.05, 0.42, 0.06, 0x627284); fHandle1.position.set(-0.36, 1.92, 0.46);
const fHandle2 = makeEnvBox(0.05, 0.62, 0.06, 0x627284); fHandle2.position.set(-0.36, 1.08, 0.46);
const note1 = makeEnvBox(0.16, 0.18, 0.02, 0xfff176); note1.position.set(0.14, 1.92, 0.45); note1.rotation.z = 0.08;
const note2 = makeEnvBox(0.14, 0.16, 0.02, 0xffab91); note2.position.set(0.06, 1.32, 0.45); note2.rotation.z = -0.10;
fridge.add(fBody, fSeam, fHandle1, fHandle2, note1, note2);
fridge.position.set(14.70, 0, -3.65);
apartmentEnvGroup.add(fridge);

// Kitchen counters & upper wood cabinets
const kitchen = new THREE.Group();
const kBase = makeEnvBox(2.20, 0.98, 0.78, 0xa87646, { shadowTint: 0x5c3c20 }); kBase.position.set(0, 0.49, 0);
const kTop = makeEnvBox(2.26, 0.08, 0.84, 0xebe6da); kTop.position.set(0, 1.02, 0);
const kUpper = makeEnvBox(2.15, 0.95, 0.56, 0x98663a, { shadowTint: 0x54341a }); kUpper.position.set(0, 2.75, -0.10);
const microwave = makeEnvBox(0.64, 0.36, 0.42, 0x3a4450, { specStrength: 0.3 }); microwave.position.set(-0.56, 1.24, 0.02);
const pot = makeLathePart([[0.14, 0.0], [0.15, 0.18]], 12, createStylizedMat(0x90a0b0, { specStrength: 0.6 }), true);
pot.position.set(0.55, 1.06, 0.02);
kitchen.add(kBase, kTop, kUpper, microwave, pot);

const backsplashTex = makeCanvasTex(256, 128, (ctx, w, h) => {
  const tileColors = ['#eee3ce', '#ded4c1', '#d4dfd8', '#e8ddcd'];
  ctx.fillStyle = '#9c9485';
  ctx.fillRect(0, 0, w, h);
  for (let row = 0; row < 4; row++) {
    for (let col = -1; col < 4; col++) {
      const x = col * 64 + (row % 2) * 32;
      const y = row * 32;
      ctx.fillStyle = tileColors[(row + col + 4) % tileColors.length];
      ctx.fillRect(x + 1, y + 1, 62, 30);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.fillRect(x + 2, y + 2, 60, 2);
    }
  }
});
const backsplash = new THREE.Mesh(
  new THREE.PlaneGeometry(2.22, 1.25),
  createStylizedMat(0xffffff, { map: backsplashTex, rimStrength: 0.06 })
);
backsplash.position.set(0, 1.68, -0.51);
kitchen.add(backsplash);
[-1, 1].forEach((side) => {
  const upperPanel = makeEnvBox(0.97, 0.81, 0.035, 0xb07c4d, { castShadow: false });
  upperPanel.position.set(side * 0.52, 2.75, 0.19);
  const lowerPanel = makeEnvBox(0.99, 0.72, 0.035, 0xb88856, { castShadow: false });
  lowerPanel.position.set(side * 0.53, 0.49, 0.40);
  const pull = makeEnvBox(0.045, 0.21, 0.055, 0x514438, { castShadow: false });
  pull.position.set(side * 0.14, 2.63, 0.23);
  const lowerPull = pull.clone();
  lowerPull.position.set(side * 0.14, 0.69, 0.44);
  kitchen.add(upperPanel, lowerPanel, pull, lowerPull);
});
kitchen.position.set(16.45, 0, -3.72);
apartmentEnvGroup.add(kitchen);

// Breakfast island + 2 bar stools
const island = new THREE.Group();
const iBase = makeEnvBox(1.88, 0.92, 0.68, 0x9a683c, { shadowTint: 0x58361c }); iBase.position.y = 0.46;
const iTop = makeEnvBox(2.04, 0.08, 0.84, 0xf2ece0); iTop.position.y = 0.96;
const bowl = makeLathePart([[0.06, 0.0], [0.13, 0.10]], 12, createStylizedMat(0xfcfcf8), true);
bowl.position.set(0.32, 1.00, 0.05);
const iMug = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.12, 10), createStylizedMat(0x70b8d8));
iMug.position.set(-0.42, 1.06, 0.08); addHullOutline(iMug, true);
island.add(iBase, iTop, bowl, iMug);
island.position.set(16.45, 0, -2.20);
apartmentEnvGroup.add(island);

[-0.45, 0.45].forEach((sx) => {
  const stool = new THREE.Group();
  const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 12), createStylizedMat(0x966038));
  seat.position.y = 0.68; addHullOutline(seat, true);
  const legS = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.18, 0.66, 8), createStylizedMat(0x463226));
  legS.position.y = 0.33; addHullOutline(legS, true);
  stool.add(seat, legS);
  stool.position.set(16.45 + sx, 0, -1.62);
  apartmentEnvGroup.add(stool);
});

// ---- ENTRYWAY: COAT RACK (RED TIE & JACKET), SHOES, DOORMAT & DESTRUCTIBLE DOOR 301 ----
const coatRack = new THREE.Group();
const rackRail = makeEnvBox(1.12, 0.14, 0.06, 0x7c4f2e);
const tieHang = makeEnvBox(0.11, 0.56, 0.04, 0xd82828); tieHang.position.set(-0.34, -0.32, 0.06);
const coatHang = makeEnvBox(0.38, 0.92, 0.16, 0x353e4a); coatHang.position.set(0.28, -0.48, 0.08);
coatRack.add(rackRail, tieHang, coatHang);

// Boots & sneakers on shoe mat (mounted beside Door 301 inside exitWallPivot!)
const entryShoes = new THREE.Group();
const shoeTray = makeEnvBox(1.18, 0.04, 0.50, 0x424c58);
shoeTray.position.set(0, 0.02, 0);
const boot1 = makeEnvBox(0.16, 0.24, 0.28, 0x62422c); boot1.position.set(-0.36, 0.14, 0);
const boot2 = boot1.clone(); boot2.position.x = -0.16;
const sneak1 = makeEnvBox(0.15, 0.11, 0.26, 0x7b8896); sneak1.position.set(0.12, 0.08, 0);
const sneak2 = sneak1.clone(); sneak2.position.x = 0.32;
entryShoes.add(shoeTray, boot1, boot2, sneak1, sneak2);

// Welcome doormat in front of Exit Door 301 (centered squarely on wood floor at doorway)
const doormat = makeEnvBox(1.05, 0.035, 0.72, 0x9b7248, { shadowTint: 0x5c4226 });
doormat.position.set(19.35, 0.018, -0.35);
doormat.rotation.y = 0.28;
apartmentEnvGroup.add(doormat);

// Foreground left framing props (cardboard box, stool & potted plant — low height to keep lane clear!)
const fgAptBox = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.52, 0.72), cardboardMat);
fgAptBox.position.set(0.35, 0.26, 4.95); fgAptBox.rotation.y = 0.24; addComicEdges(fgAptBox, 20);
const fgShirt = makeEnvBox(0.68, 0.18, 0.52, 0x4b709a); fgShirt.position.set(1.28, 0.10, 4.92); fgShirt.rotation.y = -0.20;
const fgStool = new THREE.Group();
const fgStoolTop = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 12), createStylizedMat(0x9a643c));
fgStoolTop.position.y = 0.52; addHullOutline(fgStoolTop, true);
const fgStoolBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.22, 0.50, 8), createStylizedMat(0x523420));
fgStoolBase.position.y = 0.25; addHullOutline(fgStoolBase, true);
fgStool.add(fgStoolTop, fgStoolBase);
fgStool.position.set(3.25, 0, 5.05);
apartmentEnvGroup.add(fgAptBox, fgShirt, fgStool);
buildPlant(5.65, 5.15, 0.94, apartmentEnvGroup, 0);

// ---- RIGHT ENTRYWAY WALL + DESTRUCTIBLE EXIT DOOR "301" (OPENS SEAMLESSLY INTO CORRIDOR!) ----
const aptDoorTex = makeCanvasTex(256, 512, (ctx, cw, ch) => {
  ctx.fillStyle = '#8b8a82'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#383834'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, cw - 10, ch - 10);
  // Upper & lower recessed panels
  ctx.fillStyle = '#7e7d75';
  ctx.fillRect(32, 34, cw - 64, 178); ctx.strokeRect(32, 34, cw - 64, 178);
  ctx.fillRect(32, 248, cw - 64, 218); ctx.strokeRect(32, 248, cw - 64, 218);
  // "301" apartment nameplate
  ctx.fillStyle = '#e8dcc0'; ctx.fillRect(88, 92, 80, 44);
  ctx.strokeStyle = '#181a20'; ctx.lineWidth = 5; ctx.strokeRect(88, 92, 80, 44);
  ctx.fillStyle = '#181a20'; ctx.font = 'bold 28px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('301', 128, 124);
  // Brass doorknob & deadbolt on right edge
  ctx.fillStyle = '#d4a644';
  ctx.beginPath(); ctx.arc(cw - 44, 266, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(cw - 44, 234, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
});

const INK_HEX = DB.INK_HEX;
// Angled dividing wall with Door 301: full height floor-to-ceiling all the way across; foreground section fades transparent when walking out!
const exitWallPivot = new THREE.Group();
exitWallPivot.position.set(DIV_X0, 0, -0.35);
exitWallPivot.rotation.y = WALL_THETA;

const wallBackSide = new THREE.Mesh(new THREE.BoxGeometry(4.20, 6.0, 0.42), creamWallMat);
wallBackSide.position.set(-2.82, 3.0, 0);
const wallHeader = new THREE.Mesh(new THREE.BoxGeometry(1.60, 3.32, 0.42), creamWallMat);
wallHeader.position.set(0, 4.34, 0);

// Full-height foreground section (u = +0.72 .. +7.6): solid inside apartment, fades transparent when walking out!
const divFrontWallMat = createStylizedMat(0xffffff, {
  map: creamWallTex, shadowTint: 0xa69b86, rimStrength: 0.04, specStrength: 0.04, envAO: 0.35,
  transparent: true, depthWrite: true, alpha: 1.0
});
const divFrontBaseMat = createStylizedMat(0x5c3e2b, {
  rimStrength: 0.06, specStrength: 0.08, shadowTint: 0x362214,
  transparent: true, depthWrite: true, alpha: 1.0
});
const divFrontSwitchMat = createStylizedMat(0xf6f6f0, {
  rimStrength: 0.08, specStrength: 0.12,
  transparent: true, depthWrite: true, alpha: 1.0
});
const divFrontLineMat = new THREE.LineBasicMaterial({ color: INK_HEX, transparent: true, opacity: 1.0 });

const wallFrontSide = new THREE.Mesh(new THREE.BoxGeometry(6.88, 6.0, 0.42), divFrontWallMat);
wallFrontSide.position.set(4.16, 3.0, 0);
wallFrontSide.receiveShadow = true;
wallFrontSide.add(new THREE.LineSegments(new THREE.EdgesGeometry(wallFrontSide.geometry, 20), divFrontLineMat));

const divFrontBaseboard = new THREE.Mesh(new THREE.BoxGeometry(6.88, 0.24, 0.46), divFrontBaseMat);
divFrontBaseboard.position.set(4.16, 0.12, 0);

// Mount entryway framed art, coat rack & shoes on the inside wall left of Door 301!
entryArt.position.set(-3.15, 2.55, 0.24);
coatRack.position.set(-1.75, 2.22, 0.24);
entryShoes.position.set(-1.75, 0, 0.52);
exitWallPivot.add(entryArt, coatRack, entryShoes);
// Door frame jambs & lintel
const jambL = makeEnvBox(0.14, 2.68, 0.50, 0x56463a); jambL.position.set(-0.74, 1.34, 0);
const jambR = makeEnvBox(0.14, 2.68, 0.50, 0x56463a); jambR.position.set(0.74, 1.34, 0);
const jambTop = makeEnvBox(1.62, 0.14, 0.50, 0x56463a); jambTop.position.set(0, 2.68, 0);
// Wall light switch beside Door 301 (inside apartment face +Z)
const lightSwitch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.05), divFrontSwitchMat);
lightSwitch.position.set(1.12, 1.38, 0.23);
lightSwitch.add(new THREE.LineSegments(new THREE.EdgesGeometry(lightSwitch.geometry, 20), divFrontLineMat));

const divFrontWallData = {
  alpha: 1.0,
  mats: [divFrontWallMat, divFrontBaseMat, divFrontSwitchMat],
  lineMats: [divFrontLineMat],
  wallXAtZ: (z) => wallXAtZ(DIV_X0, z),
};

// Destructible door leaf + progressive damage crack overlays
const doorLeafGroup = new THREE.Group();
const doorLeafMesh = new THREE.Mesh(
  new THREE.BoxGeometry(1.36, 2.60, 0.12),
  [
    createStylizedMat(0x706f68), createStylizedMat(0x706f68),
    createStylizedMat(0x706f68), createStylizedMat(0x706f68),
    createStylizedMat(0xffffff, { map: aptDoorTex, rimStrength: 0.08, specStrength: 0.16 }),
    createStylizedMat(0xffffff, { map: aptDoorTex, rimStrength: 0.08, specStrength: 0.16 })
  ]
);
doorLeafMesh.position.set(0, 1.30, 0);
doorLeafMesh.castShadow = true;
addComicEdges(doorLeafMesh, 20);
doorLeafGroup.add(doorLeafMesh);

const doorCrackMeshes = [];
const crackConfigs = [
  { x: -0.18, y: 1.48, w: 0.55, rot: 0.42 },
  { x: 0.14,  y: 1.12, w: 0.68, rot: -0.52 },
  { x: 0.0,   y: 1.65, w: 0.82, rot: 0.18 }
];
crackConfigs.forEach((cc) => {
  const crk = new THREE.Mesh(
    new THREE.BoxGeometry(cc.w, 0.055, 0.15),
    new THREE.MeshBasicMaterial({ color: 0x181a22 })
  );
  crk.position.set(cc.x, cc.y, 0);
  crk.rotation.z = cc.rot;
  crk.visible = false;
  doorLeafGroup.add(crk);
  doorCrackMeshes.push(crk);
});

exitWallPivot.add(
  wallBackSide, wallFrontSide, divFrontBaseboard, wallHeader,
  jambL, jambR, jambTop, lightSwitch, doorLeafGroup
);
apartmentEnvGroup.add(exitWallPivot);

const exitDoor = {
  group: doorLeafGroup,
  mesh: doorLeafMesh,
  cracks: doorCrackMeshes,
  hp: 60,
  maxHp: 60,
  destroyed: false,
  shakeTimer: 0,
  x: DIV_X0,
  z: -0.35,
  blockX: 19.35
};

// ===========================================================================
// SEAMLESS APARTMENT CORRIDOR + HONEY-WALNUT ELEVATOR LOBBY
// ===========================================================================
const corrWoodTex = makeCanvasTex(256, 512, (ctx, w, h) => {
  ctx.fillStyle = '#ba7c46'; ctx.fillRect(0, 0, w, h);
  const plankW = w / 4;
  const tones = ['#bf814a', '#b3743f', '#c78952', '#ad6e39'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = tones[i];
    ctx.fillRect(i * plankW, 0, plankW - 2, h);
    ctx.strokeStyle = 'rgba(82, 46, 18, 0.22)'; ctx.lineWidth = 2;
    for (let x = i * plankW + 10; x < (i + 1) * plankW - 6; x += 14) {
      ctx.beginPath(); ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + 4, h * 0.35, x - 4, h * 0.7, x, h);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(42, 22, 10, 0.45)'; ctx.lineWidth = 4;
  for (let x = 0; x <= w; x += plankW) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
});
const corrWoodMat = createStylizedMat(0xffffff, { map: corrWoodTex, shadowTint: 0x704826, specStrength: 0.16, envAO: 0.42 });

function makeHallDoorTexture(roomNum) {
  return makeCanvasTex(256, 512, (ctx, cw, ch) => {
    ctx.fillStyle = '#9e7d5a'; ctx.fillRect(0, 0, cw, ch);
    ctx.strokeStyle = '#3c2a1b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, cw - 10, ch - 10);
    ctx.fillStyle = '#8b6c4b';
    ctx.fillRect(32, 36, cw - 64, 178); ctx.strokeRect(32, 36, cw - 64, 178);
    ctx.fillRect(32, 248, cw - 64, 214); ctx.strokeRect(32, 248, cw - 64, 214);
    ctx.fillStyle = '#efe2c6'; ctx.fillRect(88, 92, 80, 44);
    ctx.strokeStyle = '#181a20'; ctx.lineWidth = 5; ctx.strokeRect(88, 92, 80, 44);
    ctx.fillStyle = '#181a20'; ctx.font = 'bold 28px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(roomNum, 128, 124);
    ctx.fillStyle = '#d4a644';
    ctx.beginPath(); ctx.arc(cw - 44, 266, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });
}

function buildWallSconce(x, z = -4.20) {
  const g = new THREE.Group();
  const backplate = makeEnvBox(0.18, 0.42, 0.05, 0x3b4450, { castShadow: false });
  const shade = makeEnvBox(0.24, 0.28, 0.14, 0xfff5d4, { emissive: 0.55, castShadow: false });
  shade.position.set(0, 0.03, 0.08);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), sunPoolMat);
  halo.position.set(0, 0.05, 0.18);
  g.add(backplate, shade, halo);
  g.position.set(x, 2.85, z);
  apartmentEnvGroup.add(g);
}

function buildFireExtinguisherBox(x, z = -4.18) {
  const g = new THREE.Group();
  const box = makeEnvBox(0.46, 0.92, 0.14, 0xe8edf2, { shadowTint: 0x8b99ab, castShadow: false });
  const inner = makeEnvBox(0.32, 0.76, 0.06, 0x364250, { castShadow: false });
  inner.position.z = 0.06;
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.52, 10), createStylizedMat(0xe52c2c, { specStrength: 0.5 }));
  tank.position.set(0, -0.05, 0.10); addHullOutline(tank, true);
  const nozzle = makeEnvBox(0.12, 0.08, 0.08, 0x202630);
  nozzle.position.set(0.04, 0.25, 0.10);
  g.add(box, inner, tank, nozzle);
  g.position.set(x, 2.05, z);
  apartmentEnvGroup.add(g);
}

const corridorDoors = [];
const corridorWindows = [];

function buildCorridorDoor(x, roomNum) {
  const frame = makeEnvBox(1.56, 2.74, 0.18, 0x6b4b32, { castShadow: false });
  frame.position.set(x, 1.37, -4.24);
  const backing = new THREE.Mesh(
    new THREE.PlaneGeometry(1.34, 2.60),
    new THREE.MeshBasicMaterial({ color: 0x0e121a })
  );
  backing.position.set(x, 1.30, -4.23);

  const doorPivot = new THREE.Group();
  doorPivot.position.set(x - 0.67, 0, -4.18);

  const leaf = new THREE.Mesh(
    new THREE.BoxGeometry(1.34, 2.60, 0.12),
    [
      createStylizedMat(0x7c5c3e), createStylizedMat(0x7c5c3e),
      createStylizedMat(0x7c5c3e), createStylizedMat(0x7c5c3e),
      createStylizedMat(0xffffff, { map: makeHallDoorTexture(roomNum), rimStrength: 0.06 }),
      createStylizedMat(0x7c5c3e)
    ]
  );
  addComicEdges(leaf, 20);
  leaf.position.set(0.67, 1.30, 0);
  doorPivot.add(leaf);
  const peephole = makeEnvBox(0.055, 0.055, 0.025, 0x514235, { castShadow: false });
  peephole.position.set(0.67, 1.59, 0.066);
  doorPivot.add(peephole);

  const mat = makeEnvBox(1.06, 0.03, 0.62, 0x8f6b48, { shadowTint: 0x543c26 });
  mat.position.set(x, 0.015, -3.55);
  apartmentEnvGroup.add(frame, backing, doorPivot, mat);
  corridorDoors.push({ x, roomNum, pivot: doorPivot, openTimer: 0 });
}

// Corridor ceiling matching skewed dividing & elevator wall lines cleanly!
const elevBackWallX = wallXAtZ(ELEV_X0, -4.5);
const corrWallSpan = elevBackWallX - divBackWallX;
const corrWallCenterX = (divBackWallX + elevBackWallX) * 0.5;

const corridorCeiling = makeSkewedQuad(
  5.95, divBackFloorX, elevBackFloorX, divFrontFloorX, elevFrontFloorX, FLOOR_Z_BACK, FLOOR_Z_FRONT,
  1, 1,
  new THREE.MeshBasicMaterial({ color: 0xe6dfd0, side: THREE.DoubleSide }),
  true
);
const corrBaseboard = makeEnvBox(corrWallSpan, 0.24, 0.10, 0x5c3e2b, { castShadow: false });
corrBaseboard.position.set(corrWallCenterX, 0.12, -4.25);
const corrLower = new THREE.Mesh(new THREE.BoxGeometry(corrWallSpan, 2.02, 0.45), creamWallMat);
corrLower.position.set(corrWallCenterX, 1.01, -4.5);
const corrUpper = new THREE.Mesh(new THREE.BoxGeometry(corrWallSpan, 1.18, 0.45), creamWallMat);
corrUpper.position.set(corrWallCenterX, 5.41, -4.5);
// Left solid corridor corner wall right behind Door 301 connecting smoothly to first panoramic window!
const corrLeftCornerWall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.88, 0.46), creamWallMat);
corrLeftCornerWall.position.set(divBackWallX + 1.65, 3.45, -4.5);
apartmentEnvGroup.add(corridorCeiling, corrBaseboard, corrLower, corrUpper, corrLeftCornerWall);
buildWallSconce(divBackWallX + 1.35);
buildPlant(divBackWallX + 2.15, -3.55, 1.04, apartmentEnvGroup, 0);

const corridorPanelTex = makeCanvasTex(512, 192, (ctx, w, h) => {
  ctx.fillStyle = '#8d9b9f'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#c3cdcb'; ctx.fillRect(0, 0, w, 14);
  ctx.fillStyle = '#607375'; ctx.fillRect(0, 14, w, 5);
  for (let x = 10; x < w - 10; x += 170) {
    ctx.fillStyle = '#77898b'; ctx.fillRect(x, 31, 150, 140);
    ctx.fillStyle = '#a2b0ae'; ctx.fillRect(x + 5, 36, 140, 130);
    ctx.strokeStyle = '#c1cac5'; ctx.lineWidth = 3; ctx.strokeRect(x + 9, 40, 132, 122);
  }
});
const corridorPanelGeo = new THREE.PlaneGeometry(3.72, 1.36);
const corridorPanelMat = createStylizedMat(0xffffff, {
  map: corridorPanelTex, rimStrength: 0.05, specStrength: 0.06
});
const directory = new THREE.Mesh(
  new THREE.PlaneGeometry(0.92, 0.54),
  new THREE.MeshBasicMaterial({ map: makeCanvasTex(256, 150, (ctx, w, h) => {
    ctx.fillStyle = '#473b32'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e8dfc8'; ctx.fillRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#30454a'; ctx.fillRect(16, 16, w - 32, 48);
    ctx.fillStyle = '#f3ecda'; ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FLOOR 03', w / 2, 50);
    ctx.fillStyle = '#30454a'; ctx.font = 'bold 22px sans-serif';
    ctx.fillText('302-309  >', w / 2, 94);
    ctx.fillText('ELEVATOR  >', w / 2, 124);
  }) })
);
directory.position.set(divBackWallX + 1.85, 2.19, -4.25);
apartmentEnvGroup.add(directory);

for (let lx = 23.0; lx <= 62.5; lx += 4.6) {
  const beamC = makeEnvBox(0.28, 0.26, 10.6, 0xd8cfc0, { castShadow: false });
  beamC.position.set(lx, 5.82, 0.3);
  const downlight = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 12), new THREE.MeshBasicMaterial({ color: 0xfff8e1 }));
  downlight.position.set(lx + 2.2, 5.92, -1.6);
  const floorPool = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), sunPoolMat);
  floorPool.rotation.x = -Math.PI / 2;
  floorPool.position.set(lx + 2.2, 0.010, -0.35);
  apartmentEnvGroup.add(beamC, downlight, floorPool);
}

// Build panoramic corridor windows & solid apartment door bays cleanly from x = 22.0 to x = 63.0
const hallwayRooms = ['302', '303', '305', '306', '307', '308'];
for (let bay = 0; bay < 4; bay++) {
  const bx = 22.0 + bay * 10.8;
  const wx = bx + 2.0; // windows at 24.0, 34.8, 45.6, 56.4
  const sillW = makeEnvBox(3.8, 0.15, 0.62, 0x624632, { castShadow: false });
  sillW.position.set(wx, 2.05, -4.42);
  const topW = makeEnvBox(3.8, 0.14, 0.60, 0x624632, { castShadow: false });
  topW.position.set(wx, 4.86, -4.42);
  const panel = new THREE.Mesh(corridorPanelGeo, corridorPanelMat);
  panel.position.set(wx, 0.91, -4.265);
  apartmentEnvGroup.add(sillW, topW, panel);
  [-1.8, -0.6, 0.6, 1.8].forEach((ox) => {
    const mul = makeEnvBox(0.14, 2.84, 0.50, 0x4c372a, { castShadow: false });
    mul.position.set(wx + ox, 3.46, -4.44);
    apartmentEnvGroup.add(mul);
  });
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.48, 2.66),
    new THREE.MeshBasicMaterial({ map: windowGlassTex, transparent: true, depthWrite: false })
  );
  glass.position.set(wx, 3.46, -4.46);
  const brokenGroup = new THREE.Group();
  brokenGroup.position.set(wx, 3.46, -4.42);
  brokenGroup.visible = false;
  [[-1.45, -1.05, 0.35, 0.55, 0.3], [-1.35, 1.05, 0.45, 0.45, -0.4], [1.42, -1.02, 0.40, 0.50, -0.35], [1.38, 1.05, 0.42, 0.48, 0.45]].forEach(([sx, sy, sw, sh, sr]) => {
    const jag = new THREE.Mesh(
      new THREE.ConeGeometry(sw * 0.5, sh, 3),
      new THREE.MeshBasicMaterial({ color: 0xdaf2ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    jag.position.set(sx, sy, 0);
    jag.rotation.z = sr;
    brokenGroup.add(jag);
  });
  apartmentEnvGroup.add(glass, brokenGroup);
  corridorWindows.push({ x: wx, glass, brokenGroup, broken: false });

  if (bay < 3) {
    const wallX = bx + 7.4;
    const corrWallMid = new THREE.Mesh(new THREE.BoxGeometry(7.1, 2.88, 0.46), creamWallMat);
    corrWallMid.position.set(wallX, 3.45, -4.5);
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.90, 0.22), corrWoodMat);
    pilaster.position.set(wallX - 2.3, 2.95, -4.24); addComicEdges(pilaster, 20);
    apartmentEnvGroup.add(corrWallMid, pilaster);

    buildWallSconce(wallX - 2.3);
    buildFireExtinguisherBox(wallX - 0.85);
    buildCorridorDoor(wallX + 0.75, hallwayRooms[bay * 2]);
    buildCorridorDoor(wallX + 2.65, hallwayRooms[bay * 2 + 1]);
    buildPlant(bx + 0.15, -3.55, 1.05, apartmentEnvGroup, 0);

    const paperRect = makeEnvBox(0.38, 0.025, 0.28, 0xe8ecf0);
    paperRect.position.set(bx + 5.2, 0.015, 0.65);
    paperRect.rotation.y = 0.35 + bay * 0.4;
    apartmentEnvGroup.add(paperRect);
  }
}

// Final bay (x = 58.3 .. 65.05): pilaster, fire extinguisher, Door 309 cleanly clear of wood elevator corner!
const preElevCreamWall = new THREE.Mesh(new THREE.BoxGeometry(5.1, 2.88, 0.46), creamWallMat);
preElevCreamWall.position.set(60.85, 3.45, -4.5);
const preElevPilaster = new THREE.Mesh(new THREE.BoxGeometry(0.95, 5.90, 0.22), corrWoodMat);
preElevPilaster.position.set(59.4, 2.95, -4.24); addComicEdges(preElevPilaster, 20);
apartmentEnvGroup.add(preElevCreamWall, preElevPilaster);
buildWallSconce(59.4);
buildFireExtinguisherBox(60.65);
buildCorridorDoor(62.05, '309');

// Wood-paneled Elevator Lobby back corner (x = 63.3 .. 65.25) + potted plant!
const lobbyWoodCorner = new THREE.Mesh(new THREE.BoxGeometry(2.1, 5.95, 0.48), corrWoodMat);
lobbyWoodCorner.position.set(64.25, 2.975, -4.48); addComicEdges(lobbyWoodCorner, 20);
apartmentEnvGroup.add(lobbyWoodCorner);
buildPlant(63.65, -3.55, 1.12, apartmentEnvGroup, 0);

// Foreground subtle potted hallway plants / mats (low or off-lane so combat is never hidden)
buildPlant(28.5, 5.15, 0.92, apartmentEnvGroup, 0);
buildPlant(44.5, 5.15, 0.92, apartmentEnvGroup, 0);
buildPlant(58.5, 5.15, 0.92, apartmentEnvGroup, 0);

// ---- ELEVATOR LOBBY & ANIMATED SLIDING ELEVATOR (END OF ROUND 1!) ----
const elevFloorTex = makeCanvasTex(128, 64, (ctx, cw, ch) => {
  ctx.fillStyle = '#1e2430'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#627082'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, cw - 4, ch - 4);
  ctx.fillStyle = '#ffab40'; ctx.font = 'bold 44px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('3', cw * 0.5, 48);
});
const elevBtnsTex = makeCanvasTex(64, 160, (ctx, cw, ch) => {
  ctx.fillStyle = '#a4b0be'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
  ctx.fillStyle = '#ff7043';
  ctx.beginPath(); ctx.moveTo(32, 28); ctx.lineTo(48, 60); ctx.lineTo(16, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath(); ctx.moveTo(32, 132); ctx.lineTo(48, 100); ctx.lineTo(16, 100); ctx.closePath(); ctx.fill(); ctx.stroke();
});

const elevatorWallPivot = new THREE.Group();
elevatorWallPivot.position.set(ELEV_X0, 0, -0.35);
elevatorWallPivot.rotation.y = WALL_THETA;

// Warm luminous honey-walnut material for the angled elevator wall (keeps bright indoor warmth!)
const elevWallWoodMat = createStylizedMat(0xffffff, { map: corrWoodTex, shadowTint: 0xc29872, specStrength: 0.18, emissive: 0.14, envAO: 0.25 });

// Wood-paneled lobby walls connecting seamlessly back to lobbyWoodCorner & full-height to foreground!
const elevWallBack = new THREE.Mesh(new THREE.BoxGeometry(4.2, 6.0, 0.44), elevWallWoodMat);
elevWallBack.position.set(-2.96, 3.0, 0); addComicEdges(elevWallBack, 20);
const elevWallFront = new THREE.Mesh(new THREE.BoxGeometry(6.74, 6.0, 0.44), elevWallWoodMat);
elevWallFront.position.set(4.23, 3.0, 0); addComicEdges(elevWallFront, 20);
const elevHeader = new THREE.Mesh(new THREE.BoxGeometry(1.90, 3.05, 0.44), elevWallWoodMat);
elevHeader.position.set(0, 4.48, 0); addComicEdges(elevHeader, 20);
const elevBaseboard = makeEnvBox(4.2, 0.20, 0.48, 0x5c3a20, { castShadow: false });
elevBaseboard.position.set(-2.96, 0.10, 0);
const elevFrontBaseboard = makeEnvBox(6.74, 0.20, 0.48, 0x5c3a20, { castShadow: false });
elevFrontBaseboard.position.set(4.23, 0.10, 0);

// Exterior backing strictly BEHIND the elevator cabin (z = -2.65, never inside the cab!)
const elevShaftShell = makeEnvBox(5.2, 6.0, 1.0, 0x262e3c, { castShadow: false, edges: false });
elevShaftShell.position.set(-1.1, 3.0, -2.65);

// Metallic outer frame & header indicator "3" + Up/Down call buttons
const eJambL = makeEnvBox(0.18, 2.95, 0.54, 0x9aa8b6, { specStrength: 0.45 }); eJambL.position.set(-0.92, 1.475, 0);
const eJambR = makeEnvBox(0.18, 2.95, 0.54, 0x9aa8b6, { specStrength: 0.45 }); eJambR.position.set(0.92, 1.475, 0);
const eLintel = makeEnvBox(2.02, 0.36, 0.54, 0x9aa8b6, { specStrength: 0.45 }); eLintel.position.set(0, 3.08, 0);
const elevNumSign = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.28), new THREE.MeshBasicMaterial({ map: elevFloorTex }));
elevNumSign.position.set(0, 3.08, 0.28);
const elevCallPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.58), new THREE.MeshBasicMaterial({ map: elevBtnsTex }));
elevCallPlate.position.set(1.22, 1.42, 0.24);

// Warm lit elevator cabin interior (visible when doors slide open!)
const elevCabFloor = makeEnvBox(1.85, 0.06, 2.0, 0x7c6248, { castShadow: false }); elevCabFloor.position.set(0, 0.03, -1.0);
const elevCabBack = makeEnvBox(1.85, 2.90, 0.14, 0xf6ead0, { emissive: 0.24, castShadow: false }); elevCabBack.position.set(0, 1.45, -1.95);
const elevCabLeft = makeEnvBox(0.12, 2.90, 2.0, 0xd8c498, { emissive: 0.12, castShadow: false }); elevCabLeft.position.set(-0.88, 1.45, -1.0);
const elevCabRight = makeEnvBox(0.12, 2.90, 2.0, 0xd8c498, { emissive: 0.12, castShadow: false }); elevCabRight.position.set(0.88, 1.45, -1.0);
const elevCabCeil = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.90), new THREE.MeshBasicMaterial({ color: 0xfff8dc, side: THREE.DoubleSide }));
elevCabCeil.rotation.x = Math.PI / 2; elevCabCeil.position.set(0, 2.86, -1.0);
const elevRail = makeEnvBox(1.50, 0.07, 0.08, 0xd4a644, { specStrength: 0.7 }); elevRail.position.set(0, 1.05, -1.84);

// Sliding brushed-steel elevator double doors (crisp silver-steel sheen matching reference!)
const elevDoorMat = createStylizedMat(0xc4cfd9, { shadowTint: 0x708092, specStrength: 0.45 });
const elevatorDoorL = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.88, 0.10), elevDoorMat);
elevatorDoorL.position.set(-0.42, 1.44, 0.05); addComicEdges(elevatorDoorL, 20);
const elevatorDoorR = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.88, 0.10), elevDoorMat);
elevatorDoorR.position.set(0.42, 1.44, 0.05); addComicEdges(elevatorDoorR, 20);

elevatorWallPivot.add(
  elevShaftShell, elevWallBack, elevWallFront, elevHeader, elevBaseboard, elevFrontBaseboard,
  eJambL, eJambR, eLintel, elevNumSign, elevCallPlate,
  elevCabFloor, elevCabBack, elevCabLeft, elevCabRight, elevCabCeil, elevRail,
  elevatorDoorL, elevatorDoorR
);
apartmentEnvGroup.add(elevatorWallPivot);

  Object.assign(DB, {
    alarmClockBasePos,
    alarmClockGroup,
    alarmBellHammer,
    punchingBagPivot,
    punchingBagState,
    sleepingDogGroup,
    exitDoor,
    divFrontWallData,
    elevatorDoorL,
    elevatorDoorR,
    elevatorTriggerX: 65.4,
    corridorDoors,
    corridorWindows,
  });
})(window.DailyBrawl);
