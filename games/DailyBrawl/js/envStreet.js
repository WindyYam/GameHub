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

  // 1. Clean Comic Asphalt Road Texture (subtle grain + crisp lane dashes, zero clutter!)
  const roadTex = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#5c6673';
    ctx.fillRect(0, 0, w, h);
    // Subtle tarmac texture grain
    for (let i = 0; i < 900; i++) {
      const px = (i * 73 + (i % 11) * 19) % w;
      const py = (i * 137 + (i % 7) * 23) % h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(18,24,34,0.08)';
      ctx.fillRect(px, py, 3, 2);
    }
    // Crisp dashed white lane stripe near center
    ctx.fillStyle = 'rgba(242, 246, 250, 0.78)';
    ctx.fillRect(48, 246, 176, 18);
    ctx.fillRect(288, 246, 176, 18);
  });
  roadTex.wrapS = THREE.RepeatWrapping;
  roadTex.wrapT = THREE.RepeatWrapping;
  roadTex.repeat.set(16, 1);

  const roadMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(82, 8.2),
    new THREE.MeshLambertMaterial({ color: 0xf4f7fa, map: roadTex })
  );
  roadMesh.rotation.x = -Math.PI / 2;
  roadMesh.position.set(30, 0, 1.8);
  roadMesh.receiveShadow = true;
  streetEnvGroup.add(roadMesh);

  // Subtle road ambient occlusion strip along curbs
  const roadAO = new THREE.Mesh(
    new THREE.PlaneGeometry(82, 8.2),
    new THREE.MeshBasicMaterial({ map: floorAOTex, transparent: true, opacity: 0.65, depthWrite: false })
  );
  roadAO.rotation.x = -Math.PI / 2;
  roadAO.position.set(30, 0.005, 1.8);
  streetEnvGroup.add(roadAO);

  // Clean storm drain grates along back curb
  const grateMat = createStylizedMat(0x2c3440, { shadowTint: 0x161b22, specStrength: 0.3 });
  [11.5, 28.5, 45.5].forEach((gx) => {
    const grate = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.56), grateMat);
    grate.position.set(gx, 0.012, -1.96);
    addComicEdges(grate, 20);
    streetEnvGroup.add(grate);
  });

  // Back concrete sidewalk + curb
  const sidewalkTex = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#d4d1c8';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(72, 76, 84, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);
    ctx.beginPath(); ctx.moveTo(w * 0.5, 0); ctx.lineTo(w * 0.5, h); ctx.stroke();
  });
  sidewalkTex.wrapS = THREE.RepeatWrapping;
  sidewalkTex.wrapT = THREE.RepeatWrapping;
  sidewalkTex.repeat.set(32, 2);

  const sidewalk = new THREE.Mesh(
    new THREE.BoxGeometry(82, 0.14, 3.8),
    createStylizedMat(0xffffff, { map: sidewalkTex, shadowTint: 0x8e9299, envAO: 0.45 })
  );
  sidewalk.position.set(30, 0.07, -4.1);
  sidewalk.receiveShadow = true;
  addComicEdges(sidewalk, 22, true);
  streetEnvGroup.add(sidewalk);

  // Foreground curb & sidewalk edge (keeps bottom framing crisp without blocking lane)
  const frontCurb = makeEnvBox(82, 0.14, 2.4, 0xc8c5bc, { castShadow: false });
  frontCurb.position.set(30, 0.07, 5.8);
  streetEnvGroup.add(frontCurb);

  // Foreground red fire hydrants & corner crates well outside combat lane (z >= 4.75)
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

  // Crosswalk zebra stripes approaching Train Station
  const stripeMat = new THREE.MeshBasicMaterial({ color: 0xeef2f6 });
  for (let sz = -1.6; sz <= 3.6; sz += 0.85) {
    const stripe = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.42), stripeMat);
    stripe.rotation.x = -Math.PI / 2;
    stripe.position.set(48.5, 0.008, sz);
    streetEnvGroup.add(stripe);
  }

  // =========================================================================
  // ZONE 1: CITY PARK AREA (x = -4 .. 20.5)
  // =========================================================================
  const grassMesh = makeEnvBox(27, 0.14, 11, 0x6ba654, { shadowTint: 0x3b682e, castShadow: false, edges: false });
  grassMesh.position.set(7.5, 0.07, -11.5);
  streetEnvGroup.add(grassMesh);

  const parkPath = makeEnvBox(25, 0.15, 2.2, 0xd8cdb4, { shadowTint: 0x9c9078, castShadow: false, edges: false });
  parkPath.position.set(7.5, 0.075, -7.8);
  streetEnvGroup.add(parkPath);

  // Left apartment lobby exterior stone corner (where Jack exits onto the street)
  const exitBldg = makeEnvBox(4.2, 7.2, 6.2, 0xd4cab8, { shadowTint: 0x867c6a });
  exitBldg.position.set(-4.6, 3.6, -4.8);
  const exitDoorFrame = makeEnvBox(0.25, 3.2, 2.6, 0x455668);
  exitDoorFrame.position.set(-2.45, 1.6, -3.5);
  const exitGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.10, 2.9, 2.2),
    new THREE.MeshBasicMaterial({ color: 0x9bd6f4, transparent: true, opacity: 0.65 })
  );
  exitGlass.position.set(-2.35, 1.5, -3.5);
  streetEnvGroup.add(exitBldg, exitDoorFrame, exitGlass);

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
  buildStreetLamp(46.2, -5.35);

  // Stylized Lush Comic Park Trees
  const mTrunk = createStylizedMat(0x6c4428, { shadowTint: 0x3b2210 });
  const mLeaf1 = createStylizedMat(0x529e42, { shadowTint: 0x2c6022, rimColor: 0xc2f598 });
  const mLeaf2 = createStylizedMat(0x6bb84e, { shadowTint: 0x38742a, rimColor: 0xd8ffa8 });
  function buildParkTree(x, z, sc = 1.0) {
    const g = new THREE.Group();
    const trunk = makeLathePart([[0.32, 0], [0.22, 1.4], [0.18, 2.7]], 10, mTrunk, true);
    const c1 = new THREE.Mesh(new THREE.SphereGeometry(1.45, 14, 12), mLeaf1);
    c1.position.set(0, 3.4, 0); c1.scale.set(1.15, 0.88, 1.0); c1.castShadow = true; addHullOutline(c1, true);
    const c2 = new THREE.Mesh(new THREE.SphereGeometry(1.05, 12, 10), mLeaf2);
    c2.position.set(-0.95, 3.0, 0.25); addHullOutline(c2, true);
    const c3 = new THREE.Mesh(new THREE.SphereGeometry(1.05, 12, 10), mLeaf2);
    c3.position.set(0.95, 3.1, 0.2); addHullOutline(c3, true);
    g.add(trunk, c1, c2, c3);
    g.scale.setScalar(sc);
    g.position.set(x, 0.14, z);
    streetEnvGroup.add(g);
  }
  buildParkTree(1.2, -7.2, 1.10);
  buildParkTree(7.8, -8.4, 1.02);
  buildParkTree(13.8, -6.9, 1.12);
  buildParkTree(19.2, -8.6, 0.96);

  // =========================================================================
  // ZONE 2: CITY STOREFRONTS & STREET MARKET SELLERS (x = 20.5 .. 45.5)
  // =========================================================================
  function makeSignTex(text, bg, fg, border = '#161b24', tw = 256) {
    return makeCanvasTex(tw, 64, (ctx, w, h) => {
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = border; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
      ctx.fillStyle = fg; ctx.font = 'bold 32px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, w * 0.5, h * 0.52, w - 22);
    });
  }

  function makeAwningTex(c1, c2) {
    return makeCanvasTex(256, 64, (ctx, w, h) => {
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? c1 : c2;
        ctx.fillRect(i * 32, 0, 32, h);
      }
      ctx.strokeStyle = '#141822'; ctx.lineWidth = 4; ctx.strokeRect(2, 2, w - 4, h - 4);
    });
  }

  function makeBrickTex(base, line) {
    return makeCanvasTex(256, 256, (ctx, w, h) => {
      ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = line; ctx.lineWidth = 3;
      for (let y = 0; y < h; y += 32) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        const off = (y / 32) % 2 === 0 ? 0 : 32;
        for (let x = off; x < w; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 32); ctx.stroke();
        }
      }
    });
  }

  const brickTex1 = makeBrickTex('#b96d54', 'rgba(65,28,20,0.42)');
  brickTex1.wrapS = THREE.RepeatWrapping; brickTex1.wrapT = THREE.RepeatWrapping; brickTex1.repeat.set(3, 3);
  const brickTex2 = makeBrickTex('#c88b68', 'rgba(72,38,24,0.36)');
  brickTex2.wrapS = THREE.RepeatWrapping; brickTex2.wrapT = THREE.RepeatWrapping; brickTex2.repeat.set(2, 3);

  // Building 1: Brick Cafe (x = 20.5 .. 29.0)
  const cafeBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 8.8, 4.4),
    createStylizedMat(0xffffff, { map: brickTex1, shadowTint: 0x6e4438, envAO: 0.4 })
  );
  cafeBldg.position.set(24.75, 4.4, -8.2); addComicEdges(cafeBldg, 22);
  const cafeSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.72, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('CAFE', '#4b3626', '#fff2d2') })
  );
  cafeSign.position.set(24.8, 3.55, -5.95); addComicEdges(cafeSign, 20);
  const cafeAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.35, 1.35),
    createStylizedMat(0xffffff, { map: makeAwningTex('#6b482e', '#f5e7cf') })
  );
  cafeAwning.position.set(24.8, 2.88, -5.4); cafeAwning.rotation.x = 0.25; addComicEdges(cafeAwning, 20);
  const cafeWin = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.1, 0.14), createStylizedMat(0xffe6a6, { emissive: 0.32 }));
  cafeWin.position.set(24.8, 1.45, -5.96); addComicEdges(cafeWin, 20);
  streetEnvGroup.add(cafeBldg, cafeSign, cafeAwning, cafeWin);

  // Building 2: Newsstand & Corner Market (x = 29.0 .. 37.5)
  const newsBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 9.6, 4.4),
    createStylizedMat(0xffffff, { map: brickTex2, shadowTint: 0x76503c, envAO: 0.4 })
  );
  newsBldg.position.set(33.25, 4.8, -8.2); addComicEdges(newsBldg, 22);
  const newsSign = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.75, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('NEWS', '#265c42', '#ffffff') })
  );
  newsSign.position.set(33.2, 3.62, -5.95); addComicEdges(newsSign, 20);
  const newsAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 0.35, 1.35),
    createStylizedMat(0xffffff, { map: makeAwningTex('#2c744e', '#e8f5ee') })
  );
  newsAwning.position.set(33.2, 2.95, -5.4); newsAwning.rotation.x = 0.25; addComicEdges(newsAwning, 20);
  const magRack = makeEnvBox(3.4, 1.3, 0.65, 0x3b4d42);
  magRack.position.set(33.2, 0.80, -5.6);
  streetEnvGroup.add(newsBldg, newsSign, newsAwning, magRack);

  // Building 3: Corner Deli + Black Iron Fire Escape (x = 37.5 .. 45.8)
  const deliBldg = new THREE.Mesh(
    new THREE.BoxGeometry(8.3, 10.2, 4.4),
    createStylizedMat(0xffffff, { map: brickTex1, shadowTint: 0x6a4034, envAO: 0.4 })
  );
  deliBldg.position.set(41.65, 5.1, -8.2); addComicEdges(deliBldg, 22);
  const deliSign = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.72, 0.20),
    createStylizedMat(0xffffff, { map: makeSignTex('STREET MARKET', '#c63b2b', '#fff59d') })
  );
  deliSign.position.set(41.6, 3.60, -5.95); addComicEdges(deliSign, 20);

  // Upper windows + fire escape staircase across the brick buildings
  const winPaneMat = createStylizedMat(0x526b82, { shadowTint: 0x263646, specStrength: 0.35 });
  for (let wx = 22.2; wx <= 44.0; wx += 3.1) {
    const uWin = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.85, 0.14), winPaneMat);
    uWin.position.set(wx, 5.65, -5.96); addComicEdges(uWin, 20);
    streetEnvGroup.add(uWin);
  }
  const fireBalc = makeEnvBox(4.8, 0.12, 1.0, 0x222832);
  fireBalc.position.set(33.4, 4.65, -5.5);
  const fireStair = makeEnvBox(3.8, 0.14, 0.55, 0x222832);
  fireStair.position.set(36.0, 5.65, -5.5); fireStair.rotation.z = 0.55;
  streetEnvGroup.add(deliBldg, deliSign, fireBalc, fireStair);

  // Helper to spawn animated background Street Seller NPC behind each market cart
  function buildStreetVendor(x, z, apronColor, hatColor) {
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
    streetVendors.push({ group: g, armR, baseY: 0.14, phase: Math.random() * 6 });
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
    buildStreetVendor(40.0, -4.22, 0x2e7d32, 0xfff176);
  }

  // =========================================================================
  // ZONE 3: GRAND CENTRAL TRAIN STATION (x = 46 .. 66)
  // =========================================================================
  const stationStoneMat = createStylizedMat(0xdcd0bc, { shadowTint: 0x8e826e, envAO: 0.45 });
  const stationTrimMat  = createStylizedMat(0xc4b69e, { shadowTint: 0x766a58 });

  const stationBody = new THREE.Mesh(new THREE.BoxGeometry(19.0, 10.8, 5.2), stationStoneMat);
  stationBody.position.set(55.5, 5.4, -7.8); addComicEdges(stationBody, 20);
  const stationCornice = new THREE.Mesh(new THREE.BoxGeometry(19.6, 0.72, 5.6), stationTrimMat);
  stationCornice.position.set(55.5, 10.6, -7.7); addComicEdges(stationCornice, 20);
  streetEnvGroup.add(stationBody, stationCornice);

  // Tall arched mullioned station windows flanking entrance
  [48.8, 61.6].forEach((wx) => {
    const arch = new THREE.Mesh(new THREE.BoxGeometry(3.2, 5.6, 0.24), createStylizedMat(0x5a738a, { specStrength: 0.3 }));
    arch.position.set(wx, 4.6, -5.18); addComicEdges(arch, 20);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.5, 5.9, 0.18), stationTrimMat);
    frame.position.set(wx, 4.6, -5.26); addComicEdges(frame, 20);
    for (let my = 2.8; my <= 6.4; my += 1.2) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 0.28), stationTrimMat);
      bar.position.set(wx, my, -5.16); streetEnvGroup.add(bar);
    }
    const vbar = new THREE.Mesh(new THREE.BoxGeometry(0.10, 5.6, 0.28), stationTrimMat);
    vbar.position.set(wx, 4.6, -5.16);
    streetEnvGroup.add(frame, arch, vbar);
  });

  // Grand Central Station Signboard & Entrance Steps + Animated Doors!
  const stSign = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 0.88, 0.24),
    createStylizedMat(0xffffff, { map: makeSignTex('GRAND CENTRAL STATION', '#1c2636', '#f8e6b8', '#b89a58', 512) })
  );
  stSign.position.set(55.2, 5.05, -5.06); addComicEdges(stSign, 20);

  // Dark station interior behind double doors
  const stInterior = new THREE.Mesh(new THREE.BoxGeometry(4.0, 3.6, 1.4), new THREE.MeshBasicMaterial({ color: 0x1e2838 }));
  stInterior.position.set(55.2, 2.2, -5.75);
  const stFrame = new THREE.Mesh(new THREE.BoxGeometry(4.6, 3.9, 0.4), stationTrimMat);
  stFrame.position.set(55.2, 2.4, -5.18); addComicEdges(stFrame, 20);

  const stationDoorMat = createStylizedMat(0x6e543c, { shadowTint: 0x3b2a1a, specStrength: 0.35 });
  const stationDoorL = new THREE.Mesh(new THREE.BoxGeometry(1.72, 3.35, 0.16), stationDoorMat);
  stationDoorL.position.set(55.2 - 0.88, 2.22, -5.05); addComicEdges(stationDoorL, 20);
  const stationDoorR = new THREE.Mesh(new THREE.BoxGeometry(1.72, 3.35, 0.16), stationDoorMat);
  stationDoorR.position.set(55.2 + 0.88, 2.22, -5.05); addComicEdges(stationDoorR, 20);

  // Stone entry steps + handrails
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.20, 0.72), stationTrimMat);
    step.position.set(55.2, 0.22 + s * 0.20, -3.2 - s * 0.55);
    addComicEdges(step, 20);
    streetEnvGroup.add(step);
  }
  [-2.6, 2.6].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 2.1), fenceMat);
    rail.position.set(55.2 + rx, 1.15, -3.75); rail.rotation.x = -0.32;
    streetEnvGroup.add(rail);
  });
  streetEnvGroup.add(stSign, stInterior, stFrame, stationDoorL, stationDoorR);

  Object.assign(DB, {
    streetVendors,
    stationDoorL,
    stationDoorR,
  });
})(window.DailyBrawl);
