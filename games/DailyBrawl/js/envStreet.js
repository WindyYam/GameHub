// ===========================================================================
// CITY STREET ENVIRONMENT (PARK -> STREET MARKET SELLERS -> TRAIN STATION)
// ===========================================================================
(function (DB) {
  'use strict';
  const {
    streetEnvGroup, createStylizedMat, addHullOutline, addComicEdges,
    makeEnvBox, makeLathePart, makeCanvasTex, floorAOTex,
  } = DB;

  const streetVendors = [];
  const streetManholes = [];

  function makeRoadMaterial(map) {
    return new THREE.MeshPhongMaterial({
      color: 0xf4f7fa,
      map,
      specular: 0x8996a3,
      shininess: 7
    });
  }

  // 1. Rich Comic Asphalt Road Texture (aggregate grain, tire tracks, tar cracks, tarmac patches & lane dashes)
  const roadTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#586270';
    ctx.fillRect(0, 0, w, h);
    // Subtle dark asphalt gutter along top & bottom curbs
    const gTop = ctx.createLinearGradient(0, 0, 0, 56);
    gTop.addColorStop(0, 'rgba(20,26,34,0.34)'); gTop.addColorStop(1, 'rgba(20,26,34,0)');
    ctx.fillStyle = gTop; ctx.fillRect(0, 0, w, 56);
    const gBot = ctx.createLinearGradient(0, h - 56, 0, h);
    gBot.addColorStop(0, 'rgba(20,26,34,0)'); gBot.addColorStop(1, 'rgba(20,26,34,0.32)');
    ctx.fillStyle = gBot; ctx.fillRect(0, h - 56, w, 56);
    // Subtle worn tire-track bands in both lanes
    ctx.fillStyle = 'rgba(30, 36, 46, 0.14)';
    [108, 174, 332, 398].forEach((ty) => ctx.fillRect(0, ty, w, 24));
    // Tarmac repair patch
    ctx.fillStyle = 'rgba(64, 72, 84, 0.45)';
    ctx.fillRect(184, 96, 112, 68);
    ctx.strokeStyle = 'rgba(24, 28, 36, 0.48)'; ctx.lineWidth = 3;
    ctx.strokeRect(184, 96, 112, 68);
    // Fine tarmac aggregate grain
    for (let i = 0; i < 2400; i++) {
      const px = (i * 73 + (i % 13) * 19) % w;
      const py = (i * 137 + (i % 7) * 23) % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(16,22,30,0.12)';
      ctx.fillRect(px, py, (i % 2) + 2, 2);
    }
    // Tar-sealed hairline road cracks
    ctx.strokeStyle = 'rgba(22, 26, 34, 0.42)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(42, 340); ctx.lineTo(86, 358); ctx.lineTo(118, 346); ctx.lineTo(164, 372); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(356, 82); ctx.lineTo(392, 108); ctx.lineTo(426, 98); ctx.stroke();
    // Crisp dashed white lane stripe near center
    ctx.fillStyle = 'rgba(242, 246, 250, 0.82)';
    ctx.fillRect(48, 246, 176, 18);
    ctx.fillRect(288, 246, 176, 18);
  });
  roadTex.wrapS = THREE.RepeatWrapping;
  roadTex.wrapT = THREE.RepeatWrapping;

  const roadLeftTex = roadTex.clone();
  roadLeftTex.needsUpdate = true;
  roadLeftTex.repeat.set(11.5, 1);
  const roadMeshL = new THREE.Mesh(
    new THREE.PlaneGeometry(57.5, 8.2),
    makeRoadMaterial(roadLeftTex)
  );
  roadMeshL.rotation.x = -Math.PI / 2;
  roadMeshL.position.set(17.75, 0, 1.8);
  roadMeshL.receiveShadow = true;
  streetEnvGroup.add(roadMeshL);

  const roadRightTex = roadTex.clone();
  roadRightTex.needsUpdate = true;
  roadRightTex.repeat.set(13, 1);
  const roadMeshR = new THREE.Mesh(
    new THREE.PlaneGeometry(65.0, 8.2),
    makeRoadMaterial(roadRightTex)
  );
  roadMeshR.rotation.x = -Math.PI / 2;
  roadMeshR.position.set(88.0, 0, 1.8);
  roadMeshR.receiveShadow = true;
  streetEnvGroup.add(roadMeshR);

  // Subtle road ambient occlusion strip along curbs
  const roadAOL = new THREE.Mesh(
    new THREE.PlaneGeometry(57.5, 8.2),
    new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.65, depthWrite: false })
  );
  roadAOL.rotation.x = -Math.PI / 2;
  roadAOL.position.set(17.75, 0.005, 1.8);
  streetEnvGroup.add(roadAOL);

  const roadAOR = new THREE.Mesh(
    new THREE.PlaneGeometry(65.0, 8.2),
    new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.65, depthWrite: false })
  );
  roadAOR.rotation.x = -Math.PI / 2;
  roadAOR.position.set(88.0, 0.005, 1.8);
  streetEnvGroup.add(roadAOR);

  // Perpendicular Crossroad Avenue running in Z (x = 46.5 .. 55.5, center x = 51.0)
  const crossRoadTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#56606d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(28, 34, 44, 0.14)';
    [92, 168, 316, 392].forEach((tx) => ctx.fillRect(tx, 0, 26, h));
    for (let i = 0; i < 1800; i++) {
      const px = (i * 73 + (i % 11) * 19) % w;
      const py = (i * 137 + (i % 7) * 23) % h;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(18,24,34,0.11)';
      ctx.fillRect(px, py, 3, 2);
    }
    ctx.strokeStyle = 'rgba(22, 26, 34, 0.36)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(94, 140); ctx.lineTo(136, 175); ctx.lineTo(162, 165); ctx.stroke();
    // Double yellow center line along the crossroad
    ctx.fillStyle = 'rgba(255, 206, 56, 0.90)';
    ctx.fillRect(w * 0.5 - 12, 0, 8, h);
    ctx.fillRect(w * 0.5 + 4, 0, 8, h);
    // Subtle lane edge lines
    ctx.fillStyle = 'rgba(242, 246, 250, 0.55)';
    ctx.fillRect(18, 0, 10, h);
    ctx.fillRect(w - 28, 0, 10, h);
  });
  crossRoadTex.wrapS = THREE.RepeatWrapping;
  crossRoadTex.wrapT = THREE.RepeatWrapping;
  crossRoadTex.repeat.set(1, 7);

  const crossRoadTop = new THREE.Mesh(
    new THREE.PlaneGeometry(9.0, 21.7),
    makeRoadMaterial(crossRoadTex)
  );
  crossRoadTop.rotation.x = -Math.PI / 2;
  crossRoadTop.position.set(51.0, 0.001, -13.15);
  crossRoadTop.receiveShadow = true;

  const crossRoadBot = new THREE.Mesh(
    new THREE.PlaneGeometry(9.0, 8.1),
    makeRoadMaterial(crossRoadTex)
  );
  crossRoadBot.rotation.x = -Math.PI / 2;
  crossRoadBot.position.set(51.0, 0.001, 9.95);
  crossRoadBot.receiveShadow = true;

  // Textured intersection box tarmac (subtle cross-wear & manhole cover)
  const interBoxTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#57616f';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(28, 34, 44, 0.10)';
    ctx.fillRect(0, 56, w, 44); ctx.fillRect(0, 156, w, 44);
    ctx.fillRect(46, 0, 48, h); ctx.fillRect(162, 0, 48, h);
    for (let i = 0; i < 950; i++) {
      const px = (i * 53 + (i % 9) * 17) % w;
      const py = (i * 97 + (i % 7) * 23) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(18,24,34,0.095)';
      ctx.fillRect(px, py, 3, 2);
    }
  });
  const crossRoadMid = new THREE.Mesh(
    new THREE.PlaneGeometry(9.0, 8.2),
    makeRoadMaterial(interBoxTex)
  );
  crossRoadMid.rotation.x = -Math.PI / 2;
  crossRoadMid.position.set(51.0, 0.002, 1.8);
  crossRoadMid.receiveShadow = true;
  streetEnvGroup.add(crossRoadTop, crossRoadMid, crossRoadBot);

  // Cast-iron manhole covers & road lane directional arrows!
  const manholeTex = makeCanvasTex(128, 128, (ctx, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx.fillStyle = '#363f4b'; ctx.beginPath(); ctx.arc(cx, cy, 60, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1a2028'; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = '#546070'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 44, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.stroke();
    for (let a = 0; a < 8; a++) {
      const ang = (a / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * 26, cy + Math.sin(ang) * 26);
      ctx.lineTo(cx + Math.cos(ang) * 42, cy + Math.sin(ang) * 42);
      ctx.stroke();
    }
  });
  const manholeMat = createStylizedMat(0xffffff, { map: manholeTex, shadowTint: 0x1a2028, specStrength: 0.45 });
  const manholeHoleMat = new THREE.MeshBasicMaterial({ color: 0x10151d });
  [9.0, 22.0, 35.5, 51.0, 62.5, 74.0].forEach((mx, idx) => {
    const z = idx % 2 === 0 ? 1.05 : 2.35;
    const mh = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.66, 0.025, 20), manholeMat);
    mh.position.set(mx, 0.012, z);
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.024, 24), manholeHoleMat);
    hole.position.set(mx, 0.008, z);
    hole.visible = false;
    streetEnvGroup.add(hole, mh);
    streetManholes.push({
      x: mx,
      z,
      cover: mh,
      hole,
      radius: 0.56,
      open: false,
      coverHomeY: mh.position.y,
      coverInFlight: false,
      coverVy: 0
    });
  });

  const roadArrowTex = makeCanvasTex(128, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(242, 246, 250, 0.72)';
    ctx.fillRect(14, 24, 66, 16);
    ctx.beginPath(); ctx.moveTo(80, 10); ctx.lineTo(118, 32); ctx.lineTo(80, 54); ctx.closePath(); ctx.fill();
  });
  const roadArrowMat = new THREE.MeshBasicMaterial({ map: roadArrowTex, transparent: true, depthWrite: false });
  [16.0, 38.0, 61.5].forEach((ax) => {
    const arr = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 0.85), roadArrowMat);
    arr.rotation.x = -Math.PI / 2;
    arr.position.set(ax, 0.008, 0.0);
    streetEnvGroup.add(arr);
  });

  // Clean storm drain grates along back curb
  const grateMat = createStylizedMat(0x2c3440, { shadowTint: 0x161b22, specStrength: 0.3 });
  [11.5, 28.5, 44.0, 58.5, 75.0].forEach((gx) => {
    const grate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.56), grateMat);
    grate.position.set(gx, 0.012, -1.96);
    addComicEdges(grate, 20);
    streetEnvGroup.add(grate);
  });

  // Back concrete sidewalk + curb (weathered concrete slabs, cracks & curb bevels!)
  const sidewalkTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d4d0c6';
    ctx.fillRect(0, 0, w, h);
    // Subtle alternating concrete slab shade
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = 'rgba(70,74,82,0.07)'; ctx.fillRect(128, 128, 128, 128);
    for (let i = 0; i < 420; i++) {
      const px = (i * 59 + (i % 7) * 13) % w;
      const py = (i * 97 + (i % 5) * 17) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(60,64,72,0.10)';
      ctx.fillRect(px, py, 2, 2);
    }
    ctx.strokeStyle = 'rgba(64, 68, 76, 0.42)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, h * 0.5); ctx.lineTo(w, h * 0.5); ctx.stroke();
    // Hairline sidewalk crack
    ctx.strokeStyle = 'rgba(64, 68, 76, 0.30)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(36, 40); ctx.lineTo(68, 72); ctx.lineTo(94, 68); ctx.stroke();
  });
  sidewalkTex.wrapS = THREE.RepeatWrapping;
  sidewalkTex.wrapT = THREE.RepeatWrapping;

  const sidewalkTexL = sidewalkTex.clone();
  sidewalkTexL.needsUpdate = true;
  sidewalkTexL.repeat.set(23, 2);
  const sidewalkL = new THREE.Mesh(
    new THREE.BoxGeometry(57.5, 0.14, 3.8),
    createStylizedMat(0xffffff, { map: sidewalkTexL, shadowTint: 0x8e9299, envAO: 0.45 })
  );
  sidewalkL.position.set(17.75, 0.07, -4.1);
  sidewalkL.receiveShadow = true;
  addComicEdges(sidewalkL, 22, true);
  streetEnvGroup.add(sidewalkL);

  const sidewalkTexR = sidewalkTex.clone();
  sidewalkTexR.needsUpdate = true;
  sidewalkTexR.repeat.set(26, 2);
  const sidewalkR = new THREE.Mesh(
    new THREE.BoxGeometry(65.0, 0.14, 3.8),
    createStylizedMat(0xffffff, { map: sidewalkTexR, shadowTint: 0x8e9299, envAO: 0.45 })
  );
  sidewalkR.position.set(88.0, 0.07, -4.1);
  sidewalkR.receiveShadow = true;
  addComicEdges(sidewalkR, 22, true);
  streetEnvGroup.add(sidewalkR);

  // Sidewalks flanking the crossroad avenue into the background (-Z)
  [-1, 1].forEach((side) => {
    const sw = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.14, 18.0),
      createStylizedMat(0xffffff, { map: sidewalkTex, shadowTint: 0x8e9299, envAO: 0.45 })
    );
    sw.position.set(side < 0 ? 45.4 : 56.6, 0.07, -15.0);
    sw.receiveShadow = true;
    addComicEdges(sw, 22, true);
    streetEnvGroup.add(sw);
  });

  // Foreground curb & sidewalk edge (textured concrete slabs!)
  const frontCurbL = new THREE.Mesh(
    new THREE.BoxGeometry(57.5, 0.14, 2.4),
    createStylizedMat(0xffffff, { map: sidewalkTexL, shadowTint: 0x8a8e96, envAO: 0.45 })
  );
  frontCurbL.position.set(17.75, 0.07, 5.8); frontCurbL.receiveShadow = true; addComicEdges(frontCurbL, 22, true);
  const frontCurbR = new THREE.Mesh(
    new THREE.BoxGeometry(65.0, 0.14, 2.4),
    createStylizedMat(0xffffff, { map: sidewalkTexR, shadowTint: 0x8a8e96, envAO: 0.45 })
  );
  frontCurbR.position.set(88.0, 0.07, 5.8); frontCurbR.receiveShadow = true; addComicEdges(frontCurbR, 22, true);
  streetEnvGroup.add(frontCurbL, frontCurbR);

  // Yellow & Red painted no-parking curb zones near hydrants & crossroad corners
  const redCurbMat = createStylizedMat(0xd63a2f, { shadowTint: 0x7c1c16 });
  const yelCurbMat = createStylizedMat(0xf5b82e, { shadowTint: 0x9c6e14 });
  [21.5, 41.8, 58.5].forEach((hx) => {
    const mark = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.148, 0.22), redCurbMat);
    mark.position.set(hx, 0.072, 4.68);
    streetEnvGroup.add(mark);
  });
  [44.6, 57.4].forEach((cx) => {
    const ym = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.148, 0.22), yelCurbMat);
    ym.position.set(cx, 0.072, -2.28);
    streetEnvGroup.add(ym);
  });

  // Foreground red fire hydrants well outside combat lane (z >= 4.75)
  function buildHydrant(x, z) {
    const g = new THREE.Group();
    const mRed = createStylizedMat(0xd6322c, { shadowTint: 0x7c1814, specStrength: 0.4 });
    const mCap = createStylizedMat(0xb8c4d0, { specStrength: 0.5 });
    const body = makeLathePart([[0.15, 0], [0.13, 0.52], [0.16, 0.56], [0.12, 0.68], [0.02, 0.72]], 12, mRed, true);
    const nozL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.38, 8), mCap);
    nozL.rotation.z = Math.PI / 2; nozL.position.set(0, 0.42, 0); addHullOutline(nozL, true);
    g.add(body, nozL);
    g.position.set(x, 0.14, z);
    streetEnvGroup.add(g);
  }
  buildHydrant(21.5, 4.9);
  buildHydrant(41.8, 4.9);
  buildHydrant(58.5, 4.9);

  // Crosswalk zebra stripes at the crossroad (both sides) and approaching Train Station!
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xeef2f6 });
  [45.6, 56.4, 65.2].forEach((cx) => {
    for (let sz = -1.6; sz <= 3.6; sz += 0.85) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.40), stripeMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(cx, 0.008, sz);
      streetEnvGroup.add(stripe);
    }
  });
  // Crossroad horizontal zebra stripes & stop lines along Z
  [-2.85, 4.65].forEach((cz) => {
    for (let sx = 47.2; sx <= 54.8; sx += 0.92) {
      const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 1.35), stripeMat);
      stripe.rotation.x = -Math.PI / 2;
      stripe.position.set(sx, 0.008, cz);
      streetEnvGroup.add(stripe);
    }
  });
  const stopLineN = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.22), stripeMat);
  stopLineN.rotation.x = -Math.PI / 2; stopLineN.position.set(49.0, 0.009, -3.9);
  const stopLineS = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.22), stripeMat);
  stopLineS.rotation.x = -Math.PI / 2; stopLineS.position.set(53.0, 0.009, 5.7);
  streetEnvGroup.add(stopLineN, stopLineS);

  // Traffic Warning Lane Strips (pulse bright red/amber when a crossroad car approaches!)
  const crossroadWarnings = [];
  [
    { x: 49.0, z: -2.05, dirZ: 1 },
    { x: 53.0, z: 3.95, dirZ: -1 }
  ].forEach((wCfg) => {
    const warnTex = makeCanvasTex(128, 128, (ctx, w, h) => {
      ctx.fillStyle = '#ff6d00';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#181c24';
      for (let i = -2; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 42, 0); ctx.lineTo(i * 42 + 22, 0);
        ctx.lineTo(i * 42 - 18, h); ctx.lineTo(i * 42 - 40, h);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#fff59d';
      ctx.strokeStyle = '#141822'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d50000';
      ctx.font = 'bold 42px "Bangers", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('!', w * 0.5, h * 0.52);
    });
    const warnMat = new THREE.MeshBasicMaterial({ map: warnTex, transparent: true, opacity: 0.0, depthWrite: false });
    const warnMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.3), warnMat);
    warnMesh.rotation.x = -Math.PI / 2;
    warnMesh.position.set(wCfg.x, 0.014, wCfg.z);
    warnMesh.visible = false;
    streetEnvGroup.add(warnMesh);
    crossroadWarnings.push({ mesh: warnMesh, mat: warnMat, dirZ: wCfg.dirZ, x: wCfg.x });
  });

  // Traffic Signal Posts at the Crossroad Corners
  const crossroadSignals = [];
  const signalPoleMat = createStylizedMat(0x283240, { shadowTint: 0x10161e, specStrength: 0.4 });
  [
    { x: 46.1, z: -2.45, rotY: 0.28 },
    { x: 55.9, z: -2.45, rotY: -0.28 }
  ].forEach((sc) => {
    const sg = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 4.4, 10), signalPoleMat);
    pole.position.y = 2.2; addHullOutline(pole, true);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(sc.x < 50 ? 1.8 : -1.8, 0.10, 0.10), signalPoleMat);
    arm.position.set(sc.x < 50 ? 0.85 : -0.85, 4.25, 0);
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.15, 0.36), signalPoleMat);
    box.position.set(sc.x < 50 ? 1.5 : -1.5, 3.85, 0.04); addComicEdges(box, 20);
    const lRed = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0xff2b2b }));
    lRed.position.set(box.position.x, 4.18, 0.23);
    const lAmber = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0x4a3810 }));
    lAmber.position.set(box.position.x, 3.85, 0.23);
    const lGreen = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0x1a4a24 }));
    lGreen.position.set(box.position.x, 3.52, 0.23);
    sg.add(pole, arm, box, lRed, lAmber, lGreen);
    sg.position.set(sc.x, 0.14, sc.z);
    sg.rotation.y = sc.rotY;
    streetEnvGroup.add(sg);
    crossroadSignals.push({ lRed, lAmber, lGreen });
  });

  // =========================================================================
  // ZONE 1: CITY PARK AREA (x = -4 .. 20.5)
  // =========================================================================
  const grassTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#629c4c'; ctx.fillRect(0, 0, w, h);
    // Mowed lawn stripes + grass blade tufts + tiny clover/daisies
    ctx.fillStyle = 'rgba(130, 196, 94, 0.22)';
    for (let x = 0; x < w; x += 64) ctx.fillRect(x, 0, 32, h);
    for (let i = 0; i < 420; i++) {
      const px = (i * 67 + (i % 9) * 19) % w;
      const py = (i * 113 + (i % 7) * 23) % h;
      ctx.fillStyle = i % 3 === 0 ? '#7ec05e' : '#4a7e38';
      ctx.fillRect(px, py, 3, 6);
      if (i % 29 === 0) {
        ctx.fillStyle = i % 2 === 0 ? '#fff59d' : '#ffffff';
        ctx.fillRect(px, py, 4, 4);
      }
    }
  });
  grassTex.wrapS = THREE.RepeatWrapping; grassTex.wrapT = THREE.RepeatWrapping; grassTex.repeat.set(6, 3);
  const grassMesh = new THREE.Mesh(
    new THREE.BoxGeometry(27, 0.14, 11),
    createStylizedMat(0xffffff, { map: grassTex, shadowTint: 0x3b682e, envAO: 0.35 })
  );
  grassMesh.position.set(7.5, 0.07, -11.5); grassMesh.receiveShadow = true;
  streetEnvGroup.add(grassMesh);

  const cobbleTex = makeCanvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#cfc2a6'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 24) {
      const off = (y / 24) % 2 === 0 ? 0 : 18;
      for (let x = off; x < w; x += 36) {
        ctx.fillStyle = ((x + y) % 5 === 0) ? '#dfd4bc' : '#bfb193';
        ctx.fillRect(x + 2, y + 2, 32, 20);
        ctx.strokeStyle = 'rgba(92, 82, 66, 0.35)'; ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, 32, 20);
      }
    }
  });
  cobbleTex.wrapS = THREE.RepeatWrapping; cobbleTex.wrapT = THREE.RepeatWrapping; cobbleTex.repeat.set(8, 1);
  const parkPath = new THREE.Mesh(
    new THREE.BoxGeometry(25, 0.15, 2.2),
    createStylizedMat(0xffffff, { map: cobbleTex, shadowTint: 0x8e826a })
  );
  parkPath.position.set(7.5, 0.075, -7.8); parkPath.receiveShadow = true;
  streetEnvGroup.add(parkPath);

  // Left apartment lobby exterior stone corner (where Jack exits onto the street)
  const exitBldgTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d4cab6'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 42) {
      ctx.fillStyle = (y / 42) % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(90,82,70,0.08)';
      ctx.fillRect(0, y, w, 40);
      ctx.strokeStyle = 'rgba(72, 66, 56, 0.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
  });
  const exitBldg = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 7.2, 6.2),
    createStylizedMat(0xffffff, { map: exitBldgTex, shadowTint: 0x867c6a, envAO: 0.45 })
  );
  exitBldg.position.set(-4.6, 3.6, -4.8); addComicEdges(exitBldg, 22);
  const exitDoorFrame = makeEnvBox(0.28, 3.2, 2.6, 0x3b4a5a);
  exitDoorFrame.position.set(-2.45, 1.6, -3.5);
  const exitAwning = makeEnvBox(0.95, 0.25, 2.8, 0x2c5678);
  exitAwning.position.set(-2.05, 3.35, -3.5); exitAwning.rotation.z = -0.22;
  const exitGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.10, 2.9, 2.2),
    new THREE.MeshBasicMaterial({ color: 0x9bd6f4, transparent: true, opacity: 0.72 })
  );
  exitGlass.position.set(-2.35, 1.5, -3.5);
  streetEnvGroup.add(exitBldg, exitDoorFrame, exitAwning, exitGlass);

  // Wrought-iron park fence along z = -5.85
  const fenceMat = createStylizedMat(0x262e3a, { shadowTint: 0x10141c, specStrength: 0.35 });
  const postMat = createStylizedMat(0xb8b2a6, { shadowTint: 0x6e6a60 });
  for (let fx = -1.5; fx <= 19.5; fx += 3.5) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.30, 1.35, 0.30), postMat);
    post.position.set(fx, 0.80, -5.85); addComicEdges(post, 20);
    streetEnvGroup.add(post);
    if (fx < 19.0) {
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 0.06), fenceMat);
      topRail.position.set(fx + 1.75, 1.25, -5.85);
      const botRail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.06, 0.06), fenceMat);
      botRail.position.set(fx + 1.75, 0.34, -5.85);
      streetEnvGroup.add(topRail, botRail);
      for (let bx = 0.35; bx < 3.3; bx += 0.32) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.98, 0.045), fenceMat);
        bar.position.set(fx + bx, 0.80, -5.85);
        streetEnvGroup.add(bar);
      }
    }
  }

  const parkSign = makeEnvBox(1.88, 0.43, 0.10, 0xffffff, {
    map: makeSignTex('RIVERSIDE PARK', '#264b3e', '#f8ebc6', '#bf9c54'),
    castShadow: false
  });
  parkSign.position.set(5.5, 1.42, -5.67);
  streetEnvGroup.add(parkSign);

  // Wooden Park Benches
  const mWoodBench = createStylizedMat(0x9a5c32, { shadowTint: 0x542e14 });
  function buildParkBench(x, z) {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.10, 0.55), mWoodBench);
    seat.position.y = 0.48; addComicEdges(seat, 20);
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.44, 0.09), mWoodBench);
    back.position.set(0, 0.78, -0.24); back.rotation.x = -0.14; addComicEdges(back, 20);
    [-0.72, 0.72].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.50, 0.52), fenceMat);
      leg.position.set(lx, 0.25, 0); addComicEdges(leg, 20);
      g.add(leg);
    });
    g.add(seat, back);
    g.position.set(x, 0.14, z);
    streetEnvGroup.add(g);
  }
  buildParkBench(2.4, -4.75);
  buildParkBench(10.8, -4.75);
  buildParkBench(16.6, -6.95);

  // Classic Cast-Iron Street Lamps
  function buildStreetLamp(x, z) {
    const g = new THREE.Group();
    const pole = makeLathePart([[0.16, 0], [0.14, 0.45], [0.07, 0.7], [0.055, 3.6]], 10, fenceMat, true);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff4c2 }));
    globe.position.y = 3.78; addHullOutline(globe, true);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.16, 8), fenceMat);
    cap.position.y = 4.00;
    g.add(pole, globe, cap);
    g.position.set(x, 0.14, z);
    streetEnvGroup.add(g);
  }
  buildStreetLamp(6.4, -5.35);
  buildStreetLamp(16.8, -5.35);
  buildStreetLamp(45.4, -5.35);
  buildStreetLamp(56.6, -5.35);
  buildStreetLamp(64.2, -5.35);

  // Stylized Lush Comic Park Trees
  const barkTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    const bark = ctx.createLinearGradient(0, 0, w, 0);
    bark.addColorStop(0, '#4b3020');
    bark.addColorStop(0.28, '#805535');
    bark.addColorStop(0.58, '#674328');
    bark.addColorStop(1, '#3f2a1e');
    ctx.fillStyle = bark;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) {
      const x = (i * 43) % w;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + ((i % 5) - 2) * 5, h * 0.32, x + ((i % 7) - 3) * 4, h * 0.68, x + ((i % 3) - 1) * 6, h);
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(40,25,16,0.64)' : 'rgba(211,157,91,0.25)';
      ctx.lineWidth = i % 4 === 0 ? 4 : 2;
      ctx.stroke();
    }
    [[42, 63], [173, 151], [222, 42]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, 8, 15, 0.12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(41,26,17,0.62)';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x, y, 3, 9, 0.12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(207,151,87,0.42)';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  });
  barkTex.wrapS = THREE.RepeatWrapping;
  barkTex.wrapT = THREE.RepeatWrapping;
  barkTex.repeat.set(1, 1.15);
  const mTrunk = createStylizedMat(0xffffff, { map: barkTex, shadowTint: 0x3b2210, specStrength: 0.16 });
  const mLeaf1 = createStylizedMat(0x529e42, { shadowTint: 0x2c6022, rimColor: 0xc2f598 });
  const mLeaf2 = createStylizedMat(0x6bb84e, { shadowTint: 0x38742a, rimColor: 0xd8ffa8 });
  const leafCutoutTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const colors = ['#4c913d', '#5ca849', '#70b94f', '#3f7f36', '#83c95b'];
    function drawLeaf(x, y, length, width, angle, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-length * 0.5, 0);
      ctx.quadraticCurveTo(-length * 0.22, -width * 0.62, length * 0.08, -width * 0.48);
      ctx.quadraticCurveTo(length * 0.4, -width * 0.38, length * 0.5, 0);
      ctx.quadraticCurveTo(length * 0.33, width * 0.48, 0, width * 0.5);
      ctx.quadraticCurveTo(-length * 0.3, width * 0.53, -length * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#28562b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-length * 0.38, 0);
      ctx.lineTo(length * 0.4, 0);
      for (let vein = 1; vein <= 3; vein++) {
        const vx = -length * 0.24 + vein * length * 0.16;
        const side = vein % 2 ? -1 : 1;
        ctx.moveTo(vx, 0);
        ctx.lineTo(vx + length * 0.09, side * width * 0.27);
        ctx.moveTo(vx, 0);
        ctx.lineTo(vx + length * 0.09, -side * width * 0.27);
      }
      ctx.strokeStyle = 'rgba(36,77,37,0.8)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }
    for (let i = 0; i < 34; i++) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const x = 22 + col * 42 + ((i * 11) % 17) - 8;
      const y = 22 + row * 42 + ((i * 13) % 17) - 8;
      drawLeaf(x, y, 28 + ((i * 17) % 20), 11 + ((i * 7) % 7), ((i * 37) % 120 - 60) * Math.PI / 180, colors[i % colors.length]);
    }
  });
  const leafCardMat = new THREE.MeshPhongMaterial({
    map: leafCutoutTex,
    side: THREE.DoubleSide,
    transparent: true,
    alphaTest: 0.25,
    depthWrite: true,
    specular: 0x344c29,
    shininess: 12
  });
  function addTreeLimb(g, start, end, startRadius, endRadius) {
    const from = new THREE.Vector3(start[0], start[1], start[2]);
    const to = new THREE.Vector3(end[0], end[1], end[2]);
    const direction = new THREE.Vector3().subVectors(to, from);
    const limb = new THREE.Mesh(
      new THREE.CylinderGeometry(endRadius, startRadius, direction.length(), 8),
      mTrunk
    );
    limb.position.copy(from).add(to).multiplyScalar(0.5);
    limb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    addHullOutline(limb, true);
    g.add(limb);
  }
  const canopyClusters = [
    { pos: [0, 3.35, 0], scale: [1.0, 0.9, 0.82], mat: mLeaf1 },
    { pos: [-0.82, 3.18, 0.05], scale: [0.82, 0.76, 0.72], mat: mLeaf2 },
    { pos: [0.84, 3.2, -0.08], scale: [0.84, 0.78, 0.74], mat: mLeaf1 },
    { pos: [-0.42, 4.02, -0.04], scale: [0.73, 0.75, 0.69], mat: mLeaf2 },
    { pos: [0.48, 4.0, 0.08], scale: [0.78, 0.72, 0.73], mat: mLeaf1 },
    { pos: [0.02, 2.76, 0.35], scale: [0.72, 0.61, 0.65], mat: mLeaf2 }
  ];
  const leafCards = [
    [-0.78, 3.18, 0.73, 1.7, 1.35, -0.22, -0.12],
    [0.02, 3.28, 0.82, 1.8, 1.45, 0.12, 0.06],
    [0.78, 3.2, 0.67, 1.62, 1.32, 0.28, 0.12],
    [-0.38, 4.02, 0.34, 1.48, 1.18, -0.26, 0.08],
    [0.48, 4.0, 0.4, 1.5, 1.2, 0.22, -0.12],
    [0.02, 2.78, 0.82, 1.42, 1.08, -0.04, 0.08]
  ];
  function buildParkTree(x, z, sc = 1.0) {
    const g = new THREE.Group();
    const trunk = makeLathePart([[0.4, 0], [0.32, 0.45], [0.26, 1.25], [0.21, 2.45], [0.17, 3.15]], 12, mTrunk, true);
    g.add(trunk);
    addTreeLimb(g, [0, 0.38, 0], [-0.46, 0.04, 0.28], 0.17, 0.035);
    addTreeLimb(g, [0, 0.38, 0], [0.43, 0.04, 0.32], 0.17, 0.035);
    addTreeLimb(g, [0, 0.38, 0], [0.04, 0.04, -0.49], 0.16, 0.035);
    addTreeLimb(g, [0, 1.72, 0], [-0.91, 2.78, 0.05], 0.15, 0.055);
    addTreeLimb(g, [0, 1.95, 0], [0.91, 2.8, -0.08], 0.15, 0.055);
    addTreeLimb(g, [0, 2.05, 0], [0.08, 3.55, -0.04], 0.13, 0.045);
    for (const cluster of canopyClusters) {
      const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 1), cluster.mat);
      canopy.position.set(cluster.pos[0], cluster.pos[1], cluster.pos[2]);
      canopy.scale.set(cluster.scale[0], cluster.scale[1], cluster.scale[2]);
      canopy.castShadow = true;
      addHullOutline(canopy, true);
      g.add(canopy);
    }
    for (const [px, py, pz, width, height, ry, rz] of leafCards) {
      const leaves = new THREE.Mesh(new THREE.PlaneGeometry(width, height), leafCardMat);
      leaves.position.set(px, py, pz);
      leaves.rotation.set(0, ry, rz);
      leaves.castShadow = false;
      g.add(leaves);
    }
    g.scale.setScalar(sc);
    g.position.set(x, 0.14, z);
    streetEnvGroup.add(g);
  }
  buildParkTree(1.2, -7.2, 1.10);
  buildParkTree(7.8, -8.4, 1.02);
  buildParkTree(13.8, -6.9, 1.12);
  buildParkTree(19.2, -8.6, 0.96);

  // Lush flowering park shrubs behind the wrought-iron fence
  const mShrub = createStylizedMat(0x478c3a, { shadowTint: 0x24521c, rimColor: 0xb6ee8c });
  const mFlower = createStylizedMat(0xf56a79, { shadowTint: 0x9e2836 });
  [0.4, 4.6, 8.8, 12.6, 16.4, 19.4].forEach((bx, bi) => {
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mShrub);
    sh.scale.set(1.35, 0.72, 0.85);
    sh.position.set(bx, 0.48, -6.45); addHullOutline(sh, true);
    streetEnvGroup.add(sh);
    for (let fi = -1; fi <= 1; fi++) {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.10, 6, 6), mFlower);
      fl.position.set(bx + fi * 0.34, 0.76 + (bi % 2) * 0.08, -6.12);
      streetEnvGroup.add(fl);
    }
  });

  // Sidewalk Urban Furniture (Parking Meters, Blue Mailbox & Green Street Bins)
  const meterMat = createStylizedMat(0x6c7c8c, { shadowTint: 0x36424e, specStrength: 0.55 });
  const mailMat = createStylizedMat(0x215896, { shadowTint: 0x102e54, specStrength: 0.35 });
  const parkBinMat = createStylizedMat(0x2e6f40, { shadowTint: 0x183d22, specStrength: 0.25 });
  [21.6, 36.2, 44.6, 57.6, 63.2].forEach((mx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.15, 8), meterMat);
    post.position.set(mx, 0.72, -2.52);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.12), meterMat);
    head.position.set(mx, 1.34, -2.52); addComicEdges(head, 20);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.09, 0.14), new THREE.MeshBasicMaterial({ color: 0x80e5ff }));
    visor.position.set(mx, 1.37, -2.51);
    streetEnvGroup.add(post, head, visor);
  });
  [18.8, 56.8].forEach((bx) => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.92, 0.52), mailMat);
    box.position.set(bx, 0.60, -2.75); addComicEdges(box, 20);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.56, 12, 1, false, 0, Math.PI), mailMat);
    top.rotation.z = Math.PI / 2; top.position.set(bx, 1.06, -2.75);
    const redBand = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.12, 0.54), createStylizedMat(0xd6362c));
    redBand.position.set(bx, 0.88, -2.75);
    streetEnvGroup.add(box, top, redBand);
  });
  [14.2, 43.8].forEach((tx) => {
    const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.78, 12), parkBinMat);
    bin.position.set(tx, 0.53, -5.15); addHullOutline(bin, true);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), parkBinMat);
    dome.position.set(tx, 0.92, -5.15);
    streetEnvGroup.add(bin, dome);
  });

  // =========================================================================
  // ZONE 2: CITY STOREFRONTS & STREET MARKET SELLERS (x = 20.5 .. 45.5)
  // =========================================================================
  function makeSignTex(text, bg, fg, border = '#161b24', tw = 256) {
    return makeCanvasTex(tw * 2, 128, (ctx) => {
      ctx.scale(2, 2);
      const w = tw;
      const h = 64;
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = border; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
      ctx.fillStyle = fg; ctx.font = 'bold 32px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, w * 0.5, h * 0.52, w - 22);
    });
  }

  function makeAwningTex(c1, c2) {
    return makeCanvasTex(512, 128, (ctx) => {
      ctx.scale(2, 2);
      const w = 256;
      const h = 64;
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? c1 : c2;
        ctx.fillRect(i * 32, 0, 32, h);
      }
      ctx.strokeStyle = '#141822'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
    });
  }

  function makeBrickTex(base, line, alt1, alt2) {
    return makeCanvasTex(512, 512, (ctx) => {
      ctx.scale(2, 2);
      const w = 256;
      const h = 256;
      ctx.fillStyle = line; ctx.fillRect(0, 0, w, h);
      const shades = [base, alt1 || base, alt2 || base];
      for (let row = 0; row < 12; row++) {
        const y = row * 21.33;
        const off = (row % 2 === 0) ? 0 : 21;
        for (let col = -1; col < 7; col++) {
          const x = col * 42 + off;
          ctx.fillStyle = shades[(row * 5 + col * 3 + 12) % shades.length];
          ctx.fillRect(x + 2, y + 2, 38, 17);
          // Top brick highlight & bottom shadow bevel for crisp comic texture
          ctx.fillStyle = 'rgba(255,245,230,0.14)';
          ctx.fillRect(x + 2, y + 2, 38, 3);
          ctx.fillStyle = 'rgba(20,12,10,0.14)';
          ctx.fillRect(x + 2, y + 16, 38, 3);
          for (let fleck = 0; fleck < 9; fleck++) {
            const seed = row * 173 + col * 89 + fleck * 47;
            const fx = x + 7 + ((seed % 29) + 29) % 29;
            const fy = y + 6 + ((seed * 3 % 9) + 9) % 9;
            ctx.fillStyle = fleck % 2 === 0 ? 'rgba(255,235,210,0.12)' : 'rgba(35,18,12,0.10)';
            ctx.fillRect(fx, fy, 1.5, 1);
          }
        }
      }
      // Subtle vertical weathering streaks
      for (let i = 0; i < 6; i++) {
        const gx = (i * 47 + 15) % w;
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, 'rgba(18, 16, 20, 0.14)');
        g.addColorStop(1, 'rgba(18, 16, 20, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(gx, 0, 12, h);
      }
    });
  }

  function makeShopWinTex(kind) {
    return makeCanvasTex(512, 256, (ctx) => {
      ctx.scale(2, 2);
      const w = 256;
      const h = 128;
      ctx.fillStyle = '#263442'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = kind === 'cafe' ? '#ffdfa0' : (kind === 'deli' ? '#ffe8b8' : '#d8f0ff');
      ctx.fillRect(8, 8, w - 16, h - 16);
      if (kind === 'cafe') {
        // Hanging pendant lamps + espresso counter + chalkboard inside
        ctx.fillStyle = '#4e342e'; ctx.fillRect(14, 86, w - 28, 30);
        ctx.fillStyle = '#2b1b16'; ctx.fillRect(156, 20, 74, 44);
        ctx.strokeStyle = '#d4a644'; ctx.lineWidth = 3; ctx.strokeRect(156, 20, 74, 44);
        ctx.fillStyle = '#fff59d'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('COFFEE', 193, 47); ctx.textAlign = 'left';
        [52, 108].forEach((lx) => {
          ctx.strokeStyle = '#1c1816'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(lx, 8); ctx.lineTo(lx, 30); ctx.stroke();
          ctx.fillStyle = '#d84315';
          ctx.beginPath(); ctx.arc(lx, 36, 12, Math.PI, 0); ctx.fill();
        });
        ctx.fillStyle = '#b0bec5'; ctx.fillRect(36, 58, 36, 28); // Espresso machine
      } else if (kind === 'deli') {
        // Hanging sausages/cheeses + neon OPEN sign
        ctx.fillStyle = '#5d4037'; ctx.fillRect(14, 84, w - 28, 32);
        [40, 68, 96].forEach((sx) => {
          ctx.fillStyle = '#b71c1c'; ctx.fillRect(sx, 16, 12, 34);
          ctx.fillStyle = '#fbc02d'; ctx.beginPath(); ctx.arc(sx + 6, 74, 10, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#162230'; ctx.fillRect(152, 24, 78, 34);
        ctx.strokeStyle = '#ff5252'; ctx.lineWidth = 4; ctx.strokeRect(152, 24, 78, 34);
        ctx.fillStyle = '#ffeb3b'; ctx.font = 'bold 20px sans-serif'; ctx.fillText('OPEN', 164, 48);
      } else {
        // Newsstand window interior shelves
        ctx.fillStyle = '#37474f'; ctx.fillRect(14, 24, w - 28, 12); ctx.fillRect(14, 56, w - 28, 12);
        ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#fb8c00'].forEach((c, ci) => {
          ctx.fillStyle = c; ctx.fillRect(24 + ci * 42, 30, 28, 22);
        });
      }
      // Mullions & glass sheen
      ctx.strokeStyle = '#1e2834'; ctx.lineWidth = 7; ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      ctx.beginPath(); ctx.moveTo(22, 10); ctx.lineTo(48, 10); ctx.lineTo(18, h - 10); ctx.lineTo(8, h - 10); ctx.closePath(); ctx.fill();
    });
  }

  const upperWinTex = makeCanvasTex(256, 384, (ctx) => {
    ctx.scale(2, 2);
    const w = 128;
    const h = 192;
    ctx.fillStyle = '#2e4052'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5a7894'; ctx.fillRect(10, 10, w - 20, h - 20);
    // Warm pulled-down roller shade in upper third
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(10, 10, w - 20, 56);
    ctx.fillStyle = '#c8b896'; ctx.fillRect(10, 62, w - 20, 6);
    // Glass sheen & cross mullions
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath(); ctx.moveTo(18, 72); ctx.lineTo(44, 72); ctx.lineTo(18, h - 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#1d2834'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, h * 0.5); ctx.lineTo(w, h * 0.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h); ctx.stroke();
  });
  const upperWinMat = createStylizedMat(0xffffff, {
    map: upperWinTex,
    shadowTint: 0x3b4d60,
    specStrength: 0.35,
    reflectionStrength: 0.42
  });

  const brickTex1 = makeBrickTex('#b9694f', '#5e3428', '#a85840', '#c87c5d');
  brickTex1.wrapS = THREE.RepeatWrapping; brickTex1.wrapT = THREE.RepeatWrapping; brickTex1.repeat.set(3, 3);
  const brickTex2 = makeBrickTex('#c78662', '#68402e', '#b57350', '#d69772');
  brickTex2.wrapS = THREE.RepeatWrapping; brickTex2.wrapT = THREE.RepeatWrapping; brickTex2.repeat.set(3, 3);
  const bldgTrimMat = createStylizedMat(0xc8baa2, { shadowTint: 0x766c5c });
  const wainscotMat = createStylizedMat(0x3a4654, { shadowTint: 0x1e242c });

  function addShopDoor(x, doorColor = 0x5c3c24) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.38, 0.20), bldgTrimMat);
    frame.position.set(x, 1.33, -5.96); addComicEdges(frame, 20);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.22, 0.22), createStylizedMat(doorColor, { shadowTint: 0x261a12 }));
    leaf.position.set(x, 1.25, -5.94); addComicEdges(leaf, 20);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.05, 0.24), new THREE.MeshBasicMaterial({ color: 0xffe4a0 }));
    glass.position.set(x, 1.66, -5.93);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), createStylizedMat(0xe2b857, { specStrength: 0.6 }));
    knob.position.set(x + 0.32, 1.15, -5.80);
    streetEnvGroup.add(frame, leaf, glass, knob);
  }

  // Building 1: Brick Cafe (x = 20.5 .. 29.0)
  const cafeBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 8.8, 4.4),
    createStylizedMat(0xffffff, { map: brickTex1, shadowTint: 0x6e4438, envAO: 0.4 })
  );
  cafeBldg.position.set(24.75, 4.4, -8.2); addComicEdges(cafeBldg, 22);
  const cafeBase = makeEnvBox(8.54, 0.56, 0.22, 0x3b4856); cafeBase.position.set(24.75, 0.42, -5.94);
  const cafeBelt = makeEnvBox(8.62, 0.28, 0.30, 0xc8baa2); cafeBelt.position.set(24.75, 4.35, -5.94);
  const cafeSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.72, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('CAFE', '#4b3626', '#fff2d2', '#d4a644') })
  );
  cafeSign.position.set(24.8, 3.55, -5.92); addComicEdges(cafeSign, 20);
  const cafeAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.35, 1.35),
    createStylizedMat(0xffffff, { map: makeAwningTex('#6b482e', '#f5e7cf') })
  );
  cafeAwning.position.set(24.8, 2.88, -5.4); cafeAwning.rotation.x = 0.25; addComicEdges(cafeAwning, 20);
  const cafeWin = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 1.85, 0.16),
    createStylizedMat(0xffffff, { map: makeShopWinTex('cafe'), emissive: 0.16, reflectionStrength: 0.42 })
  );
  cafeWin.position.set(23.8, 1.62, -5.95); addComicEdges(cafeWin, 20);
  addShopDoor(26.6, 0x5c3b24);
  // Sidewalk Cafe A-frame chalkboard sign
  const aFrame = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.88, 0.12), createStylizedMat(0x222832));
  aFrame.position.set(21.7, 0.58, -4.95); aFrame.rotation.y = 0.25; addComicEdges(aFrame, 20);
  const aBoard = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.68, 0.14), createStylizedMat(0x284232));
  aBoard.position.set(21.7, 0.62, -4.95); aBoard.rotation.y = 0.25;
  streetEnvGroup.add(cafeBldg, cafeBase, cafeBelt, cafeSign, cafeAwning, cafeWin, aFrame, aBoard);

  // Building 2: Newsstand & Corner Market (x = 29.0 .. 37.5)
  const newsBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 9.6, 4.4),
    createStylizedMat(0xffffff, { map: brickTex2, shadowTint: 0x76503c, envAO: 0.4 })
  );
  newsBldg.position.set(33.25, 4.8, -8.2); addComicEdges(newsBldg, 22);
  const newsBase = makeEnvBox(8.54, 0.56, 0.22, 0x264836); newsBase.position.set(33.25, 0.42, -5.94);
  const newsBelt = makeEnvBox(8.62, 0.28, 0.30, 0xc8baa2); newsBelt.position.set(33.25, 4.35, -5.94);
  const newsSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.75, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('NEWS', '#265c42', '#ffffff', '#ffd54f') })
  );
  newsSign.position.set(33.2, 3.62, -5.92); addComicEdges(newsSign, 20);
  const newsAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 0.35, 1.35),
    createStylizedMat(0xffffff, { map: makeAwningTex('#2c744e', '#e8f5ee') })
  );
  newsAwning.position.set(33.2, 2.95, -5.4); newsAwning.rotation.x = 0.25; addComicEdges(newsAwning, 20);
  const newsWin = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.85, 0.16),
    createStylizedMat(0xffffff, { map: makeShopWinTex('news'), emissive: 0.12, reflectionStrength: 0.42 })
  );
  newsWin.position.set(32.5, 1.62, -5.95); addComicEdges(newsWin, 20);
  addShopDoor(35.3, 0x244c38);
  const magRackTex = makeCanvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#2d3e34'; ctx.fillRect(0, 0, w, h);
    const cols = ['#e53935', '#1e88e5', '#fbc02d', '#8e24aa', '#fb8c00', '#43a047'];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 6; c++) {
        ctx.fillStyle = cols[(r * 3 + c) % cols.length];
        ctx.fillRect(10 + c * 40, 10 + r * 58, 32, 46);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(13 + c * 40, 14 + r * 58, 26, 10);
      }
    }
    ctx.strokeStyle = '#141a16'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
  });
  const magRack = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.25, 0.65),
    [wainscotMat, wainscotMat, wainscotMat, wainscotMat, createStylizedMat(0xffffff, { map: magRackTex }), wainscotMat]
  );
  magRack.position.set(32.5, 0.78, -5.56); addComicEdges(magRack, 20);
  streetEnvGroup.add(newsBldg, newsBase, newsBelt, newsSign, newsAwning, newsWin, magRack);

  // Building 3: Corner Deli + Black Iron Fire Escape (x = 37.5 .. 45.8)
  const deliBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.3, 10.2, 4.4),
    createStylizedMat(0xffffff, { map: brickTex1, shadowTint: 0x6a4034, envAO: 0.4 })
  );
  deliBldg.position.set(41.65, 5.1, -8.2); addComicEdges(deliBldg, 22);
  const deliBase = makeEnvBox(8.34, 0.56, 0.22, 0x5c2420); deliBase.position.set(41.65, 0.42, -5.94);
  const deliBelt = makeEnvBox(8.42, 0.28, 0.30, 0xc8baa2); deliBelt.position.set(41.65, 4.35, -5.94);
  const deliSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.72, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('STREET MARKET', '#c63b2b', '#fff59d') })
  );
  deliSign.position.set(41.6, 3.60, -5.92); addComicEdges(deliSign, 20);
  const deliAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.35, 1.35),
    createStylizedMat(0xffffff, { map: makeAwningTex('#c63b2b', '#fff5e4') })
  );
  deliAwning.position.set(41.6, 2.92, -5.4); deliAwning.rotation.x = 0.25; addComicEdges(deliAwning, 20);
  const deliWin = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.85, 0.16),
    createStylizedMat(0xffffff, { map: makeShopWinTex('deli'), emissive: 0.14, reflectionStrength: 0.42 })
  );
  deliWin.position.set(40.9, 1.62, -5.95); addComicEdges(deliWin, 20);
  addShopDoor(43.5, 0x722820);

  // Street posters on the brick corner wall near the crossroad!
  [44.6, 45.25].forEach((px, pi) => {
    const poster = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.76, 0.04),
      createStylizedMat(pi === 0 ? 0xffd54f : 0x64d8ff)
    );
    poster.position.set(px, 1.65 + pi * 0.28, -5.98); poster.rotation.z = (pi === 0 ? 0.08 : -0.06);
    addComicEdges(poster, 20);
    streetEnvGroup.add(poster);
  });

  // Detailed Upper Windows (with stone lintels, projecting sills & blinds) + Fire Escape Railings!
  for (let wx = 22.2; wx <= 44.0; wx += 3.1) {
    const uWin = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.88, 0.16), upperWinMat);
    uWin.position.set(wx, 5.65, -5.94); addComicEdges(uWin, 20);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.22, 0.24), bldgTrimMat);
    lintel.position.set(wx, 6.66, -5.92); addComicEdges(lintel, 20);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.16, 0.28), bldgTrimMat);
    sill.position.set(wx, 4.66, -5.90); addComicEdges(sill, 20);
    streetEnvGroup.add(uWin, lintel, sill);
  }
  const fireBalc = makeEnvBox(4.8, 0.12, 1.0, 0x222832);
  fireBalc.position.set(33.4, 4.65, -5.5);
  const fireRailTop = makeEnvBox(4.8, 0.08, 0.08, 0x222832);
  fireRailTop.position.set(33.4, 5.45, -5.04);
  for (let rx = 31.1; rx <= 35.7; rx += 0.58) {
    const fPost = makeEnvBox(0.06, 0.80, 0.06, 0x222832);
    fPost.position.set(rx, 5.05, -5.04);
    streetEnvGroup.add(fPost);
  }
  const fireStair = makeEnvBox(3.8, 0.14, 0.55, 0x222832);
  fireStair.position.set(36.0, 5.65, -5.5); fireStair.rotation.z = 0.55;
  streetEnvGroup.add(deliBldg, deliBase, deliBelt, deliSign, deliAwning, deliWin, fireBalc, fireRailTop, fireStair);

  // Helper to spawn animated background Street Seller NPC behind each market cart
  function buildStreetVendor(x, z, apronColor, hatColor, fruitSeller = false) {
    const g = new THREE.Group();
    const mSkin = createStylizedMat(0xf0be98, { shadowTint: 0xc28662 });
    const mApron = createStylizedMat(apronColor, { shadowTint: 0x48566a });
    const mHat = createStylizedMat(hatColor, { shadowTint: 0x454e59 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.28), mApron);
    torso.position.y = 1.05; addHullOutline(torso, true);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mSkin);
    head.position.y = 1.54; addHullOutline(head, true);
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.16, 12), mHat);
    hat.position.y = 1.70; addHullOutline(hat, true);
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.42, 0.13), mSkin);
    armL.position.set(-0.30, 1.12, 0.12); armL.rotation.x = -0.65; addHullOutline(armL, true);
    const armR = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.42, 0.13), mSkin);
    armR.position.set(0.30, 1.12, 0.12); armR.rotation.x = -0.65; addHullOutline(armR, true);
    g.add(torso, head, hat, armL, armR);
    g.position.set(x, 0.14, z);
    streetEnvGroup.add(g);
    streetVendors.push({
      group: g,
      armR,
      baseY: 0.14,
      phase: Math.random() * 6,
      fruitSeller,
      throwCooldown: fruitSeller ? 1.2 : 0,
      throwAnim: 0,
      x,
      z
    });
  }

  // ---- STREET SELLER 1: HOTDOG CART (x = 24.0, z = -3.45) ----
  {
    const g = new THREE.Group();
    const mSteel = createStylizedMat(0xbcc8d4, { shadowTint: 0x6c7c8c, specStrength: 0.55 });
    const panelTex = makeCanvasTex(256, 128, (ctx, w, h) => {
      ctx.fillStyle = '#e6edf4'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
      ctx.fillStyle = '#e53935'; ctx.fillRect(10, 10, w - 20, 32);
      ctx.fillStyle = '#fff59d'; ctx.font = 'bold 24px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('HOTDOGS!', w * 0.5, 34);
      // Little painted hotdog icon
      ctx.fillStyle = '#e6a856'; ctx.fillRect(72, 62, 112, 34);
      ctx.fillStyle = '#c6462e'; ctx.fillRect(62, 70, 132, 18);
      ctx.fillStyle = '#ffd54f'; ctx.fillRect(78, 76, 100, 6);
    });
    const cart = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 0.96, 1.02),
      [mSteel, mSteel, mSteel, mSteel, createStylizedMat(0xffffff, { map: panelTex }), mSteel]
    );
    cart.position.y = 0.70; cart.castShadow = true; addComicEdges(cart, 20);
    const glassCase = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.48, 0.68),
      new THREE.MeshBasicMaterial({ color: 0xffe8c2, transparent: true, opacity: 0.55 })
    );
    glassCase.position.set(0.36, 1.42, 0); addComicEdges(glassCase, 20);
    const ketchup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.24, 8), createStylizedMat(0xe52828));
    ketchup.position.set(-0.65, 1.30, 0.22);
    const mustard = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.24, 8), createStylizedMat(0xffd54f));
    mustard.position.set(-0.48, 1.30, 0.22);
    [-0.78, 0.78].forEach((wx) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.10, 14), fenceMat);
      wheel.rotation.x = Math.PI / 2; wheel.position.set(wx, 0.24, 0.52); addHullOutline(wheel, true);
      g.add(wheel);
    });
    // Iconic Red & Yellow Striped Umbrella!
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.35, 8), mSteel);
    pole.position.set(-0.2, 2.15, -0.1);
    const umb = new THREE.Mesh(
      new THREE.ConeGeometry(1.55, 0.62, 12),
      createStylizedMat(0xffffff, { map: makeAwningTex('#e53935', '#ffd54f') })
    );
    umb.position.set(-0.2, 3.25, -0.1); addComicEdges(umb, 20);
    g.add(cart, glassCase, ketchup, mustard, pole, umb);
    g.position.set(24.0, 0.14, -3.45);
    streetEnvGroup.add(g);
    buildStreetVendor(23.8, -4.18, 0xffffff, 0xe53935);
  }

  // ---- STREET SELLER 2: BBQ SKEWER GRILL STALL (x = 32.0, z = -3.50) ----
  {
    const g = new THREE.Group();
    const mWood = createStylizedMat(0x8e5932, { shadowTint: 0x4f2e16 });
    const skewerTex = makeCanvasTex(256, 128, (ctx, w, h) => {
      ctx.fillStyle = '#fff5e4'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#18202c'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
      ctx.fillStyle = '#d84315'; ctx.fillRect(8, 8, w - 16, 40);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 26px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('BBQ SKEWERS', w * 0.5, 36);
      // Painted skewers
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = '#8e5932'; ctx.fillRect(46, 68 + i * 18, 164, 4);
        ctx.fillStyle = '#c6462e'; ctx.fillRect(68, 63 + i * 18, 28, 13);
        ctx.fillStyle = '#ff9800'; ctx.fillRect(108, 63 + i * 18, 26, 13);
        ctx.fillStyle = '#689f38'; ctx.fillRect(146, 63 + i * 18, 26, 13);
      }
    });
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 0.94, 0.96),
      [mWood, mWood, mWood, mWood, createStylizedMat(0xffffff, { map: skewerTex }), mWood]
    );
    base.position.y = 0.47; base.castShadow = true; addComicEdges(base, 20);
    // Glowing charcoal grill bed + sizzling skewers on top!
    const grill = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.16, 0.58), fenceMat);
    grill.position.set(0, 1.02, 0);
    const coals = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.05, 0.42), new THREE.MeshBasicMaterial({ color: 0xff5722 }));
    coals.position.set(0, 1.11, 0);
    g.add(base, grill, coals);
    for (let s = -0.52; s <= 0.54; s += 0.26) {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.46, 6), mWood);
      stick.rotation.x = Math.PI / 2; stick.position.set(s, 1.16, 0.05);
      const meat = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.07, 0.26), createStylizedMat(0xb84020));
      meat.position.set(s, 1.16, 0.02);
      g.add(stick, meat);
    }
    // Canopy poles + striped roof
    [-1.02, 1.02].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.35, 8), mWood);
      post.position.set(px, 1.65, -0.38); g.add(post);
    });
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.18, 1.38),
      createStylizedMat(0xffffff, { map: makeAwningTex('#d84315', '#fff8e1') })
    );
    canopy.position.set(0, 2.75, 0.05); canopy.rotation.x = 0.22; addComicEdges(canopy, 20);
    g.add(canopy);
    g.position.set(32.0, 0.14, -3.50);
    streetEnvGroup.add(g);
    buildStreetVendor(32.0, -4.18, 0xd84315, 0xf5f5f5);
  }

  // ---- STREET SELLER 3: MARKET PRODUCE & SNACK STAND (x = 40.0, z = -3.60) ----
  {
    const g = new THREE.Group();
    const mWood = createStylizedMat(0xa66c38, { shadowTint: 0x5c3614 });
    const stand = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.92, 0.98), mWood);
    stand.position.y = 0.46; stand.castShadow = true; addComicEdges(stand, 20);
    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.18, 1.35),
      createStylizedMat(0xffffff, { map: makeAwningTex('#2e7d32', '#fff176') })
    );
    canopy.position.set(0, 2.72, 0.05); canopy.rotation.x = 0.22; addComicEdges(canopy, 20);
    [-1.04, 1.04].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.30, 8), mWood);
      post.position.set(px, 1.62, -0.38); g.add(post);
    });
    const fruitCols = [0xe53935, 0xff9800, 0x7cb342, 0xffd54f];
    for (let i = 0; i < 8; i++) {
      const fr = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), createStylizedMat(fruitCols[i % fruitCols.length]));
      fr.position.set(-0.78 + (i % 4) * 0.50, 1.02, i < 4 ? 0.18 : -0.14);
      addHullOutline(fr, true); g.add(fr);
    }
    g.add(stand, canopy);
    g.position.set(40.0, 0.14, -3.60);
    streetEnvGroup.add(g);
    buildStreetVendor(40.0, -4.22, 0x2e7d32, 0xfff176, true);
  }

  // =========================================================================
  // ZONE 3: CROSSROAD AVENUE BUILDINGS & MIDTOWN CORNER (x = 55.8 .. 64.5)
  // =========================================================================
  // Distant buildings flanking the crossroad avenue into the background (-Z)
  const bgBrickMat = createStylizedMat(0xffffff, { map: brickTex1, shadowTint: 0x5c3c32, envAO: 0.35 });
  const bgStoneTex = makeBrickTex('#b6b2a8', '#706c64', '#a8a49a', '#c4c0b6');
  bgStoneTex.wrapS = THREE.RepeatWrapping; bgStoneTex.wrapT = THREE.RepeatWrapping; bgStoneTex.repeat.set(2, 4);
  const bgStoneMat = createStylizedMat(0xffffff, { map: bgStoneTex, shadowTint: 0x6e6a62, envAO: 0.35 });
  [
    { x: 41.0, z: -16.8, w: 6.4, h: 12.0, d: 5.5, mat: bgBrickMat },
    { x: 61.0, z: -16.8, w: 6.4, h: 13.0, d: 5.5, mat: bgStoneMat }
  ].forEach((b) => {
    const bm = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), b.mat);
    bm.position.set(b.x, b.h * 0.5, b.z); addComicEdges(bm, 20);
    const cornice = makeEnvBox(b.w + 0.3, 0.4, b.d + 0.3, 0x8e867c);
    cornice.position.set(b.x, b.h, b.z);
    streetEnvGroup.add(bm, cornice);
    for (let wy = 3.0; wy <= b.h - 2.0; wy += 2.4) {
      for (let wx = -1.6; wx <= 1.6; wx += 1.6) {
        const wMesh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.14), upperWinMat);
        wMesh.position.set(b.x + wx, wy, b.z + b.d * 0.5 + 0.02);
        streetEnvGroup.add(wMesh);
      }
    }
  });

  // Corner Midtown Bakery / Coffee Shop on the right side of the crossroad (x = 56.2 .. 64.3)
  const bakeryBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.1, 9.4, 4.4),
    createStylizedMat(0xffffff, { map: brickTex2, shadowTint: 0x76503c, envAO: 0.4 })
  );
  bakeryBldg.position.set(60.25, 4.7, -8.2); addComicEdges(bakeryBldg, 22);
  const bakeryBase = makeEnvBox(8.14, 0.56, 0.22, 0x1e3e58); bakeryBase.position.set(60.25, 0.42, -5.94);
  const bakeryBelt = makeEnvBox(8.22, 0.28, 0.30, 0xc8baa2); bakeryBelt.position.set(60.25, 4.35, -5.94);
  const bakerySign = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.72, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('BAKERY', '#1e4668', '#fff59d', '#d4a644') })
  );
  bakerySign.position.set(60.25, 3.60, -5.92); addComicEdges(bakerySign, 20);
  const bakeryAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.35, 1.35),
    createStylizedMat(0xffffff, { map: makeAwningTex('#1e5b88', '#f5f8fc') })
  );
  bakeryAwning.position.set(60.25, 2.92, -5.4); bakeryAwning.rotation.x = 0.25; addComicEdges(bakeryAwning, 20);
  const bakeryWinTex = makeCanvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#384e62'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffdfa0'; ctx.fillRect(10, 10, w - 20, h - 20);
    // Warm interior pastry shelves & bread loaves
    ctx.fillStyle = '#a06a38'; ctx.fillRect(14, 72, w - 28, 10); ctx.fillRect(14, 100, w - 28, 14);
    for (let px = 26; px < w - 34; px += 34) {
      ctx.fillStyle = '#d4843a'; ctx.beginPath(); ctx.ellipse(px + 10, 66, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e89c4c'; ctx.beginPath(); ctx.ellipse(px + 10, 94, 13, 8, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Window frame mullions
    ctx.strokeStyle = '#263442'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h); ctx.stroke();
    // Diagonal comic glass reflection
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath(); ctx.moveTo(28, 12); ctx.lineTo(56, 12); ctx.lineTo(24, h - 12); ctx.lineTo(12, h - 12); ctx.closePath(); ctx.fill();
  });
  const bakeryWin = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 1.85, 0.16),
    createStylizedMat(0xffffff, { map: bakeryWinTex, emissive: 0.14 })
  );
  bakeryWin.position.set(61.1, 1.62, -5.95); addComicEdges(bakeryWin, 20);
  addShopDoor(58.4, 0x1e4668);
  // Bakery street flower planter box + corner posters
  const planter = makeEnvBox(1.35, 0.44, 0.52, 0x8e5932); planter.position.set(62.8, 0.36, -5.48);
  const planterSoil = makeEnvBox(1.22, 0.14, 0.40, 0x478c3a); planterSoil.position.set(62.8, 0.62, -5.48);
  for (let wx = 58.2; wx <= 62.4; wx += 2.1) {
    const uWin = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.85, 0.16), upperWinMat);
    uWin.position.set(wx, 5.7, -5.94); addComicEdges(uWin, 20);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.46, 0.22, 0.24), bldgTrimMat);
    lintel.position.set(wx, 6.70, -5.92); addComicEdges(lintel, 20);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.16, 0.28), bldgTrimMat);
    sill.position.set(wx, 4.72, -5.90); addComicEdges(sill, 20);
    streetEnvGroup.add(uWin, lintel, sill);
  }
  streetEnvGroup.add(bakeryBldg, bakeryBase, bakeryBelt, bakerySign, bakeryAwning, bakeryWin, planter, planterSoil);

  // =========================================================================
  // ZONE 4: GRAND CENTRAL TRAIN STATION (x = 64.5 .. 76.0, center x = 70.25)
  // =========================================================================
  const ST_X = 70.25;
  const stationStoneTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#bfb198'; ctx.fillRect(0, 0, w, h);
    const tones = ['#e4d9c6', '#dcd0bc', '#eae0cf'];
    for (let row = 0; row < 6; row++) {
      const y = row * 42.66;
      const off = (row % 2 === 0) ? 0 : 42;
      for (let col = -1; col < 4; col++) {
        const x = col * 85 + off;
        ctx.fillStyle = tones[(row * 3 + col + 6) % tones.length];
        ctx.fillRect(x + 2, y + 2, 81, 38.5);
        ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(x + 2, y + 2, 81, 4);
      }
    }
  });
  stationStoneTex.wrapS = THREE.RepeatWrapping; stationStoneTex.wrapT = THREE.RepeatWrapping; stationStoneTex.repeat.set(3, 2);

  const copperRoofTex = makeCanvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#3e6b7c'; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 24) {
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x, 0, 4, h);
      ctx.fillStyle = 'rgba(18,36,44,0.28)'; ctx.fillRect(x + 4, 0, 4, h);
    }
  });
  copperRoofTex.wrapS = THREE.RepeatWrapping; copperRoofTex.wrapT = THREE.RepeatWrapping; copperRoofTex.repeat.set(6, 1);

  const stationStoneMat = createStylizedMat(0xffffff, { map: stationStoneTex, shadowTint: 0x948772, envAO: 0.45 });
  const stationTrimMat  = createStylizedMat(0xcbbda4, { shadowTint: 0x7c705c, specStrength: 0.2 });
  const stationBaseMat  = createStylizedMat(0x9a9286, { shadowTint: 0x5c564e });
  const stationRoofMat  = createStylizedMat(0xffffff, { map: copperRoofTex, shadowTint: 0x203e4b, specStrength: 0.32 });
  const stationGoldMat  = createStylizedMat(0xe2b857, { shadowTint: 0x8c6822, specStrength: 0.6 });
  const stationBrassMat = createStylizedMat(0xc89a3c, { shadowTint: 0x745418, specStrength: 0.55 });

  // Granite base plinth + main Beaux-Arts limestone facade (framed cleanly inside camera height!)
  const stationPlinth = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.48, 5.5), stationBaseMat);
  stationPlinth.position.set(ST_X, 0.24, -7.75); addComicEdges(stationPlinth, 20);
  const stationBody = new THREE.Mesh(new THREE.BoxGeometry(11.5, 5.35, 5.2), stationStoneMat);
  stationBody.position.set(ST_X, 3.15, -7.8); stationBody.castShadow = true; addComicEdges(stationBody, 20);

  // Projecting central entrance pavilion
  const centerPavilion = new THREE.Mesh(new THREE.BoxGeometry(5.2, 5.65, 0.55), stationStoneMat);
  centerPavilion.position.set(ST_X, 3.15, -5.08); addComicEdges(centerPavilion, 20);

  // Cornice + oxidized-copper Mansard roof
  const stationCornice = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.36, 5.7), stationTrimMat);
  stationCornice.position.set(ST_X, 5.88, -7.7); addComicEdges(stationCornice, 20);
  const mansardRoof = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 5.6, 1.35, 4), stationRoofMat);
  mansardRoof.rotation.y = Math.PI / 4;
  mansardRoof.scale.set(1.52, 1.0, 0.68);
  mansardRoof.position.set(ST_X, 6.72, -7.75); addComicEdges(mansardRoof, 20);

  // Ornate Central Clock Pediment & Arched Crest (visible right in frame!)
  const clockPediment = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.05, 0.65), stationTrimMat);
  clockPediment.position.set(ST_X, 5.15, -5.02); addComicEdges(clockPediment, 20);
  const archCap = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.15, 0.72, 20, 1, false, -Math.PI / 2, Math.PI),
    stationRoofMat
  );
  archCap.rotation.x = -Math.PI / 2;
  archCap.position.set(ST_X, 5.55, -5.02); addComicEdges(archCap, 20);
  streetEnvGroup.add(stationPlinth, stationBody, centerPavilion, stationCornice, mansardRoof, clockPediment, archCap);

  // Glowing Grand Central Circular Clock Face (right above the signboard!)
  const clockTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx.fillStyle = '#fff9e6';
    ctx.beginPath(); ctx.arc(cx, cy, 116, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#18202c'; ctx.lineWidth = 8; ctx.stroke();
    ctx.strokeStyle = '#b8862b'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, 102, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.strokeStyle = '#18202c';
      ctx.lineWidth = i % 3 === 0 ? 7 : 4;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 80, cy + Math.sin(a) * 80);
      ctx.lineTo(cx + Math.cos(a) * 96, cy + Math.sin(a) * 96);
      ctx.stroke();
    }
    ctx.strokeStyle = '#18202c'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 50, cy + 28); ctx.stroke();
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 68, cy - 36); ctx.stroke();
    ctx.fillStyle = '#b8862b';
    ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
  });
  const clockRim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.18, 24), stationGoldMat);
  clockRim.rotation.x = Math.PI / 2;
  clockRim.position.set(ST_X, 5.25, -4.64); addHullOutline(clockRim, true);
  const clockFace = new THREE.Mesh(new THREE.CircleGeometry(0.59, 24), new THREE.MeshBasicMaterial({ map: clockTex }));
  clockFace.position.set(ST_X, 5.25, -4.53);
  streetEnvGroup.add(clockRim, clockFace);

  // Classical Fluted Columns flanking the entrance & corners
  [ST_X - 5.35, ST_X - 2.35, ST_X + 2.35, ST_X + 5.35].forEach((cx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 4.95, 12), stationTrimMat);
    col.position.set(cx, 3.05, -4.82); addHullOutline(col, true);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.36, 0.76), stationBaseMat);
    base.position.set(cx, 0.60, -4.82); addComicEdges(base, 20);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.30, 0.78), stationTrimMat);
    cap.position.set(cx, 5.62, -4.82); addComicEdges(cap, 20);
    streetEnvGroup.add(col, base, cap);
  });

  // Tall Arched Mullioned Station Windows flanking entrance (true vertical semicircular arch tops!)
  const archWinMat = createStylizedMat(0xffe092, { emissive: 0.35, specStrength: 0.35 });
  [ST_X - 3.85, ST_X + 3.85].forEach((wx) => {
    const winRect = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.35, 0.18), archWinMat);
    winRect.position.set(wx, 2.55, -5.12); addComicEdges(winRect, 20);
    const winArch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.925, 0.925, 0.18, 18, 1, false, -Math.PI / 2, Math.PI),
      archWinMat
    );
    winArch.rotation.x = -Math.PI / 2;
    winArch.position.set(wx, 3.72, -5.12);
    const frameRect = new THREE.Mesh(new THREE.BoxGeometry(2.12, 2.50, 0.12), stationTrimMat);
    frameRect.position.set(wx, 2.55, -5.18); addComicEdges(frameRect, 20);
    const frameArch = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.06, 0.12, 18, 1, false, -Math.PI / 2, Math.PI),
      stationTrimMat
    );
    frameArch.rotation.x = -Math.PI / 2;
    frameArch.position.set(wx, 3.72, -5.18);
    for (let my = 1.9; my <= 3.7; my += 0.9) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.08, 0.22), stationTrimMat);
      bar.position.set(wx, my, -5.08); streetEnvGroup.add(bar);
    }
    const vbar = new THREE.Mesh(new THREE.BoxGeometry(0.09, 3.15, 0.22), stationTrimMat);
    vbar.position.set(wx, 2.95, -5.08);
    streetEnvGroup.add(frameRect, frameArch, winRect, winArch, vbar);
  });

  // Grand Central Station Signboard + Iron-and-Glass Marquee Canopy!
  const stSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.8, 0.68, 0.24),
    createStylizedMat(0xffffff, { map: makeSignTex('GRAND CENTRAL STATION', '#162436', '#ffe9a8', '#d4a644', 512) })
  );
  stSign.position.set(ST_X, 4.18, -4.64); addComicEdges(stSign, 20);

  const marquee = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.22, 1.75), fenceMat);
  marquee.position.set(ST_X, 3.55, -4.10); addComicEdges(marquee, 20);
  const marqueeTrim = new THREE.Mesh(new THREE.BoxGeometry(5.02, 0.10, 1.82), stationGoldMat);
  marqueeTrim.position.set(ST_X, 3.66, -4.10); addComicEdges(marqueeTrim, 20);
  [-1.3, 0, 1.3].forEach((lx) => {
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
    lamp.position.set(ST_X + lx, 3.40, -3.72);
    streetEnvGroup.add(lamp);
  });

  // Warm illuminated station lobby interior behind glass-and-brass double doors!
  const stInterior = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.9, 1.4), new THREE.MeshBasicMaterial({ color: 0x3b3022 }));
  stInterior.position.set(ST_X, 2.0, -5.60);
  const ticketGlow = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.6, 0.2), new THREE.MeshBasicMaterial({ color: 0xffd57e }));
  ticketGlow.position.set(ST_X, 2.0, -6.22);
  const stFrame = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.1, 0.30), stationTrimMat);
  stFrame.position.set(ST_X, 2.1, -4.92); addComicEdges(stFrame, 20);

  // Brass & Glass Double Sliding Doors (neatly inside flanking columns!)
  const stationDoorMat = createStylizedMat(0x523c2a, { shadowTint: 0x2b1d12, specStrength: 0.45 });
  const doorGlassMat = new THREE.MeshBasicMaterial({ color: 0x9be0ff, transparent: true, opacity: 0.62 });
  function makeStationDoorLeaf(xPos) {
    const leaf = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.75, 0.14), stationDoorMat);
    addComicEdges(frame, 20);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.95, 0.16), doorGlassMat);
    glass.position.y = 0.18;
    const brassBar = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.08, 0.22), stationBrassMat);
    brassBar.position.y = -0.15;
    leaf.add(frame, glass, brassBar);
    leaf.position.set(xPos, 1.98, -4.78);
    return leaf;
  }
  const stationDoorL = makeStationDoorLeaf(ST_X - 0.70);
  const stationDoorR = makeStationDoorLeaf(ST_X + 0.70);

  // Stone entry steps + handrails + ornate glowing entrance globe lanterns!
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.18, 0.66), stationTrimMat);
    step.position.set(ST_X, 0.20 + s * 0.18, -2.98 - s * 0.52);
    addComicEdges(step, 20);
    streetEnvGroup.add(step);
  }
  [-2.25, 2.25].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 1.95), fenceMat);
    rail.position.set(ST_X + rx, 1.08, -3.50); rail.rotation.x = -0.32;
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.42), stationBaseMat);
    plinth.position.set(ST_X + rx, 0.56, -2.68); addComicEdges(plinth, 20);
    const lanternPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.65, 8), fenceMat);
    lanternPost.position.set(ST_X + rx, 1.30, -2.68);
    const lanternGlobe = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff4c2 }));
    lanternGlobe.position.set(ST_X + rx, 1.75, -2.68); addHullOutline(lanternGlobe, true);
    streetEnvGroup.add(rail, plinth, lanternPost, lanternGlobe);
  });
  streetEnvGroup.add(stSign, marquee, marqueeTrim, stInterior, ticketGlow, stFrame, stationDoorL, stationDoorR);

  const departuresTex = makeCanvasTex(256, 192, (ctx, w, h) => {
    ctx.fillStyle = '#927849'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#17283b'; ctx.fillRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#edce87'; ctx.font = 'bold 24px sans-serif';
    ctx.fillText('DEPARTURES', 18, 37);
    ctx.font = 'bold 18px sans-serif';
    [['EXPRESS', '01'], ['RIVERSIDE', '02'], ['MIDTOWN', '03']].forEach(([line, platform], i) => {
      const y = 73 + 37 * i;
      ctx.fillStyle = '#3a4f5b'; ctx.fillRect(16, y - 23, w - 32, 30);
      ctx.fillStyle = '#f4eddb'; ctx.fillText(line, 24, y);
      ctx.fillStyle = '#edce87'; ctx.fillText(platform, 199, y);
    });
  });
  const departuresBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.10, 0.79),
    new THREE.MeshBasicMaterial({ map: departuresTex })
  );
  departuresBoard.position.set(ST_X + 3.85, 0.91, -5.18);
  streetEnvGroup.add(departuresBoard);

  // =========================================================================
  // ZONE 5: TRAIN PLATFORM, RAILWAY TRACK & PASSENGER TRAIN (RIGHT OF STATION)
  // =========================================================================
  const TRACK_Z = -5.4;

  // Crushed-stone ballast gravel bed + low sidewalk railing separating street from track
  const ballast = makeEnvBox(42, 0.16, 3.2, 0x7b7872, { shadowTint: 0x4a4844, castShadow: false, edges: false });
  ballast.position.set(97.0, 0.14, TRACK_Z);
  streetEnvGroup.add(ballast);

  // Low iron safety railing along the curb edge in front of the track (z = -3.75)
  for (let rx = 76.5; rx <= 108.0; rx += 3.2) {
    const rPost = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.82, 0.10), fenceMat);
    rPost.position.set(rx, 0.55, -3.75); addComicEdges(rPost, 20);
    streetEnvGroup.add(rPost);
    if (rx < 107.0) {
      const rTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.06, 0.06), fenceMat);
      rTop.position.set(rx + 1.6, 0.92, -3.75);
      const rMid = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.05, 0.05), fenceMat);
      rMid.position.set(rx + 1.6, 0.56, -3.75);
      streetEnvGroup.add(rTop, rMid);
    }
  }

  // Raised concrete boarding platform BEHIND the track (so rails & train wheels are 100% visible!)
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(40, 0.68, 2.6),
    createStylizedMat(0xd4cfc4, { shadowTint: 0x86827a, envAO: 0.45 })
  );
  platform.position.set(96.0, 0.34, -7.85);
  platform.receiveShadow = true;
  addComicEdges(platform, 20);
  const safetyStripe = new THREE.Mesh(new THREE.BoxGeometry(40, 0.04, 0.24), createStylizedMat(0xfbc02d));
  safetyStripe.position.set(96.0, 0.69, -6.68);
  streetEnvGroup.add(platform, safetyStripe);

  // Platform Iron-Truss Canopy supported from the back platform (no columns blocking the train!)
  const canopyRoof = new THREE.Mesh(new THREE.BoxGeometry(38, 0.16, 3.8), stationRoofMat);
  canopyRoof.position.set(95.0, 4.45, -6.6); canopyRoof.rotation.x = 0.06; addComicEdges(canopyRoof, 20);
  streetEnvGroup.add(canopyRoof);
  for (let px = 78.2; px <= 108.0; px += 5.2) {
    const pCol = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.85, 10), fenceMat);
    pCol.position.set(px, 2.55, -7.45); addHullOutline(pCol, true);
    const pLamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
    pLamp.position.set(px, 4.25, -6.2);
    streetEnvGroup.add(pCol, pLamp);
  }

  // Timber railway sleepers (ties) + twin gleaming steel rails along X (in clear view!)
  const sleeperMat = createStylizedMat(0x5a3e28, { shadowTint: 0x322012 });
  const railMat = createStylizedMat(0xd0dce8, { shadowTint: 0x62707c, specStrength: 0.78 });
  for (let sx = 76.2; sx <= 116.0; sx += 0.70) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 2.1), sleeperMat);
    tie.position.set(sx, 0.22, TRACK_Z);
    streetEnvGroup.add(tie);
  }
  [-0.68, 0.68].forEach((rz) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(42.0, 0.12, 0.12), railMat);
    rail.position.set(97.0, 0.30, TRACK_Z + rz);
    addComicEdges(rail, 20);
    streetEnvGroup.add(rail);
  });

  // Trackside Railway Signal Post at station right corner
  const sigPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 4.2, 10), fenceMat);
  sigPost.position.set(76.8, 2.25, -4.15); addHullOutline(sigPost, true);
  const sigHead = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.86, 0.26), fenceMat);
  sigHead.position.set(76.8, 4.25, -4.15); addComicEdges(sigHead, 20);
  const sigGreen = new THREE.Mesh(new THREE.CircleGeometry(0.10, 12), new THREE.MeshBasicMaterial({ color: 0x00e676 }));
  sigGreen.position.set(76.8, 4.44, -4.01);
  const sigAmber = new THREE.Mesh(new THREE.CircleGeometry(0.10, 12), new THREE.MeshBasicMaterial({ color: 0x554210 }));
  sigAmber.position.set(76.8, 4.06, -4.01);
  streetEnvGroup.add(sigPost, sigHead, sigGreen, sigAmber);

  // ---- STYLIZED COMIC PASSENGER TRAIN ON THE TRACK ----
  const streetTrainGroup = new THREE.Group();
  const mTrainBlue = createStylizedMat(0x1f497d, { shadowTint: 0x0e2442, specStrength: 0.38 });
  const mTrainCream = createStylizedMat(0xf5f0e2, { shadowTint: 0xa49e90, specStrength: 0.25 });
  const mTrainRed = createStylizedMat(0xd6362c, { shadowTint: 0x7a1612, specStrength: 0.35 });
  const mTrainRoof = createStylizedMat(0x7c8a98, { shadowTint: 0x3e4852, specStrength: 0.32 });
  const mTrainWin = new THREE.MeshBasicMaterial({ color: 0xffe89e });
  const mTrainDark = createStylizedMat(0x202630, { shadowTint: 0x0e1218, specStrength: 0.3 });

  function addTrainBogie(parent, bx) {
    const bg = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 1.56), mTrainDark);
    frame.position.y = 0.42; addComicEdges(frame, 20);
    bg.add(frame);
    [-0.62, 0.62].forEach((wx) => {
      [-0.74, 0.74].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 14), railMat);
        w.rotation.x = Math.PI / 2; w.position.set(wx, 0.30, wz);
        addHullOutline(w, true);
        bg.add(w);
      });
    });
    bg.position.set(bx, 0, 0);
    parent.add(bg);
  }

  // Streamliner Locomotive (front nose at local x = 0, body extends +X to 8.4)
  {
    const loco = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.42, 2.06), mTrainDark);
    chassis.position.set(4.3, 0.68, 0); addComicEdges(chassis, 20);
    const body = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.15, 2.02), mTrainBlue);
    body.position.set(4.5, 1.95, 0); body.castShadow = true; addComicEdges(body, 20);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(7.66, 0.38, 2.06), mTrainRed);
    stripe.position.set(4.5, 1.55, 0);
    const creamBand = new THREE.Mesh(new THREE.BoxGeometry(7.66, 0.65, 2.05), mTrainCream);
    creamBand.position.set(4.5, 2.28, 0);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 7.6, 12, 1, false, 0, Math.PI), mTrainRoof);
    roof.rotation.z = Math.PI / 2;
    roof.scale.set(0.32, 1.0, 0.98);
    roof.position.set(4.5, 3.02, 0);

    // Aerodynamic rounded front nose facing left (-X) toward the station!
    const nose = new THREE.Mesh(new THREE.SphereGeometry(1.06, 16, 12), mTrainBlue);
    nose.scale.set(1.25, 1.02, 0.96);
    nose.position.set(0.75, 1.72, 0); addHullOutline(nose, true);
    const noseStripe = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.04, 0.34, 16), mTrainRed);
    noseStripe.scale.set(1.24, 1.0, 0.98);
    noseStripe.position.set(0.76, 1.55, 0);
    const cowCatcher = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.48, 1.88), mTrainRed);
    cowCatcher.position.set(0.15, 0.66, 0); addComicEdges(cowCatcher, 20);

    // Cab windshield + Glowing golden headlight!
    const cabWin = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.56, 1.52), createStylizedMat(0x7fd2ff, { specStrength: 0.65 }));
    cabWin.position.set(0.85, 2.48, 0); cabWin.rotation.z = 0.25; addComicEdges(cabWin, 20);
    const headlight = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 14), new THREE.MeshBasicMaterial({ color: 0xfff59d }));
    headlight.rotation.z = Math.PI / 2;
    headlight.position.set(-0.56, 1.62, 0); addHullOutline(headlight, true);

    // Side cab windows + engine louvers
    for (let lx = 2.0; lx <= 7.2; lx += 1.3) {
      const sw = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.52, 2.08), mTrainWin);
      sw.position.set(lx, 2.28, 0);
      loco.add(sw);
    }
    // Roof pantograph / exhaust stack
    const panto = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.36, 0.9), mTrainDark);
    panto.position.set(5.4, 3.35, 0); addComicEdges(panto, 20);

    addTrainBogie(loco, 1.75);
    addTrainBogie(loco, 6.85);
    loco.add(chassis, body, stripe, creamBand, roof, nose, noseStripe, cowCatcher, cabWin, headlight, panto);
    streetTrainGroup.add(loco);
  }

  // Two Passenger Coaches trailing behind the locomotive!
  [8.8, 18.2].forEach((cx) => {
    const coach = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.40, 2.04), mTrainDark);
    chassis.position.set(4.4, 0.68, 0); addComicEdges(chassis, 20);
    const body = new THREE.Mesh(new THREE.BoxGeometry(8.8, 2.12, 2.00), mTrainBlue);
    body.position.set(4.4, 1.94, 0); body.castShadow = true; addComicEdges(body, 20);
    const creamBand = new THREE.Mesh(new THREE.BoxGeometry(8.84, 0.72, 2.04), mTrainCream);
    creamBand.position.set(4.4, 2.25, 0);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(8.84, 0.30, 2.04), mTrainRed);
    stripe.position.set(4.4, 1.54, 0);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.00, 1.00, 8.8, 12, 1, false, 0, Math.PI), mTrainRoof);
    roof.rotation.z = Math.PI / 2;
    roof.scale.set(0.30, 1.0, 0.98);
    roof.position.set(4.4, 3.00, 0);
    for (let wx = 1.0; wx <= 7.8; wx += 1.15) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.56, 2.08), mTrainWin);
      win.position.set(wx, 2.28, 0);
      coach.add(win);
    }
    addTrainBogie(coach, 1.6);
    addTrainBogie(coach, 7.2);
    coach.add(chassis, body, creamBand, stripe, roof);
    coach.position.set(cx, 0, 0);
    streetTrainGroup.add(coach);
  });

  streetTrainGroup.position.set(77.4, 0.26, TRACK_Z);
  streetEnvGroup.add(streetTrainGroup);

  Object.assign(DB, {
    streetVendors,
    streetManholes,
    stationDoorL,
    stationDoorR,
    crossroadWarnings,
    crossroadSignals,
    streetTrainGroup,
    trainSigGreen: sigGreen,
    trainSigAmber: sigAmber,
  });
})(window.DailyBrawl);
