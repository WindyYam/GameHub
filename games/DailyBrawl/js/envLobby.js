// ===========================================================================
// GROUND FLOOR APARTMENT LOBBY ENVIRONMENT (EXTENDED SIDE-SCROLLING HALL)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    lobbyEnvGroup, createStylizedMat, addHullOutline, addComicEdges,
    makeEnvBox, makeCanvasTex, skylineGroup, floorAOTex, windowGlassTex, woodMat, buildPlant,
  } = DB;

// Left "G" Elevator wall angled at +72 deg: x(z) = x0 - 0.32492 * (z + 0.35)
// Right Revolving Door glass facade angled at -72 deg: x(z) = x0 + 0.32492 * (z + 0.35)
const LOBBY_THETA_L = Math.PI * 0.40;
const LOBBY_THETA_R = -Math.PI * 0.40;
const LOBBY_SLOPE = Math.cos(LOBBY_THETA_L) / Math.sin(LOBBY_THETA_L); // ~0.32492
const LOBBY_ELEV_X0 = -0.35;
const LOBBY_EXIT_X0 = 54.4;
const Z_BACK = -6.3;
const Z_FRONT = 6.7;

function lobbyLeftX(z) { return LOBBY_ELEV_X0 - LOBBY_SLOPE * (z + 0.35); }
function lobbyRightX(z) { return LOBBY_EXIT_X0 + LOBBY_SLOPE * (z + 0.35); }

function makeLobbyQuad(y, xBL, xBR, xFL, xFR, zB, zF, uvX, uvZ, mat, dbl = false) {
  const geo = new THREE.BufferGeometry();
  const verts = new Float32Array([xBL, y, zB, xBR, y, zB, xFL, y, zF, xFR, y, zF]);
  const uvs = new Float32Array([xBL * uvX, zB * uvZ, xBR * uvX, zB * uvZ, xFL * uvX, zF * uvZ, xFR * uvX, zF * uvZ]);
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex([0, 2, 1, 1, 2, 3]);
  geo.computeVertexNormals();
  if (dbl) mat.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

// Polished Cream-Beige Veined Marble Lobby Floor Tiles
const marbleFloorTex = makeCanvasTex(512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#e8dfd2';
  ctx.fillRect(0, 0, w, h);
  const cols = ['#eee5d8', '#e3d9ca', '#f2eae0', '#ddd2c2'];
  const sz = 128;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = cols[(r * 3 + c * 2) % cols.length];
      ctx.fillRect(c * sz, r * sz, sz, sz);
      // Subtle diagonal marble veins
      ctx.strokeStyle = 'rgba(155, 138, 118, 0.20)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(c * sz + 14, r * sz + 22);
      ctx.bezierCurveTo(c * sz + 52, r * sz + 64, c * sz + 78, r * sz + 42, c * sz + 114, r * sz + 108);
      ctx.stroke();
      // Crisp specular corner sheen
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.fillRect(c * sz + 6, r * sz + 6, sz - 18, 8);
    }
  }
  ctx.strokeStyle = 'rgba(105, 92, 78, 0.42)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= w; i += sz) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke();
  }
});
marbleFloorTex.wrapS = THREE.RepeatWrapping;
marbleFloorTex.wrapT = THREE.RepeatWrapping;

// Warm Veined Cream Marble Wall Texture
const marbleWallTex = makeCanvasTex(256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#ece3d5';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(162, 145, 125, 0.22)';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo((i * 46) % w, 0);
    ctx.bezierCurveTo((i * 70 + 30) % w, 90, (i * 40 + 10) % w, 175, (i * 58 + 20) % w, h);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(92, 80, 68, 0.25)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
});
marbleWallTex.wrapS = THREE.RepeatWrapping;
marbleWallTex.wrapT = THREE.RepeatWrapping;

const marbleWallMat = createStylizedMat(0xffffff, { map: marbleWallTex, shadowTint: 0xa89b8a, rimStrength: 0.05, specStrength: 0.14, envAO: 0.35 });

