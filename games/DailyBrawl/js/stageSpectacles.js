// ===========================================================================
// RIDICULOUS DYNAMIC VISUAL SPECTACLES & CHAOS GAMEPLAY FOR ALL 11 STAGES
// ===========================================================================
(function (DB) {
  'use strict';

  const S = DB.state;
  const {
    sfx, entitiesGroup, projectiles,
    apartmentEnvGroup, elevatorEnvGroup, lobbyEnvGroup, streetEnvGroup, trainEnvGroup,
    cityPlazaEnvGroup, towerHallEnvGroup, grandElevatorEnvGroup, officeEntranceEnvGroup,
    officeEnvGroup, bossRoomEnvGroup, trainCabGroup,
    createStylizedMat, addHullOutline, addComicEdges, makeCanvasTex, roundRect,
    spawnHitSpark, spawnDustRing, spawnFlyingPapers, spawnWaterSplash,
    spawnMoneyRain, spawnElectricZap, spawnExplosion, spawnPickup, spawnComicPopup,
  } = DB;

  const vis = {
    aptFans: [],
    aptLobbyLight: null,
    elevDiscoGroup: null,
    elevDiscoBall: null,
    elevDiscoSpots: [],
    lobbyBlimp: null,
    streetBlimp: null,
    streetBlimpProp: null,
    streetMascot: null,
    trainParadeGroup: null,
    trainDuck: null,
    trainHero: null,
    plazaGorilla: null,
    plazaGorillaArms: [],
    plazaFountainRings: [],
    plazaChopperLight: null,
    towerHoloGroup: null,
    towerHoloBalloons: [],
    grandElevPassers: [],
    grandElevEqBars: [],
    entranceShark: null,
    entranceWheelDisc: null,
    entranceSynergySign: null,
    officeCams: [],
    officeStreamers: [],
    bossSpotlights: [],
    bossHoloCoins: [],
  };

  let initialized = false;

  function makeSignMesh(w, h, bg, border, text, textCol) {
    const tex = makeCanvasTex(512, 128, (ctx) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 128);
      ctx.strokeStyle = border;
      ctx.lineWidth = 10;
      ctx.strokeRect(6, 6, 500, 116);
      ctx.fillStyle = textCol;
      ctx.font = 'bold 46px Impact, Arial Black, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 256, 66);
    });
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
    );
    return m;
  }

  function makeBallMesh(radius, colA, colB, stripeCount = 6) {
    const tex = makeCanvasTex(256, 128, (ctx) => {
      const sw = 256 / stripeCount;
      for (let i = 0; i < stripeCount; i++) {
        ctx.fillStyle = i % 2 === 0 ? colA : colB;
        ctx.fillRect(i * sw, 0, sw + 1, 128);
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 256, 14);
      ctx.fillRect(0, 114, 256, 14);
    });
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 18, 14),
      createStylizedMat(0xffffff, { map: tex, shadowTint: 0x334155, specStrength: 0.72 })
    );
    addHullOutline(m, false);
    return m;
  }

  function buildKnifeRoombaMesh() {
    const g = new THREE.Group();
    const mBody = createStylizedMat(0x1f2937, { shadowTint: 0x090d14, specStrength: 0.55 });
    const mRim = createStylizedMat(0x94a3b8, { shadowTint: 0x334155 });
    const mBlade = createStylizedMat(0xe2e8f0, { shadowTint: 0x64748b, specStrength: 0.92 });
    const mTape = createStylizedMat(0x64748b, { shadowTint: 0x1e293b });
    const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.14, 18), mBody);
    puck.position.y = 0.08;
    addHullOutline(puck, false);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 16), mRim);
    ring.position.y = 0.09;
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xff1744 })
    );
    led.position.set(0.18, 0.19, 0);
    // Duct-taped comedic butter knife pointing forward!
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.06), createStylizedMat(0x92400e));
    handle.position.set(0.08, 0.20, 0);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.03, 0.09), mBlade);
    blade.position.set(0.34, 0.21, 0);
    addComicEdges(blade, 20);
    const tape = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.18), mTape);
    tape.position.set(0.10, 0.19, 0);
    g.add(puck, ring, led, handle, blade, tape);
    return g;
  }

  function buildWackyTubeManMesh(hexCol, x, z) {
    const g = new THREE.Group();
    const mTube = createStylizedMat(hexCol, { shadowTint: 0x3b1d5e, specStrength: 0.35 });
    const mBase = createStylizedMat(0x1e293b, { shadowTint: 0x0f172a });
    const blower = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 0.42, 14), mBase);
    blower.position.y = 0.21;
    addHullOutline(blower, false);
    g.add(blower);

    const seg1 = new THREE.Group();
    seg1.position.y = 0.40;
    const m1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.95, 12), mTube);
    m1.position.y = 0.47;
    addHullOutline(m1, false);
    seg1.add(m1);

    const seg2 = new THREE.Group();
    seg2.position.y = 0.92;
    const m2 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.90, 12), mTube);
    m2.position.y = 0.45;
    addHullOutline(m2, false);
    seg2.add(m2);

    const armL = new THREE.Group();
    armL.position.set(-0.22, 0.72, 0);
    const aLm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.92, 8), mTube);
    aLm.position.set(-0.34, 0.22, 0);
    aLm.rotation.z = 1.05;
    armL.add(aLm);

    const armR = new THREE.Group();
    armR.position.set(0.22, 0.72, 0);
    const aRm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.92, 8), mTube);
    aRm.position.set(0.34, 0.22, 0);
    aRm.rotation.z = -1.05;
    armR.add(aRm);
    seg2.add(armL, armR);

    const seg3 = new THREE.Group();
    seg3.position.y = 0.88;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.22, 0.65, 12), mTube);
    head.position.y = 0.32;
    addHullOutline(head, false);
    const mWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const mBlack = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), mWhite);
    eyeL.position.set(-0.08, 0.40, 0.18);
    const eyeR = eyeL.clone();
    eyeR.position.x = 0.08;
    const grin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.04), mBlack);
    grin.position.set(0, 0.24, 0.20);
    const hair = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.32, 6), mTube);
    hair.position.y = 0.78;
    seg3.add(head, eyeL, eyeR, grin, hair);

    seg2.add(seg3);
    seg1.add(seg2);
    g.add(seg1);
    g.position.set(x, 0, z);
    return { group: g, seg1, seg2, seg3, armL, armR, x, z, flailTimer: 0, hitCooldown: 0 };
  }

  function buildRocketCartMesh() {
    const g = new THREE.Group();
    const mSteel = createStylizedMat(0xcbd5e1, { shadowTint: 0x475569, specStrength: 0.7 });
    const mRed = createStylizedMat(0xef4444, { shadowTint: 0x7f1d1d });
    const mOrange = createStylizedMat(0xf97316, { shadowTint: 0x9a3412 });
    const basket = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.54, 0.66), mSteel);
    basket.position.y = 0.62;
    addComicEdges(basket, 18);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.10, 0.64), mRed);
    base.position.y = 0.22;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.70, 8), mRed);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(-0.56, 0.94, 0);
    // Giant Rocket Cone + Booster strapped to the back!
    const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.62, 10), mOrange);
    thruster.rotation.z = Math.PI / 2;
    thruster.position.set(-0.22, 0.56, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 10), mRed);
    cone.rotation.z = -Math.PI / 2;
    cone.position.set(0.24, 0.56, 0);
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.18, 0.45, 8),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    flame.rotation.z = Math.PI / 2;
    flame.position.set(-0.74, 0.56, 0);
    flame.name = 'flame';
    g.add(basket, base, handle, thruster, cone, flame);
    return g;
  }

  function buildDonutBoulderMesh() {
    const g = new THREE.Group();
    const mDough = createStylizedMat(0xd99b52, { shadowTint: 0x7c4a1e, specStrength: 0.22 });
    const mIcing = createStylizedMat(0xf472b6, { shadowTint: 0x9d174d, specStrength: 0.55 });
    const dough = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.30, 14, 24), mDough);
    addHullOutline(dough, false);
    const icing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.27, 12, 22), mIcing);
    icing.position.z = 0.06;
    g.add(dough, icing);
    const sprinkleCols = [0xfef08a, 0x38bdf8, 0x4ade80, 0xffffff, 0xef4444];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const sp = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 0.05, 0.08),
        new THREE.MeshBasicMaterial({ color: sprinkleCols[i % sprinkleCols.length] })
      );
      sp.position.set(Math.cos(a) * 0.68, Math.sin(a) * 0.68, 0.32);
      sp.rotation.z = a + 0.6;
      g.add(sp);
    }
    return g;
  }

  function buildDonkeyPinataMesh() {
    const g = new THREE.Group();
    const cols = [0xec4899, 0x3b82f6, 0xfacc15, 0x22c55e, 0xa855f7];
    for (let i = 0; i < 4; i++) {
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.44, 0.36),
        createStylizedMat(cols[i % cols.length], { shadowTint: 0x3b0764 })
      );
      stripe.position.set(-0.32 + i * 0.22, 0, 0);
      addComicEdges(stripe, 20);
      g.add(stripe);
    }
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.36, 0.24), createStylizedMat(0x38bdf8));
    neck.position.set(0.36, 0.30, 0);
    neck.rotation.z = -0.25;
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.24), createStylizedMat(0xf472b6));
    head.position.set(0.50, 0.48, 0);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2, 6), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
    rope.position.y = 1.25;
    g.add(neck, head, rope);
    return g;
  }

  function buildGoldCoinMesh() {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.07, 14),
      createStylizedMat(0xfacc15, { shadowTint: 0xa16207, specStrength: 0.92 })
    );
    m.rotation.z = Math.PI / 2;
    addHullOutline(m, false);
    return m;
  }

  function buildMoneyCannonMesh() {
    const g = new THREE.Group();
    const mGold = createStylizedMat(0xfacc15, { shadowTint: 0x854d0e, specStrength: 0.9 });
    const mRed = createStylizedMat(0xdc2626, { shadowTint: 0x7f1d1d });
    const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.64), mRed);
    carriage.position.y = 0.36;
    addComicEdges(carriage, 20);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 1.25, 14), mGold);
    barrel.rotation.z = -Math.PI * 0.44;
    barrel.position.set(0.18, 0.72, 0);
    addHullOutline(barrel, false);
    const sign = makeSignMesh(0.75, 0.28, '#111827', '#facc15', '$$ CANNON', '#4ade80');
    sign.position.set(0, 0.36, 0.34);
    g.add(carriage, barrel, sign);
    return g;
  }

  function buildAnvilMesh() {
    const g = new THREE.Group();
    const mIron = createStylizedMat(0x1f2937, { shadowTint: 0x030712, specStrength: 0.65 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.56), mIron);
    base.position.y = 0.11;
    const waist = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.36), mIron);
    waist.position.y = 0.38;
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.28, 0.52), mIron);
    top.position.y = 0.66;
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.42, 10), mIron);
    horn.rotation.z = -Math.PI / 2;
    horn.position.set(0.70, 0.66, 0);
    addComicEdges(top, 20);
    const label = makeSignMesh(0.68, 0.24, '#111827', '#ef4444', '1000 LB', '#ffffff');
    label.position.set(0, 0.66, 0.27);
    g.add(base, waist, top, horn, label);
    return g;
  }

  function buildSharkMesh() {
    const g = new THREE.Group();
    const mShark = createStylizedMat(0x38bdf8, { shadowTint: 0x0369a1, specStrength: 0.65 });
    const mBelly = createStylizedMat(0xf8fafc, { shadowTint: 0x94a3b8 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), mShark);
    body.scale.set(1.85, 0.78, 0.72);
    addHullOutline(body, false);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), mBelly);
    belly.scale.set(1.65, 0.45, 0.65);
    belly.position.y = -0.10;
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 6), mShark);
    fin.position.set(-0.05, 0.36, 0);
    fin.rotation.z = 0.28;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.36, 6), mShark);
    tail.rotation.z = -Math.PI / 2;
    tail.position.set(-0.62, 0, 0);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
    eye.position.set(0.38, 0.08, 0.18);
    g.add(body, belly, fin, tail, eye);
    return g;
  }

  function buildTargetRingMesh(radius, hexCol) {
    const m = new THREE.Mesh(
      new THREE.RingGeometry(radius * 0.45, radius, 24),
      new THREE.MeshBasicMaterial({ color: hexCol, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.03;
    return m;
  }

  function buildPigeonMesh() {
    const g = new THREE.Group();
    const mGrey = createStylizedMat(0x94a3b8, { shadowTint: 0x334155 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), mGrey);
    body.scale.set(1.35, 0.85, 0.85);
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.36), mGrey);
    wingL.position.set(0, 0.06, -0.16);
    const wingR = wingL.clone();
    wingR.position.z = 0.16;
    g.add(body, wingL, wingR);
    return g;
  }

  function initStageSpectacles() {
    if (initialized) return;
    initialized = true;

    // 1. APARTMENT & CORRIDOR: Wobbling Giant Ceiling Fans (bedroom + corridor)
    if (apartmentEnvGroup) {
      [7.2, 25.0, 44.0].forEach((fx, idx) => {
        const fan = new THREE.Group();
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.25, 10), createStylizedMat(0xd97706));
        const rotor = new THREE.Group();
        for (let b = 0; b < 4; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.04, 0.22), createStylizedMat(0x78350f));
          blade.position.x = Math.cos((b * Math.PI) / 2) * 0.65;
          blade.position.z = Math.sin((b * Math.PI) / 2) * 0.65;
          blade.rotation.y = (b * Math.PI) / 2;
          rotor.add(blade);
        }
        fan.add(hub, rotor);
        fan.position.set(fx, 4.05, -0.45);
        apartmentEnvGroup.add(fan);
        vis.aptFans.push({ group: fan, rotor, speed: 6.5 + idx * 1.4, phase: idx * 1.1 });
      });
    }

    // 2. ELEVATOR: Drop-Down Mirrored Disco Ball + 4 Neon Floor Spotlights
    if (elevatorEnvGroup) {
      const discoG = new THREE.Group();
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.65, 6), new THREE.MeshBasicMaterial({ color: 0x334155 }));
      cord.position.set(9.0, 3.95, -0.2);
      const ballTex = makeCanvasTex(256, 128, (ctx) => {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(0, 0, 256, 128);
        for (let y = 0; y < 128; y += 16) {
          for (let x = 0; x < 256; x += 16) {
            ctx.fillStyle = ((x + y) / 16) % 2 === 0 ? '#f8fafc' : '#cbd5e1';
            ctx.fillRect(x + 1, y + 1, 14, 14);
          }
        }
      });
      const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 16, 12),
        createStylizedMat(0xffffff, { map: ballTex, specStrength: 0.95 })
      );
      ball.position.set(9.0, 3.45, -0.2);
      addHullOutline(ball, false);
      discoG.add(cord, ball);
      const spotCols = [0xec4899, 0x22d3ee, 0xfacc15, 0x4ade80];
      spotCols.forEach((col, i) => {
        const sp = new THREE.Mesh(
          new THREE.CircleGeometry(1.1, 18),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
        );
        sp.rotation.x = -Math.PI / 2;
        sp.position.set(6.5 + i * 1.7, 0.025, 0.2);
        discoG.add(sp);
        vis.elevDiscoSpots.push({ mesh: sp, phase: i * 1.5, baseX: 6.5 + i * 1.7 });
      });
      elevatorEnvGroup.add(discoG);
      vis.elevDiscoGroup = discoG;
      vis.elevDiscoBall = ball;
    }

    // 3. LOBBY: Mini Advertising Blimp floating in atrium
    if (lobbyEnvGroup) {
      const blimp = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), createStylizedMat(0xfef08a, { shadowTint: 0xca8a04 }));
      hull.scale.set(2.4, 0.95, 0.95);
      addHullOutline(hull, false);
      const banner = makeSignMesh(1.4, 0.42, '#ef4444', '#ffffff', 'FREE COFFEE!', '#fef08a');
      banner.position.set(0, -0.58, 0);
      blimp.add(hull, banner);
      blimp.position.set(16.0, 3.85, -1.8);
      lobbyEnvGroup.add(blimp);
      vis.lobbyBlimp = blimp;
    }

    // 4. STREET: Giant "APEX DOGS" Hotdog Blimp + Sidewalk Coffee Cup Mascot
    if (streetEnvGroup) {
      const blimp = new THREE.Group();
      const bun = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 3.1, 14), createStylizedMat(0xfbbf24, { shadowTint: 0x92400e }));
      bun.rotation.z = Math.PI / 2;
      addHullOutline(bun, false);
      const dog = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 3.5, 12), createStylizedMat(0xb91c1c, { shadowTint: 0x7f1d1d }));
      dog.rotation.z = Math.PI / 2;
      dog.position.y = 0.34;
      addHullOutline(dog, false);
      const prop = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.95, 0.14), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
      prop.position.set(-1.95, 0.15, 0);
      const sign = makeSignMesh(2.4, 0.65, '#1e293b', '#facc15', 'APEX DOGS!', '#facc15');
      sign.position.set(0, -0.82, 0.2);
      blimp.add(bun, dog, prop, sign);
      blimp.position.set(14.0, 5.2, -7.8);
      streetEnvGroup.add(blimp);
      vis.streetBlimp = blimp;
      vis.streetBlimpProp = prop;

      const mascot = new THREE.Group();
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.36, 1.15, 14), createStylizedMat(0xf8fafc, { shadowTint: 0x94a3b8 }));
      cup.position.y = 0.65;
      addHullOutline(cup, false);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.18, 14), createStylizedMat(0x78350f));
      lid.position.y = 1.28;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.41, 0.45, 14), createStylizedMat(0x16a34a));
      sleeve.position.y = 0.68;
      mascot.add(cup, lid, sleeve);
      mascot.position.set(14.5, 0, -3.5);
      streetEnvGroup.add(mascot);
      vis.streetMascot = mascot;
    }

    // 5. TRAIN: Absurd Outside-Window Parade (Godzilla Rubber Duck + Flying Caped Commuter)
    if (trainEnvGroup) {
      const parade = new THREE.Group();
      const duck = new THREE.Group();
      const mYel = createStylizedMat(0xfacc15, { shadowTint: 0xa16207, specStrength: 0.7 });
      const dBody = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 12), mYel);
      dBody.scale.set(1.45, 0.95, 1.0);
      addHullOutline(dBody, false);
      const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), mYel);
      dHead.position.set(0.85, 0.95, 0);
      const dBeak = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 8), createStylizedMat(0xf97316));
      dBeak.rotation.z = -Math.PI / 2;
      dBeak.position.set(1.42, 0.88, 0);
      duck.add(dBody, dHead, dBeak);
      duck.position.set(14.0, 0.95, -6.2);

      const hero = new THREE.Group();
      const torso = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.36, 0.44), createStylizedMat(0x2563eb));
      const cape = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.48), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }));
      cape.position.set(-0.75, 0.08, 0);
      const cHead = new THREE.Mesh(new THREE.SphereGeometry(0.20, 8, 6), createStylizedMat(0xfde68a));
      cHead.position.set(0.55, 0.06, 0);
      hero.add(torso, cape, cHead);
      hero.position.set(40.0, 2.35, -5.6);

      parade.add(duck, hero);
      trainEnvGroup.add(parade);
      vis.trainParadeGroup = parade;
      vis.trainDuck = duck;
      vis.trainHero = hero;
    }

    // 6. CITY PLAZA: Giant Rooftop Dancing Gorilla + Fountain Rings + Searchlight
    if (cityPlazaEnvGroup) {
      const gor = new THREE.Group();
      const mFur = createStylizedMat(0x292524, { shadowTint: 0x0c0a09 });
      const gBody = new THREE.Mesh(new THREE.SphereGeometry(1.1, 14, 12), mFur);
      gBody.scale.set(1.15, 1.35, 0.95);
      addHullOutline(gBody, false);
      const gHead = new THREE.Mesh(new THREE.SphereGeometry(0.65, 12, 10), mFur);
      gHead.position.set(0, 1.55, 0.15);
      const gChest = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), createStylizedMat(0x57534e));
      gChest.position.set(0, 0.15, 0.52);
      const gSign = makeSignMesh(2.2, 0.6, '#facc15', '#111827', 'GO BANANAS', '#111827');
      gSign.position.set(0, 2.45, 0.2);
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 1.65, 10), mFur);
      armL.position.set(-1.35, 0.75, 0);
      const armR = armL.clone();
      armR.position.x = 1.35;
      gor.add(gBody, gHead, gChest, gSign, armL, armR);
      gor.position.set(14.5, 4.35, -9.2);
      cityPlazaEnvGroup.add(gor);
      vis.plazaGorilla = gor;
      vis.plazaGorillaArms = [armL, armR];

      const fRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.12, 8, 20),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
      );
      fRing.rotation.x = Math.PI / 2;
      fRing.position.set(18.0, 1.15, -3.5);
      cityPlazaEnvGroup.add(fRing);
      vis.plazaFountainRings.push(fRing);

      const spot = new THREE.Mesh(
        new THREE.ConeGeometry(1.8, 7.5, 14, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
      );
      spot.position.set(22.0, 3.6, -2.5);
      cityPlazaEnvGroup.add(spot);
      vis.plazaChopperLight = spot;
    }

    // 7. TOWER HALL: Giant Floating Holographic CEO Head + Bobbing Gold Balloons
    if (towerHallEnvGroup) {
      const holo = new THREE.Group();
      const mHolo = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.74, wireframe: false });
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.85, 16, 14), mHolo);
      const wire = new THREE.Mesh(
        new THREE.SphereGeometry(0.90, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0xa5f3fc, wireframe: true, transparent: true, opacity: 0.45 })
      );
      const visor = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.24, 0.35), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
      visor.position.set(0, 0.14, 0.72);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.06, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.y = 0.95;
      holo.add(head, wire, visor, halo);
      holo.position.set(12.0, 3.75, -3.35);
      towerHallEnvGroup.add(holo);
      vis.towerHoloGroup = holo;

      [8.5, 22.0, 38.0].forEach((bx, i) => {
        const b = new THREE.Mesh(
          new THREE.SphereGeometry(0.36, 12, 10),
          createStylizedMat(0xfacc15, { shadowTint: 0xa16207, specStrength: 0.92 })
        );
        b.position.set(bx, 3.1, -2.2);
        towerHallEnvGroup.add(b);
        vis.towerHoloBalloons.push({ mesh: b, baseY: 3.1, phase: i * 1.4 });
      });
    }

    // 8. GRAND ELEVATOR: High-Speed Outside-Window Absurdities + Neon Eq Bars
    if (grandElevatorEnvGroup) {
      // Chrome UFO Saucer streaking past glass
      const ufo = new THREE.Group();
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.15, 0.26, 16), createStylizedMat(0xe2e8f0, { specStrength: 0.95 }));
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), new THREE.MeshBasicMaterial({ color: 0x4ade80 }));
      dome.position.y = 0.22;
      ufo.add(disc, dome);
      ufo.position.set(6.4, 3.2, -4.3);
      grandElevatorEnvGroup.add(ufo);
      vis.grandElevPassers.push({ mesh: ufo, baseY: 4.5, speed: 9.5, x: 6.4 });

      // Window-washer scaffolding platform!
      const wash = new THREE.Group();
      const plank = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.14, 0.45), createStylizedMat(0xd97706));
      const bkt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.28, 10), createStylizedMat(0x38bdf8));
      bkt.position.y = 0.21;
      wash.add(plank, bkt);
      wash.position.set(11.6, 1.5, -4.1);
      grandElevatorEnvGroup.add(wash);
      vis.grandElevPassers.push({ mesh: wash, baseY: 5.5, speed: 6.8, x: 11.6 });

      // Neon Equalizer Bars on cab pillars!
      [4.2, 13.8].forEach((ex, i) => {
        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 1.6, 0.24),
          new THREE.MeshBasicMaterial({ color: i === 0 ? 0x22d3ee : 0xf472b6 })
        );
        bar.position.set(ex, 1.8, -2.55);
        grandElevatorEnvGroup.add(bar);
        vis.grandElevEqBars.push({ mesh: bar, phase: i * 1.8 });
      });
    }

    // 9. OFFICE ENTRANCE: Aquarium Cartoon Shark + Wall HR Prize Wheel + RGB Neon Sign
    if (officeEntranceEnvGroup) {
      const shark = buildSharkMesh();
      shark.scale.setScalar(0.85);
      shark.position.set(10.5, 1.65, -2.85);
      officeEntranceEnvGroup.add(shark);
      vis.entranceShark = shark;

      // Wall-mounted 6-slice HR Prize Wheel at x = 18.0, y = 2.25, z = -2.85
      const wheelG = new THREE.Group();
      const wTex = makeCanvasTex(256, 256, (ctx) => {
        const cols = ['#ef4444', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#f97316'];
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.moveTo(128, 128);
          ctx.arc(128, 128, 122, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3);
          ctx.closePath();
          ctx.fillStyle = cols[i];
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.strokeStyle = '#0f172a';
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(128, 128, 22, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
      });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24), new THREE.MeshBasicMaterial({ map: wTex }));
      const pointer = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 6), createStylizedMat(0xfef08a));
      pointer.rotation.z = Math.PI;
      pointer.position.set(0, 1.04, 0.08);
      wheelG.add(disc, pointer);
      wheelG.position.set(18.0, 2.25, -2.82);
      officeEntranceEnvGroup.add(wheelG);
      vis.entranceWheelDisc = disc;

      const syn = makeSignMesh(3.2, 0.72, '#0f172a', '#22d3ee', 'SYNERGY 24/7', '#f472b6');
      syn.position.set(27.5, 3.35, -2.82);
      officeEntranceEnvGroup.add(syn);
      vis.entranceSynergySign = syn;
    }

    // 10. OFFICE: Tracking "BOSS-CAM" Ceiling Monitors + "HAPPY MONDAY!" Streamers
    if (officeEnvGroup) {
      [8.5, 24.5, 42.0].forEach((cx, i) => {
        const cam = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.28, 0.36), createStylizedMat(0xe2e8f0));
        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.24, 10), createStylizedMat(0x0f172a));
        lens.rotation.x = Math.PI / 2;
        lens.position.set(0, -0.02, 0.26);
        const rec = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff1744 }));
        rec.position.set(0.16, 0.08, 0.20);
        cam.add(body, lens, rec);
        cam.position.set(cx, 3.85, -1.65);
        officeEnvGroup.add(cam);
        vis.officeCams.push({ group: cam, rec, x: cx, phase: i });
      });

      const banner = makeSignMesh(3.8, 0.65, '#facc15', '#ef4444', 'HAPPY MONDAY!!', '#111827');
      banner.position.set(7.5, 3.65, -2.7);
      officeEnvGroup.add(banner);
      vis.officeStreamers.push(banner);
    }

    // 11. BOSS ROOM: Sweeping Searchlight Cones + Orbiting Golden `$` Holo-Drones
    if (bossRoomEnvGroup) {
      [-1, 1].forEach((side, i) => {
        const beam = new THREE.Mesh(
          new THREE.ConeGeometry(1.9, 8.5, 14, 1, true),
          new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false })
        );
        beam.position.set(12.5 + side * 6.5, 2.2, -3.6);
        bossRoomEnvGroup.add(beam);
        vis.bossSpotlights.push({ mesh: beam, dir: side, phase: i * 1.4 });
      });

      for (let i = 0; i < 4; i++) {
        const coin = buildGoldCoinMesh();
        coin.scale.setScalar(0.85);
        coin.position.set(12.5, 3.55, -0.8);
        bossRoomEnvGroup.add(coin);
        vis.bossHoloCoins.push({ mesh: coin, angle: (i * Math.PI) / 2 });
      }
    }
  }

  function clearStageSpectacles() {
    const sp = S.spectacles || {};
    if (sp.actors) {
      sp.actors.forEach((a) => {
        if (a.group) entitiesGroup.remove(a.group);
        if (a.ring) entitiesGroup.remove(a.ring);
      });
    }
    if (sp.tempMeshes) {
      sp.tempMeshes.forEach((m) => entitiesGroup.remove(m));
    }
    if (trainCabGroup) trainCabGroup.rotation.z = 0;
    S.spectacles = { scene: S.currentScene, actors: [], tempMeshes: [] };
  }

  function spawnStageSpectacles(sceneName) {
    clearStageSpectacles();
    const sp = {
      scene: sceneName,
      actors: [],
      tempMeshes: [],
      cooldown: 0,
      eventTimer: 5.2,
      secondaryTimer: 6.5,
      anvilTarget: null,
      blimpDropTarget: null,
      tornado: null,
      sprinklerTimer: 0,
      curveTimer: 0,
      wheelCooldown: 0,
      aquariumCooldown: 0,
      alarmCooldown: 0,
      cannonCooldown: 0,
      holoCooldown: 0,
      discoActiveTimer: 0,
      pinataRespawnTimer: 3.5,
    };
    S.spectacles = sp;

    if (sceneName === 'apartment') {
      const rMesh = buildKnifeRoombaMesh();
      rMesh.position.set(24.5, 0, 0.65);
      entitiesGroup.add(rMesh);
      sp.actors.push({
        kind: 'roomba', x: 24.5, z: 0.65, vx: 2.6, launched: false, launchTimer: 0,
        minX: 20.5, maxX: 62.5, group: rMesh, hitSet: new Set()
      });
    } else if (sceneName === 'lobby') {
      [
        { x: 12.0, z: -1.35, col: 0xfacc15 },
        { x: 32.0, z: -1.35, col: 0xec4899 }
      ].forEach((tm) => {
        const built = buildWackyTubeManMesh(tm.col, tm.x, tm.z);
        entitiesGroup.add(built.group);
        sp.actors.push({ kind: 'tubeMan', ...built });
      });
    } else if (sceneName === 'street') {
      const cMesh = buildRocketCartMesh();
      cMesh.position.set(11.0, 0, 1.05);
      entitiesGroup.add(cMesh);
      sp.actors.push({
        kind: 'rocketCart', x: 11.0, z: 1.05, vx: 0, dir: 1, minX: 0.5, maxX: 67.5,
        group: cMesh, hitSet: new Set()
      });
    } else if (sceneName === 'train') {
      const bMesh = makeBallMesh(0.58, '#ef4444', '#fef08a', 8);
      bMesh.position.set(10.5, 0.58, 0.25);
      entitiesGroup.add(bMesh);
      sp.actors.push({
        kind: 'beachBall', x: 10.5, y: 0.58, z: 0.25, vx: 2.2, vy: 3.2, radius: 0.58,
        minX: 1.2, maxX: 106.5, group: bMesh, hitSet: new Set(), dmg: 26, popup: 'SPIKE!!'
      });
    } else if (sceneName === 'cityPlaza') {
      const dMesh = buildDonutBoulderMesh();
      dMesh.position.set(15.5, 0.96, 0.65);
      entitiesGroup.add(dMesh);
      sp.actors.push({
        kind: 'donutBoulder', x: 15.5, y: 0.96, z: 0.65, vx: -4.2, minX: 1.0, maxX: 68.0,
        group: dMesh, hitSet: new Set()
      });
    } else if (sceneName === 'towerHall') {
      [10.5, 34.5].forEach((tx) => {
        const disc = new THREE.Mesh(
          new THREE.CircleGeometry(1.55, 22),
          new THREE.MeshBasicMaterial({
            map: makeCanvasTex(128, 128, (ctx) => {
              for (let i = 0; i < 6; i++) {
                ctx.beginPath();
                ctx.moveTo(64, 64);
                ctx.arc(64, 64, 60, (i * Math.PI) / 3, ((i + 1) * Math.PI) / 3);
                ctx.closePath();
                ctx.fillStyle = i % 2 === 0 ? '#10b981' : '#facc15';
                ctx.fill();
              }
            }),
            transparent: true,
            opacity: 0.86,
            side: THREE.DoubleSide
          })
        );
        disc.rotation.x = -Math.PI / 2;
        disc.position.set(tx, 0.03, 0.45);
        entitiesGroup.add(disc);
        sp.actors.push({ kind: 'turntable', x: tx, z: 0.45, radius: 1.55, rot: 0, group: disc });
      });

      const ped = new THREE.Group();
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.95, 10), createStylizedMat(0x0f172a));
      col.position.y = 0.47;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial({ color: 0x22d3ee }));
      orb.position.y = 1.15;
      ped.add(col, orb);
      ped.position.set(12.0, 0, -1.45);
      entitiesGroup.add(ped);
      sp.actors.push({ kind: 'holoPedestal', x: 12.0, z: -1.45, group: ped, orb });
    } else if (sceneName === 'grandElevator') {
      const pMesh = buildDonkeyPinataMesh();
      pMesh.position.set(9.0, 5.2, 0.0);
      pMesh.visible = false;
      entitiesGroup.add(pMesh);
      sp.actors.push({ kind: 'pinata', x: 9.0, y: 5.2, z: 0.0, active: false, phase: 0, group: pMesh });
    } else if (sceneName === 'officeEntrance') {
      const wPed = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.85, 8), createStylizedMat(0xfacc15));
      wPed.position.set(18.0, 0.42, -1.45);
      entitiesGroup.add(wPed);
      sp.actors.push({ kind: 'wheelSwitch', x: 18.0, z: -1.45, group: wPed });
    } else if (sceneName === 'office') {
      const yMesh = makeBallMesh(0.56, '#4ade80', '#16a34a', 10);
      yMesh.position.set(9.0, 0.56, 0.65);
      entitiesGroup.add(yMesh);
      sp.actors.push({
        kind: 'yogaBall', x: 9.0, y: 0.56, z: 0.65, vx: 1.5, vy: 2.8, radius: 0.56,
        minX: -1.2, maxX: 54.5, group: yMesh, hitSet: new Set(), dmg: 25, popup: 'CORE BLAST!'
      });
      [11.5, 34.0].forEach((ax) => {
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.44, 0.24),
          createStylizedMat(0xef4444, { shadowTint: 0x7f1d1d })
        );
        box.position.set(ax, 1.35, -1.55);
        addComicEdges(box, 20);
        entitiesGroup.add(box);
        sp.actors.push({ kind: 'fireAlarm', x: ax, z: -1.55, group: box });
      });
    } else if (sceneName === 'bossRoom') {
      const can = buildMoneyCannonMesh();
      can.position.set(4.2, 0, -1.35);
      entitiesGroup.add(can);
      sp.actors.push({ kind: 'moneyCannon', x: 4.2, z: -1.35, group: can, shakeTimer: 0 });

      const gl = makeBallMesh(0.62, '#2563eb', '#22c55e', 10);
      gl.position.set(10.0, 0.62, 0.85);
      entitiesGroup.add(gl);
      sp.actors.push({
        kind: 'globeBall', x: 10.0, y: 0.62, z: 0.85, vx: 0, vy: 0, radius: 0.62,
        minX: -1.0, maxX: 24.5, group: gl, hitSet: new Set(), dmg: 32, popup: 'WORLD SMASH!'
      });
    }
  }

  function stepBouncyBall(a, dt) {
    a.vy -= 18.0 * dt;
    a.x += a.vx * dt;
    a.y += a.vy * dt;
    if (a.y <= a.radius) {
      a.y = a.radius;
      a.vy = Math.abs(a.vy) > 1.2 ? Math.abs(a.vy) * 0.84 : (Math.abs(a.vx) > 3.0 ? 5.2 : 0);
      a.vx *= Math.pow(0.75, dt);
    }
    if (a.x < a.minX || a.x > a.maxX) {
      a.vx = -a.vx * 0.82;
      a.x = Math.max(a.minX, Math.min(a.maxX, a.x));
      a.hitSet.clear();
    }
    a.group.position.set(a.x, a.y, a.z);
    a.group.rotation.z -= a.vx * dt * 1.4;
    if (Math.abs(a.vx) > 2.8) {
      for (const e of S.enemies) {
        if (e.state === 'dead' || e.state === 'entering' || a.hitSet.has(e)) continue;
        if (Math.abs(e.x - a.x) < 1.15 && Math.abs(e.z - a.z) < 1.05 && a.y < 2.2) {
          a.hitSet.add(e);
          e.takeDamage(a.dmg || 25, Math.sign(a.vx) || 1, true, S.player, 1.55);
          a.vx = -a.vx * 0.72;
          a.vy = Math.max(a.vy, 6.2);
          spawnHitSpark(e.x, 1.1, e.z, 1.2);
          spawnComicPopup(a.popup || 'BOING!!', e.x, 2.5, e.z, 'smash');
          sfx.boing();
        }
      }
    } else {
      a.hitSet.clear();
    }
  }

  function launchSpectacleBall(a, facing, speed, vy, label) {
    a.vx = facing * speed;
    a.vy = vy;
    a.hitSet.clear();
    sfx.boing();
    spawnHitSpark(a.x, a.y, a.z, 1.15);
    spawnComicPopup(label, a.x, a.y + 1.3, a.z, 'smash');
    S.score += 180;
  }

  function checkSpectaclePlayerHits(reachX, isSpecial, registerComboHit) {
    const sp = S.spectacles;
    if (!sp || !S.player || !sp.actors) return;
    const px = S.player.x;
    const pz = S.player.z;
    const face = S.player.facing || 1;

    for (const a of sp.actors) {
      const dx = a.x - px;
      const hitHoriz = (isSpecial || dx * face > -0.75) && Math.abs(dx) < reachX + 1.1;
      const hitDepth = Math.abs(a.z - pz) < 1.35;
      if (!hitHoriz || !hitDepth) continue;

      if (a.kind === 'roomba') {
        a.launched = true;
        a.launchTimer = 2.6;
        a.vx = face * 15.5;
        a.hitSet.clear();
        registerComboHit();
        sfx.hitHeavy();
        spawnHitSpark(a.x, 0.45, a.z, 1.1);
        spawnComicPopup('STABBY!!', a.x, 2.0, a.z, 'smash');
        S.score += 200;
      } else if (a.kind === 'tubeMan' && a.flailTimer <= 0.2) {
        a.flailTimer = 3.5;
        registerComboHit();
        sfx.partyHorn();
        spawnHitSpark(a.x, 1.2, a.z, 1.2);
        spawnComicPopup('HYPER FLAIL!', a.x, 2.6, a.z, 'smash');
        S.score += 220;
      } else if (a.kind === 'rocketCart') {
        a.vx = face * 16.0;
        a.dir = face;
        a.group.rotation.y = face > 0 ? 0 : Math.PI;
        a.hitSet.clear();
        registerComboHit();
        sfx.whoosh();
        spawnHitSpark(a.x, 0.7, a.z, 1.2);
        spawnComicPopup('AISLE 9!!', a.x, 2.3, a.z, 'smash');
        S.score += 250;
      } else if (a.kind === 'beachBall') {
        launchSpectacleBall(a, face, 16.5, 7.2, 'SPIKE!!');
        registerComboHit();
      } else if (a.kind === 'yogaBall') {
        launchSpectacleBall(a, face, 15.5, 7.8, 'CORE BLAST!');
        registerComboHit();
      } else if (a.kind === 'globeBall') {
        launchSpectacleBall(a, face, 16.8, 7.4, 'WORLD SMASH!');
        registerComboHit();
      } else if (a.kind === 'donutBoulder') {
        a.vx = face * 16.5;
        a.hitSet.clear();
        registerComboHit();
        sfx.boing();
        spawnHitSpark(a.x, 1.0, a.z, 1.3);
        spawnComicPopup('GLAZED!!', a.x, 2.5, a.z, 'smash');
        S.score += 260;
      } else if (a.kind === 'holoPedestal' && sp.holoCooldown <= 0) {
        sp.holoCooldown = 5.0;
        registerComboHit();
        sfx.laserZap();
        spawnElectricZap(a.x, 1.1, a.z);
        spawnComicPopup('HOLO-GLITCH!', a.x, 2.7, a.z, 'smash');
        for (const e of S.enemies) {
          if (e.state !== 'dead' && Math.abs(e.x - a.x) < 5.5) {
            e.takeDamage(24, e.x >= a.x ? 1 : -1, true, S.player, 1.45);
          }
        }
        S.score += 280;
      } else if (a.kind === 'pinata' && a.active) {
        a.active = false;
        a.group.visible = false;
        sp.pinataRespawnTimer = 8.5;
        registerComboHit();
        sfx.partyHorn();
        sfx.cashRegister();
        spawnExplosion(a.x, a.y, a.z);
        spawnMoneyRain(a.x, 1.8, a.z, 22);
        spawnPickup('food', a.x, a.z, { y: 1.6, vx: 0, vy: 4.5, vz: 0 }, true);
        spawnComicPopup('JACKPOT!!', a.x, 2.8, a.z, 'smash');
        for (const e of S.enemies) {
          if (e.state !== 'dead' && Math.abs(e.x - a.x) < 5.2) {
            e.takeDamage(30, e.x >= a.x ? 1 : -1, true, S.player, 1.65);
          }
        }
        S.score += 400;
      } else if (a.kind === 'wheelSwitch' && sp.wheelCooldown <= 0) {
        sp.wheelCooldown = 5.0;
        registerComboHit();
        sfx.partyHorn();
        const roll = Math.floor(Math.random() * 3);
        if (roll === 0) {
          spawnComicPopup('BONUS PIZZA!', a.x, 2.7, a.z, 'heal');
          spawnPickup('food', a.x - 0.8, 0.4, { y: 2.2, vx: -1.5, vy: 4.0, vz: 1.5 }, true);
          spawnMoneyRain(a.x, 1.6, a.z, 14);
        } else if (roll === 1) {
          spawnComicPopup('HR ROULETTE!', a.x, 2.7, a.z, 'smash');
          spawnFlyingPapers(a.x, 1.2, a.z, 18);
          for (const e of S.enemies) {
            if (e.state !== 'dead' && Math.abs(e.x - a.x) < 6.0) {
              e.takeDamage(24, e.x >= a.x ? 1 : -1, true, S.player, 1.4);
            }
          }
        } else {
          spawnComicPopup('BONUS CHAOS!', a.x, 2.7, a.z, 'smash');
          spawnElectricZap(a.x, 1.2, a.z);
          for (const e of S.enemies) {
            if (e.state !== 'dead') e.takeDamage(22, 1, true, S.player, 1.45);
          }
        }
        S.score += 300;
      } else if (a.kind === 'fireAlarm' && sp.alarmCooldown <= 0) {
        sp.alarmCooldown = 6.0;
        sp.sprinklerTimer = 2.6;
        registerComboHit();
        sfx.alarmRing();
        sfx.geyser();
        spawnComicPopup('CODE RED!!', a.x, 2.8, a.z, 'smash');
        spawnWaterSplash(a.x, 2.8, 0.2);
        for (const e of S.enemies) {
          if (e.state !== 'dead' && e.state !== 'entering' && Math.abs(e.x - a.x) < 7.5) {
            e.takeDamage(22, e.x >= a.x ? 1 : -1, true, S.player, 1.35);
            spawnComicPopup('SOAKED!!', e.x, 2.3, e.z, '');
          }
        }
        S.score += 280;
      } else if (a.kind === 'moneyCannon' && sp.cannonCooldown <= 0) {
        sp.cannonCooldown = 3.2;
        a.shakeTimer = 0.35;
        registerComboHit();
        sfx.cashRegister();
        spawnMoneyRain(a.x + 1.2, 1.4, a.z, 20);
        spawnComicPopup('MAKE IT RAIN!', a.x, 2.6, a.z, 'smash');
        for (let ci = 0; ci < 5; ci++) {
          const coin = buildGoldCoinMesh();
          const sx = a.x + 0.8;
          const sz = a.z + 0.4;
          coin.position.set(sx, 1.1, sz);
          entitiesGroup.add(coin);
          projectiles.push({
            kind: 'goldCoin', x: sx, y: 1.1, z: sz,
            vx: 15.5 + ci * 1.4, vy: 2.2, vz: (ci - 2) * 1.8, gravity: 7.5,
            dir: 1, mesh: coin, life: 1.4, fromEnemy: false, dmg: 34, popup: 'PAID!!'
          });
        }
        S.score += 350;
      }
    }

    // Reception Aquarium Easter Egg at x = 10.5, z = -1.45
    if (sp.scene === 'officeEntrance' && sp.aquariumCooldown <= 0 &&
        Math.abs(px - 10.5) < reachX + 1.4 && pz <= -0.8) {
      sp.aquariumCooldown = 5.5;
      registerComboHit();
      sfx.geyser();
      spawnWaterSplash(10.5, 1.2, -1.8);
      spawnComicPopup('SHARKNADO!!', 10.5, 2.7, -1.8, 'smash');
      const sk = buildSharkMesh();
      sk.position.set(10.5, 1.25, -1.4);
      entitiesGroup.add(sk);
      projectiles.push({
        kind: 'shark', x: 10.5, y: 1.25, z: -1.4,
        vx: face * 14.0, vy: 2.6, vz: 2.8, gravity: 9.0,
        dir: face, mesh: sk, life: 1.5, fromEnemy: false, dmg: 26, popup: 'CHOMP!!'
      });
      S.score += 300;
    }
  }

  function updateAmbientVisuals(dt, now) {
    const sc = S.currentScene;
    if (sc === 'apartment') {
      vis.aptFans.forEach((f) => {
        f.rotor.rotation.y += dt * f.speed;
        f.group.rotation.z = Math.sin(now * 0.005 + f.phase) * 0.09;
      });
    } else if (sc === 'elevator' && vis.elevDiscoBall) {
      const turbo = (S.spectacles && S.spectacles.discoActiveTimer > 0) ? 4.5 : 1.0;
      vis.elevDiscoBall.rotation.y += dt * 1.8 * turbo;
      vis.elevDiscoSpots.forEach((sp) => {
        sp.mesh.position.x = sp.baseX + Math.sin(now * 0.003 * turbo + sp.phase) * 1.1;
        sp.mesh.position.z = Math.cos(now * 0.004 * turbo + sp.phase) * 0.9;
        sp.mesh.material.opacity = turbo > 1.5 ? 0.42 : 0.20;
      });
    } else if (sc === 'lobby' && vis.lobbyBlimp) {
      vis.lobbyBlimp.position.x = 24.0 + Math.sin(now * 0.0005) * 16.0;
      vis.lobbyBlimp.position.y = 3.85 + Math.cos(now * 0.002) * 0.16;
    } else if (sc === 'street' && vis.streetBlimp) {
      vis.streetBlimp.position.x = 28.0 + Math.sin(now * 0.00045) * 22.0;
      vis.streetBlimp.position.y = 5.2 + Math.cos(now * 0.0018) * 0.25;
      if (vis.streetBlimpProp) vis.streetBlimpProp.rotation.x += dt * 18.0;
      if (vis.streetMascot) vis.streetMascot.position.y = Math.abs(Math.sin(now * 0.005)) * 0.22;
    } else if (sc === 'train' && vis.trainParadeGroup) {
      if (vis.trainDuck) {
        vis.trainDuck.position.x = ((vis.trainDuck.position.x - dt * 14.0 + 140) % 120) - 5;
        vis.trainDuck.position.y = 0.95 + Math.abs(Math.sin(now * 0.006)) * 0.35;
      }
      if (vis.trainHero) {
        vis.trainHero.position.x = ((vis.trainHero.position.x - dt * 22.0 + 140) % 120) - 5;
        vis.trainHero.position.y = 2.35 + Math.sin(now * 0.008) * 0.3;
      }
    } else if (sc === 'cityPlaza') {
      if (vis.plazaGorilla) {
        vis.plazaGorilla.position.y = 4.35 + Math.abs(Math.sin(now * 0.006)) * 0.42;
        vis.plazaGorilla.rotation.z = Math.sin(now * 0.004) * 0.08;
        vis.plazaGorillaArms.forEach((arm, idx) => {
          arm.rotation.z = (idx === 0 ? 1 : -1) * (0.4 + Math.sin(now * 0.009 + idx * 1.5) * 0.75);
        });
      }
      vis.plazaFountainRings.forEach((r) => {
        const s = 0.8 + ((now * 0.0012) % 1) * 0.9;
        r.scale.set(s, s, 1);
      });
      if (vis.plazaChopperLight) {
        vis.plazaChopperLight.rotation.z = Math.sin(now * 0.0022) * 0.45;
      }
    } else if (sc === 'towerHall') {
      if (vis.towerHoloGroup) {
        vis.towerHoloGroup.rotation.y += dt * 1.25;
        vis.towerHoloGroup.position.y = 3.75 + Math.sin(now * 0.003) * 0.22;
      }
      vis.towerHoloBalloons.forEach((b) => {
        b.mesh.position.y = b.baseY + Math.sin(now * 0.003 + b.phase) * 0.25;
      });
    } else if (sc === 'grandElevator') {
      const spdMult = (S.grandElevPhase === 'arrived' || S.grandElevPhase === 'closing') ? 0.1 : 1.0;
      vis.grandElevPassers.forEach((p) => {
        p.mesh.position.y -= dt * p.speed * spdMult;
        if (p.mesh.position.y < -3.5) p.mesh.position.y = p.baseY;
      });
      vis.grandElevEqBars.forEach((eq) => {
        eq.mesh.scale.y = 0.55 + Math.abs(Math.sin(now * 0.01 + eq.phase)) * 0.95;
      });
    } else if (sc === 'officeEntrance') {
      if (vis.entranceShark) {
        vis.entranceShark.position.x = 10.5 + Math.sin(now * 0.0024) * 1.35;
        vis.entranceShark.rotation.y = Math.cos(now * 0.0024) >= 0 ? 0 : Math.PI;
      }
      if (vis.entranceWheelDisc) {
        const spinSpd = (S.spectacles && S.spectacles.wheelCooldown > 2.5) ? 14.0 : 1.4;
        vis.entranceWheelDisc.rotation.z += dt * spinSpd;
      }
      if (vis.entranceSynergySign) {
        const pulse = 0.96 + Math.sin(now * 0.006) * 0.05;
        vis.entranceSynergySign.scale.set(pulse, pulse, 1);
      }
    } else if (sc === 'office') {
      vis.officeCams.forEach((c) => {
        const px = S.player ? S.player.x : c.x;
        c.group.rotation.y = Math.max(-0.9, Math.min(0.9, (px - c.x) * 0.18));
        c.rec.visible = Math.floor(now * 0.005 + c.phase) % 2 === 0;
      });
      vis.officeStreamers.forEach((s) => {
        s.rotation.z = Math.sin(now * 0.003) * 0.05;
      });
    } else if (sc === 'bossRoom') {
      vis.bossSpotlights.forEach((sp) => {
        sp.mesh.rotation.z = Math.sin(now * 0.002 + sp.phase) * 0.42;
      });
      vis.bossHoloCoins.forEach((hc) => {
        hc.angle += dt * 1.8;
        hc.mesh.position.x = 12.5 + Math.cos(hc.angle) * 2.2;
        hc.mesh.position.z = -1.2 + Math.sin(hc.angle) * 0.9;
        hc.mesh.rotation.y += dt * 4.0;
      });
    }
  }

  function updateStageSpectacles(dt, now) {
    updateAmbientVisuals(dt, now);
    const sp = S.spectacles;
    if (!sp || !sp.actors) return;

    if (sp.cooldown > 0) sp.cooldown -= dt;
    if (sp.holoCooldown > 0) sp.holoCooldown -= dt;
    if (sp.wheelCooldown > 0) sp.wheelCooldown -= dt;
    if (sp.aquariumCooldown > 0) sp.aquariumCooldown -= dt;
    if (sp.alarmCooldown > 0) sp.alarmCooldown -= dt;
    if (sp.cannonCooldown > 0) sp.cannonCooldown -= dt;
    if (sp.discoActiveTimer > 0) sp.discoActiveTimer -= dt;

    // 1. APARTMENT CORRIDOR: Roomba + Bubble Poppers
    if (sp.scene === 'apartment' && S.corridorEntered) {
      if (S.corridorWaveActive) {
        sp.eventTimer -= dt;
        if (sp.eventTimer <= 0) {
          sp.eventTimer = 5.8;
          const bx = S.camX + (Math.random() - 0.5) * 6.0;
          const bz = (Math.random() - 0.5) * 1.8;
          const bub = new THREE.Mesh(
            new THREE.SphereGeometry(0.42, 14, 10),
            new THREE.MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.62 })
          );
          bub.position.set(bx, 0.75, bz);
          entitiesGroup.add(bub);
          sp.actors.push({ kind: 'bubble', x: bx, y: 0.75, z: bz, life: 4.5, group: bub });
          spawnComicPopup('BUBBLE UP!', bx, 2.0, bz, '');
        }
      }
    }

    // 2. ELEVATOR: Disco Overdrive & 1000-LB Falling Anvil
    if (sp.scene === 'elevator' && S.elevPhase === 'fighting') {
      if (sp.anvilTarget) {
        const at = sp.anvilTarget;
        at.timer -= dt;
        const s = 0.85 + Math.sin(now * 0.03) * 0.15;
        at.ring.scale.set(s, s, 1);
        if (at.timer <= 0) {
          entitiesGroup.remove(at.ring);
          const anvil = buildAnvilMesh();
          anvil.position.set(at.x, 5.0, at.z);
          entitiesGroup.add(anvil);
          projectiles.push({
            kind: 'anvil', lob: true, dmg: 28, popup: 'CLANG!!',
            x: at.x, y: 5.0, z: at.z, vx: 0, vy: -8.0, vz: 0, gravity: 18.0,
            dir: 1, mesh: anvil, life: 1.1, fromEnemy: false
          });
          sfx.doorBreak();
          spawnPickup('food', at.x, at.z, { y: 1.2, vx: 0, vy: 3.5, vz: 0 }, true);
          sp.anvilTarget = null;
        }
      } else {
        sp.eventTimer -= dt;
        if (sp.eventTimer <= 0) {
          sp.eventTimer = 6.5;
          if (Math.random() < 0.5) {
            sp.discoActiveTimer = 2.6;
            sfx.partyHorn();
            spawnComicPopup('DISCO FEVER!', 9.0, 2.9, 0.2, 'smash');
            for (const e of S.enemies) {
              if (e.state !== 'dead' && e.state !== 'entering') {
                e.takeDamage(12, Math.random() < 0.5 ? -1 : 1, false, S.player, 1.3);
                spawnComicPopup('GROOVY?!', e.x, 2.3, e.z, '');
              }
            }
          } else {
            const tx = 6.0 + Math.random() * 6.0;
            const tz = (Math.random() - 0.5) * 1.8;
            const ring = buildTargetRingMesh(1.15, 0xef4444);
            ring.position.set(tx, 0.03, tz);
            entitiesGroup.add(ring);
            sp.anvilTarget = { x: tx, z: tz, timer: 1.1, ring };
            spawnComicPopup('LOOK UP!!', tx, 2.4, tz, '');
          }
        }
      }
    }

    // 4. STREET: Blimp Parachuting Hotdog Bomb
    if (sp.scene === 'street' && S.streetWaveActive) {
      if (sp.blimpDropTarget) {
        const bd = sp.blimpDropTarget;
        bd.timer -= dt;
        if (bd.timer <= 0) {
          entitiesGroup.remove(bd.ring);
          spawnExplosion(bd.x, 0.6, bd.z);
          spawnPickup('hotdog', bd.x, bd.z, { y: 1.4, vx: 0, vy: 3.2, vz: 0 }, true);
          spawnComicPopup('SAUCED!!', bd.x, 2.4, bd.z, 'smash');
          for (const e of S.enemies) {
            if (e.state !== 'dead' && Math.hypot(e.x - bd.x, e.z - bd.z) < 2.6) {
              e.takeDamage(24, e.x >= bd.x ? 1 : -1, true, S.player, 1.5);
            }
          }
          sp.blimpDropTarget = null;
        }
      } else {
        sp.eventTimer -= dt;
        if (sp.eventTimer <= 0) {
          sp.eventTimer = 7.4;
          const bx = Math.max(2.0, Math.min(64.0, S.camX + (Math.random() - 0.5) * 5.0));
          const bz = (Math.random() - 0.5) * 1.6;
          const ring = buildTargetRingMesh(1.25, 0xfacc15);
          ring.position.set(bx, 0.03, bz);
          entitiesGroup.add(ring);
          sp.blimpDropTarget = { x: bx, z: bz, timer: 1.15, ring };
          spawnComicPopup('AIR DROP!!', bx, 2.7, bz, 'heal');
          sfx.partyHorn();
        }
      }
    }

    // 5. TRAIN: Dramatic Super Curve Tilt
    if (sp.scene === 'train' && S.trainWaveActive) {
      if (sp.curveTimer > 0) {
        sp.curveTimer -= dt;
        if (trainCabGroup) trainCabGroup.rotation.z = Math.sin(now * 0.01) * 0.065;
        if (sp.curveTimer <= 0 && trainCabGroup) trainCabGroup.rotation.z = 0;
      } else {
        sp.eventTimer -= dt;
        if (sp.eventTimer <= 0) {
          sp.eventTimer = 8.0;
          sp.curveTimer = 2.0;
          sfx.whoosh();
          spawnComicPopup('CURVE!!', S.camX, 2.7, 0.2, 'smash');
          for (const a of sp.actors) {
            if (a.kind === 'beachBall') a.vx += (Math.random() < 0.5 ? -8.5 : 8.5);
          }
        }
      }
    }

    // 6. CITY PLAZA: Pigeon Tornado Vortex
    if (sp.scene === 'cityPlaza' && S.cityWaveActive) {
      if (sp.tornado) {
        const tn = sp.tornado;
        tn.x += tn.vx * dt;
        tn.life -= dt;
        tn.group.position.set(tn.x, 0, tn.z);
        tn.group.rotation.y += dt * 10.0;
        for (const e of S.enemies) {
          if (e.state !== 'dead' && e.state !== 'entering' && !tn.hitSet.has(e) &&
              Math.abs(e.x - tn.x) < 1.5 && Math.abs(e.z - tn.z) < 1.3) {
            tn.hitSet.add(e);
            e.y = Math.max(e.y, 0.2);
            e.vy = 10.5;
            e.takeDamage(24, Math.sign(tn.vx) || 1, true, S.player, 1.4);
            spawnComicPopup('BIRD-NADO!!', e.x, 2.6, e.z, 'smash');
          }
        }
        if (tn.life <= 0) { entitiesGroup.remove(tn.group); sp.tornado = null; }
      } else {
        sp.eventTimer -= dt;
        if (sp.eventTimer <= 0) {
          sp.eventTimer = 7.5;
          const tg = new THREE.Group();
          for (let i = 0; i < 6; i++) {
            const pg = buildPigeonMesh();
            const ang = (i / 6) * Math.PI * 2;
            pg.position.set(Math.cos(ang) * 0.9, 0.6 + (i % 3) * 0.55, Math.sin(ang) * 0.9);
            tg.add(pg);
          }
          const dir = Math.random() < 0.5 ? -1 : 1;
          const sx = Math.max(2.0, Math.min(64.0, S.camX - dir * 8.0));
          tg.position.set(sx, 0, 0.3);
          entitiesGroup.add(tg);
          sp.tornado = { x: sx, z: 0.3, vx: dir * 8.5, life: 2.3, group: tg, hitSet: new Set() };
          spawnComicPopup('BIRD-NADO!!', S.camX, 2.9, 0.3, 'smash');
          sfx.whoosh();
        }
      }
    }

    // 8. GRAND ELEVATOR: Drop-Down Corporate Piñata
    if (sp.scene === 'grandElevator' && S.grandElevPhase === 'fighting') {
      const pin = sp.actors.find((a) => a.kind === 'pinata');
      if (pin) {
        if (!pin.active) {
          sp.pinataRespawnTimer -= dt;
          if (sp.pinataRespawnTimer <= 0) {
            pin.active = true;
            pin.y = 1.65;
            pin.group.visible = true;
            spawnComicPopup('PARTY TIME!', pin.x, 2.9, pin.z, 'heal');
            sfx.partyHorn();
          }
        } else {
          pin.phase += dt * 3.5;
          pin.x = 9.0 + Math.sin(pin.phase) * 1.4;
          pin.group.position.set(pin.x, pin.y + Math.cos(pin.phase * 2) * 0.12, pin.z);
          pin.group.rotation.y += dt * 2.0;
        }
      }
    }

    // 10. OFFICE: Active Sprinkler Mist Timer
    if (sp.scene === 'office' && sp.sprinklerTimer > 0) {
      sp.sprinklerTimer -= dt;
      if (Math.random() < 0.3) spawnWaterSplash(S.camX + (Math.random() - 0.5) * 6, 3.2, 0.2);
    }

    // Actor Updates
    for (let i = sp.actors.length - 1; i >= 0; i--) {
      const a = sp.actors[i];

      if (a.kind === 'roomba') {
        a.x += a.vx * dt;
        if (a.launched) {
          a.launchTimer -= dt;
          if (a.launchTimer <= 0) {
            a.launched = false;
            a.vx = (Math.sign(a.vx) || 1) * 2.8;
            a.hitSet.clear();
          }
        }
        if (a.x < a.minX || a.x > a.maxX) {
          a.vx = -a.vx;
          a.x = Math.max(a.minX, Math.min(a.maxX, a.x));
          a.hitSet.clear();
        }
        a.group.rotation.y = a.vx >= 0 ? 0 : Math.PI;
        a.group.position.set(a.x, 0, a.z);
        for (const e of S.enemies) {
          if (e.state === 'dead' || e.state === 'entering' || a.hitSet.has(e)) continue;
          if (Math.abs(e.x - a.x) < 0.9 && Math.abs(e.z - a.z) < 0.75 && e.y < 0.6) {
            a.hitSet.add(e);
            e.takeDamage(a.launched ? 22 : 10, Math.sign(a.vx) || 1, true, S.player, a.launched ? 1.45 : 1.0);
            spawnComicPopup(a.launched ? 'STABBY!!' : 'OOPS!', e.x, 2.2, e.z, 'smash');
            sfx.hitLight();
          }
        }
      } else if (a.kind === 'bubble') {
        a.life -= dt;
        a.group.position.y = a.y + Math.sin(now * 0.006 + a.x) * 0.18;
        let popped = false;
        for (const e of S.enemies) {
          if (e.state !== 'dead' && Math.hypot(e.x - a.x, e.z - a.z) < 1.1) {
            e.y = 0.25; e.vy = 9.5;
            e.takeDamage(14, e.facing, true, S.player, 1.25);
            spawnComicPopup('POPPED!!', a.x, 2.3, a.z, 'smash');
            sfx.boing();
            popped = true;
            break;
          }
        }
        if (popped || a.life <= 0) {
          entitiesGroup.remove(a.group);
          sp.actors.splice(i, 1);
        }
      } else if (a.kind === 'tubeMan') {
        const mult = a.flailTimer > 0 ? 3.4 : 1.0;
        if (a.flailTimer > 0) a.flailTimer -= dt;
        const t = now * 0.006 * mult + a.x;
        a.seg1.rotation.z = Math.sin(t) * (a.flailTimer > 0 ? 0.45 : 0.22);
        a.seg2.rotation.z = Math.cos(t * 1.3) * (a.flailTimer > 0 ? 0.55 : 0.28);
        a.seg3.rotation.z = Math.sin(t * 1.7) * 0.35;
        a.armL.rotation.z = Math.sin(t * 2.1) * 0.8;
        a.armR.rotation.z = Math.cos(t * 2.3) * 0.8;
        if (a.hitCooldown > 0) a.hitCooldown -= dt;
        if (a.flailTimer > 0 && a.hitCooldown <= 0) {
          for (const e of S.enemies) {
            if (e.state !== 'dead' && e.state !== 'entering' && Math.hypot(e.x - a.x, e.z - a.z) < 2.8) {
              a.hitCooldown = 0.55;
              e.takeDamage(26, e.x >= a.x ? 1 : -1, true, S.player, 1.55);
              spawnHitSpark(e.x, 1.1, e.z, 1.2);
              spawnComicPopup('SLAPPED!!', e.x, 2.5, e.z, 'smash');
              sfx.hitHeavy();
              break;
            }
          }
        }
      } else if (a.kind === 'rocketCart') {
        const fl = a.group.getObjectByName('flame');
        if (fl) fl.visible = Math.abs(a.vx) > 2.0;
        if (Math.abs(a.vx) > 0.35) {
          a.x += a.vx * dt;
          a.vx *= Math.pow(0.35, dt);
          if (a.x < a.minX || a.x > a.maxX) {
            a.vx = -a.vx * 0.7;
            a.x = Math.max(a.minX, Math.min(a.maxX, a.x));
            a.hitSet.clear();
          }
          a.group.position.set(a.x, 0, a.z);
          for (const e of S.enemies) {
            if (e.state === 'dead' || e.state === 'entering' || a.hitSet.has(e)) continue;
            if (Math.abs(e.x - a.x) < 1.1 && Math.abs(e.z - a.z) < 0.9) {
              a.hitSet.add(e);
              e.takeDamage(28, Math.sign(a.vx) || 1, true, S.player, 1.65);
              spawnHitSpark(e.x, 1.0, e.z, 1.3);
              spawnComicPopup('CARTED!!', e.x, 2.5, e.z, 'smash');
              sfx.hitHeavy();
            }
          }
        } else {
          a.vx = 0;
          a.hitSet.clear();
        }
      } else if (a.kind === 'beachBall' || a.kind === 'yogaBall' || a.kind === 'globeBall') {
        stepBouncyBall(a, dt);
      } else if (a.kind === 'donutBoulder') {
        a.x += a.vx * dt;
        if (a.x < a.minX || a.x > a.maxX) {
          a.vx = -a.vx;
          a.x = Math.max(a.minX, Math.min(a.maxX, a.x));
          a.hitSet.clear();
        }
        a.group.position.set(a.x, a.y, a.z);
        a.group.rotation.z -= a.vx * dt * 1.1;
        for (const e of S.enemies) {
          if (e.state === 'dead' || e.state === 'entering' || a.hitSet.has(e)) continue;
          if (Math.abs(e.x - a.x) < 1.3 && Math.abs(e.z - a.z) < 1.05) {
            a.hitSet.add(e);
            e.takeDamage(Math.abs(a.vx) > 8 ? 30 : 14, Math.sign(a.vx) || -1, true, S.player, 1.5);
            spawnHitSpark(e.x, 1.0, e.z, 1.2);
            spawnComicPopup('GLAZED!!', e.x, 2.5, e.z, 'smash');
            sfx.hitHeavy();
          }
        }
      } else if (a.kind === 'turntable') {
        a.rot += dt * 3.8;
        a.group.rotation.z = a.rot;
        for (const e of S.enemies) {
          if (e.state !== 'dead' && e.state !== 'entering' && e.invulnTimer <= 0 &&
              Math.hypot(e.x - a.x, e.z - a.z) < a.radius) {
            e.vx += Math.cos(a.rot) * 6.5 * dt;
            e.vz += Math.sin(a.rot) * 5.0 * dt;
            if (Math.random() < 0.03) {
              e.takeDamage(10, Math.random() < 0.5 ? -1 : 1, false, S.player, 1.1);
              spawnComicPopup('SPIN CYCLE!', e.x, 2.3, e.z, '');
            }
          }
        }
      } else if (a.kind === 'holoPedestal' && a.orb) {
        a.orb.position.y = 1.15 + Math.sin(now * 0.005) * 0.14;
      } else if (a.kind === 'moneyCannon') {
        if (a.shakeTimer > 0) {
          a.shakeTimer -= dt;
          a.group.position.x = a.x + Math.sin(now * 0.08) * 0.09;
        } else {
          a.group.position.x = a.x;
        }
      }
    }
  }

  Object.assign(DB, {
    initStageSpectacles,
    clearStageSpectacles,
    spawnStageSpectacles,
    updateStageSpectacles,
    checkSpectaclePlayerHits,
    _spectacleVis: vis,
  });
})(window.DailyBrawl);
