// ===========================================================================
// WAVE PROGRESSION, APARTMENT INTRO, COMBAT RESOLUTION & HUD
// ===========================================================================
(function (DB) {
  'use strict';
  const S = DB.state;
  const {
    ALARM_DURATION, WAKEUP_DURATION, keys, analogStick,
    sfx, skyBgColor, officeEnvGroup, apartmentEnvGroup, lobbyEnvGroup, streetEnvGroup, entitiesGroup, comicTextGroup,
    props, pickups, projectiles, vfxList,
    makeEnvBox, makeComicTextTex, clearComicTexts,
    spawnProp, spawnPickup, spawnHitSpark, spawnDustRing, spawnFlyingPapers, spawnExplosion, spawnComicPopup,
    buildPoliceCarMesh,
    drawPortrait, drawMiniLifeIcon, tryLockNativeLandscape,
    Fighter, alarmClockBasePos, alarmClockGroup, alarmBellHammer,
    punchingBagPivot, punchingBagState, exitDoor, divFrontWallData, elevatorDoorL, elevatorDoorR,
    corridorDoors, corridorWindows, officeDoors, officeWindows,
    lobbyElevDoorL, lobbyElevDoorR, lobbyWindows, lobbyDoors,
    stationDoorL, stationDoorR, streetVendors,
  } = DB;

const CORRIDOR_WAVES = [
  {
    triggerX: 21.4, lockX: 27.5, title: 'ROUND 1: APARTMENT CORRIDOR',
    enemies: [
      { type: 'granny', x: 29.8, z: -0.35, mode: 'door', doorIdx: 0 },
      { type: 'pajama', x: 24.4, z: 0.45, mode: 'window', winIdx: 0 },
      { type: 'brute',  x: 31.8, z: -0.05, mode: 'offscreen', startX: 36.2 }
    ]
  },
  {
    triggerX: 36.0, lockX: 43.0, title: 'ROUND 1: APARTMENT CORRIDOR',
    enemies: [
      { type: 'pajama', x: 40.9, z: -0.55, mode: 'door', doorIdx: 2 },
      { type: 'brute',  x: 42.9, z: 0.55, mode: 'door', doorIdx: 3 },
      { type: 'granny', x: 35.0, z: 0.25, mode: 'offscreen', startX: 33.4 },
      { type: 'pajama', x: 45.8, z: 0.05, mode: 'window', winIdx: 2 }
    ]
  },
  {
    triggerX: 50.0, lockX: 58.8, title: 'ROUND 1: APARTMENT CORRIDOR',
    enemies: [
      { type: 'brute',  x: 56.4, z: 0.0, mode: 'window', winIdx: 3 },
      { type: 'granny', x: 62.0, z: -0.55, mode: 'door', doorIdx: 6 },
      { type: 'fatty',  x: 51.0, z: 0.85, mode: 'offscreen', startX: 49.0 },
      { type: 'pajama', x: 59.5, z: 0.45, mode: 'ceiling' }
    ]
  }
];

const LOBBY_WAVES = [
  {
    triggerX: 1.5, lockX: 8.5, title: 'ROUND 1: GROUND FLOOR LOBBY',
    enemies: [
      { type: 'guard',   x: 9.5,  z: 0.15,  mode: 'offscreen', startX: 15.2 },
      { type: 'janitor', x: 11.4, z: -0.45, mode: 'offscreen', startX: 16.5 },
      { type: 'guard',   x: 16.5, z: 0.55,  mode: 'window', winIdx: 0 }
    ]
  },
  {
    triggerX: 18.5, lockX: 26.0, title: 'ROUND 1: GROUND FLOOR LOBBY',
    enemies: [
      { type: 'delivery', x: 25.0, z: 0.10, mode: 'ebike', startX: 35.0 },
      { type: 'guard',    x: 27.5, z: -0.6, mode: 'window', winIdx: 5 },
      { type: 'janitor',  x: 22.0, z: 0.75, mode: 'offscreen', startX: 17.0 },
      { type: 'guard',    x: 29.0, z: 0.25, mode: 'ceiling' }
    ]
  },
  {
    triggerX: 37.0, lockX: 46.0, title: 'ROUND 1: GROUND FLOOR LOBBY',
    enemies: [
      { type: 'delivery', x: 45.0, z: 0.20, mode: 'ebike', startX: 54.0 },
      { type: 'janitor',  x: 44.5, z: -0.5, mode: 'window', winIdx: 12 },
      { type: 'guard',    x: 47.0, z: 0.55, mode: 'window', winIdx: 14 },
      { type: 'fatty',    x: 48.0, z: 0.35, mode: 'offscreen', startX: 55.2 },
      { type: 'heavy',    x: 49.5, z: -0.1, mode: 'offscreen', startX: 54.2 }
    ]
  }
];

const STREET_WAVES = [
  {
    triggerX: 1.5, lockX: 11.5, title: 'ROUND 2: CITY PARK',
    enemies: [
      { type: 'pajama',   x: 10.5, z: -0.35, mode: 'offscreen', startX: 16.2 },
      { type: 'delivery', x: 12.0, z: 0.45,  mode: 'ebike', startX: 19.5 },
      { type: 'granny',   x: 8.5,  z: 0.85,  mode: 'offscreen', startX: 15.0 },
      { type: 'brute',    x: 13.5, z: -0.10, mode: 'offscreen', startX: 18.0 }
    ]
  },
  {
    triggerX: 18.5, lockX: 29.0, title: 'ROUND 2: STREET MARKET',
    policeCar: { startX: 39.5, targetX: 29.0, z: -0.55, officers: 2 },
    enemies: [
      { type: 'hotdogger', x: 24.4, z: 0.45,  mode: 'stall', startX: 23.8, startZ: -3.9, vendorIdx: 0 },
      { type: 'skewer',    x: 31.6, z: -0.35, mode: 'stall', startX: 32.0, startZ: -3.9, vendorIdx: 1 },
      { type: 'pajama',    x: 24.5, z: 0.70,  mode: 'offscreen', startX: 21.0 },
      { type: 'delivery',  x: 26.0, z: 0.10,  mode: 'ebike', startX: 37.5 }
    ]
  },
  {
    triggerX: 35.5, lockX: 48.0, title: 'ROUND 2: STATION PLAZA',
    policeCar: { startX: 59.0, targetX: 48.0, z: 0.45, officers: 2 },
    enemies: [
      { type: 'fatty',    x: 44.0, z: -0.20, mode: 'offscreen', startX: 54.0 },
      { type: 'tactical', x: 42.5, z: 0.90,  mode: 'offscreen', startX: 38.5 }
    ]
  }
];

const WAVES = [
  {
    triggerX: 1.5, lockX: 6.2, title: 'ROUND 2: THE CUBICLE MAZE',
    enemies: [
      { type: 'guard',    x: 6.4, z: 0.1, mode: 'offscreen', startX: 14.5 },
      { type: 'heavy',    x: 9.2, z: 0.65, mode: 'window', winIdx: 0 },
      { type: 'tactical', x: 2.2, z: -0.75, mode: 'ceiling' }
    ]
  },
  {
    triggerX: 18, lockX: 20, title: 'ROUND 3: COPY ROOM',
    enemies: [
      { type: 'tactical', x: 25.5, z: -0.6, mode: 'ceiling' },
      { type: 'heavy',    x: 27.6, z: 0.7, mode: 'window', winIdx: 6 },
      { type: 'fatty',    x: 26.5, z: -0.15, mode: 'offscreen', startX: 29.8 },
      { type: 'guard',    x: 17.8, z: 0.2, mode: 'door', doorIdx: 1 }
    ]
  },
  {
    triggerX: 33, lockX: 35, title: 'ROUND 4: HR CORRIDOR',
    enemies: [
      { type: 'tactical', x: 40.5, z: -0.8, mode: 'ceiling' },
      { type: 'tactical', x: 43.0, z: 0.8, mode: 'window', winIdx: 10 },
      { type: 'heavy',    x: 29.0, z: 0.0, mode: 'offscreen', startX: 26.2 },
      { type: 'guard',    x: 35.3, z: 0.2, mode: 'door', doorIdx: 2 }
    ]
  },
  {
    triggerX: 46, lockX: 48, title: 'FINAL: BOSS SUITE',
    enemies: [
      { type: 'boss',     x: 54.5, z: 0.0, mode: 'offscreen', startX: 56.8 },
      { type: 'guard',    x: 52.8, z: -0.8, mode: 'door', doorIdx: 3 },
      { type: 'tactical', x: 45.2, z: 0.9, mode: 'ceiling' }
    ]
  }
];



function resetInputs() {
  keys.left = false; keys.right = false; keys.up = false; keys.down = false; keys.run = false;
  analogStick.x = 0; analogStick.y = 0; analogStick.active = false; analogStick.pointerId = null;
  S.touchRunActive = false; S.runPointerId = null;
  const joyZoneEl = document.getElementById('joystick-zone');
  const joyKnobEl = document.getElementById('joystick-knob');
  const runBtnEl = document.querySelector('.act-btn.run');
  if (joyZoneEl) joyZoneEl.classList.remove('active');
  if (joyKnobEl) joyKnobEl.style.transform = 'translate(0px, 0px)';
  if (runBtnEl) runBtnEl.classList.remove('is-active');
}

function clearWorld() {
  if (S.player) entitiesGroup.remove(S.player.rig.root);
  S.enemies.forEach((e) => entitiesGroup.remove(e.rig.root));
  props.forEach((p) => entitiesGroup.remove(p.group));
  pickups.forEach((p) => entitiesGroup.remove(p.group));
  projectiles.forEach((p) => entitiesGroup.remove(p.mesh));
  if (S.streetCars) {
    S.streetCars.forEach((c) => entitiesGroup.remove(c.group));
    S.streetCars.length = 0;
  }
  clearComicTexts();
  vfxList.forEach((v) => entitiesGroup.remove(v.mesh));
  S.enemies = []; props.length = 0; pickups.length = 0; projectiles.length = 0; vfxList.length = 0;
  S.lastHitEnemy = null;
}

function resetApartmentEntities() {
  exitDoor.hp = exitDoor.maxHp;
  exitDoor.destroyed = false;
  exitDoor.shakeTimer = 0;
  exitDoor.group.visible = true;
  exitDoor.group.position.set(0, 0, 0);
  exitDoor.group.rotation.set(0, 0, 0);
  exitDoor.cracks.forEach((c) => { c.visible = false; });

  alarmClockGroup.position.set(alarmClockBasePos.x, alarmClockBasePos.y, alarmClockBasePos.z);
  alarmClockGroup.rotation.set(0, 0.25, 0);
  alarmBellHammer.rotation.z = 0;

  punchingBagState.angle = 0;
  punchingBagState.vel = 0;
  punchingBagPivot.rotation.z = 0;

  if (elevatorDoorL && elevatorDoorR) {
    elevatorDoorL.position.x = -0.42;
    elevatorDoorR.position.x = 0.42;
  }

  if (divFrontWallData) {
    divFrontWallData.alpha = 1.0;
    divFrontWallData.mats.forEach((m) => { m.uniforms.uAlpha.value = 1.0; m.depthWrite = true; });
    divFrontWallData.lineMats.forEach((lm) => { lm.opacity = 1.0; });
  }
  if (corridorDoors) {
    corridorDoors.forEach((d) => { d.openTimer = 0; d.pivot.rotation.y = 0; });
  }
  if (corridorWindows) {
    corridorWindows.forEach((w) => {
      w.broken = false;
      if (w.glass) w.glass.visible = true;
      if (w.brokenGroup) w.brokenGroup.visible = false;
    });
  }
}

function spawnDoorDebris(x, y, z) {
  const cols = [0x8b8a82, 0x6c6b64, 0xd4a644, 0xe8dcc0, 0x56463a];
  for (let i = 0; i < 14; i++) {
    const w = 0.18 + Math.random() * 0.24;
    const h = 0.14 + Math.random() * 0.22;
    const chunk = makeEnvBox(w, h, 0.08, cols[i % cols.length]);
    chunk.position.set(x + (Math.random() - 0.5) * 0.4, y + (Math.random() - 0.5) * 1.4, z + (Math.random() - 0.5) * 0.7);
    entitiesGroup.add(chunk);
    vfxList.push({
      type: 'debris',
      mesh: chunk,
      vx: 2.2 + Math.random() * 4.5,
      vy: 2.5 + Math.random() * 4.2,
      vz: (Math.random() - 0.5) * 3.6,
      rx: (Math.random() - 0.5) * 14,
      ry: (Math.random() - 0.5) * 14,
      rz: (Math.random() - 0.5) * 14,
      life: 1.05 + Math.random() * 0.35,
      maxLife: 1.4
    });
  }
}

function enterLobbyScene() {
  S.currentScene = 'lobby';
  S.introPhase = 'none';
  S.elevatorEntering = false;
  S.elevatorOpened = false;
  apartmentEnvGroup.visible = false;
  officeEnvGroup.visible = false;
  streetEnvGroup.visible = false;
  lobbyEnvGroup.visible = true;
  skyBgColor.setHex(0xd6ebfc);

  clearWorld();
  if (lobbyWindows) {
    lobbyWindows.forEach((w) => {
      w.broken = false;
      if (w.glass) w.glass.visible = true;
      if (w.brokenGroup) w.brokenGroup.visible = false;
    });
  }
  if (lobbyElevDoorL && lobbyElevDoorR) {
    lobbyElevDoorL.position.x = -1.20;
    lobbyElevDoorR.position.x = 1.20;
  }

  S.worldMinX = -0.2;
  S.worldMaxX = 56.2;
  S.lobbyWave = 0;
  S.lobbyWaveActive = false;
  S.lobbyElevEnterTimer = 0.85;
  S.lobbyElevDoorProgress = 1.0;
  S.lobbyExitOpened = false;
  S.lobbyExitEntering = false;
  S.lobbyExitTimer = 0;
  S.camX = 5.0;
  S.camLockMaxX = LOBBY_WAVES[0].lockX;

  const prevHp = S.player ? S.player.hp : 120;
  const prevSp = S.player ? S.player.sp : 100;
  const prevWeapon = S.player ? S.player.weaponType : null;
  const prevDur = S.player ? S.player.weaponDurability : 0;
  S.player = new Fighter('jack', -1.0, -0.35, true);
  S.player.hp = Math.max(55, prevHp);
  S.player.sp = prevSp;
  if (prevWeapon && prevDur > 0) S.player.equipWeapon(prevWeapon, prevDur);

  // Lobby breakable props & healing snacks along the extended marble hall
  spawnProp('parcel', 11.2, -1.15);
  spawnProp('mopbucket', 16.5, 1.15);
  spawnProp('plant', 23.0, -1.25);
  spawnProp('parcel', 31.5, 1.10);
  spawnProp('mopbucket', 39.0, -1.25);
  spawnProp('parcel', 47.0, 1.15);
  spawnPickup('food', 20.5, 0.25);
  spawnPickup('food', 38.0, 0.35);

  document.getElementById('hud-stage').textContent = 'ROUND 1: GROUND FLOOR LOBBY';
  document.getElementById('objective-hud').style.opacity = '1';
  document.getElementById('objective-text').textContent = 'CLEAR LOBBY!';
  document.getElementById('door-hp-wrap').classList.remove('active');
  document.getElementById('go-indicator').classList.remove('active');

  triggerLobbyWave(0);
  spawnComicPopup('GROUND FLOOR!', 3.6, 2.5, 0.2, 'smash');
  sfx.elevatorDing();
  updateHUD();
  updateComboUI();
}

function enterStreetScene() {
  S.currentScene = 'street';
  S.introPhase = 'none';
  S.elevatorEntering = false;
  S.elevatorOpened = false;
  S.lobbyExitEntering = false;
  apartmentEnvGroup.visible = false;
  lobbyEnvGroup.visible = false;
  officeEnvGroup.visible = false;
  streetEnvGroup.visible = true;
  skyBgColor.setHex(0x9ed0f0);

  clearWorld();
  if (stationDoorL && stationDoorR) {
    stationDoorL.position.x = 55.2 - 0.88;
    stationDoorR.position.x = 55.2 + 0.88;
  }
  if (streetVendors) streetVendors.forEach((v) => { if (v && v.group) v.group.visible = true; });

  S.worldMinX = 0.0;
  S.worldMaxX = 59.5;
  S.streetWave = 0;
  S.streetWaveActive = false;
  S.streetExitOpened = false;
  S.streetExitEntering = false;
  S.streetExitTimer = 0;
  S.camX = 4.8;
  S.camLockMaxX = STREET_WAVES[0].lockX;

  const prevHp = S.player ? S.player.hp : 120;
  const prevSp = S.player ? S.player.sp : 100;
  const prevWeapon = S.player ? S.player.weaponType : null;
  const prevDur = S.player ? S.player.weaponDurability : 0;
  S.player = new Fighter('jack', 1.4, 0.2, true);
  S.player.hp = Math.max(60, prevHp);
  S.player.sp = prevSp;
  if (prevWeapon && prevDur > 0) S.player.equipWeapon(prevWeapon, prevDur);

  // Breakable street crates, bins & market boxes + glowing hotdog box on road!
  spawnProp('trashbin', 7.2, -1.35);
  spawnProp('crate', 15.5, 2.2);
  spawnProp('marketbox', 25.0, -1.35);
  spawnProp('trashbin', 33.8, -1.35);
  spawnProp('marketbox', 41.2, -1.35);
  spawnProp('crate', 50.5, 2.1);
  spawnPickup('hotdog', 19.5, 0.45);
  spawnPickup('hotdog', 37.5, 0.35);

  document.getElementById('hud-stage').textContent = 'ROUND 2: CITY PARK';
  document.getElementById('objective-hud').style.opacity = '1';
  document.getElementById('objective-text').textContent = 'REACH THE STATION!';
  document.getElementById('door-hp-wrap').classList.remove('active');
  document.getElementById('go-indicator').classList.remove('active');

  triggerStreetWave(0);
  spawnComicPopup('CITY STREET!', 4.2, 2.5, 0.2, 'smash');
  sfx.goChime();
  updateHUD();
  updateComboUI();
}

function enterOfficeScene() {
  S.currentScene = 'office';
  S.introPhase = 'none';
  S.elevatorEntering = false;
  S.elevatorOpened = false;
  S.lobbyExitEntering = false;
  S.streetExitEntering = false;
  apartmentEnvGroup.visible = false;
  lobbyEnvGroup.visible = false;
  streetEnvGroup.visible = false;
  officeEnvGroup.visible = true;
  skyBgColor.setHex(0x9ec4dc);

  clearWorld();
  if (officeDoors) {
    officeDoors.forEach((d) => { d.openTimer = 0; d.pivot.rotation.y = 0; });
  }
  if (officeWindows) {
    officeWindows.forEach((w) => {
      w.broken = false;
      if (w.glass) w.glass.visible = true;
      if (w.brokenGroup) w.brokenGroup.visible = false;
    });
  }
  S.worldMinX = -2;
  S.worldMaxX = 56;
  S.currentWave = 0;
  S.waveActive = false;
  S.camX = 5.2;
  S.camLockMaxX = WAVES[0].lockX;

  const prevHp = S.player ? S.player.hp : 120;
  const prevSp = S.player ? S.player.sp : 100;
  S.player = new Fighter('jack', 3.8, 0.2, true);
  S.player.hp = Math.max(40, prevHp);
  S.player.sp = prevSp;

  spawnProp('cooler', -0.4, -0.75);
  spawnProp('cabinet', 0.9, -1.25);
  spawnProp('cabinet', 18.0, 1.15);
  spawnProp('cooler', 30.5, -1.35);
  spawnProp('cabinet', 40.0, 1.2);
  spawnProp('cooler', 50.5, -1.3);

  spawnPickup('food', 2.4, 1.35);
  spawnPickup('stapler', 4.9, 1.65);

  document.getElementById('objective-hud').style.opacity = '0';
  document.getElementById('door-hp-wrap').classList.remove('active');
  document.getElementById('go-indicator').classList.remove('active');

  triggerWave(0);
  if (S.enemies.length > 0) S.lastHitEnemy = S.enemies[0];
  spawnComicPopup('ROUND 2!', 4.2, 2.6, 0.2, 'smash');
  sfx.goChime();
  updateHUD();
  updateComboUI();
}

function startNewGame() {
  sfx.init();
  tryLockNativeLandscape();
  resetInputs();
  clearWorld();
  if (officeDoors) {
    officeDoors.forEach((d) => { d.openTimer = 0; d.pivot.rotation.y = 0; });
  }
  if (officeWindows) {
    officeWindows.forEach((w) => {
      w.broken = false;
      if (w.glass) w.glass.visible = true;
      if (w.brokenGroup) w.brokenGroup.visible = false;
    });
  }
  resetApartmentEntities();

  S.score = 0; S.lives = 3; S.credits = 2; S.stageTimer = 99; S.timerAccum = 0;
  S.comboCount = 0; S.maxCombo = 0; S.currentWave = 0; S.waveActive = false;
  S.corridorEntered = false; S.corridorWave = 0; S.corridorWaveActive = false;
  S.elevatorOpened = false; S.elevatorOpenProgress = 0; S.elevatorEntering = false; S.elevatorEnterTimer = 0;

  S.currentScene = 'apartment';
  apartmentEnvGroup.visible = true;
  lobbyEnvGroup.visible = false;
  streetEnvGroup.visible = false;
  officeEnvGroup.visible = false;
  skyBgColor.setHex(0xcbe2f0);
  S.worldMinX = 0.4;
  S.worldMaxX = 68.5;
  S.camX = 4.6;
  S.camLockMaxX = 16.0;

  // Breakable hallway props & corridor pickups waiting outside Door 301
  spawnProp('plant', 25.0, -1.25);
  spawnProp('bin', 33.8, 1.15);
  spawnProp('plant', 42.6, -1.35);
  spawnProp('bin', 53.5, 1.05);
  spawnProp('plant', 61.8, -1.25);
  spawnPickup('plunger', 24.4, 0.85);
  spawnPickup('food', 39.5, 0.45);

  // Start Jack sleeping on his bed; alarm clock rings, vibrates & jumps!
  S.player = new Fighter('jack', 2.98, -1.78, true);
  S.player.y = 0.66;
  S.player.rig.shadow.visible = false;
  if (S.player.rig.hat) S.player.rig.hat.visible = false;
  S.player.rig.root.position.set(2.98, 0, -1.78);
  S.player.rig.body.position.y = 0.66;
  S.player.rig.body.rotation.set(-1.52, Math.PI * 0.5, 0.24);
  S.player.rig.applyPose({
    bodyX: -1.52, bodyZ: 0.24,
    pelvisY: 1.06,
    torsoX: 0.06,
    headX: 0.14, headY: -0.20,
    armLX: -2.15, armLZ: -0.35, foreLX: -1.25,
    armRX: -0.45, armRZ: 0.35, foreRX: -1.25,
    legLX: -0.18, kneeLX: 0.34,
    legRX: -0.58, kneeRX: 1.05
  }, 1.0, false);

  S.introPhase = 'alarm';
  S.introTimer = ALARM_DURATION;
  S.alarmSfxTimer = 0.05;
  S.zzzPopupTimer = 0.05;

  drawPortrait('portrait-player', 'jack');
  drawMiniLifeIcon();
  document.getElementById('hud-stage').textContent = "ROUND 1: JACK'S APARTMENT";
  document.getElementById('objective-hud').style.opacity = '1';
  document.getElementById('objective-text').textContent = 'WAKE UP!';
  document.getElementById('door-hp-wrap').classList.remove('active');
  document.getElementById('go-indicator').classList.remove('active');
  hideAllScreens();
  S.gameState = 'playing';

  updateHUD();
  updateComboUI();
}

function useContinue() {
  if (S.credits <= 0) { startNewGame(); return; }
  resetInputs();
  S.credits--; S.lives = 3; S.stageTimer = 99;
  S.player.hp = S.player.maxHp; S.player.sp = S.player.maxSp;
  S.player.state = 'idle'; S.player.invulnTimer = 2.0; S.player.rig.root.visible = true;
  S.player.isRunning = false; S.player.runLatched = false;
  S.player.kdPhase = null; S.player.kdTimer = 0;
  hideAllScreens(); S.gameState = 'playing'; updateHUD();
}

function hideAllScreens() {
  ['screen-title', 'screen-pause', 'screen-gameover', 'screen-victory'].forEach((id) => {
    document.getElementById(id).classList.add('hidden');
  });
}

function spawnWaveEnemy(spec, sceneMode) {
  const f = new Fighter(spec.type, spec.x, spec.z, false);
  const doors = sceneMode === 'office' ? officeDoors : (sceneMode === 'lobby' ? lobbyDoors : corridorDoors);
  const wins = sceneMode === 'office' ? officeWindows : (sceneMode === 'lobby' ? lobbyWindows : corridorWindows);
  const opts = {
    startX: spec.startX,
    startZ: spec.startZ,
    startY: sceneMode === 'office' ? 1.24 : 0,
    door: (spec.mode === 'door' && doors) ? (doors[spec.doorIdx] || doors[0]) : null,
    win: (spec.mode === 'window' && wins) ? (wins[spec.winIdx] || wins[0]) : null,
  };
  if (spec.mode === 'stall' && spec.vendorIdx !== undefined && streetVendors && streetVendors[spec.vendorIdx]) {
    streetVendors[spec.vendorIdx].group.visible = false;
    spawnComicPopup('HEY!', spec.startX || spec.x, 2.35, spec.startZ || -3.9, '');
  }
  f.startEntrance(spec.mode || 'offscreen', spec.x, spec.z, opts);
  S.enemies.push(f);
}

function spawnPoliceCar(spec) {
  const mesh = buildPoliceCarMesh();
  const dir = spec.targetX < spec.startX ? -1 : 1;
  mesh.rotation.y = dir < 0 ? 0 : Math.PI;
  mesh.position.set(spec.startX, 0, spec.z);
  entitiesGroup.add(mesh);
  sfx.siren();
  S.streetCars.push({
    x: spec.startX,
    z: spec.z,
    targetX: spec.targetX,
    dir,
    hp: 85,
    maxHp: 85,
    phase: 'driving',
    officers: spec.officers || 2,
    shakeTimer: 0,
    sirenTimer: 0.25,
    smokeTimer: 0,
    group: mesh
  });
}

function explodePoliceCar(car) {
  if (car.phase === 'destroyed') return;
  car.phase = 'destroyed';
  entitiesGroup.remove(car.group);
  // Leave a flat scorched road mark that gets cleaned on clearWorld()
  const scorch = new THREE.Mesh(
    new THREE.CircleGeometry(1.75, 18),
    new THREE.MeshBasicMaterial({ color: 0x1a1e24, transparent: true, opacity: 0.72 })
  );
  scorch.rotation.x = -Math.PI / 2;
  scorch.scale.set(1.25, 0.75, 1);
  scorch.position.set(car.x, 0.015, car.z);
  entitiesGroup.add(scorch);
  S.streetCars.push({ phase: 'scorch', group: scorch });

  spawnExplosion(car.x, 0.7, car.z);
  spawnPickup('hotdog', car.x, car.z, null, true);
  S.score += 1000;

  S.enemies.forEach((e) => {
    if (e.state === 'dead' || e.state === 'entering') return;
    const dx = e.x - car.x, dz = (e.z - car.z) * 1.4;
    if (Math.hypot(dx, dz) < 3.4) {
      e.takeDamage(38, dx >= 0 ? 1 : -1, true, S.player, 1.65);
      spawnHitSpark(e.x, 1.2, e.z, 1.2);
    }
  });
  const p = S.player;
  if (p && p.state !== 'dead' && p.state !== 'knockdown' && p.invulnTimer <= 0) {
    const dx = p.x - car.x, dz = (p.z - car.z) * 1.4;
    if (Math.hypot(dx, dz) < 2.1) {
      p.takeDamage(18, dx >= 0 ? 1 : -1, true, null, 1.4);
    }
  }
  updateHUD();
}

function updateStreetCars(dt) {
  const now = performance.now() * 0.001;
  for (let i = 0; i < S.streetCars.length; i++) {
    const c = S.streetCars[i];
    if (c.phase === 'destroyed' || c.phase === 'scorch') continue;
    const { lightR, lightB, wheels } = c.group.userData;
    if (lightR && lightB) {
      const flash = Math.floor(now * 9) % 2 === 0;
      lightR.material.color.setHex(flash ? 0xff2222 : 0x551111);
      lightB.material.color.setHex(flash ? 0x113366 : 0x2299ff);
    }
    if (c.phase === 'driving') {
      const step = c.dir * 9.5 * dt;
      c.x += step;
      if (wheels) wheels.forEach((w) => { w.rotation.z += 12 * dt; });
      c.sirenTimer -= dt;
      if (c.sirenTimer <= 0) { c.sirenTimer = 0.72; sfx.siren(); }
      if ((c.dir < 0 && c.x <= c.targetX) || (c.dir > 0 && c.x >= c.targetX)) {
        c.x = c.targetX;
        c.phase = 'parked';
        spawnDustRing(c.x - 1.0, c.z);
        spawnDustRing(c.x + 1.0, c.z);
        sfx.siren();
        spawnComicPopup('FREEZE!', c.x, 2.35, c.z, 'smash');
        for (let oi = 0; oi < c.officers; oi++) {
          const sx = c.x + (oi === 0 ? -1.15 : 0.95);
          const sz = Math.max(-1.55, Math.min(3.35, c.z + (oi === 0 ? 0.95 : -0.85)));
          const off = new Fighter('police', c.x, c.z, false);
          off.startEntrance('offscreen', sx, sz, { startX: c.x + (oi === 0 ? -0.35 : 0.35) });
          S.enemies.push(off);
          if (!S.lastHitEnemy) S.lastHitEnemy = off;
        }
      }
      c.group.position.set(c.x, 0, c.z);
    } else if (c.phase === 'parked') {
      if (c.shakeTimer > 0) {
        c.shakeTimer -= dt;
        c.group.position.set(c.x + Math.sin(now * 65) * 0.09, 0, c.z);
      } else {
        c.group.position.set(c.x, 0, c.z);
      }
      if (c.hp < c.maxHp * 0.5) {
        c.smokeTimer -= dt;
        if (c.smokeTimer <= 0) {
          c.smokeTimer = 0.28;
          const puff = new THREE.Mesh(
            new THREE.SphereGeometry(0.24, 8, 6),
            new THREE.MeshBasicMaterial({ color: 0x383e48, transparent: true, opacity: 0.72 })
          );
          puff.position.set(c.x - c.dir * 1.0, 0.95, c.z);
          entitiesGroup.add(puff);
          vfxList.push({ type: 'fireball', mesh: puff, vx: 0, vy: 1.5, vz: 0, life: 0.65, maxLife: 0.65 });
        }
      }
    }
  }
}

function triggerStreetWave(idx) {
  S.streetWaveActive = true;
  const w = STREET_WAVES[idx];
  S.camLockMaxX = w.lockX;
  document.getElementById('hud-stage').textContent = w.title;
  document.getElementById('objective-text').textContent = idx === STREET_WAVES.length - 1 ? 'CLEAR PLAZA!' : 'CLEAR STREET!';
  document.getElementById('go-indicator').classList.remove('active');
  w.enemies.forEach((e) => spawnWaveEnemy(e, 'street'));
  if (w.policeCar) spawnPoliceCar(w.policeCar);
  if (S.enemies.length > 0) S.lastHitEnemy = S.enemies[0];
  updateHUD();
}

function triggerCorridorWave(idx) {
  S.corridorWaveActive = true;
  const w = CORRIDOR_WAVES[idx];
  S.camLockMaxX = w.lockX;
  document.getElementById('hud-stage').textContent = w.title;
  document.getElementById('objective-text').textContent = 'CLEAR CORRIDOR!';
  document.getElementById('go-indicator').classList.remove('active');
  w.enemies.forEach((e) => spawnWaveEnemy(e, 'apartment'));
  if (S.enemies.length > 0) S.lastHitEnemy = S.enemies[0];
  updateHUD();
}

function triggerLobbyWave(idx) {
  S.lobbyWaveActive = true;
  const w = LOBBY_WAVES[idx];
  S.camLockMaxX = w.lockX;
  document.getElementById('hud-stage').textContent = w.title;
  document.getElementById('objective-text').textContent = 'CLEAR LOBBY!';
  document.getElementById('go-indicator').classList.remove('active');
  w.enemies.forEach((e) => spawnWaveEnemy(e, 'lobby'));
  if (S.enemies.length > 0) S.lastHitEnemy = S.enemies[0];
  updateHUD();
}

function triggerWave(idx) {
  S.waveActive = true;
  const w = WAVES[idx];
  document.getElementById('hud-stage').textContent = w.title;
  document.getElementById('go-indicator').classList.remove('active');
  w.enemies.forEach((e) => spawnWaveEnemy(e, 'office'));
}

function formatScoreHTML(val) {
  const s = String(val).padStart(7, '0');
  const m = s.match(/^(0+)(.*)$/);
  if (!m || !m[2]) return `<span class="zeros">${s.slice(0, 6)}</span>${s.slice(6)}`;
  return `<span class="zeros">${m[1]}</span>${m[2]}`;
}

function updateHUD() {
  if (!S.player) return;
  document.getElementById('hud-score').innerHTML = formatScoreHTML(S.score);
  document.getElementById('player-hp-fill').style.width = `${(S.player.hp / S.player.maxHp) * 100}%`;
  document.getElementById('player-sp-fill').style.width = `${(S.player.sp / S.player.maxSp) * 100}%`;
  document.getElementById('hud-lives').textContent = `x${S.lives}`;
  document.getElementById('hud-timer').textContent = String(Math.max(0, S.stageTimer)).padStart(2, '0');
  document.getElementById('hud-credit').textContent = `CREDIT 0${S.credits}`;
  drawPortrait('portrait-player', 'jack', S.player.rig.currentExpr || 'idle');

  const enemyHud = document.getElementById('enemy-hud');
  const objHud = document.getElementById('objective-hud');
  if (S.currentScene === 'apartment' && !S.corridorEntered) {
    enemyHud.style.opacity = '0';
    objHud.style.opacity = '1';
  } else if (S.lastHitEnemy && S.lastHitEnemy.hp >= 0 && S.enemies.length > 0) {
    objHud.style.opacity = '0';
    enemyHud.style.opacity = '1';
    document.getElementById('enemy-name').textContent = S.lastHitEnemy.displayName;
    document.getElementById('enemy-hp-fill').style.width = `${(S.lastHitEnemy.hp / S.lastHitEnemy.maxHp) * 100}%`;
    drawPortrait('portrait-enemy', S.lastHitEnemy.archetype, S.lastHitEnemy.rig.currentExpr || 'idle');
  } else if (S.currentScene === 'apartment') {
    enemyHud.style.opacity = '0';
    objHud.style.opacity = '1';
  } else {
    objHud.style.opacity = '0';
    enemyHud.style.opacity = '0';
  }
}

function updateComboUI() {
  const box = document.getElementById('combo-box');
  if (box) box.classList.remove('show');
  if (S.comboCount >= 2) {
    if (!S.comboTextMesh) {
      const mat = new THREE.MeshBasicMaterial({
        map: makeComicTextTex(`${S.comboCount} HITS!`, 'combo'),
        transparent: true,
        depthTest: false,
        depthWrite: false
      });
      S.comboTextMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 2.15 * (192 / 512)), mat);
      comicTextGroup.add(S.comboTextMesh);
      S.comboTextValue = S.comboCount;
    } else if (S.comboTextValue !== S.comboCount) {
      if (S.comboTextMesh.material.map) S.comboTextMesh.material.map.dispose();
      S.comboTextMesh.material.map = makeComicTextTex(`${S.comboCount} HITS!`, 'combo');
      S.comboTextMesh.material.needsUpdate = true;
      S.comboTextValue = S.comboCount;
    }
    S.comboTextMesh.visible = true;
  } else if (S.comboTextMesh) {
    S.comboTextMesh.visible = false;
  }
}