// Honey-Walnut Wood Wall Texture (Left Elevator & Reception Backdrop)
const lobbyWoodTex = makeCanvasTex(256, 512, (ctx, w, h) => {
  ctx.fillStyle = '#bc7f49'; ctx.fillRect(0, 0, w, h);
  const plankW = w / 4;
  const tones = ['#c4864f', '#b57742', '#cc8e56', '#ae703c'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = tones[i];
    ctx.fillRect(i * plankW, 0, plankW - 2, h);
  }
  ctx.strokeStyle = 'rgba(42, 22, 10, 0.42)'; ctx.lineWidth = 4;
  for (let x = 0; x <= w; x += plankW) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
});
const lobbyWoodMat = createStylizedMat(0xffffff, { map: lobbyWoodTex, shadowTint: 0x764c28, specStrength: 0.18, emissive: 0.12, envAO: 0.28 });

const lobbyFloorMesh = makeLobbyQuad(
  0,
  lobbyLeftX(Z_BACK) - 1.5, lobbyRightX(Z_BACK) + 3.5,
  lobbyLeftX(Z_FRONT) - 1.5, lobbyRightX(Z_FRONT) + 3.5,
  Z_BACK, Z_FRONT,
  0.28, 0.30,
  new THREE.MeshLambertMaterial({ color: 0xfff8ee, map: marbleFloorTex })
);
lobbyEnvGroup.add(lobbyFloorMesh);

const lobbyCeiling = makeLobbyQuad(
  6.25,
  lobbyLeftX(Z_BACK) - 1.5, lobbyRightX(Z_BACK) + 3.5,
  lobbyLeftX(Z_FRONT) - 1.5, lobbyRightX(Z_FRONT) + 3.5,
  Z_BACK, Z_FRONT,
  1, 1,
  new THREE.MeshBasicMaterial({ color: 0xe6e0d5, side: THREE.DoubleSide }),
  true
);
lobbyEnvGroup.add(lobbyCeiling);

const lobbyFloorAO = new THREE.Mesh(
  new THREE.PlaneGeometry(66, 13),
  new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, depthWrite: false })
);
lobbyFloorAO.rotation.x = -Math.PI / 2;
lobbyFloorAO.position.set(27.5, 0.006, 0.35);
lobbyEnvGroup.add(lobbyFloorAO);

// Bright lobby daylight sun pools
const sunPoolMat = new THREE.MeshBasicMaterial({
  map: makeCanvasTex(256, 256, (ctx) => {
    const rg = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
    rg.addColorStop(0, 'rgba(255, 252, 232, 0.38)');
    rg.addColorStop(0.55, 'rgba(255, 245, 212, 0.14)');
    rg.addColorStop(1, 'rgba(255, 245, 212, 0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, 256, 256);
  }),
  transparent: true, depthWrite: false
});

// ---- LEFT "G" GROUND FLOOR ELEVATOR WALL & ANIMATED SLIDING DOORS ----
const elevGTex = makeCanvasTex(128, 64, (ctx, cw, ch) => {
  ctx.fillStyle = '#1e2430'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#627082'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, cw - 4, ch - 4);
  ctx.fillStyle = '#ffab40'; ctx.font = 'bold 44px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('G', cw * 0.5, 48);
});
const elevBtnsTex = makeCanvasTex(64, 160, (ctx, cw, ch) => {
  ctx.fillStyle = '#a4b0be'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
  ctx.fillStyle = '#ff7043';
  ctx.beginPath(); ctx.moveTo(32, 28); ctx.lineTo(48, 60); ctx.lineTo(16, 60); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd54f';
  ctx.beginPath(); ctx.moveTo(32, 132); ctx.lineTo(48, 100); ctx.lineTo(16, 100); ctx.closePath(); ctx.fill(); ctx.stroke();
});

const lobbyElevPivot = new THREE.Group();
lobbyElevPivot.position.set(LOBBY_ELEV_X0, 0, -0.35);
lobbyElevPivot.rotation.y = LOBBY_THETA_L;

const leBackWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 6.25, 0.44), lobbyWoodMat);
leBackWall.position.set(-2.82, 3.125, 0); addComicEdges(leBackWall, 20);
const leFrontWall = new THREE.Mesh(new THREE.BoxGeometry(6.8, 6.25, 0.44), lobbyWoodMat);
leFrontWall.position.set(4.32, 3.125, 0); addComicEdges(leFrontWall, 20);
const leHeader = new THREE.Mesh(new THREE.BoxGeometry(1.96, 3.30, 0.44), lobbyWoodMat);
leHeader.position.set(0, 4.60, 0); addComicEdges(leHeader, 20);
const leBaseboard = makeEnvBox(3.8, 0.22, 0.48, 0x5a3820, { castShadow: false }); leBaseboard.position.set(-2.82, 0.11, 0);
const leFrontBase = makeEnvBox(6.8, 0.22, 0.48, 0x5a3820, { castShadow: false }); leFrontBase.position.set(4.32, 0.11, 0);
const leShaftBack = makeEnvBox(5.2, 6.25, 0.8, 0x222936, { castShadow: false, edges: false }); leShaftBack.position.set(-0.6, 3.125, -2.55);

