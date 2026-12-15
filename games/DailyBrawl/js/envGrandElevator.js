// ===========================================================================
// GRAND SKY ELEVATOR STAGE (High-Speed Art-Deco Gold & Glass Sky-Lift 1F -> 88F)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    grandElevatorEnvGroup, createStylizedMat, makeCanvasTex,
    addComicEdges, addHullOutline, windowGlassTex, floorAOTex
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

  const grandElevCabGroup = new THREE.Group();
  const grandElevScrollGroup = new THREE.Group();
  grandElevatorEnvGroup.add(grandElevScrollGroup, grandElevCabGroup);

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (withEdges) addComicEdges(m, 22, false);
    return m;
  }

  // ---- Art-Deco Polished Granite & Gold Inlay Floor ----
  const skyTileTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#1e2530';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d4a644';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.strokeRect(48, 48, w - 96, h - 96);
    ctx.fillStyle = 'rgba(255, 224, 130, 0.10)';
    ctx.fillRect(64, 64, w - 128, h - 128);
  });
  skyTileTex.wrapS = skyTileTex.wrapT = THREE.RepeatWrapping;
  skyTileTex.repeat.set(3, 2.5);

  const goldMat = createStylizedMat(0xf59e0b, { shadowTint: 0x92400e, specStrength: 0.90 });
  const brassMat = createStylizedMat(0xd97706, { shadowTint: 0x78350f, specStrength: 0.80 });
  const darkMarbleMat = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a, specStrength: 0.45 });
  const creamCeilMat = createStylizedMat(0xfef3c7, { shadowTint: 0xb49d70, specStrength: 0.15 });
  const warmBulbMat = createStylizedMat(0xfffbeb, { emissive: 0.95 });
  const obsGlassMat = createStylizedMat(0xdcf3ff, {
    map: windowGlassTex, shadowTint: 0x7cc4e8, specStrength: 0.72, transparent: true, alpha: 0.16, depthWrite: false, side: THREE.DoubleSide
  });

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

  grandElevCabGroup.add(
    makeTrapezoidSlab(-0.42, -0.10, darkMarbleMat, 1, 1),
    makeTrapezoidSlab(-0.10, 0.0, createStylizedMat(0xffffff, { map: skyTileTex, shadowTint: 0x526074, specStrength: 0.4 }), 1.2, 1.2),
    makeTrapezoidSlab(5.48, 5.82, creamCeilMat, 1, 1)
  );

  if (floorAOTex) {
    const ao = new THREE.Mesh(
      new THREE.PlaneGeometry(11.7, 1.3),
      new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.45, depthWrite: false })
    );
    ao.rotation.x = -Math.PI / 2;
    ao.position.set(9.0, 0.006, Z_BACK + 0.62);
    grandElevCabGroup.add(ao);
  }

  // Twin Sleek Art-Deco Gold Chandeliers (flanking the LED floor display so display stays 100% clear!)
  const grandElevChandelier = new THREE.Group();
  grandElevChandelier.position.set(9.0, 5.45, -0.2);
  const bulbMat = warmBulbMat;
  [-3.2, 3.2].forEach((cx) => {
    const sub = new THREE.Group();
    sub.position.set(cx, 0, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), goldMat);
    stem.position.y = -0.21;
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.045, 8, 18), goldMat);
    ring1.rotation.x = Math.PI / 2; ring1.position.y = -0.44;
    sub.add(stem, ring1);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), bulbMat);
      bulb.position.set(Math.cos(a) * 0.54, -0.38, Math.sin(a) * 0.54);
      sub.add(bulb);
    }
    grandElevChandelier.add(sub);
  });
  grandElevCabGroup.add(grandElevChandelier);

  const grandElevBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  );
  grandElevBeacon.position.set(13.6, 5.15, Z_BACK + 0.25);
  grandElevCabGroup.add(grandElevBeacon);

  // ---- Panoramic Back Observation Glass + Brass Railings ----
  grandElevCabGroup.add(
    boxAt(BACK_R_X - BACK_L_X, 1.35, 0.22, 9.0, 0.675, Z_BACK, darkMarbleMat),
    boxAt(BACK_R_X - BACK_L_X, 0.90, 0.22, 9.0, 5.05, Z_BACK, darkMarbleMat),
    boxAt(1.1, 3.25, 0.22, BACK_L_X + 0.55, 2.98, Z_BACK, goldMat),
    boxAt(1.1, 3.25, 0.22, BACK_R_X - 0.55, 2.98, Z_BACK, goldMat),
    boxAt(BACK_R_X - BACK_L_X - 0.4, 0.10, 0.10, 9.0, 1.18, Z_BACK + 0.18, goldMat)
  );
  const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 3.2), obsGlassMat);
  backGlass.position.set(9.0, 2.98, Z_BACK);
  grandElevCabGroup.add(backGlass);

  // ---- Dynamic Overhead LED Display ("▲ 88F") ----
  const dispCanvas = document.createElement('canvas');
  dispCanvas.width = 256; dispCanvas.height = 96;
  const dispCtx = dispCanvas.getContext('2d');
  const dispTex = new THREE.CanvasTexture(dispCanvas);
  const dispFrame = boxAt(2.5, 0.74, 0.18, 9.0, 4.92, Z_BACK + 0.16, darkMarbleMat);
  const dispFace = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.58), new THREE.MeshBasicMaterial({ map: dispTex }));
  dispFace.position.set(9.0, 4.92, Z_BACK + 0.26);
  grandElevCabGroup.add(dispFrame, dispFace);

  function setGrandElevDisplay(floorText, statusText = 'SKY EXPRESS', alertHex = '#4ade80') {
    dispCtx.fillStyle = '#0f172a';
    dispCtx.fillRect(0, 0, 256, 96);
    dispCtx.strokeStyle = '#fbbf24'; dispCtx.lineWidth = 4; dispCtx.strokeRect(2, 2, 252, 92);
    dispCtx.fillStyle = alertHex;
    dispCtx.beginPath(); dispCtx.moveTo(38, 22); dispCtx.lineTo(20, 58); dispCtx.lineTo(56, 58); dispCtx.closePath(); dispCtx.fill();
    dispCtx.fillStyle = '#fde047'; dispCtx.font = 'bold 42px monospace'; dispCtx.textAlign = 'center'; dispCtx.textBaseline = 'middle';
    dispCtx.fillText(floorText, 148, 40);
    dispCtx.fillStyle = '#e2e8f0'; dispCtx.font = 'bold 13px sans-serif';
    dispCtx.fillText(statusText, 148, 76);
    dispTex.needsUpdate = true;
  }
  setGrandElevDisplay('01F', 'LAUNCHING UP!', '#4ade80');

  // ---- Angled Left & Right Gold Glass Door Walls (Matching envElevator.js contract!) ----
  const DOOR_CZ = -1.95;
  const DOOR_W = 2.60;
  const DOOR_H = 4.10;
  const DOOR_Z0 = DOOR_CZ - DOOR_W * 0.5;
  const DOOR_Z1 = DOOR_CZ + DOOR_W * 0.5;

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

    const backPierLen = zDoor0 - zBackLoc;
    const frontPierLen = zFrontLoc - zDoor1;
    g.add(
      boxAt(0.22, 5.48, backPierLen, 0, 2.74, (zBackLoc + zDoor0) * 0.5, darkMarbleMat),
      boxAt(0.22, 5.48, frontPierLen, 0, 2.74, (zDoor1 + zFrontLoc) * 0.5, darkMarbleMat),
      boxAt(0.22, 5.48 - DOOR_H, DOOR_W + 0.12, 0, (5.48 + DOOR_H) * 0.5, zDoorMid, darkMarbleMat),
      boxAt(0.34, DOOR_H + 0.16, 0.18, inSign * 0.04, DOOR_H * 0.5 + 0.05, zDoor0 - 0.06, goldMat),
      boxAt(0.34, DOOR_H + 0.16, 0.18, inSign * 0.04, DOOR_H * 0.5 + 0.05, zDoor1 + 0.06, goldMat),
      boxAt(0.36, 0.22, DOOR_W + 0.30, inSign * 0.04, DOOR_H + 0.08, zDoorMid, goldMat)
    );

    const leafW = DOOR_W * 0.5 + 0.02;
    const doorA = boxAt(0.10, DOOR_H - 0.04, leafW, -inSign * 0.02, DOOR_H * 0.5, zDoorMid - leafW * 0.5, brassMat);
    const doorB = boxAt(0.10, DOOR_H - 0.04, leafW, -inSign * 0.02, DOOR_H * 0.5, zDoorMid + leafW * 0.5, brassMat);
    g.add(doorA, doorB);

    const hallMat = createStylizedMat(0x334155);
    const hx = -inSign * 1.85;
    g.add(
      boxAt(3.6, 0.12, 4.4, hx, -0.06, zDoorMid, darkMarbleMat, false),
      boxAt(3.6, 0.16, 4.4, hx, 4.55, zDoorMid, creamCeilMat, false),
      boxAt(0.16, 4.6, 4.4, -inSign * 3.55, 2.25, zDoorMid, hallMat)
    );

    return { group: g, doorA, doorB, zDoorMid, leafW };
  }

  const grandElevLeftWall = buildAngledDoorWall(true);
  const grandElevRightWall = buildAngledDoorWall(false);
  grandElevCabGroup.add(grandElevLeftWall.group, grandElevRightWall.group);

  // ---- Exterior Hyper-Speed Skyscraper Shaft & Speed Streaks ----
  const TILE_H = 18.0;
  const girderMat = createStylizedMat(0x334155, { shadowTint: 0x0f172a });
  const streakMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.55 });
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.72 });
  const litWinMat = createStylizedMat(0xfde047, { emissive: 0.9 });

  for (let s = -1; s <= 3; s++) {
    const baseY = s * TILE_H;
    grandElevScrollGroup.add(
      boxAt(14.0, 0.45, 1.2, 9.0, baseY + 2.0, Z_BACK - 2.2, girderMat),
      boxAt(0.24, TILE_H, 0.24, 4.6, baseY + TILE_H * 0.5, Z_BACK - 1.4, goldMat),
      boxAt(0.24, TILE_H, 0.24, 13.4, baseY + TILE_H * 0.5, Z_BACK - 1.4, goldMat)
    );
    for (let lx = 5.0; lx <= 13.0; lx += 2.0) {
      const st = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 6.2), streakMat);
      st.position.set(lx, baseY + 5.5 + (lx % 3), Z_BACK - 3.6);
      grandElevScrollGroup.add(st);
    }
    const towerSlab = boxAt(13.0, TILE_H - 0.5, 0.6, 9.0, baseY + TILE_H * 0.5, Z_BACK - 8.5, darkMarbleMat);
    grandElevScrollGroup.add(towerSlab);
    for (const wx of [5.5, 8.0, 10.5, 13.0]) {
      grandElevScrollGroup.add(boxAt(1.6, 3.6, 0.2, wx, baseY + 6.0, Z_BACK - 8.1, litWinMat, false));
    }
    const cloud = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 8), cloudMat);
    cloud.scale.set(2.2, 0.65, 0.8);
    cloud.position.set(s % 2 === 0 ? 5.2 : 12.8, baseY + 11.0, Z_BACK - 6.0);
    grandElevScrollGroup.add(cloud);
  }

  Object.assign(DB, {
    grandElevCabGroup,
    grandElevScrollGroup,
    grandElevLeftWall,
    grandElevRightWall,
    grandElevChandelier,
    grandElevBeacon,
    setGrandElevDisplay,
    GRAND_ELEV_TILE_H: TILE_H,
  });
})(window.DailyBrawl);
