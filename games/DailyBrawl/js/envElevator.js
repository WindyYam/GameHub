// ============================================================
// ELEVATOR STAGE (Oak-Paneled Luxury Cab + Left/Right Doors + Center Observation Window)
// ============================================================
(function (DB) {
  'use strict';
  const {
    elevatorEnvGroup, createStylizedMat, makeCanvasTex,
    roundRect, addComicEdges, windowGlassTex, floorAOTex
  } = DB;

  const SLOPE = 0.08;
  const WALL_ANGLE = Math.atan(SLOPE);
  const Z_BACK = -4.28;
  const Z_FRONT = 5.50;
  const DEPTH = Z_FRONT - Z_BACK;
  const BACK_L_X = 3.15;
  const BACK_R_X = 14.85;
  const leftWallX = (z) => BACK_L_X - SLOPE * (z - Z_BACK);
  const rightWallX = (z) => BACK_R_X + SLOPE * (z - Z_BACK);

  const elevCabGroup = new THREE.Group();
  const elevOutsideScrollGroup = new THREE.Group();
  elevatorEnvGroup.add(elevOutsideScrollGroup, elevCabGroup);

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (withEdges) addComicEdges(mesh, 22, false);
    return mesh;
  }

  // ---- Crisp Procedural Textures ----
  // Cream/ivory large stone porcelain tiles matching the reference floor
  const elevTileTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#e6ddd0';
    ctx.fillRect(0, 0, w, h);
    const tiles = 2;
    const step = w / tiles;
    for (let ty = 0; ty < tiles; ty++) {
      for (let tx = 0; tx < tiles; tx++) {
        const g = ctx.createLinearGradient(tx * step, ty * step, (tx + 1) * step, (ty + 1) * step);
        const shade = (tx + ty) % 2 === 0 ? ['#ece4d8', '#ddd2c2'] : ['#e8dfd2', '#dad0c0'];
        g.addColorStop(0, shade[0]);
        g.addColorStop(1, shade[1]);
        ctx.fillStyle = g;
        ctx.fillRect(tx * step + 2, ty * step + 2, step - 4, step - 4);
      }
    }
    // Crisp dark-warm grout seams
    ctx.strokeStyle = 'rgba(110, 96, 82, 0.52)';
    ctx.lineWidth = 4;
    for (let i = 0; i <= tiles; i++) {
      const p = i * step;
      ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(w, p); ctx.stroke();
    }
    // Subtle tile highlight bevel
    ctx.strokeStyle = 'rgba(255, 252, 245, 0.45)';
    ctx.lineWidth = 2;
    for (let ty = 0; ty < tiles; ty++) {
      for (let tx = 0; tx < tiles; tx++) {
        ctx.strokeRect(tx * step + 6, ty * step + 6, step - 12, step - 12);
      }
    }
  });
  elevTileTex.wrapS = elevTileTex.wrapT = THREE.RepeatWrapping;
  elevTileTex.repeat.set(3.2, 2.6);

  // Warm honey-oak vertical paneling matching the reference walls
  const elevOakTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#c68854');
    g.addColorStop(0.5, '#d49662');
    g.addColorStop(1, '#ba7c48');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Fine vertical wood grain streaks
    for (let i = 0; i < 90; i++) {
      const gx = (i * 17) % w;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(110, 62, 26, 0.14)' : 'rgba(245, 200, 150, 0.10)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(gx + 3, h * 0.33, gx - 3, h * 0.66, gx, h);
      ctx.stroke();
    }
    // Crisp architectural vertical panel seam lines (4 panels across texture)
    ctx.strokeStyle = '#623818';
    ctx.lineWidth = 4;
    for (let px = 0; px <= w; px += 128) {
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 224, 185, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px + 3, 0); ctx.lineTo(px + 3, h); ctx.stroke();
      ctx.strokeStyle = '#623818';
      ctx.lineWidth = 4;
    }
    // Horizontal mid-rail trim groove behind handrail
    ctx.fillStyle = 'rgba(90, 48, 20, 0.24)';
    ctx.fillRect(0, h * 0.74, w, 6);
  });
  elevOakTex.wrapS = elevOakTex.wrapT = THREE.RepeatWrapping;

  const steelDoorTex = makeCanvasTex(256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#bfc7d1');
    g.addColorStop(0.45, '#dde3eb');
    g.addColorStop(1, '#9ca6b4');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Brushed metallic vertical sheen streaks
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(w * 0.22, 0, 22, h);
    ctx.fillStyle = 'rgba(70,84,102,0.14)';
    ctx.fillRect(w * 0.65, 0, 14, h);
    ctx.strokeStyle = '#384352';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  });

  const hallWallTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#ddd6ca';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c8bfb2';
    ctx.fillRect(0, h * 0.68, w, h * 0.32);
    ctx.strokeStyle = '#8b8278';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
  });

  const ventTex = makeCanvasTex(192, 112, (ctx, w, h) => {
    ctx.fillStyle = '#8a94a0';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#39424e';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    for (let y = 18; y < h - 14; y += 14) {
      ctx.fillStyle = '#2d3540';
      ctx.fillRect(14, y, w - 28, 6);
      ctx.fillStyle = '#bcc5d0';
      ctx.fillRect(14, y + 6, w - 28, 3);
    }
  });

  const oakMat = createStylizedMat(0xffffff, { map: elevOakTex, shadowTint: 0x7e5032, specStrength: 0.14, envAO: 0.42 });
  const oakSideMat = createStylizedMat(0xffffff, { map: elevOakTex.clone(), shadowTint: 0x7e5032, specStrength: 0.14, envAO: 0.42 });
  oakSideMat.uniforms.uMap.value.needsUpdate = true;
  const chromeMat = createStylizedMat(0xc4cdd8, { shadowTint: 0x627082, specStrength: 0.68, specPower: 32, envAO: 0.32 });
  const darkTrimMat = createStylizedMat(0x28303d, { shadowTint: 0x141820, specStrength: 0.35 });
  const creamCeilMat = createStylizedMat(0xf4efe6, { shadowTint: 0xbcb4a8, specStrength: 0.10, envAO: 0.30 });
  const warmBulbMat = createStylizedMat(0xfff9e2, { emissive: 0.95 });
  const doorSteelMat = createStylizedMat(0xffffff, { map: steelDoorTex, shadowTint: 0x647284, specStrength: 0.55, envAO: 0.35 });
  const glassTex = windowGlassTex || makeCanvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(185, 228, 250, 0.18)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72); ctx.lineTo(w * 0.72, 0); ctx.lineTo(w * 0.90, 0); ctx.lineTo(0, h * 0.90);
    ctx.closePath(); ctx.fill();
  });
  const obsGlassMat = createStylizedMat(0xdcf3ff, {
    map: glassTex,
    shadowTint: 0x8cc2de,
    specStrength: 0.72,
    specPower: 40,
    transparent: true,
    alpha: 0.18,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  // Helper: trapezoid horizontal slab (floor & ceiling matched strictly inside cab bounds)
  function makeTrapezoidSlab(yBot, yTop, mat, uScale = 1, vScale = 1) {
    const xLB = leftWallX(Z_BACK), xRB = rightWallX(Z_BACK);
    const xLF = leftWallX(Z_FRONT), xRF = rightWallX(Z_FRONT);
    const shape = new THREE.Shape();
    shape.moveTo(xLB, -Z_BACK);
    shape.lineTo(xRB, -Z_BACK);
    shape.lineTo(xRF, -Z_FRONT);
    shape.lineTo(xLF, -Z_FRONT);
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, { depth: yTop - yBot, bevelEnabled: false });
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    const uv = geom.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      uv.setXY(i, ((pos.getX(i) - 2.5) / 13.0) * uScale, ((pos.getZ(i) - Z_BACK) / DEPTH) * vScale);
    }
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.y = yBot;
    mesh.receiveShadow = true;
    return mesh;
  }

  // ---- Cab Tiled Floor & Decorative Papers ----
  const elevFloorMesh = makeTrapezoidSlab(-0.10, 0.0, createStylizedMat(0xffffff, { map: elevTileTex, shadowTint: 0x9b9286, specStrength: 0.24, envAO: 0.35 }), 1.2, 1.2);
  const elevUnderDeck = makeTrapezoidSlab(-0.42, -0.10, darkTrimMat, 1, 1);
  elevCabGroup.add(elevUnderDeck, elevFloorMesh);

  if (floorAOTex) {
    const backAO = new THREE.Mesh(
      new THREE.PlaneGeometry(11.7, 1.3),
      new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.42, depthWrite: false })
    );
    backAO.rotation.x = -Math.PI / 2;
    backAO.position.set(9.0, 0.006, Z_BACK + 0.62);
    elevCabGroup.add(backAO);
  }

  // Crisp scattered loose papers on the cream floor (decorative)
  const paperTex = makeCanvasTex(64, 80, (ctx, w, h) => {
    ctx.fillStyle = '#f8f6f0'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#94a3b8';
    for (let y = 14; y < h - 12; y += 11) ctx.fillRect(10, y, w - 20, 4);
  });
  const paperMat = new THREE.MeshBasicMaterial({ map: paperTex, side: THREE.DoubleSide });
  [
    [5.6, -2.1, 0.35], [4.9, 1.4, -0.42], [7.8, 1.9, 0.68],
    [10.2, 0.3, -0.25], [12.8, 1.5, 0.52], [11.6, -2.5, -0.75]
  ].forEach(([px, pz, rot]) => {
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.54), paperMat);
    sheet.rotation.set(-Math.PI / 2, 0, rot);
    sheet.position.set(px, 0.008, pz);
    elevCabGroup.add(sheet);
  });

  // ---- Cream Architectural Coffered Ceiling + Recessed Round Downlights ----
  const ceilSlab = makeTrapezoidSlab(5.48, 5.82, creamCeilMat, 1, 1);
  elevCabGroup.add(ceilSlab);
  // Subtle recessed inner ceiling tray cornice & glowing warm studio spotlights
  elevCabGroup.add(boxAt(11.8, 0.16, 0.32, 9.0, 5.42, Z_BACK + 0.14, chromeMat));
  const trayBorderL = boxAt(0.24, 0.16, DEPTH - 0.8, leftWallX(0) + 0.25, 5.42, 0.4, creamCeilMat);
  trayBorderL.rotation.y = -WALL_ANGLE;
  const trayBorderR = boxAt(0.24, 0.16, DEPTH - 0.8, rightWallX(0) - 0.25, 5.42, 0.4, creamCeilMat);
  trayBorderR.rotation.y = WALL_ANGLE;
  elevCabGroup.add(trayBorderL, trayBorderR);

  for (const lz of [-3.3, -0.8, 1.7]) {
    for (const lx of [5.4, 9.0, 12.6]) {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.06, 16), chromeMat);
      ring.position.set(lx, 5.47, lz);
      const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 16), warmBulbMat);
      bulb.position.set(lx, 5.465, lz);
      elevCabGroup.add(ring, bulb);
    }
  }

  // ---- Back Wall: Warm Oak Paneling + Cutout for Wide Central Observation Window ----
  const WIN_L = 5.55;
  const WIN_R = 12.45;
  const WIN_B = 1.98;
  const WIN_T = 4.18;
  const WIN_W = WIN_R - WIN_L;
  const WIN_H = WIN_T - WIN_B;

  elevCabGroup.add(
    // Lower dado oak wall (full width 3.15..14.85)
    boxAt(BACK_R_X - BACK_L_X, WIN_B, 0.22, 9.0, WIN_B * 0.5, Z_BACK, oakMat),
    // Upper oak header above window
    boxAt(BACK_R_X - BACK_L_X, 5.48 - WIN_T, 0.22, 9.0, (5.48 + WIN_T) * 0.5, Z_BACK, oakMat),
    // Left oak pier beside window
    boxAt(WIN_L - BACK_L_X, WIN_H, 0.22, (BACK_L_X + WIN_L) * 0.5, (WIN_B + WIN_T) * 0.5, Z_BACK, oakMat),
    // Right oak pier beside window
    boxAt(BACK_R_X - WIN_R, WIN_H, 0.22, (WIN_R + BACK_R_X) * 0.5, (WIN_B + WIN_T) * 0.5, Z_BACK, oakMat),
    // Stainless steel baseboard kickplate
    boxAt(BACK_R_X - BACK_L_X, 0.18, 0.25, 9.0, 0.09, Z_BACK + 0.02, chromeMat)
  );

  // Stainless steel beveled window surround + transparent window glass
  elevCabGroup.add(
    boxAt(WIN_W + 0.28, 0.14, 0.28, 9.0, WIN_T + 0.04, Z_BACK + 0.02, chromeMat),
    boxAt(WIN_W + 0.28, 0.16, 0.30, 9.0, WIN_B - 0.04, Z_BACK + 0.02, chromeMat),
    boxAt(0.14, WIN_H + 0.14, 0.28, WIN_L - 0.04, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.02, chromeMat),
    boxAt(0.14, WIN_H + 0.14, 0.28, WIN_R + 0.04, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.02, chromeMat)
  );
  const centerGlass = new THREE.Mesh(new THREE.PlaneGeometry(WIN_W - 0.06, WIN_H - 0.06), obsGlassMat);
  centerGlass.position.set(9.0, (WIN_B + WIN_T) * 0.5, Z_BACK);
  elevCabGroup.add(centerGlass);

  // Louvered metal HVAC vents (top left & right of back wall)
  const ventMat = createStylizedMat(0xffffff, { map: ventTex, specStrength: 0.45 });
  elevCabGroup.add(
    boxAt(1.32, 0.68, 0.06, 4.35, 4.66, Z_BACK + 0.12, ventMat),
    boxAt(1.32, 0.68, 0.06, 13.65, 4.66, Z_BACK + 0.12, ventMat)
  );

  const servicePanelTex = makeCanvasTex(192, 256, (ctx, w, h) => {
    const steel = ctx.createLinearGradient(0, 0, w, h);
    steel.addColorStop(0, '#e2e7ea');
    steel.addColorStop(1, '#8996a3');
    ctx.fillStyle = steel; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#38424c'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#26313c'; ctx.fillRect(20, 23, w - 40, 42);
    ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#f1f5f8'; ctx.fillText('INTERCOM', w / 2, 51);
    ctx.fillStyle = '#46535e';
    for (let y = 84; y <= 124; y += 10) ctx.fillRect(48, y, 96, 4);
    ctx.fillStyle = '#303945'; ctx.beginPath(); ctx.arc(w / 2, 172, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e0a74c'; ctx.beginPath(); ctx.arc(w / 2, 172, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27313b'; ctx.fillText('CALL', w / 2, 222);
  });
  const servicePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.63, 0.84),
    new THREE.MeshBasicMaterial({ map: servicePanelTex })
  );
  servicePanel.position.set(13.65, 2.75, Z_BACK + 0.125);
  elevCabGroup.add(servicePanel);

  const kickPanelTex = makeCanvasTex(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#5d412b'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#b58a59'; ctx.fillRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#896340'; ctx.fillRect(13, 13, w - 26, h - 26);
    ctx.strokeStyle = '#c6a17a'; ctx.lineWidth = 2; ctx.strokeRect(16, 16, w - 32, h - 32);
  });
  const kickPanelGeo = new THREE.PlaneGeometry(2.04, 0.68);
  const kickPanelMat = new THREE.MeshBasicMaterial({ map: kickPanelTex });
  for (const x of [4.4, 6.7, 9, 11.3, 13.6]) {
    const kickPanel = new THREE.Mesh(kickPanelGeo, kickPanelMat);
    kickPanel.position.set(x, 0.64, Z_BACK + 0.115);
    elevCabGroup.add(kickPanel);
  }

  // Continuous brushed chrome handrail along back wall
  elevCabGroup.add(boxAt(BACK_R_X - BACK_L_X - 0.36, 0.09, 0.09, 9.0, 1.15, Z_BACK + 0.18, chromeMat));
  for (const bx of [4.2, 6.6, 9.0, 11.4, 13.8]) {
    elevCabGroup.add(boxAt(0.08, 0.08, 0.16, bx, 1.15, Z_BACK + 0.11, chromeMat));
  }

  // ---- Dynamic Center Digital LED Display ("v FL 6") above Center Window ----
  const elevSignCanvas = document.createElement('canvas');
  elevSignCanvas.width = 256;
  elevSignCanvas.height = 96;
  const elevSignCtx = elevSignCanvas.getContext('2d');
  const elevSignTex = new THREE.CanvasTexture(elevSignCanvas);
  elevSignTex.colorSpace = THREE.SRGBColorSpace;
  const elevSignFrame = boxAt(2.28, 0.68, 0.16, 9.0, 4.78, Z_BACK + 0.14, darkTrimMat);
  const elevSignTrim = boxAt(2.34, 0.74, 0.12, 9.0, 4.78, Z_BACK + 0.11, chromeMat);
  const elevSignFace = new THREE.Mesh(new THREE.PlaneGeometry(2.06, 0.52), new THREE.MeshBasicMaterial({ map: elevSignTex }));
  elevSignFace.position.set(9.0, 4.78, Z_BACK + 0.225);
  elevCabGroup.add(elevSignTrim, elevSignFrame, elevSignFace);

  // Small door header signs for Left & Right elevator doors too
  const smallSignCanvas = document.createElement('canvas');
  smallSignCanvas.width = 128; smallSignCanvas.height = 48;
  const smallSignCtx = smallSignCanvas.getContext('2d');
  const smallSignTex = new THREE.CanvasTexture(smallSignCanvas);
  smallSignTex.colorSpace = THREE.SRGBColorSpace;

  function setElevatorDisplayFloor(label, arrowDown = true, statusText = '') {
    const ctx = elevSignCtx;
    ctx.fillStyle = '#18141c';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#525c6a'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, 252, 92);

    ctx.fillStyle = arrowDown ? '#ff9f2e' : '#2ee88a';
    ctx.beginPath();
    if (arrowDown) {
      ctx.moveTo(40, 68); ctx.lineTo(22, 32); ctx.lineTo(58, 32);
    } else {
      ctx.moveTo(40, 26); ctx.lineTo(22, 62); ctx.lineTo(58, 62);
    }
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#ffbc42';
    ctx.font = 'bold 46px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textLabel = label === 'G' ? 'FL G' : `FL ${label}`;
    ctx.fillText(textLabel, 148, 44);
    ctx.fillStyle = '#f8d294';
    ctx.font = 'bold 13px sans-serif';
    if (statusText) ctx.fillText(statusText, 148, 78);
    elevSignTex.needsUpdate = true;

    // Small door indicator displays above Left & Right elevator doors
    smallSignCtx.fillStyle = '#18141c';
    smallSignCtx.fillRect(0, 0, 128, 48);
    smallSignCtx.fillStyle = '#ffbc42';
    smallSignCtx.font = 'bold 28px monospace';
    smallSignCtx.textAlign = 'center';
    smallSignCtx.textBaseline = 'middle';
    smallSignCtx.fillText(String(label), 64, 25);
    smallSignTex.needsUpdate = true;
  }
  setElevatorDisplayFloor('6', true, 'DESCENDING');

  // ---- Angled Left & Right Oak Walls WITH Real Elevator Doorways & Hallways Behind! ----
  const DOOR_CZ = -1.95; // center Z of both elevator doorways
  const DOOR_W = 2.60;
  const DOOR_H = 4.10;
  const DOOR_Z0 = DOOR_CZ - DOOR_W * 0.5; // -3.25
  const DOOR_Z1 = DOOR_CZ + DOOR_W * 0.5; // -0.65

  function buildAngledDoorWall(isLeft) {
    const g = new THREE.Group();
    const midZ = (Z_BACK + Z_FRONT) * 0.5;
    const midX = isLeft ? leftWallX(midZ) : rightWallX(midZ);
    g.position.set(midX, 0, midZ);
    g.rotation.y = isLeft ? -WALL_ANGLE : WALL_ANGLE;

    const toLocalZ = (wz) => (wz - midZ) / Math.cos(WALL_ANGLE);
    const zBackLoc = toLocalZ(Z_BACK);
    const zDoor0 = toLocalZ(DOOR_Z0);
    const zDoor1 = toLocalZ(DOOR_Z1);
    const zDoorMid = (zDoor0 + zDoor1) * 0.5;
    const zFrontLoc = toLocalZ(Z_FRONT);
    const inSign = isLeft ? 1 : -1;

    // Wall piers framing the open doorway (so there is a genuine open hole into the corridor!)
    const backPierLen = zDoor0 - zBackLoc;
    const frontPierLen = zFrontLoc - zDoor1;
    g.add(
      boxAt(0.22, 5.48, backPierLen, 0, 2.74, (zBackLoc + zDoor0) * 0.5, oakSideMat),
      boxAt(0.22, 5.48, frontPierLen, 0, 2.74, (zDoor1 + zFrontLoc) * 0.5, oakSideMat),
      boxAt(0.22, 5.48 - DOOR_H, DOOR_W + 0.12, 0, (5.48 + DOOR_H) * 0.5, zDoorMid, oakSideMat),
      // Stainless baseboard along wall sections
      boxAt(0.25, 0.18, backPierLen, inSign * 0.02, 0.09, (zBackLoc + zDoor0) * 0.5, chromeMat),
      boxAt(0.25, 0.18, frontPierLen, inSign * 0.02, 0.09, (zDoor1 + zFrontLoc) * 0.5, chromeMat)
    );

    // Chrome handrails on back & front piers
    g.add(
      boxAt(0.09, 0.09, backPierLen - 0.16, inSign * 0.18, 1.15, (zBackLoc + zDoor0) * 0.5, chromeMat),
      boxAt(0.09, 0.09, frontPierLen - 0.35, inSign * 0.18, 1.15, (zDoor1 + zFrontLoc) * 0.5, chromeMat)
    );

    // Brushed stainless elevator doorway portal frame
    g.add(
      boxAt(0.34, DOOR_H + 0.16, 0.18, inSign * 0.04, DOOR_H * 0.5 + 0.05, zDoor0 - 0.06, chromeMat),
      boxAt(0.34, DOOR_H + 0.16, 0.18, inSign * 0.04, DOOR_H * 0.5 + 0.05, zDoor1 + 0.06, chromeMat),
      boxAt(0.36, 0.22, DOOR_W + 0.30, inSign * 0.04, DOOR_H + 0.08, zDoorMid, chromeMat)
    );

    // Overhead digital floor display above doorway
    g.add(boxAt(0.14, 0.42, 0.88, inSign * 0.14, DOOR_H + 0.56, zDoorMid, darkTrimMat));
    const ledFace = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.28), new THREE.MeshBasicMaterial({ map: smallSignTex }));
    ledFace.rotation.y = isLeft ? Math.PI * 0.5 : -Math.PI * 0.5;
    ledFace.position.set(inSign * 0.215, DOOR_H + 0.56, zDoorMid);
    g.add(ledFace);

    // Call / Floor button control panel beside jamb
    const btnPlate = boxAt(0.06, 0.92, 0.26, inSign * 0.13, 1.88, isLeft ? (zDoor0 - 0.28) : (zDoor1 + 0.30), chromeMat);
    g.add(btnPlate);
    for (let bi = 0; bi < (isLeft ? 4 : 2); bi++) {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 12), bi === 0 ? warmBulbMat : darkTrimMat);
      btn.rotation.z = Math.PI / 2;
      btn.position.set(inSign * 0.165, 2.15 - bi * 0.16, isLeft ? (zDoor0 - 0.28) : (zDoor1 + 0.30));
      g.add(btn);
    }

    // Twin sliding brushed stainless steel elevator doors
    const leafW = DOOR_W * 0.5 + 0.02;
    const doorA = boxAt(0.10, DOOR_H - 0.04, leafW, -inSign * 0.02, DOOR_H * 0.5, zDoorMid - leafW * 0.5, doorSteelMat);
    const doorB = boxAt(0.10, DOOR_H - 0.04, leafW, -inSign * 0.02, DOOR_H * 0.5, zDoorMid + leafW * 0.5, doorSteelMat);
    g.add(doorA, doorB);

    // Exterior bright corridor hallway behind doorway (visible when doors open!)
    const hallMat = createStylizedMat(0xffffff, { map: hallWallTex, shadowTint: 0x9c9288, specStrength: 0.15 });
    const hallFloorMat = createStylizedMat(0xd4ccbe, { shadowTint: 0x90887e });
    const hx = -inSign * 1.85;
    g.add(
      boxAt(3.6, 0.12, 4.4, hx, -0.06, zDoorMid, hallFloorMat, false),
      boxAt(3.6, 0.16, 4.4, hx, 4.55, zDoorMid, creamCeilMat, false),
      boxAt(0.16, 4.6, 4.4, -inSign * 3.55, 2.25, zDoorMid, hallMat),
      boxAt(3.6, 4.6, 0.16, hx, 2.25, zDoorMid - 2.1, hallMat),
      boxAt(3.6, 4.6, 0.16, hx, 2.25, zDoorMid + 2.1, hallMat),
      // Lit hallway doorway frame + warm sconce light inside vestibule
      boxAt(1.8, 0.12, 1.4, hx, 4.46, zDoorMid, warmBulbMat, false)
    );

    return { group: g, doorA, doorB, zDoorMid, leafW };
  }

  const leftWallObj = buildAngledDoorWall(true);
  const rightWallObj = buildAngledDoorWall(false);
  elevCabGroup.add(leftWallObj.group, rightWallObj.group);

  // ---- Exterior Scrolling Atrium / City Towers Behind Central Observation Window ----
  const STORY_H = 12.0;
  const girderMat = createStylizedMat(0x526174, { shadowTint: 0x2c3644, specStrength: 0.42 });
  const slabMat = createStylizedMat(0xb8c2ce, { shadowTint: 0x768292, specStrength: 0.25 });
  const outerGlassMat = createStylizedMat(0xd6eefc, { shadowTint: 0x84b6d4, transparent: true, alpha: 0.35, depthWrite: false });
  const litWinMat = createStylizedMat(0xffe7a8, { emissive: 0.85 });
  const skyWinMat = createStylizedMat(0xaad2ec, { emissive: 0.45 });

  // Guide steel mullions outside window
  for (const gx of [4.9, 13.1]) {
    elevOutsideScrollGroup.add(boxAt(0.24, 58.0, 0.24, gx, 14.0, Z_BACK - 1.1, girderMat));
  }

  for (let s = -1; s <= 3; s++) {
    const baseY = s * STORY_H;
    // Passing exterior building floor balcony + brushed steel handrail outside window!
    elevOutsideScrollGroup.add(boxAt(11.6, 0.46, 2.8, 9.0, baseY + 1.85, Z_BACK - 2.4, slabMat));
    elevOutsideScrollGroup.add(boxAt(11.0, 0.10, 0.10, 9.0, baseY + 2.85, Z_BACK - 1.25, chromeMat));
    elevOutsideScrollGroup.add(boxAt(11.0, 0.85, 0.06, 9.0, baseY + 2.40, Z_BACK - 1.25, outerGlassMat, false));

    // Distant illuminated office gallery / apartment tower windows scrolling past outside
    const bldgBack = boxAt(13.0, STORY_H - 0.3, 0.5, 9.0, baseY + STORY_H * 0.5, Z_BACK - 8.2, slabMat);
    elevOutsideScrollGroup.add(bldgBack);
    for (const wx of [5.4, 7.8, 10.2, 12.6]) {
      const wMat = ((s + Math.round(wx)) % 2 === 0) ? litWinMat : skyWinMat;
      elevOutsideScrollGroup.add(boxAt(1.85, 3.2, 0.18, wx, baseY + 5.2, Z_BACK - 7.88, wMat, false));
      elevOutsideScrollGroup.add(boxAt(1.85, 2.2, 0.18, wx, baseY + 9.4, Z_BACK - 7.88, skyWinMat, false));
    }
  }

  Object.assign(DB, {
    elevCabGroup,
    elevOutsideScrollGroup,
    elevLeftWallObj: leftWallObj,
    elevRightWallObj: rightWallObj,
    setElevatorDisplayFloor,
    ELEV_STORY_HEIGHT: STORY_H,
    ELEV_DOOR_CZ: DOOR_CZ
  });
})(window.DailyBrawl);