const leJambL = makeEnvBox(0.18, 2.95, 0.54, 0x9aa8b6, { specStrength: 0.45 }); leJambL.position.set(-0.92, 1.475, 0);
const leJambR = makeEnvBox(0.18, 2.95, 0.54, 0x9aa8b6, { specStrength: 0.45 }); leJambR.position.set(0.92, 1.475, 0);
const leLintel = makeEnvBox(2.02, 0.36, 0.54, 0x9aa8b6, { specStrength: 0.45 }); leLintel.position.set(0, 3.08, 0);
const leNumSign = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.28), new THREE.MeshBasicMaterial({ map: elevGTex }));
leNumSign.position.set(0, 3.08, 0.28);
const leCallPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.58), new THREE.MeshBasicMaterial({ map: elevBtnsTex }));
leCallPlate.position.set(1.22, 1.42, 0.24);

// Warm lit "G" Elevator Cabin Interior
const leCabFloor = makeEnvBox(1.85, 0.06, 2.0, 0x7c6248, { castShadow: false }); leCabFloor.position.set(0, 0.03, -1.0);
const leCabBack = makeEnvBox(1.85, 2.90, 0.14, 0xf6ead0, { emissive: 0.24, castShadow: false }); leCabBack.position.set(0, 1.45, -1.95);
const leCabLeft = makeEnvBox(0.12, 2.90, 2.0, 0xd8c498, { emissive: 0.12, castShadow: false }); leCabLeft.position.set(-0.88, 1.45, -1.0);
const leCabRight = makeEnvBox(0.12, 2.90, 2.0, 0xd8c498, { emissive: 0.12, castShadow: false }); leCabRight.position.set(0.88, 1.45, -1.0);
const leCabCeil = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 1.90), new THREE.MeshBasicMaterial({ color: 0xfff8dc, side: THREE.DoubleSide }));
leCabCeil.rotation.x = Math.PI / 2; leCabCeil.position.set(0, 2.86, -1.0);
const leRail = makeEnvBox(1.50, 0.07, 0.08, 0xd4a644, { specStrength: 0.7 }); leRail.position.set(0, 1.05, -1.84);

const lobbyElevMat = createStylizedMat(0xc4cfd9, { shadowTint: 0x708092, specStrength: 0.45 });
const lobbyElevDoorL = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.88, 0.10), lobbyElevMat);
lobbyElevDoorL.position.set(-0.42, 1.44, 0.05); addComicEdges(lobbyElevDoorL, 20);
const lobbyElevDoorR = new THREE.Mesh(new THREE.BoxGeometry(0.84, 2.88, 0.10), lobbyElevMat);
lobbyElevDoorR.position.set(0.42, 1.44, 0.05); addComicEdges(lobbyElevDoorR, 20);

lobbyElevPivot.add(
  leShaftBack, leBackWall, leFrontWall, leHeader, leBaseboard, leFrontBase,
  leJambL, leJambR, leLintel, leNumSign, leCallPlate,
  leCabFloor, leCabBack, leCabLeft, leCabRight, leCabCeil, leRail,
  lobbyElevDoorL, lobbyElevDoorR
);
lobbyEnvGroup.add(lobbyElevPivot);