function checkPlayerAttacks() {
  if (!S.player) return;
  if ((S.player.state === 'attack' || S.player.state === 'special') && !S.player.attackHitDone) {
    const isSpecial = S.player.state === 'special';
    const isRunKick = !isSpecial && Boolean(S.player.isRunKick);
    const hasMeleeWeapon = !isSpecial && !S.player.isJumpKick && !isRunKick && (S.player.isWeaponSwing || Boolean(S.player.weaponType));
    const isBikeWeapon = hasMeleeWeapon && S.player.weaponType === 'ebike';
    const isHeavy = isSpecial || S.player.attackStep >= 4 || hasMeleeWeapon || isRunKick;
    const isComboFinisher = !isSpecial && !S.player.isJumpKick && !isRunKick && S.player.attackStep === 4;
    const launchEnemy = isRunKick || isSpecial;
    const knockScale = isRunKick
      ? 2.85
      : (isSpecial ? 2.65 : (isBikeWeapon ? 2.35 : (hasMeleeWeapon ? 2.0 : (isComboFinisher ? 2.0 : (S.player.isJumpKick ? 1.25 : 1.0)))));
    const reachX = (isSpecial ? 2.45 : (isRunKick ? 2.35 : (S.player.attackStep === 4 ? 2.15 : 1.85))) + (isBikeWeapon ? 0.85 : (hasMeleeWeapon ? 0.45 : 0));
    const reachZ = isSpecial ? 1.3 : (isBikeWeapon ? 1.15 : (isRunKick ? 1.05 : 0.95));
    const dmg = (isSpecial ? 34 : (isRunKick ? 32 : (S.player.attackStep === 4 ? 28 : (S.player.attackStep === 3 ? 18 : 13)))) + (isBikeWeapon ? 16 : (hasMeleeWeapon ? 7 : 0));
    let hitSomething = false;
    const launchVictims = launchEnemy ? [] : null;
    const registerComboHit = () => {
      hitSomething = true;
      S.comboCount++;
      S.maxCombo = Math.max(S.maxCombo, S.comboCount);
      S.comboResetTimer = 2.2;
    };

    S.enemies.forEach((e) => {
      if (e.state === 'dead' || e.state === 'grabbed' || e.state === 'entering') return;
      const dx = e.x - S.player.x;
      const dz = Math.abs(e.z - S.player.z);
      const inFront = isSpecial || (dx * S.player.facing > -0.35 && Math.abs(dx) < reachX);
      if (inFront && Math.abs(dx) < reachX && dz < reachZ) {
        e.takeDamage(dmg, dx >= 0 ? 1 : -1, isHeavy, S.player, knockScale, launchEnemy);
        if (launchVictims) launchVictims.push(e);
        S.score += isHeavy ? 280 : 120;
        registerComboHit();
        spawnHitSpark((S.player.x + e.x) * 0.52, 1.32, e.z, isHeavy ? 1.45 : 0.95);
        if (isHeavy) spawnHitSpark((S.player.x + e.x) * 0.62, 1.56, e.z + 0.08, 0.95);
        spawnFlyingPapers(e.x, 1.0, e.z, isHeavy ? 6 : 2);
        if (e.hp <= 0) spawnComicPopup('K.O.!', e.x, 2.55, e.z, 'smash');
        else if (isHeavy) spawnComicPopup('SMASH!', (S.player.x + e.x) * 0.55, 2.5, e.z, 'smash');
        else if (S.comboCount % 2 === 0) spawnComicPopup('POW!', e.x, 2.35, e.z, '');
      }
    });
    if (launchVictims && launchVictims.length > 1) {
      for (let rv = 0; rv < launchVictims.length; rv++) {
        const victim = launchVictims[rv];
        if (!victim.thrownHitSet) victim.thrownHitSet = new Set();
        for (let ov = 0; ov < launchVictims.length; ov++) {
          if (ov !== rv) victim.thrownHitSet.add(launchVictims[ov]);
        }
      }
    }

    for (let i = props.length - 1; i >= 0; i--) {
      const p = props[i];
      const dx = p.x - S.player.x;
      if (dx * S.player.facing > -0.3 && Math.abs(dx) < reachX && Math.abs(p.z - S.player.z) < 0.95) {
        p.hp -= dmg; p.shakeTimer = 0.16;
        registerComboHit();
        sfx.hitLight();
        spawnHitSpark(p.x, 1.05, p.z, 0.95);
        if (p.hp <= 0) {
          sfx.hitHeavy();
          spawnFlyingPapers(p.x, 0.8, p.z, 8);
          spawnComicPopup('SMASH!', p.x, 2.1, p.z, 'smash');
          spawnPickup(p.drop, p.x, p.z, null, true);
          entitiesGroup.remove(p.group);
          props.splice(i, 1);
          S.score += 300;
        }
      }
    }

    if (S.currentScene === 'street' && S.streetCars) {
      for (let i = 0; i < S.streetCars.length; i++) {
        const car = S.streetCars[i];
        if (car.phase !== 'parked') continue;
        const dx = car.x - S.player.x;
        if ((isSpecial || dx * S.player.facing > -1.35) && Math.abs(dx) < reachX + 1.45 && Math.abs(car.z - S.player.z) < 1.15) {
          car.hp -= dmg;
          car.shakeTimer = 0.18;
          registerComboHit();
          sfx.hitHeavy();
          spawnHitSpark(S.player.x + S.player.facing * 0.9, 0.95, car.z, 1.15);
          spawnComicPopup(isHeavy ? 'CRUNCH!' : 'CLANG!', car.x, 1.9, car.z, isHeavy ? 'smash' : '');
          S.score += 120;
          if (car.hp <= 0) explodePoliceCar(car);
        }
      }
    }

    if (S.currentScene === 'apartment') {
      // Interactive punching bag in apartment gym corner
      const bdx = punchingBagState.x - S.player.x;
      const bdz = Math.abs(punchingBagState.z - S.player.z);
      if ((isSpecial || bdx * S.player.facing > -0.35) && Math.abs(bdx) < reachX + 0.45 && bdz < 1.35) {
        punchingBagState.vel += S.player.facing * (isHeavy ? 9.5 : 6.2);
        registerComboHit();
        sfx.hitLight();
        spawnHitSpark(punchingBagState.x, 1.55, punchingBagState.z + 0.25, 0.95);
        spawnComicPopup('THUD!', punchingBagState.x, 2.55, punchingBagState.z, '');
        S.score += 50;
      }

      // Destructible Apartment Exit Door 301!
      if (!exitDoor.destroyed) {
        const ddx = exitDoor.x - S.player.x;
        const ddz = Math.abs(exitDoor.z - S.player.z);
        if ((isSpecial || S.player.facing > 0) && ddx > -0.4 && ddx < reachX + 0.7 && ddz < 1.75) {
          exitDoor.hp = Math.max(0, exitDoor.hp - dmg);
          exitDoor.shakeTimer = 0.18;
          registerComboHit();
          spawnHitSpark(19.55, 1.35, exitDoor.z, isHeavy ? 1.35 : 1.0);
          const pct = exitDoor.hp / exitDoor.maxHp;
          exitDoor.cracks[0].visible = pct < 0.80;
          exitDoor.cracks[1].visible = pct < 0.55;
          exitDoor.cracks[2].visible = pct < 0.30;
          document.getElementById('door-hp-wrap').classList.add('active');
          document.getElementById('door-hp-fill').style.width = `${pct * 100}%`;

          if (exitDoor.hp > 0) {
            sfx.hitLight();
            spawnComicPopup(isHeavy ? 'CRACK!' : 'BAM!', 19.3, 2.35, 0.15, isHeavy ? 'smash' : '');
          } else {
            exitDoor.destroyed = true;
            exitDoor.group.visible = false;
            S.camLockMaxX = Math.max(S.camLockMaxX, CORRIDOR_WAVES[0].lockX);
            sfx.doorBreak();
            sfx.goChime();
            S.score += 500;
            spawnDoorDebris(exitDoor.x, 1.35, exitDoor.z);
            spawnComicPopup('SMASH!', 19.55, 2.45, 0.15, 'smash');
            document.getElementById('objective-text').textContent = 'EXIT APARTMENT!';
            document.getElementById('door-hp-wrap').classList.remove('active');
            document.getElementById('go-indicator').classList.add('active');
          }
        }
      }
    }

    if (hitSomething) {
      if (hasMeleeWeapon) {
        S.player.weaponDurability--;
        if (S.player.weaponDurability <= 0) S.player.equipWeapon(null);
      }
      if (!isSpecial && !S.player.isJumpKick && !isRunKick) {
        S.player.comboHitConfirmed = true;
        S.player.comboWindow = hasMeleeWeapon ? 0.90 : 0.62;
      }
      if (isRunKick) {
        S.player.vx *= 0.42;
      }
      S.player.attackHitDone = true;
      S.player.hitExprTimer = 0.48;
      S.hitstopTimer = hasMeleeWeapon ? 0.028 : (isHeavy ? 0.075 : 0.045);
      S.shakeTime = isHeavy ? 0.18 : 0.08;
      S.shakeMag = isHeavy ? 0.20 : 0.09;
      updateComboUI();
      updateHUD();
    }
  }
}

