// ============================================================
// EXPRESS COMMUTER TRAIN STAGE (3 Detailed Passenger Carriages + Driving Cab Boss Arena)
// ============================================================
(function (DB) {
  'use strict';
  const {
    trainEnvGroup, createStylizedMat, makeCanvasTex,
    roundRect, addComicEdges, windowGlassTex, floorAOTex
  } = DB;

  const Z_BACK = -4.28;
  const Z_FRONT = 5.45;
  const CEIL_Y = 5.42;
  const CAR_LEN = 29.0; // [0..29], [30..59], [60..89], Cab [90..113.5]
  const GAP_LEN = 1.0;
  const CAB_START = 90.0;
  const CAB_END = 113.2;

  const trainCabGroup = new THREE.Group();
  const trainOutsideScrollGroup = new THREE.Group();
  const trainStrapPivots = [];
  const trainGangwayDoors = []; // { x, doorL, doorR, goLamp, leafW, open: false }
  const trainWindows = [];
  trainEnvGroup.add(trainOutsideScrollGroup, trainCabGroup);

  function boxAt(w, h, d, x, y, z, mat, withEdges = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    if (withEdges) addComicEdges(m, 22, false);
    return m;
  }

  // ---- Rich Procedural Textures (High-Contrast Arcade Palette) ----
  // Deep slate-charcoal commuter floor with ribbed rubber center aisle, scuffs, panel seams & rivets
  const trainFloorTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#464d58');
    g.addColorStop(0.24, '#5a626f');
    g.addColorStop(0.32, '#404652'); // recessed dark aisle runner strip
    g.addColorStop(0.68, '#404652');
    g.addColorStop(0.76, '#5a626f');
    g.addColorStop(1, '#3e444e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle matte ribbed lines along center rubber runner
    ctx.fillStyle = 'rgba(20, 24, 32, 0.28)';
    for (let y = h * 0.34; y < h * 0.66; y += 10) {
      ctx.fillRect(0, y, w, 3);
    }
    // Crisp transverse floor plate seams & edge rivets
    ctx.strokeStyle = 'rgba(20, 24, 30, 0.55)';
    ctx.lineWidth = 4;
    for (let x = 0; x <= w; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      ctx.fillStyle = 'rgba(155, 168, 184, 0.32)';
      for (let ry = 18; ry < h; ry += 44) {
        ctx.beginPath(); ctx.arc(x + 8, ry, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Multi-tone terrazzo grit speckles & subtle scuff variation
    ctx.fillStyle = 'rgba(18, 22, 28, 0.22)';
    for (let i = 0; i < 650; i++) ctx.fillRect((i * 73) % w, (i * 41) % h, 3, 3);
    ctx.fillStyle = 'rgba(190, 200, 214, 0.16)';
    for (let i = 0; i < 360; i++) ctx.fillRect((i * 59 + 19) % w, (i * 97 + 11) % h, 2, 2);
  });
  trainFloorTex.wrapS = trainFloorTex.wrapT = THREE.RepeatWrapping;
  trainFloorTex.repeat.set(16, 1);

  // Vintage warm cream-tan paneled commuter walls with vertical bay joints, rivets & rich shadow gradient
  const trainWallTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#cfc2aa');
    g.addColorStop(0.55, '#d9ccb4');
    g.addColorStop(1, '#a99c86');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(64, 56, 46, 0.44)';
    ctx.lineWidth = 4;
    for (let x = 0; x <= w; x += 128) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      ctx.strokeStyle = 'rgba(245, 236, 220, 0.24)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + 4, 0); ctx.lineTo(x + 4, h); ctx.stroke();
      ctx.strokeStyle = 'rgba(64, 56, 46, 0.44)';
      ctx.lineWidth = 4;
    }
    // Horizontal rivet band along window sill height
    ctx.fillStyle = 'rgba(72, 62, 52, 0.35)';
    for (let rx = 18; rx < w; rx += 36) {
      ctx.beginPath(); ctx.arc(rx, h - 22, 2.5, 0, Math.PI * 2); ctx.fill();
    }
  });
  trainWallTex.wrapS = trainWallTex.wrapT = THREE.RepeatWrapping;

  // Saturated Royal-Cobalt, Terracotta-Red & Gold Metro Woven Upholstery
  const trainSeatTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#2c5b94');
    g.addColorStop(0.6, '#234a7a');
    g.addColorStop(1, '#19355a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const step = 28;
    for (let y = 10; y < h - 10; y += step) {
      for (let x = 10; x < w - 10; x += step) {
        const idx = ((x + y) / step) % 3 | 0;
        ctx.fillStyle = idx === 0 ? '#e04f33' : (idx === 1 ? '#5b93d6' : '#edb03b');
        ctx.fillRect(x + 4, y + 4, 13, 9);
      }
    }
    // Tufted center divider seam & bold dark piping
    ctx.strokeStyle = '#101d30';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(w * 0.5, 6); ctx.lineTo(w * 0.5, h - 6); ctx.stroke();
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  });

  // Colored Metro Transit Map & Route Ad Posters
  const routeMapTex = makeCanvasTex(256, 144, (ctx, w, h) => {
    ctx.fillStyle = '#f2ecde'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(12, 12, w - 24, 24);
    ctx.fillStyle = '#facc15'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('EXPRESS LINE MAP', 52, 29);
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(26, 72); ctx.lineTo(120, 72); ctx.lineTo(160, 56); ctx.lineTo(230, 56); ctx.stroke();
    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(26, 108); ctx.lineTo(100, 108); ctx.lineTo(150, 86); ctx.lineTo(230, 86); ctx.stroke();
    ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(76, 46); ctx.lineTo(120, 124); ctx.lineTo(226, 124); ctx.stroke();
    [26, 80, 120, 160, 230].forEach((sx) => {
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sx, sx > 140 ? 56 : 72, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5; ctx.stroke();
    });
  });

  const adPosters = [
    ['RIVERSIDE', 'WALK THE LOOP', '#326354', '#f1c25c', (ctx) => {
      ctx.beginPath(); ctx.arc(50, 39, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(23, 58, 54, 5); ctx.fillRect(31, 68, 38, 4);
    }],
    ['NIGHT MARKET', 'FRIDAY & SATURDAY', '#69364f', '#ffbd76', (ctx) => {
      ctx.beginPath(); ctx.ellipse(50, 48, 18, 21, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(44, 19, 12, 7); ctx.fillRect(44, 69, 12, 8);
    }],
    ['CITY LIBRARY', 'OPEN LATE', '#2d5276', '#e3e7ef', (ctx) => {
      ctx.beginPath();
      ctx.moveTo(25, 28); ctx.quadraticCurveTo(40, 28, 48, 36); ctx.lineTo(48, 68);
      ctx.quadraticCurveTo(38, 60, 25, 60); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(75, 28); ctx.quadraticCurveTo(60, 28, 52, 36); ctx.lineTo(52, 68);
      ctx.quadraticCurveTo(62, 60, 75, 60); ctx.closePath(); ctx.fill();
    }]
  ].map(([title, subtitle, accent, icon, drawIcon]) => makeCanvasTex(256, 96, (ctx, w, h) => {
    ctx.fillStyle = '#efe8d6'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 5; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = accent; ctx.fillRect(14, 14, 72, 68);
    ctx.fillStyle = icon; drawIcon(ctx);
    ctx.fillStyle = accent; ctx.font = 'bold 20px sans-serif'; ctx.fillText(title, 97, 43, 144);
    ctx.fillStyle = '#283548'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(subtitle, 98, 64, 140);
  }));

  // Rounded-corner window trim mask (dark rubber seal inside brushed steel frame!)
  const winSealTex = makeCanvasTex(256, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = '#1e2530';
    ctx.lineWidth = 14;
    roundRect(ctx, 7, 7, w - 14, h - 14, 26);
    ctx.stroke();
    ctx.strokeStyle = '#8b98a8';
    ctx.lineWidth = 5;
    roundRect(ctx, 11, 11, w - 22, h - 22, 22);
    ctx.stroke();
  });

  // Warm Brick & Slate City Buildings outside train windows (vibrant urban skyline contrast!)
  const extTowerTex = makeCanvasTex(256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, '#5a4e58'); g.addColorStop(0.5, '#72626c'); g.addColorStop(1, '#4c4048');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let y = 18; y < h - 18; y += 34) {
      for (let x = 18; x < w - 18; x += 38) {
        const lit = ((x + y) % 4) === 0;
        ctx.fillStyle = lit ? '#fbbf24' : '#7ea8cc';
        ctx.fillRect(x, y, 24, 22);
        ctx.strokeStyle = '#26202a'; ctx.lineWidth = 2; ctx.strokeRect(x, y, 24, 22);
      }
    }
  });

  // Dark Diamond-Plate Locomotive Cab Floor Texture
  const cabFloorTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#242932'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#3d4554'; ctx.lineWidth = 2.5;
    for (let y = 8; y < h; y += 18) {
      for (let x = 8; x < w; x += 18) {
        ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y); ctx.stroke();
      }
    }
    ctx.fillStyle = '#d99e12'; ctx.fillRect(0, 0, w, 16);
    ctx.fillStyle = '#14161a';
    for (let sx = 0; sx < w; sx += 28) {
      ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx + 14, 0); ctx.lineTo(sx + 8, 16); ctx.lineTo(sx - 6, 16); ctx.closePath(); ctx.fill();
    }
  });
  cabFloorTex.wrapS = cabFloorTex.wrapT = THREE.RepeatWrapping;
  cabFloorTex.repeat.set(4, 2);

  const consoleTex = makeCanvasTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = '#1b222e'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 5; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(54, 64, 34, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(54, 64); ctx.lineTo(78, 42); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.fillRect(108, 22, 128, 54);
    ctx.fillStyle = '#064e3b'; ctx.font = 'bold 20px monospace';
    ctx.fillText('128 KM/H', 118, 56);
    [120, 152, 184, 216].forEach((lx, i) => {
      ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#22c55e';
      ctx.beginPath(); ctx.arc(lx, 100, 9, 0, Math.PI * 2); ctx.fill();
    });
  });

  const breakerTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#334155'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#f59e0b'; ctx.fillRect(18, 18, w - 36, 26);
    ctx.fillStyle = '#0f172a'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('HIGH VOLTAGE', 58, 37);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(22, 62, 92, 74); ctx.fillRect(142, 62, 92, 74);
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(68, 99, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.fillRect(156, 78, 22, 16);
    ctx.fillStyle = '#ef4444'; ctx.fillRect(194, 78, 22, 16);
    for (let y = 160; y <= 220; y += 28) {
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(28, y, w - 56, 12);
    }
  });

  const paperTex = makeCanvasTex(64, 80, (ctx, w, h) => {
    ctx.fillStyle = '#f8f6f0'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#94a3b8';
    for (let y = 14; y < h - 12; y += 11) ctx.fillRect(10, y, w - 20, 4);
  });

  const newsPaperTex = makeCanvasTex(96, 72, (ctx, w, h) => {
    ctx.fillStyle = '#efede4'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(8, 8, w - 16, 12);
    ctx.fillStyle = '#64748b'; ctx.fillRect(8, 26, 36, 34);
    ctx.fillStyle = '#94a3b8';
    for (let y = 26; y <= 56; y += 8) ctx.fillRect(50, y, 36, 4);
  });

  const wallCreamMat = createStylizedMat(0xf5e9d4, { map: trainWallTex, shadowTint: 0x6c6050, specStrength: 0.12, envAO: 0.68 });
  const wallLowerMat = createStylizedMat(0xb8ab96, { shadowTint: 0x564c40, specStrength: 0.12, envAO: 0.78 });
  const wallDarkStripeMat = createStylizedMat(0x21354e, { shadowTint: 0x101c2c, specStrength: 0.30, envAO: 0.6 });
  const wallCrimsonStripeMat = createStylizedMat(0x9e2a24, { shadowTint: 0x52120e, specStrength: 0.25 });
  const ceilWhiteMat = createStylizedMat(0xcfd4dc, { shadowTint: 0x7c8490, specStrength: 0.10 });
  const ceilCoveMat = createStylizedMat(0xaeb6c2, { shadowTint: 0x5c6470, specStrength: 0.12 });
  const ceilGlowMat = createStylizedMat(0xfff4d0, { emissive: 0.88 });
  const chromeMat = createStylizedMat(0xa6b2c0, { shadowTint: 0x465260, specStrength: 0.72, specPower: 32, envAO: 0.45 });
  const brassRailMat = createStylizedMat(0xd49222, { shadowTint: 0x6c4408, specStrength: 0.68 });
  const strapMat = createStylizedMat(0xc4a272, { shadowTint: 0x6c5230 });
  const rubberMat = createStylizedMat(0x1f242e, { shadowTint: 0x0e1116 });
  const seatMat = createStylizedMat(0xffffff, { map: trainSeatTex, shadowTint: 0x38506c, specStrength: 0.14, envAO: 0.62 });
  const seatShellMat = createStylizedMat(0x9ea8b4, { shadowTint: 0x4c5664, specStrength: 0.26, envAO: 0.65 });
  const yellowSafetyMat = createStylizedMat(0xe5a210, { shadowTint: 0x805404, specStrength: 0.25, envAO: 0.65 });
  const doorSteelMat = createStylizedMat(0x9ca6b4, { shadowTint: 0x4a5462, specStrength: 0.55, envAO: 0.55 });
  const cabFloorMat = createStylizedMat(0x9aa2ae, { map: cabFloorTex, shadowTint: 0x1e242e, specStrength: 0.18, envAO: 0.85 });
  const consoleSteelMat = createStylizedMat(0x283446, { shadowTint: 0x101620, specStrength: 0.42, envAO: 0.6 });
  const trainFloorMat = createStylizedMat(0x9098a4, { map: trainFloorTex, shadowTint: 0x363e4a, specStrength: 0.10, envAO: 0.86 });
  const routeMapMat = createStylizedMat(0xffffff, { map: routeMapTex, specStrength: 0.10 });
  const posterMats = adPosters.map((map) => new THREE.MeshBasicMaterial({ map }));

  const glassTex = windowGlassTex || makeCanvasTex(128, 128, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(180, 224, 248, 0.14)';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.72); ctx.lineTo(w * 0.72, 0); ctx.lineTo(w * 0.88, 0); ctx.lineTo(0, h * 0.88);
    ctx.closePath(); ctx.fill();
  });
  const trainGlassMat = createStylizedMat(0xdcf3ff, {
    map: glassTex,
    shadowTint: 0x8cc2de,
    specStrength: 0.72,
    specPower: 40,
    transparent: true,
    alpha: 0.17,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const winSealMat = new THREE.MeshBasicMaterial({ map: winSealTex, transparent: true, depthWrite: false });
  const brokenGlassMat = new THREE.MeshBasicMaterial({
    color: 0xbcecff,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  function buildBrokenGlassGroup(width, height) {
    const halfW = width * 0.5 - 0.04;
    const halfH = height * 0.5 - 0.04;
    const vertices = [];
    const addTriangle = (a, b, c) => {
      vertices.push(a[0], a[1], 0, b[0], b[1], 0, c[0], c[1], 0);
    };

    for (let i = 0; i < 4; i++) {
      const x0 = -halfW + i * width * 0.25;
      const x1 = x0 + width * 0.25;
      const mid = (x0 + x1) * 0.5 + (i % 2 === 0 ? -0.12 : 0.12);
      const depth = 0.28 + (i % 2) * 0.12;
      addTriangle([x0, halfH], [x1, halfH], [mid, halfH - depth]);
      addTriangle([x0, -halfH], [mid, -halfH + depth], [x1, -halfH]);
    }

    for (let i = 0; i < 3; i++) {
      const y0 = -halfH + i * height / 3;
      const y1 = y0 + height / 3;
      const mid = (y0 + y1) * 0.5 + (i % 2 === 0 ? -0.08 : 0.08);
      addTriangle([-halfW, y0], [-halfW + 0.34, mid], [-halfW, y1]);
      addTriangle([halfW, y0], [halfW, y1], [halfW - 0.34, mid]);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.computeVertexNormals();
    const shards = new THREE.Mesh(geometry, brokenGlassMat);
    shards.renderOrder = 3;
    const group = new THREE.Group();
    group.add(shards);
    return group;
  }

  function buildSeatRow(cx, cz, faceFront = true, isLowForeground = false) {
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    const fz = faceFront ? 1 : -1;
    // Molded pedestal legs + brushed steel base frame
    g.add(boxAt(3.15, 0.15, 0.86, 0, 0.23, 0, seatShellMat));
    g.add(boxAt(0.24, 0.24, 0.72, -1.25, 0.12, 0, rubberMat));
    g.add(boxAt(0.24, 0.24, 0.72, 1.25, 0.12, 0, rubberMat));
    // Padded cushion + front bullnose rim
    g.add(boxAt(3.10, 0.17, 0.90, 0, 0.41, 0.04 * fz, seatMat));
    g.add(boxAt(3.12, 0.09, 0.12, 0, 0.42, 0.48 * fz, seatShellMat));
    const backH = isLowForeground ? 0.56 : 0.94;
    const back = boxAt(3.10, backH, 0.20, 0, 0.44 + backH * 0.5, -0.34 * fz, seatMat);
    back.rotation.x = -0.14 * fz;
    const shell = boxAt(3.18, backH + 0.05, 0.08, 0, 0.44 + backH * 0.5, -0.45 * fz, seatShellMat);
    shell.rotation.x = -0.14 * fz;
    g.add(back, shell);

    // Side stainless tubular armrest/grab-loops at ends of bench
    for (const ax of [-1.52, 1.52]) {
      g.add(
        boxAt(0.06, 0.44, 0.06, ax, 0.58, 0.34 * fz, chromeMat),
        boxAt(0.06, 0.06, 0.68, ax, 0.80, -0.02 * fz, chromeMat)
      );
    }
    return g;
  }

  function buildBulkheadAndGangway(gx, isConnector = true, label = 'EXPRESS CAR') {
    // Rich curved/stepped steel vestibule bulkhead across Z at X = gx
    const g = new THREE.Group();
    const ARCH_Z0 = -1.55;
    const ARCH_Z1 = 1.55;
    const ARCH_H = 3.92;
    const sideBackW = ARCH_Z0 - Z_BACK;
    const sideFrontW = Z_FRONT - ARCH_Z1;

    // Cream bulkhead walls + dark kickboard + stainless trim pillars + framed route maps!
    g.add(
      boxAt(0.28, CEIL_Y, sideBackW, gx, CEIL_Y * 0.5, (Z_BACK + ARCH_Z0) * 0.5, wallCreamMat),
      boxAt(0.28, CEIL_Y, sideFrontW, gx, CEIL_Y * 0.5, (ARCH_Z1 + Z_FRONT) * 0.5, wallCreamMat),
      boxAt(0.28, CEIL_Y - ARCH_H, ARCH_Z1 - ARCH_Z0, gx, (CEIL_Y + ARCH_H) * 0.5, 0, wallCreamMat),
      // Kickplate & dark horizontal waist trim matching carriage walls
      boxAt(0.32, 0.22, sideBackW, gx, 0.11, (Z_BACK + ARCH_Z0) * 0.5, chromeMat, false),
      boxAt(0.32, 0.18, sideBackW, gx, 1.54, (Z_BACK + ARCH_Z0) * 0.5, wallDarkStripeMat, false),
      // Heavy brushed stainless arched doorway portal + rubber inner seal
      boxAt(0.42, ARCH_H + 0.14, 0.22, gx, ARCH_H * 0.5 + 0.04, ARCH_Z0 - 0.06, chromeMat),
      boxAt(0.42, ARCH_H + 0.14, 0.22, gx, ARCH_H * 0.5 + 0.04, ARCH_Z1 + 0.06, chromeMat),
      boxAt(0.44, 0.24, ARCH_Z1 - ARCH_Z0 + 0.36, gx, ARCH_H + 0.08, 0, chromeMat),
      boxAt(0.36, ARCH_H - 0.05, 0.12, gx, ARCH_H * 0.5, ARCH_Z0 + 0.04, rubberMat),
      boxAt(0.36, ARCH_H - 0.05, 0.12, gx, ARCH_H * 0.5, ARCH_Z1 - 0.04, rubberMat),
      // Tubular stainless grab handles flanking vestibule entrance
      boxAt(0.08, 1.45, 0.08, gx - 0.26, 1.82, ARCH_Z0 - 0.32, chromeMat),
      boxAt(0.08, 1.45, 0.08, gx - 0.26, 1.82, ARCH_Z1 + 0.32, chromeMat),
      // Framed Transit Line Map poster on left vestibule wall!
      boxAt(0.04, 0.92, 1.52, gx - 0.16, 2.75, ARCH_Z0 - 1.25, routeMapMat),
      // Red/Green illuminated door-release button plate on right jamb!
      boxAt(0.06, 0.42, 0.22, gx - 0.20, 1.65, ARCH_Z1 + 0.22, chromeMat),
      boxAt(0.08, 0.08, 0.08, gx - 0.21, 1.74, ARCH_Z1 + 0.22, createStylizedMat(0x22c55e, { emissive: 0.7 }), false),
      boxAt(0.08, 0.08, 0.08, gx - 0.21, 1.58, ARCH_Z1 + 0.22, createStylizedMat(0xef4444, { emissive: 0.7 }), false)
    );

    // Overhead digital car-destination header box above doorway
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 192; signCanvas.height = 48;
    const sctx = signCanvas.getContext('2d');
    sctx.fillStyle = '#18141c'; sctx.fillRect(0, 0, 192, 48);
    sctx.fillStyle = '#fbbf24'; sctx.font = 'bold 18px monospace'; sctx.textAlign = 'center'; sctx.textBaseline = 'middle';
    sctx.fillText(label, 96, 25);
    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    g.add(boxAt(0.18, 0.36, 1.44, gx - 0.18, ARCH_H + 0.56, 0, consoleSteelMat));
    const signFace = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 0.26), new THREE.MeshBasicMaterial({ map: signTex }));
    signFace.rotation.y = -Math.PI / 2;
    signFace.position.set(gx - 0.275, ARCH_H + 0.56, 0);
    g.add(signFace);

    if (isConnector) {
      // Exterior connecting shroud closing gap [gx .. gx + GAP_LEN] on back & ceiling cleanly
      g.add(
        boxAt(GAP_LEN + 0.16, CEIL_Y, 0.28, gx + GAP_LEN * 0.5, CEIL_Y * 0.5, Z_BACK, rubberMat),
        boxAt(GAP_LEN + 0.16, 0.28, Z_FRONT - Z_BACK, gx + GAP_LEN * 0.5, CEIL_Y + 0.14, (Z_BACK + Z_FRONT) * 0.5, rubberMat, false)
      );
      // Ribbed rubber accordion bellows spanning gap [gx .. gx + GAP_LEN]
      for (let bi = 0; bi < 4; bi++) {
        const bx = gx + 0.20 + bi * 0.22;
        g.add(
          boxAt(0.12, ARCH_H, 0.18, bx, ARCH_H * 0.5, ARCH_Z0 - 0.04, rubberMat),
          boxAt(0.12, ARCH_H, 0.18, bx, ARCH_H * 0.5, ARCH_Z1 + 0.04, rubberMat),
          boxAt(0.12, 0.18, ARCH_Z1 - ARCH_Z0 + 0.18, bx, ARCH_H + 0.02, 0, rubberMat)
        );
      }
      g.add(boxAt(GAP_LEN + 0.35, 0.025, ARCH_Z1 - ARCH_Z0, gx + GAP_LEN * 0.5, 0.014, 0, yellowSafetyMat, false));
      const leafW = 1.56;
      const doorL = boxAt(0.10, ARCH_H - 0.08, leafW, gx + 0.14, ARCH_H * 0.5, -leafW * 0.5, doorSteelMat);
      const doorR = boxAt(0.10, ARCH_H - 0.08, leafW, gx + 0.14, ARCH_H * 0.5, leafW * 0.5, doorSteelMat);
      const winMat = createStylizedMat(0xb6e0f5, { emissive: 0.35 });
      doorL.add(boxAt(0.12, 1.38, 0.58, 0, 0.42, 0, winMat, false));
      doorR.add(boxAt(0.12, 1.38, 0.58, 0, 0.42, 0, winMat, false));
      const goLamp = boxAt(0.16, 0.22, 0.62, gx - 0.20, ARCH_H + 0.92, 0, createStylizedMat(0xef4444, { emissive: 0.85 }), false);
      g.add(doorL, doorR, goLamp);
      trainGangwayDoors.push({ x: gx, doorL, doorR, goLamp, leafW, open: false });
    } else {
      // Closed left-end vestibule door (with porthole glass) at X = 0.0
      const winMat = createStylizedMat(0xb6e0f5, { emissive: 0.35 });
      const endDoorL = boxAt(0.10, ARCH_H - 0.08, 1.54, gx + 0.16, ARCH_H * 0.5, -0.77, doorSteelMat);
      const endDoorR = boxAt(0.10, ARCH_H - 0.08, 1.54, gx + 0.16, ARCH_H * 0.5, 0.77, doorSteelMat);
      endDoorL.add(boxAt(0.12, 1.38, 0.58, 0, 0.42, 0, winMat, false));
      endDoorR.add(boxAt(0.12, 1.38, 0.58, 0, 0.42, 0, winMat, false));
      g.add(endDoorL, endDoorR);
    }
    return g;
  }

  // ---- Build 3 Richly Detailed Passenger Carriages: [0..29], [30..59], [60..89] ----
  const paperMat = new THREE.MeshBasicMaterial({ map: paperTex, side: THREE.DoubleSide });
  const newsMat = new THREE.MeshBasicMaterial({ map: newsPaperTex, side: THREE.DoubleSide });

  for (let c = 0; c < 3; c++) {
    const x0 = c * (CAR_LEN + GAP_LEN);
    const midX = x0 + CAR_LEN * 0.5;

    // Composite grey floor & subtle wall-floor bevel cove molding
    trainCabGroup.add(boxAt(CAR_LEN + GAP_LEN, 0.20, Z_FRONT - Z_BACK, midX + GAP_LEN * 0.5, -0.10, (Z_BACK + Z_FRONT) * 0.5, trainFloorMat, false));
    if (floorAOTex) {
      const ao = new THREE.Mesh(
        new THREE.PlaneGeometry(CAR_LEN, 1.55),
        new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.65, depthWrite: false })
      );
      ao.rotation.x = -Math.PI / 2;
      ao.position.set(midX, 0.006, Z_BACK + 0.68);
      trainCabGroup.add(ao);
    }

    // Angled floor-to-wall coving + angled upper valance cornice framing curved train interior profile!
    const lowerCove = boxAt(CAR_LEN, 0.24, 0.24, midX, 0.08, Z_BACK + 0.10, wallDarkStripeMat, false);
    lowerCove.rotation.x = Math.PI * 0.25;
    const upperCove = boxAt(CAR_LEN, 0.45, 0.85, midX, CEIL_Y - 0.14, Z_BACK + 0.34, ceilCoveMat, false);
    upperCove.rotation.x = -0.36;
    trainCabGroup.add(lowerCove, upperCove);

    // Arched multi-tier ceiling + twin side cove glow strips + recessed central fluorescent light spine
    trainCabGroup.add(
      boxAt(CAR_LEN + GAP_LEN, 0.28, Z_FRONT - Z_BACK, midX + GAP_LEN * 0.5, CEIL_Y + 0.14, (Z_BACK + Z_FRONT) * 0.5, ceilWhiteMat, false),
      boxAt(CAR_LEN - 1.2, 0.07, 1.75, midX, CEIL_Y - 0.02, -0.45, ceilGlowMat, false),
      boxAt(CAR_LEN - 1.4, 0.06, 0.32, midX, CEIL_Y - 0.08, Z_BACK + 0.78, ceilGlowMat, false),
      boxAt(CAR_LEN - 1.4, 0.06, 0.32, midX, CEIL_Y - 0.08, 2.35, ceilGlowMat, false)
    );

    // Continuous brass grab handrails anchored to ceiling via brushed chrome drop stanchions & vertical poles!
    const railZs = [-2.05, 1.35];
    for (const rz of railZs) {
      trainCabGroup.add(boxAt(CAR_LEN - 2.0, 0.068, 0.068, midX, 3.62, rz, brassRailMat));
      // Ceiling vertical drop-hanger brackets every 2.8m (so handrails never float in air!)
      for (let hx = x0 + 2.5; hx <= x0 + CAR_LEN - 2.2; hx += 2.8) {
        trainCabGroup.add(
          boxAt(0.065, CEIL_Y - 3.62, 0.065, hx, (CEIL_Y + 3.62) * 0.5, rz, chromeMat),
          boxAt(0.14, 0.08, 0.14, hx, CEIL_Y - 0.04, rz, chromeMat, false)
        );
      }
      // Swaying beige leather hand-straps with chrome ferrule collar
      for (let sx = x0 + 3.4; sx <= x0 + CAR_LEN - 2.8; sx += 1.55) {
        const piv = new THREE.Group();
        piv.position.set(sx, 3.62, rz);
        const clip = boxAt(0.08, 0.09, 0.08, 0, -0.02, 0, chromeMat, false);
        const strap = boxAt(0.055, 0.30, 0.032, 0, -0.19, 0, strapMat, false);
        const handle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.025, 6, 12), strapMat);
        handle.position.set(0, -0.41, 0);
        piv.add(clip, strap, handle);
        piv.userData.phase = sx * 0.45 + rz;
        trainCabGroup.add(piv);
        trainStrapPivots.push(piv);
      }
    }
    // Vertical floor-to-ceiling stainless stanchion grab poles near vestibule doors & carriage middle
    for (const [px, pz] of [[x0 + 2.5, -2.05], [x0 + 14.5, -2.05], [x0 + 26.5, -2.05], [x0 + 2.5, 1.35], [x0 + 26.5, 1.35]]) {
      trainCabGroup.add(boxAt(0.085, CEIL_Y, 0.085, px, CEIL_Y * 0.5, pz, chromeMat));
    }

    // Back Wall w/ 4 Large Recessed Rounded-Trim Panoramic Windows!
    const WIN_B = 1.68;
    const WIN_T = 3.84;
    const WIN_H = WIN_T - WIN_B;
    trainCabGroup.add(
      boxAt(CAR_LEN, WIN_B, 0.26, midX, WIN_B * 0.5, Z_BACK, wallLowerMat),
      boxAt(CAR_LEN, CEIL_Y - WIN_T, 0.26, midX, (CEIL_Y + WIN_T) * 0.5, Z_BACK, wallCreamMat),
      boxAt(CAR_LEN, 0.14, 0.29, midX, 1.54, Z_BACK + 0.03, wallDarkStripeMat, false),
      boxAt(CAR_LEN, 0.08, 0.30, midX, 1.43, Z_BACK + 0.03, wallCrimsonStripeMat, false),
      // Brushed stainless protruding window sill ledge & overhead luggage shelf rail!
      boxAt(CAR_LEN - 0.6, 0.08, 0.34, midX, WIN_B - 0.02, Z_BACK + 0.08, chromeMat),
      boxAt(CAR_LEN - 1.2, 0.06, 0.44, midX, 4.08, Z_BACK + 0.30, chromeMat),
      boxAt(CAR_LEN - 1.2, 0.05, 0.05, midX, 4.22, Z_BACK + 0.50, chromeMat)
    );

    const bayStep = 6.75;
    const firstWinX = x0 + 4.35;
    for (let wi = 0; wi < 4; wi++) {
      const wx = firstWinX + wi * bayStep;
      const winW = 4.68;
      // Molded chrome window frame bezel + rounded dark rubber window seal + transparent glass
      trainCabGroup.add(
        boxAt(winW + 0.24, 0.12, 0.32, wx, WIN_T + 0.03, Z_BACK + 0.03, chromeMat),
        boxAt(winW + 0.24, 0.12, 0.32, wx, WIN_B - 0.03, Z_BACK + 0.03, chromeMat),
        boxAt(0.12, WIN_H + 0.12, 0.32, wx - winW * 0.5 - 0.03, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.03, chromeMat),
        boxAt(0.12, WIN_H + 0.12, 0.32, wx + winW * 0.5 + 0.03, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.03, chromeMat)
      );
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(winW - 0.04, WIN_H - 0.04), trainGlassMat);
      glass.position.set(wx, (WIN_B + WIN_T) * 0.5, Z_BACK);
      const sealMask = new THREE.Mesh(new THREE.PlaneGeometry(winW + 0.04, WIN_H + 0.04), winSealMat);
      sealMask.position.set(wx, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.015);
      const brokenGroup = buildBrokenGlassGroup(winW, WIN_H);
      brokenGroup.position.set(wx, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.03);
      brokenGroup.visible = false;
      trainCabGroup.add(glass, sealMask, brokenGroup);
      trainWindows.push({ x: wx, glass, sealMask, brokenGroup, broken: false });

      // Ad poster tucked neatly along upper header above each window + cushioned bench below!
      trainCabGroup.add(boxAt(2.55, 0.72, 0.04, wx, 4.72, Z_BACK + 0.15, posterMats[(c + wi) % posterMats.length]));
      trainCabGroup.add(buildSeatRow(wx, -3.55, true, false));
    }

    // Wall piers between window bays + emergency pull box + mid vertical seam rib
    for (let pi = 0; pi <= 4; pi++) {
      const pw = (pi === 0 || pi === 4) ? 2.0 : 2.08;
      const px = pi === 0 ? x0 + 1.0 : (pi === 4 ? x0 + CAR_LEN - 1.0 : (firstWinX + (pi - 1) * bayStep + 3.375));
      trainCabGroup.add(boxAt(pw, WIN_H, 0.26, px, (WIN_B + WIN_T) * 0.5, Z_BACK, wallCreamMat));
      trainCabGroup.add(boxAt(0.06, WIN_H, 0.04, px, (WIN_B + WIN_T) * 0.5, Z_BACK + 0.14, chromeMat, false));
      if (pi === 2) {
        trainCabGroup.add(boxAt(0.40, 0.54, 0.09, px, 2.86, Z_BACK + 0.16, createStylizedMat(0xd92626)));
        trainCabGroup.add(boxAt(0.18, 0.14, 0.04, px, 2.88, Z_BACK + 0.21, chromeMat, false));
      }
    }

    // Low cutaway foreground benches aligned symmetrically at bottom foreground edge (z = +4.72)
    trainCabGroup.add(
      buildSeatRow(x0 + 5.8, 4.72, false, true),
      buildSeatRow(x0 + 18.8, 4.72, false, true)
    );

    // Scattered loose papers & folded commuter newspapers on floor
    [3.8, 10.6, 17.2, 23.8].forEach((ox, idx) => {
      const isNews = idx % 2 === 1;
      const sheet = new THREE.Mesh(
        new THREE.PlaneGeometry(isNews ? 0.58 : 0.40, isNews ? 0.44 : 0.50),
        isNews ? newsMat : paperMat
      );
      sheet.rotation.set(-Math.PI / 2, 0, idx * 0.7 - 0.5);
      sheet.position.set(x0 + ox, 0.008, (idx % 2 === 0 ? 1.55 : -1.05));
      trainCabGroup.add(sheet);
    });

    // Connector bulkhead & vestibule portal at end of carriage (X = 29, 59, 89)
    const nextLabel = c === 2 ? 'TO LOCOMOTIVE' : `CARRIAGE ${c + 2}`;
    trainCabGroup.add(buildBulkheadAndGangway(x0 + CAR_LEN, true, nextLabel));
  }

  // Vestibule bulkhead closing the Left Start of Carriage 1 (X = 0.0)
  trainCabGroup.add(buildBulkheadAndGangway(0.0, false, 'EXPRESS CAR 1'));

  // ---- Carriage 4 (X = 90 .. 113.2): Express Locomotive Driving Cab Boss Arena ----
  const CAB_LEN = CAB_END - CAB_START;
  const cabMidX = (CAB_START + CAB_END) * 0.5;
  trainCabGroup.add(
    boxAt(CAB_LEN, 0.20, Z_FRONT - Z_BACK, cabMidX, -0.10, (Z_BACK + Z_FRONT) * 0.5, cabFloorMat, false),
    boxAt(CAB_LEN, 0.28, Z_FRONT - Z_BACK, cabMidX, CEIL_Y + 0.14, (Z_BACK + Z_FRONT) * 0.5, ceilWhiteMat, false),
    boxAt(CAB_LEN - 1.6, 0.08, 2.0, cabMidX, CEIL_Y - 0.02, -0.4, ceilGlowMat, false)
  );
  // Driving Cab Back Wall (industrial breaker cabinets + two armored cab windows looking out)
  trainCabGroup.add(
    boxAt(CAB_LEN, 1.75, 0.26, cabMidX, 0.875, Z_BACK, consoleSteelMat),
    boxAt(CAB_LEN, CEIL_Y - 3.85, 0.26, cabMidX, (CEIL_Y + 3.85) * 0.5, Z_BACK, wallCreamMat),
    boxAt(CAB_LEN, 0.22, 0.28, cabMidX, 1.76, Z_BACK + 0.03, yellowSafetyMat, false),
    boxAt(3.8, 2.1, 0.26, CAB_START + 1.9, 2.8, Z_BACK, wallCreamMat),
    boxAt(5.6, 2.1, 0.26, CAB_START + 11.4, 2.8, Z_BACK, wallCreamMat),
    boxAt(4.6, 2.1, 0.26, CAB_END - 2.1, 2.8, Z_BACK, wallCreamMat)
  );
  for (const cwx of [CAB_START + 6.4, CAB_START + 16.5]) {
    trainCabGroup.add(
      boxAt(4.8, 0.12, 0.30, cwx, 3.86, Z_BACK + 0.02, chromeMat),
      boxAt(4.8, 0.12, 0.30, cwx, 1.78, Z_BACK + 0.02, chromeMat),
      boxAt(0.12, 2.12, 0.30, cwx - 2.38, 2.82, Z_BACK + 0.02, chromeMat),
      boxAt(0.12, 2.12, 0.30, cwx + 2.38, 2.82, Z_BACK + 0.02, chromeMat)
    );
    const gPane = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.05), trainGlassMat);
    gPane.position.set(cwx, 2.82, Z_BACK);
    const seal = new THREE.Mesh(new THREE.PlaneGeometry(4.76, 2.10), winSealMat);
    seal.position.set(cwx, 2.82, Z_BACK + 0.015);
    trainCabGroup.add(gPane, seal);
  }
  const breakerMat = createStylizedMat(0xffffff, { map: breakerTex, specStrength: 0.35 });
  trainCabGroup.add(
    boxAt(2.6, 3.2, 0.55, CAB_START + 11.4, 1.6, Z_BACK + 0.36, breakerMat),
    boxAt(0.32, 0.88, 0.28, CAB_START + 9.4, 1.55, Z_BACK + 0.24, createStylizedMat(0xe52c2c))
  );
  const cabPlaqueTex = makeCanvasTex(256, 64, (ctx, w, h) => {
    ctx.fillStyle = '#263445'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e5a83a'; ctx.lineWidth = 4; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#ffe2a0'; ctx.font = 'bold 23px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('DRIVER CAB 04', w / 2, 40);
  });
  const cabPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.95, 0.44),
    new THREE.MeshBasicMaterial({ map: cabPlaqueTex })
  );
  cabPlaque.position.set(CAB_START + 11.4, 3.54, Z_BACK + 0.14);
  trainCabGroup.add(cabPlaque);

  // Locomotive Front Nose & Conductor Control Desk at Right End (X = 110.2 .. 113.2)
  const noseX = 111.4;
  const consoleMat = createStylizedMat(0xffffff, { map: consoleTex, emissive: 0.25 });
  trainCabGroup.add(
    boxAt(1.85, 1.35, 6.4, noseX - 0.6, 0.68, -0.3, consoleSteelMat),
    boxAt(1.35, 0.46, 5.2, noseX - 0.85, 1.48, -0.3, consoleMat),
    boxAt(0.14, 0.62, 0.12, noseX - 1.15, 1.78, -0.8, chromeMat),
    boxAt(0.24, 0.18, 0.24, noseX - 1.15, 2.12, -0.8, createStylizedMat(0xd92626)),
    boxAt(0.14, 0.56, 0.12, noseX - 1.15, 1.74, 0.35, chromeMat),
    boxAt(0.24, 0.18, 0.24, noseX - 1.15, 2.04, 0.35, yellowSafetyMat),
    boxAt(1.6, 1.4, Z_FRONT - Z_BACK, noseX + 0.4, CEIL_Y - 0.65, 0, consoleSteelMat),
    boxAt(0.36, 3.8, 0.36, noseX + 0.2, 2.8, -3.5, chromeMat),
    boxAt(0.36, 3.8, 0.36, noseX + 0.2, 2.8, 3.5, chromeMat)
  );
  const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 2.85), trainGlassMat);
  frontGlass.rotation.y = Math.PI / 2;
  frontGlass.position.set(noseX + 0.25, 2.82, 0);
  trainCabGroup.add(frontGlass);

  // ---- Fast-Scrolling Exterior Tracks, Truss Bridge Girders, Catenary & Cityscape ----
  const TRACK_TILE = 24.0;
  const railBedMat = createStylizedMat(0x5c534c, { shadowTint: 0x2c2622 });
  const railSteelMat = createStylizedMat(0x9cb0c4, { specStrength: 0.78 });
  const woodTieMat = createStylizedMat(0x5e422c, { shadowTint: 0x2c1e12 });
  const trussMat = createStylizedMat(0x3a495c, { shadowTint: 0x1a232e, specStrength: 0.45 });
  const towerMat = createStylizedMat(0xffffff, { map: extTowerTex, shadowTint: 0x5c7288, specStrength: 0.20 });
  const skyBldgMat = createStylizedMat(0x9ab4cb, { shadowTint: 0x6c869e });

  for (let tx = -24; tx <= 144; tx += TRACK_TILE) {
    const cx = tx + TRACK_TILE * 0.5;
    // Gravel track embankment + twin glistening parallel tracks + concrete bridge curb
    trainOutsideScrollGroup.add(
      boxAt(TRACK_TILE, 0.9, 6.2, cx, 0.95, Z_BACK - 3.6, railBedMat, false),
      boxAt(TRACK_TILE, 0.14, 0.18, cx, 1.44, Z_BACK - 2.3, railSteelMat, false),
      boxAt(TRACK_TILE, 0.14, 0.18, cx, 1.44, Z_BACK - 3.8, railSteelMat, false),
      boxAt(TRACK_TILE, 0.24, 0.28, cx, 1.88, Z_BACK - 1.4, railBedMat, false)
    );
    for (let sx = tx + 1.0; sx < tx + TRACK_TILE; sx += 1.5) {
      trainOutsideScrollGroup.add(boxAt(0.32, 0.10, 2.2, sx, 1.38, Z_BACK - 3.05, woodTieMat, false));
    }
    // Bridge steel truss columns & X-bracing zooming past
    trainOutsideScrollGroup.add(
      boxAt(0.44, 5.4, 0.44, cx - 6.0, 3.6, Z_BACK - 5.3, trussMat),
      boxAt(0.44, 5.4, 0.44, cx + 6.0, 3.6, Z_BACK - 5.3, trussMat),
      boxAt(12.4, 0.34, 0.38, cx, 6.1, Z_BACK - 5.3, trussMat)
    );
    const diagA = boxAt(6.4, 0.26, 0.26, cx - 2.0, 3.7, Z_BACK - 5.3, trussMat); diagA.rotation.z = 0.72;
    const diagB = boxAt(6.4, 0.26, 0.26, cx + 2.0, 3.7, Z_BACK - 5.3, trussMat); diagB.rotation.z = -0.72;
    trainOutsideScrollGroup.add(diagA, diagB);

    // Mid-distance windowed skyscrapers + far sunlit skyline silhouettes!
    const h1 = 11 + ((Math.abs(tx) * 7) % 7);
    trainOutsideScrollGroup.add(
      boxAt(6.8, h1, 4.2, cx - 4.4, h1 * 0.5 - 1.5, Z_BACK - 13.8, towerMat, false),
      boxAt(5.6, h1 + 4, 4.0, cx + 5.8, (h1 + 4) * 0.5 - 1.5, Z_BACK - 16.2, towerMat, false),
      boxAt(11.0, h1 + 7, 3.0, cx + 1.0, (h1 + 7) * 0.5 - 2.0, Z_BACK - 24.0, skyBldgMat, false)
    );
  }

  Object.assign(DB, {
    trainCabGroup,
    trainOutsideScrollGroup,
    trainStrapPivots,
    trainGangwayDoors,
    trainWindows,
    TRAIN_TRACK_TILE: TRACK_TILE
  });
})(window.DailyBrawl);