// ---- BACK WALL BASE, MAILROOM & RECEPTION DESK + 2F MEZZANINE BALCONY ----
const backSpan = lobbyRightX(-4.5) - lobbyLeftX(-4.5) + 1.0;
const backCenterX = (lobbyLeftX(-4.5) + lobbyRightX(-4.5)) * 0.5;
const lobbyBaseboard = makeEnvBox(backSpan, 0.26, 0.12, 0x5c4636, { castShadow: false });
lobbyBaseboard.position.set(backCenterX, 0.13, -4.25);
const lobbyBackLower = new THREE.Mesh(new THREE.BoxGeometry(backSpan, 1.85, 0.45), marbleWallMat);
lobbyBackLower.position.set(backCenterX, 0.925, -4.5);
const lobbyBackUpper = new THREE.Mesh(new THREE.BoxGeometry(backSpan, 1.25, 0.45), marbleWallMat);
lobbyBackUpper.position.set(backCenterX, 5.65, -4.5);
lobbyEnvGroup.add(lobbyBaseboard, lobbyBackLower, lobbyBackUpper);

// Left lobby wall corner + mailboxes + wall sconces
const leftMarbleCorner = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.25, 0.48), marbleWallMat);
leftMarbleCorner.position.set(2.9, 3.45, -4.5);
lobbyEnvGroup.add(leftMarbleCorner);

// Brass Apartment Mailboxes Wall Panel (matching reference!)
const mailboxTex = makeCanvasTex(256, 256, (ctx, cw, ch) => {
  ctx.fillStyle = '#9aa6b2'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#202834'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = '#c4cdd6';
      ctx.fillRect(14 + c * 58, 16 + r * 45, 50, 38);
      ctx.strokeRect(14 + c * 58, 16 + r * 45, 50, 38);
      ctx.fillStyle = '#364250';
      ctx.fillRect(22 + c * 58, 24 + r * 45, 34, 6);
      ctx.fillStyle = '#f6e5ba'; ctx.fillRect(23 + c * 58, 35 + r * 45, 23, 13);
      ctx.fillStyle = '#303744'; ctx.font = 'bold 9px sans-serif';
      ctx.fillText(String(301 + r * 4 + c), 26 + c * 58, 45 + r * 45);
      ctx.fillStyle = '#5d6670'; ctx.beginPath();
      ctx.arc(54 + c * 58, 42 + r * 45, 3, 0, Math.PI * 2); ctx.fill();
    }
  }
});
const mailWall = makeEnvBox(2.2, 1.85, 0.14, 0xffffff, { map: mailboxTex, castShadow: false });
mailWall.position.set(2.8, 2.35, -4.18);
const lockerTex = makeCanvasTex(256, 192, (ctx, cw, ch) => {
  ctx.fillStyle = '#b48250'; ctx.fillRect(0, 0, cw, ch);
  ctx.strokeStyle = '#3c2614'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, cw - 6, ch - 6);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#c4925e' : '#aa7846';
      ctx.fillRect(10 + c * 60, 10 + r * 58, 52, 50);
      ctx.strokeRect(10 + c * 60, 10 + r * 58, 52, 50);
      ctx.fillStyle = '#3c2a1b';
      ctx.beginPath(); ctx.arc(54 + c * 60, 35 + r * 58, 3.5, 0, Math.PI * 2); ctx.fill();
    }
  }
});
const parcelLockers = makeEnvBox(3.4, 2.25, 0.28, 0xffffff, { map: lockerTex, shadowTint: 0x6c4c28, castShadow: false });
parcelLockers.position.set(11.6, 1.65, -4.16);
lobbyEnvGroup.add(mailWall, parcelLockers);