function enemyShock(e, radius, dmg, label) {
  spawnDustRing(e.x, e.z);
  spawnDustRing(e.x + 0.4, e.z);
  spawnFlyingPapers(e.x, 0.3, e.z, 6);
  sfx.hitHeavy();
  S.shakeTime = 0.28; S.shakeMag = 0.3;
  if (label) spawnComicPopup(label, e.x, 2.4, e.z, 'smash');
  const p = S.player;
  if (p && p.state !== 'dead' && p.state !== 'knockdown' && p.y < 1.0) {
    const dx = p.x - e.x, dz = (p.z - e.z) * 1.6;
    if (Math.hypot(dx, dz) < radius) {
      p.takeDamage(dmg, dx >= 0 ? 1 : -1, true, e, dmg >= 20 ? 1.45 : 1.15);
      spawnHitSpark(p.x, 1.1, p.z, 1.2);
    }
  }
}

const RUN_ATK_STATS = {
  baton_charge:    { dmg: 15, heavy: true,  reach: 1.7, win: [0.35, 0.95], knockScale: 1.35 },
  flying_kick:     { dmg: 16, heavy: true,  reach: 1.5, win: [0.0, 1.0],   knockScale: 1.30 },
  shoulder_charge: { dmg: 20, heavy: true,  reach: 1.5, win: [0.10, 1.0],  knockScale: 1.45 },
  broom_spin:      { dmg: 10, heavy: false, reach: 1.6, win: [0.10, 1.0],  knockScale: 1.0 },
  pillow_dive:     { dmg: 13, heavy: true,  reach: 1.5, win: [0.0, 1.0],   knockScale: 1.25 },
  double_slam:     { dmg: 20, heavy: true,  reach: 1.9, win: [0.5, 1.0],   knockScale: 1.40 },
  mop_sweep:       { dmg: 12, heavy: true,  reach: 1.9, win: [0.30, 0.85], knockScale: 1.20 },
  slide_kick:      { dmg: 14, heavy: true,  reach: 1.6, win: [0.0, 1.0],   knockScale: 1.25 },
  belly_bump:      { dmg: 18, heavy: true,  reach: 1.5, win: [0.10, 1.0],  knockScale: 1.45 },
  rod_rush:        { dmg: 16, heavy: true,  reach: 1.75, win: [0.15, 0.95], knockScale: 1.35 },
  spatula_whack:   { dmg: 14, heavy: true,  reach: 1.78, win: [0.15, 0.95], knockScale: 1.30 },
  skewer_lunge:    { dmg: 15, heavy: true,  reach: 1.92, win: [0.10, 0.95], knockScale: 1.35 }
};