// Iconic Curved Reception Desk & Monitors + "RECEPTION" Plaque
const receptionSignTex = makeCanvasTex(256, 64, (ctx) => {
  ctx.fillStyle = '#1d2634'; ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#d4a644'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, 248, 56);
  ctx.fillStyle = '#fff5e0'; ctx.font = 'bold 34px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('RECEPTION', 128, 43);
});
const recBase = makeEnvBox(4.8, 1.12, 1.15, 0x8e5c34, { shadowTint: 0x4c2e16 });
recBase.position.set(7.2, 0.56, -3.15);
const recFrontTex = makeCanvasTex(512, 128, (ctx, w, h) => {
  const wood = ctx.createLinearGradient(0, 0, 0, h);
  wood.addColorStop(0, '#a16e48');
  wood.addColorStop(1, '#70462e');
  ctx.fillStyle = wood; ctx.fillRect(0, 0, w, h);
  for (let x = 10; x < w - 9; x += 12) {
    ctx.fillStyle = '#523522'; ctx.fillRect(x, 12, 3, h - 22);
    ctx.fillStyle = '#c08b5b'; ctx.fillRect(x + 3, 12, 2, h - 22);
  }
  ctx.strokeStyle = '#583b29'; ctx.lineWidth = 9; ctx.strokeRect(5, 5, w - 10, h - 10);
  ctx.fillStyle = '#c29a58'; ctx.fillRect(10, 8, w - 20, 3);
});
const recFront = new THREE.Mesh(
  new THREE.PlaneGeometry(4.70, 1.06),
  createStylizedMat(0xffffff, { map: recFrontTex, rimStrength: 0.06 })
);
recFront.position.set(7.2, 0.56, -2.57);
const recTop = makeEnvBox(5.0, 0.12, 1.32, 0xf2ebe0, { shadowTint: 0x9c8e7e, specStrength: 0.3 });
recTop.position.set(7.2, 1.16, -3.15);
const recSign = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 0.36), new THREE.MeshBasicMaterial({ map: receptionSignTex }));
recSign.position.set(8.4, 0.80, -2.56);
lobbyEnvGroup.add(recBase, recFront, recTop, recSign);
[6.1, 8.2].forEach((mx) => {
  const mon = makeEnvBox(0.68, 0.44, 0.08, 0x202a38); mon.position.set(mx, 1.48, -3.05);
  const scr = makeEnvBox(0.58, 0.34, 0.02, 0x8ad4f5, { emissive: 0.2 }); scr.position.set(mx, 1.48, -3.0);
  lobbyEnvGroup.add(mon, scr);
});

// 2nd-Floor Mezzanine Balcony overlooking the Left Lobby (matching reference!)
const mezzDeck = makeEnvBox(13.5, 0.32, 2.2, 0xe8dfd0, { shadowTint: 0x9e9080 });
mezzDeck.position.set(6.8, 4.15, -3.45);
const mezzGlass = new THREE.Mesh(
  new THREE.BoxGeometry(13.4, 0.92, 0.08),
  new THREE.MeshBasicMaterial({ color: 0xbfe4ff, transparent: true, opacity: 0.42 })
);
mezzGlass.position.set(6.8, 4.75, -2.40);
const mezzRail = makeEnvBox(13.5, 0.08, 0.10, 0x455668, { specStrength: 0.4 });
mezzRail.position.set(6.8, 5.22, -2.40);
lobbyEnvGroup.add(mezzDeck, mezzGlass, mezzRail);
for (let rx = 1.2; rx <= 13.0; rx += 2.8) {
  const post = makeEnvBox(0.08, 0.96, 0.10, 0x455668);
  post.position.set(rx, 4.75, -2.40);
  lobbyEnvGroup.add(post);
}

// ---- EXTENDED MARBLE LOBBY WINDOWS, COLUMNS, SOFAS & CEILING LIGHTS (x = 14 .. 51) ----
const lobbyWindows = [];
const lobbyDoors = [];

function buildLobbySconce(x) {
  const g = new THREE.Group();
  const plate = makeEnvBox(0.20, 0.46, 0.06, 0x3b4450, { castShadow: false });
  const shade = makeEnvBox(0.26, 0.32, 0.14, 0xfff5d4, { emissive: 0.55, castShadow: false });
  shade.position.set(0, 0.03, 0.08);
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), sunPoolMat);
  halo.position.set(0, 0.05, 0.18);
  g.add(plate, shade, halo);
  g.position.set(x, 2.95, -4.16);
  lobbyEnvGroup.add(g);
}
buildLobbySconce(1.4);

function buildLobbySofa(x, z = -3.05) {
  const base = makeEnvBox(2.4, 0.42, 0.92, 0xcbb89d, { shadowTint: 0x7e6d58 }); base.position.set(x, 0.21, z);
  const back = makeEnvBox(2.4, 0.52, 0.24, 0xd8c6ac, { shadowTint: 0x8a7862 }); back.position.set(x, 0.64, z - 0.34);
  const armL = makeEnvBox(0.26, 0.40, 0.92, 0xd8c6ac, { shadowTint: 0x8a7862 }); armL.position.set(x - 1.08, 0.54, z);
  const armR = makeEnvBox(0.26, 0.40, 0.92, 0xd8c6ac, { shadowTint: 0x8a7862 }); armR.position.set(x + 1.08, 0.54, z);
  lobbyEnvGroup.add(base, back, armL, armR);
}

// Panoramic Floor-to-Ceiling Glass Window Bays & Cream Marble Columns (14 .. 51)
for (let bay = 0; bay < 4; bay++) {
  const bx = 14.5 + bay * 9.4;
  // Tall fluted cream marble structural pillar before window bay
  const col = new THREE.Mesh(new THREE.BoxGeometry(1.45, 6.25, 0.54), marbleWallMat);
  col.position.set(bx, 3.125, -4.34); addComicEdges(col, 20);
  lobbyEnvGroup.add(col);
  buildLobbySconce(bx);

  const winSpan = 7.4;
  const wxStart = bx + 1.1;
  const sill = makeEnvBox(winSpan + 0.3, 0.16, 0.62, 0x455668, { castShadow: false });
  sill.position.set(wxStart + winSpan * 0.5, 1.85, -4.44);
  const topR = makeEnvBox(winSpan + 0.3, 0.16, 0.62, 0x455668, { castShadow: false });
  topR.position.set(wxStart + winSpan * 0.5, 5.05, -4.44);
  lobbyEnvGroup.add(sill, topR);

  for (let gx = wxStart + 0.95; gx < wxStart + winSpan; gx += 1.85) {
    const mul = makeEnvBox(0.16, 3.22, 0.52, 0x3b4c5e, { castShadow: false });
    mul.position.set(gx - 0.92, 3.45, -4.44);
    lobbyEnvGroup.add(mul);

    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.70, 3.04),
      new THREE.MeshBasicMaterial({ map: windowGlassTex, transparent: true, depthWrite: false })
    );
    glass.position.set(gx, 3.45, -4.48);

    const brokenGroup = new THREE.Group();
    brokenGroup.position.set(gx, 3.45, -4.42);
    brokenGroup.visible = false;
    [[-0.62, -1.15, 0.30, 0.48, 0.25], [0.62, -1.15, 0.30, 0.48, -0.35], [-0.58, 1.15, 0.28, 0.44, -0.3], [0.58, 1.15, 0.28, 0.44, 0.4]].forEach(([sx, sy, sw, sh, sr]) => {
      const jag = new THREE.Mesh(
        new THREE.ConeGeometry(sw * 0.5, sh, 3),
        new THREE.MeshBasicMaterial({ color: 0xdaf2ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
      );
      jag.position.set(sx, sy, 0);
      jag.rotation.z = sr;
      brokenGroup.add(jag);
    });
    lobbyEnvGroup.add(glass, brokenGroup);
    lobbyWindows.push({ x: gx, glass, brokenGroup, broken: false });
  }

  // Lounge sofas & lush potted lobby palms along hall
  if (bay % 2 === 0) {
    buildLobbySofa(wxStart + 2.8, -3.10);
    buildPlant(wxStart + 5.6, -3.35, 1.15, lobbyEnvGroup, 0);
  } else {
    buildPlant(wxStart + 1.8, -3.35, 1.15, lobbyEnvGroup, 0);
    buildLobbySofa(wxStart + 4.8, -3.10);
  }

  // Sunlight pool on marble floor
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 4.4), sunPoolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(wxStart + winSpan * 0.5, 0.011, -0.4);
  lobbyEnvGroup.add(pool);
}

// End marble column & ceiling skylight coffers
const endPillar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 6.25, 0.54), marbleWallMat);
endPillar.position.set(52.2, 3.125, -4.34); addComicEdges(endPillar, 20);
lobbyEnvGroup.add(endPillar);
buildLobbySconce(52.2);

for (let cx = 4.0; cx <= 52.0; cx += 6.0) {
  const beam = makeEnvBox(0.32, 0.28, 11.4, 0xd8d0c4, { castShadow: false });
  beam.position.set(cx, 6.10, 0.2);
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.65), new THREE.MeshBasicMaterial({ color: 0xfff8e6 }));
  lamp.position.set(cx + 3.0, 6.22, -0.5);
  lobbyEnvGroup.add(beam, lamp);
}