function updateRunAttack(e, dt) {
  const p = S.player;
  const prog = Math.max(0, Math.min(1, 1 - e.stateTimer / Math.max(0.05, e.attackDuration)));
  // Boss leap: shockwave on landing, then recover briefly
  if (e.runAtk === 'leap_slam') {
    e.vz = Math.max(-2.5, Math.min(2.5, (p.z - e.z) * 2.0));
    if (e.landed && !e.attackHitDone) {
      e.attackHitDone = true;
      e.vx = 0; e.vz = 0;
      e.stateTimer = Math.min(e.stateTimer, 0.5);
      enemyShock(e, 2.6, 24, 'SLAM!');
    } else if (e.landed) { e.vx = 0; e.vz = 0; }
    return;
  }
  const st = RUN_ATK_STATS[e.runAtk];
  if (!st) return;
  const airborneMove = (e.runAtk === 'flying_kick' || e.runAtk === 'pillow_dive');
  if (!airborneMove) {
    const burst = prog < 0.12 ? 0.55 : 1.0;
    e.vx = e.facing * (e.runAtkSpeed || 7) * burst * (1 - prog * 0.45);
    e.vz = Math.max(-1.4, Math.min(1.4, (p.z - e.z) * 1.6));
  } else {
    e.vz = Math.max(-1.4, Math.min(1.4, (p.z - e.z) * 1.2));
  }
  if (!e.attackHitDone && prog >= st.win[0] && prog <= st.win[1] && p.state !== 'dead' && p.y < 1.2) {
    const dx = p.x - e.x;
    if (dx * e.facing > -0.5 && Math.abs(dx) < st.reach && Math.abs(p.z - e.z) < 0.8) {
      p.takeDamage(st.dmg, dx >= 0 ? 1 : -1, st.heavy, e, st.knockScale || 1.2);
      e.attackHitDone = true;
      e.hitExprTimer = 0.45;
      spawnHitSpark(p.x, 1.2, p.z, 1.1);
      S.shakeTime = 0.14; S.shakeMag = 0.16;
      if (e.runAtk === 'shoulder_charge' || e.runAtk === 'belly_bump') e.vx *= 0.3;
    }
  }
}

function updateSitSmash(e, dt) {
  const p = S.player;
  e.smashTimer -= dt;
  switch (e.smashPhase) {
    case 'crouch':
      e.vx = 0; e.vz = 0;
      e.facing = p.x >= e.x ? 1 : -1;
      if (e.smashTimer <= 0) {
        const dx = p.x - e.x, dz = p.z - e.z;
        e.vy = 10.6;
        e.vx = Math.max(-6.5, Math.min(6.5, dx * 1.05));
        e.vz = Math.max(-2.6, Math.min(2.6, dz * 1.05));
        e.y = Math.max(e.y, 0.05);
        e.landed = false;
        e.smashPhase = 'air';
        e.smashTimer = 3;
        spawnDustRing(e.x, e.z);
        sfx.jump();
      }
      break;
    case 'air':
      if (e.landed && e.y <= 0.02) {
        e.landed = false;
        e.vx = 0; e.vz = 0;
        enemyShock(e, 2.5, 26, 'BOOM!');
        e.vy = 5.4;              // bounce off the floor on his big butt
        e.smashPhase = 'bounce';
        e.smashTimer = 3;
      } else if (e.smashTimer <= 0) { e.smashPhase = 'bounce'; e.smashTimer = 3; }
      break;
    case 'bounce':
      if (e.landed && e.y <= 0.02) {
        e.landed = false;
        e.vx = 0; e.vz = 0;
        enemyShock(e, 1.7, 10, null);
        e.smashPhase = 'sit';
        e.smashTimer = 0.55;
      } else if (e.smashTimer <= 0) { e.smashPhase = 'sit'; e.smashTimer = 0.4; }
      break;
    case 'sit':
      e.vx = 0; e.vz = 0;
      if (e.smashTimer <= 0) { e.smashPhase = 'rise'; e.smashTimer = 0.8; }
      break;
    case 'rise':
      e.vx = 0; e.vz = 0;
      if (e.smashTimer <= 0) {
        e.smashPhase = null; e.runAtk = null;
        e.state = 'idle'; e.stateTimer = 0;
        e.smashCooldown = 5.5 + Math.random() * 3.5;
        e.aiCooldown = 0.9;
      }
      break;
    default:
      e.runAtk = null; e.state = 'idle';
  }
}