// Foreground subtle planters (low off-lane)
buildPlant(14.5, 5.15, 0.92, lobbyEnvGroup, 0);
buildPlant(33.5, 5.15, 0.92, lobbyEnvGroup, 0);
buildPlant(48.5, 5.15, 0.92, lobbyEnvGroup, 0);

// ---- RIGHT EXIT: GLASS REVOLVING DOOR & DOUBLE STREET DOORS ----
const lobbyExitPivot = new THREE.Group();
lobbyExitPivot.position.set(LOBBY_EXIT_X0, 0, -0.35);
lobbyExitPivot.rotation.y = LOBBY_THETA_R;

const exitBackWall = new THREE.Mesh(new THREE.BoxGeometry(3.8, 6.25, 0.44), marbleWallMat);
exitBackWall.position.set(-3.1, 3.125, 0); addComicEdges(exitBackWall, 20);
const exitHeader = makeEnvBox(3.6, 2.85, 0.44, 0x455668, { castShadow: false });
exitHeader.position.set(0.3, 4.82, 0);
const exitSideGlass = new THREE.Mesh(
  new THREE.BoxGeometry(5.8, 3.40, 0.14),
  new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.36 })
);
exitSideGlass.position.set(4.5, 1.70, 0);

// Metallic cylindrical revolving door canopy & 4 rotating glass wings!
const revCanopy = new THREE.Mesh(
  new THREE.CylinderGeometry(1.36, 1.36, 0.42, 20),
  createStylizedMat(0x8896a4, { specStrength: 0.55 })
);
revCanopy.position.set(0, 3.15, 0); addComicEdges(revCanopy, 20);

const lobbyRevolvingDoor = new THREE.Group();
lobbyRevolvingDoor.position.set(0, 0, 0);
const revCore = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 2.95, 10), createStylizedMat(0x52606e));
revCore.position.y = 1.475;
lobbyRevolvingDoor.add(revCore);
for (let w = 0; w < 4; w++) {
  const wing = new THREE.Group();
  wing.rotation.y = (w * Math.PI) / 2;
  const pane = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 2.85, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xcbeeff, transparent: true, opacity: 0.44 })
  );
  pane.position.set(0.60, 1.44, 0);
  const frameR = makeEnvBox(0.08, 2.90, 0.08, 0x627080); frameR.position.set(1.18, 1.45, 0);
  wing.add(pane, frameR);
  lobbyRevolvingDoor.add(wing);
}

// Curved clear enclosure arcs around revolving door
const revPostL = makeEnvBox(0.16, 3.10, 0.22, 0x6c7c8c); revPostL.position.set(-1.32, 1.55, 0);
const revPostR = makeEnvBox(0.16, 3.10, 0.22, 0x6c7c8c); revPostR.position.set(1.32, 1.55, 0);

// Sunny daytime city skyline visible outside the glass exit!
const streetSidewalk = makeEnvBox(6.0, 0.04, 14.0, 0xc8c2b8, { castShadow: false });
streetSidewalk.position.set(0, 0.02, -3.5);

// Distant bright daytime skyline buildings seen through lobby panoramic windows & exit glass
const lobbyBldgCols = [0xc2d4e4, 0xd8cdb8, 0xb8cade, 0xe0d2be];
for (let bi = 0; bi < 14; bi++) {
  const bh = 10 + (bi % 4) * 3.5;
  const bw = 4.2 + (bi % 3) * 1.4;
  const bldg = makeEnvBox(bw, bh, 2.5, lobbyBldgCols[bi % lobbyBldgCols.length], { castShadow: false, edges: false });
  bldg.position.set(bi * 5.2 - 2, bh * 0.5 - 2.0, -16.5 - (bi % 2) * 3.5);
  lobbyEnvGroup.add(bldg);
}

lobbyExitPivot.add(
  exitBackWall, exitHeader, exitSideGlass, revCanopy, lobbyRevolvingDoor,
  revPostL, revPostR, streetSidewalk
);
lobbyEnvGroup.add(lobbyExitPivot);

  Object.assign(DB, {
    lobbyElevDoorL,
    lobbyElevDoorR,
    lobbyWindows,
    lobbyDoors,
    lobbyRevolvingDoor,
    lobbyExitTriggerX: 52.8,
  });
})(window.DailyBrawl);