function updateEnemyAI(e, dt) {
  e.isRunning = false;
  if (e.state !== 'attack') { e.runAtk = null; e.smashPhase = null; }
  if (e.smashCooldown > 0) e.smashCooldown -= dt;
  if (e.state === 'attack' && e.runAtk) {
    if (e.runAtk === 'sit_smash') updateSitSmash(e, dt); else updateRunAttack(e, dt);
    return;
  }
  if (e.state === 'hurt' || e.state === 'knockdown' || e.state === 'dead' || e.state === 'attack' || e.state === 'grabbed' || e.state === 'entering' || e.wallPhase !== 'none') {
    if (e.state === 'attack' && !e.attackHitDone && e.stateTimer < (e.archetype === 'heavy' ? 0.24 : 0.18)) {
      const dx = S.player.x - e.x;
      const STD_ATK = {
        guard:    { reach: 1.72, dmg: 12, heavy: false },
        tactical: { reach: 1.68, dmg: 13, heavy: false },
        heavy:    { reach: 1.86, dmg: 18, heavy: true  },
        boss:     { reach: 2.15, dmg: 22, heavy: true  },
        granny:   { reach: 1.75, dmg: 10, heavy: false },
        pajama:   { reach: 1.56, dmg: 10, heavy: false },
        brute:    { reach: 1.72, dmg: 16, heavy: true  },
        janitor:  { reach: 1.95, dmg: 12, heavy: false },
        delivery:  { reach: 1.56, dmg: 11, heavy: false },
        fatty:     { reach: 1.68, dmg: 17, heavy: true  },
        police:    { reach: 1.85, dmg: 14, heavy: false },
        hotdogger: { reach: 1.82, dmg: 13, heavy: false },
        skewer:    { reach: 1.94, dmg: 14, heavy: false }
      };
      const cfg = STD_ATK[e.archetype] || STD_ATK.guard;
      const reach = e.weaponType ? Math.max(cfg.reach, 1.82) : cfg.reach;
      if (dx * e.facing > -0.2 && Math.abs(dx) < reach && Math.abs(S.player.z - e.z) < 0.78 && S.player.y < 1.1) {
        const dealtDmg = e.weaponType ? cfg.dmg : Math.max(8, cfg.dmg - 2);
        S.player.takeDamage(dealtDmg, dx >= 0 ? 1 : -1, cfg.heavy, e, cfg.heavy ? 1.25 : 1.0);
        e.attackHitDone = true;
        e.hitExprTimer = 0.45;
        if (e.archetype === 'heavy' || e.archetype === 'fatty') spawnDustRing(e.x + e.facing * 0.6, e.z);
        spawnHitSpark(S.player.x, 1.3, S.player.z, cfg.heavy ? 1.15 : 0.95);
        S.shakeTime = cfg.heavy ? 0.16 : 0.12;
        S.shakeMag = cfg.heavy ? 0.18 : 0.14;
      }
    }
    return;
  }

  if (e.onBike) {
    // Delivery Guy zooms across the lane on electric bike, then dismounts leaving bike as grabbable weapon!
    const dir = e.bikeRideDir || e.facing;
    e.facing = dir;
    e.vx = dir * 7.6;
    e.vz = Math.max(-2.2, Math.min(2.2, (S.player.z - e.z) * 1.8));
    if (e.bikeRideTimer > 1.85) {
      e.vx = 0; e.vz = 0;
      e.dismountBike(false);
    }
    return;
  }

  // Random weapon pickup AI when enemy is currently unarmed
  if (!e.weaponType) {
    if (e.targetPickup && !pickups.includes(e.targetPickup)) e.targetPickup = null;
    e.pickupCheckTimer -= dt;
    if (!e.targetPickup && e.pickupCheckTimer <= 0) {
      e.pickupCheckTimer = 0.45 + Math.random() * 0.45;
      let nearest = null;
      let bestDist = 7.5;
      for (let i = 0; i < pickups.length; i++) {
        const p = pickups[i];
        if (p.category !== 'weapon' || !p.grounded || p.pickupCooldown > 0) continue;
        const d = Math.hypot(p.x - e.x, p.z - e.z);
        if (d < bestDist) { bestDist = d; nearest = p; }
      }
      if (nearest && Math.random() < 0.65) e.targetPickup = nearest;
    }

    if (e.targetPickup) {
      const tp = e.targetPickup;
      const mx = tp.x - e.x;
      const mz = tp.z - e.z;
      const dist = Math.hypot(mx, mz);
      if (dist < 0.92) {
        const idx = pickups.indexOf(tp);
        if (idx !== -1) {
          entitiesGroup.remove(tp.group);
          pickups.splice(idx, 1);
          e.equipWeapon(tp.type, 999);
          sfx.pickup();
          spawnComicPopup('ARMED!', e.x, 2.35, e.z, '');
        }
        e.targetPickup = null;
        e.vx = 0; e.vz = 0;
        return;
      }
      e.facing = mx >= 0 ? 1 : -1;
      e.vx = (mx / dist) * (e.speed * 1.15);
      e.vz = (mz / dist) * (e.speed * 0.85);
      return;
    }
  } else {
    e.targetPickup = null;
  }

  const dx = S.player.x - e.x;
  const dz = S.player.z - e.z;
  const distXZ = Math.hypot(dx, dz);
  e.facing = dx >= 0 ? 1 : -1;
  const desired = e.archetype === 'boss' ? 1.7 : (e.weaponType ? 1.55 : 1.38);
  e.aiCooldown -= dt;

  // Latch running approach when far away from player; keep running until close or running-attack triggers
  const runStartDist = e.archetype === 'fatty' ? 4.4 : 3.9;
  if (Math.abs(dx) > runStartDist || distXZ > runStartDist + 0.6) {
    if (!e.runApproach) e.runAtkCheckTimer = 0.05;
    e.runApproach = true;
  } else if (Math.abs(dx) <= desired + 0.25 && Math.abs(dz) <= 0.55) {
    e.runApproach = false;
  }

  // Random running attack (or fatty jump-sit-smash) while sprinting in!
  if (e.runApproach && e.aiCooldown <= 0 && S.player.state !== 'dead') {
    e.runAtkCheckTimer -= dt;
    if (Math.abs(dx) >= 1.7 && Math.abs(dx) <= 4.3 && Math.abs(dz) < 0.9 && e.runAtkCheckTimer <= 0) {
      e.runAtkCheckTimer = 0.28 + Math.random() * 0.25;
      if (e.archetype === 'fatty' && e.smashCooldown <= 0 && Math.random() < 0.55) {
        e.runApproach = false;
        e.startSitSmash();
        return;
      }
      const runAtkChance = e.archetype === 'boss' ? 0.65 : (e.archetype === 'tactical' || e.archetype === 'delivery' ? 0.55 : 0.48);
      if (Math.random() < runAtkChance) {
        e.runApproach = false;
        e.startRunAttack();
        e.aiCooldown = 1.15 + Math.random() * 0.55;
        return;
      }
    }
  }

  if (Math.abs(dx) > desired || Math.abs(dz) > 0.45) {
    const tx = S.player.x - e.facing * (desired - 0.15);
    const mx = tx - e.x, mz = S.player.z - e.z;
    const d = Math.hypot(mx, mz) || 1;
    if (e.runApproach) {
      e.isRunning = true;
      const runMult = e.archetype === 'fatty' ? 1.65 : 1.75;
      e.vx = (mx / d) * (e.speed * runMult);
      e.vz = (mz / d) * (e.speed * 1.15);
    } else {
      e.vx = (mx / d) * e.speed;
      e.vz = (mz / d) * (e.speed * 0.72);
    }
  } else {
    e.vx = 0; e.vz = 0;
    e.runApproach = false;
    if (e.aiCooldown <= 0 && S.player.state !== 'dead') {
      if (e.archetype === 'fatty' && e.smashCooldown <= 0 && Math.random() < 0.50) {
        e.startSitSmash();
      } else {
        e.startAttack();
        e.aiCooldown = e.archetype === 'tactical' ? 0.85 : (e.archetype === 'boss' ? 0.88 : (e.archetype === 'delivery' ? 0.80 : 1.25));
      }
    }
  }
}

function updateApartmentIntro(dt, now) {
  if (S.introPhase === 'alarm') {
    S.introTimer -= dt;
    S.alarmSfxTimer -= dt;
    S.zzzPopupTimer -= dt;
    if (S.alarmSfxTimer <= 0) {
      S.alarmSfxTimer = 0.44;
      sfx.alarmRing();
      spawnComicPopup('RING!', alarmClockBasePos.x + 0.15, 1.85, alarmClockBasePos.z, '');
    }
    if (S.zzzPopupTimer <= 0) {
      S.zzzPopupTimer = 0.72;
      spawnComicPopup('Zzz...', 1.75, 1.95, -1.78, 'heal', 680);
    }

    // Vibrate & jump the red twin-bell alarm clock!
    const t = now * 0.001;
    const jumpH = Math.abs(Math.sin(t * 14.5)) * 0.36;
    alarmClockGroup.position.set(
      alarmClockBasePos.x + Math.sin(t * 88) * 0.038,
      alarmClockBasePos.y + jumpH,
      alarmClockBasePos.z + Math.cos(t * 72) * 0.02
    );
    alarmClockGroup.rotation.set(
      Math.cos(t * 64) * 0.16,
      0.25 + Math.sin(t * 48) * 0.14,
      Math.sin(t * 92) * 0.28
    );
    alarmBellHammer.rotation.z = Math.sin(t * 98) * 0.55;

    // Pose Jack lying asleep on his bed (head left on pillow, feet right)
    S.player.x = 2.98; S.player.y = 0.66; S.player.z = -1.78;
    S.player.rig.root.position.set(2.98, 0, -1.78);
    S.player.rig.body.position.y = 0.66;
    S.player.rig.body.rotation.y = Math.PI * 0.5;
    S.player.rig.setExpression('idle');
    S.player.rig.applyPose({
      bodyX: -1.52, bodyZ: 0.24,
      pelvisY: 1.06,
      torsoX: 0.06,
      headX: 0.14, headY: -0.20,
      armLX: -2.15, armLZ: -0.35, foreLX: -1.25,
      armRX: -0.45, armRZ: 0.35, foreRX: -1.25,
      legLX: -0.18, kneeLX: 0.34,
      legRX: -0.58, kneeRX: 1.05
    }, 0.88, false);

    if (S.introTimer <= 0) {
      S.introPhase = 'wakeup';
      S.introTimer = WAKEUP_DURATION;
      alarmClockGroup.position.set(alarmClockBasePos.x, alarmClockBasePos.y, alarmClockBasePos.z);
      alarmClockGroup.rotation.set(0, 0.25, 0);
      alarmBellHammer.rotation.z = 0;
      if (S.player.rig.hat) S.player.rig.hat.visible = true;
      sfx.jump();
      spawnComicPopup('WAKE UP!', 2.25, 2.35, -1.2, 'smash');
    }
    return;
  }

  if (S.introPhase === 'wakeup') {
    S.introTimer -= dt;
    const p = Math.min(1, Math.max(0, 1 - S.introTimer / WAKEUP_DURATION));
    S.player.x = 2.98 + p * 0.12;
    S.player.z = -1.78 + p * 1.98;
    S.player.y = 0.66 * (1 - p) + Math.sin(p * Math.PI) * 1.85;
    S.player.facing = 1;

    S.player.rig.root.position.set(S.player.x, 0, S.player.z);
    S.player.rig.body.position.y = S.player.y;
    const rotDecay = 1 - Math.min(1, p * 1.45);
    S.player.rig.body.rotation.y = Math.PI * 0.5 + (Math.PI * 0.36 - Math.PI * 0.5) * p;
    S.player.rig.setExpression('fight');
    S.player.rig.applyPose({
      bodyX: -1.52 * rotDecay, bodyZ: 0.24 * rotDecay,
      pelvisY: 1.12,
      torsoX: 0.16, headY: -0.28,
      legLX: -0.82, kneeLX: 1.18,
      legRX: 0.30, kneeRX: 0.72,
      armLX: -1.15, armLZ: -0.42, foreLX: -1.05,
      armRX: 0.32, armRZ: 0.45, foreRX: -0.95
    }, 0.55, false);

    if (S.introTimer <= 0) {
      S.introPhase = 'none';
      S.player.y = 0;
      S.player.vy = 0;
      S.player.state = 'idle';
      S.player.rig.body.position.y = 0;
      S.player.rig.body.rotation.set(0, Math.PI * 0.36, 0);
      S.player.rig.shadow.visible = true;
      spawnDustRing(S.player.x, S.player.z);
      document.getElementById('objective-text').textContent = 'BREAK DOOR 301!';
      document.getElementById('go-indicator').classList.add('active');
      sfx.goChime();
    }
  }
}

  Object.assign(DB, {
    WAVES,
    CORRIDOR_WAVES,
    LOBBY_WAVES,
    STREET_WAVES,
    resetInputs,
    clearWorld,
    resetApartmentEntities,
    spawnDoorDebris,
    enterLobbyScene,
    enterStreetScene,
    enterOfficeScene,
    startNewGame,
    useContinue,
    hideAllScreens,
    triggerCorridorWave,
    triggerLobbyWave,
    triggerStreetWave,
    triggerWave,
    updateStreetCars,
    explodePoliceCar,
    updateHUD,
    updateComboUI,
    checkPlayerAttacks,
    updateEnemyAI,
    updateApartmentIntro,
  });
})(window.DailyBrawl);
