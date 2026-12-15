// ===========================================================================
// MAIN GAME LOOP, AUTOMATED VERIFICATION API & STARTUP
// ===========================================================================
(function (DB) {
  'use strict';
  const S = DB.state;
  const {
    WAVES, CORRIDOR_WAVES, ELEVATOR_WAVES, LOBBY_WAVES, STREET_WAVES, TRAIN_WAVES,
    CITY_PLAZA_WAVES, TOWER_HALL_WAVES, GRAND_ELEVATOR_WAVES, OFFICE_ENTRANCE_WAVES, BOSS_ROOM_WAVES,
    keys, analogStick, sfx,
    camera, dirLight, skyPlane, skylineGroup, entitiesGroup, comicTextGroup,
    ambientPapers, props, pickups, projectiles, vfxList,
    punchingBagPivot, punchingBagState, sleepingDogGroup, exitDoor,
    divFrontWallData, elevatorDoorL, elevatorDoorR, corridorDoors, officeDoors, officeBossDoorL, officeBossDoorR,
    elevOutsideScrollGroup, elevLeftWallObj, elevRightWallObj, setElevatorDisplayFloor, ELEV_STORY_HEIGHT,
    lobbyElevDoorL, lobbyElevDoorR, lobbyRevolvingDoor,
    streetVendors, stationDoorL, stationDoorR, streetTrainGroup, trainSigGreen, trainSigAmber,
    trainCabGroup, trainOutsideScrollGroup, trainStrapPivots, trainGangwayDoors, TRAIN_TRACK_TILE,
    cityPigeons, towerEntryDoorL, towerEntryDoorR,
    towerGlobe, towerGlobeRing, towerLiftDoorL, towerLiftDoorR,
    grandElevScrollGroup, grandElevLeftWall, grandElevRightWall, grandElevChandelier, setGrandElevDisplay, GRAND_ELEV_TILE_H,
    entranceFishGroup, entranceExitDoorL, entranceExitDoorR,
    bossHeliGroup, bossHeliRotor, bossChandelier, setBossTickerText,
    resetInputs, clearWorld, enterElevatorScene, enterLobbyScene, enterStreetScene, enterTrainScene,
    enterCityPlazaScene, enterTowerHallScene, enterGrandElevatorScene, enterOfficeEntranceScene, enterOfficeScene, enterBossRoomScene,
    startNewGame,
    triggerCorridorWave, triggerElevatorWave, triggerLobbyWave, triggerStreetWave, triggerTrainWave,
    triggerCityWave, triggerTowerWave, triggerGrandElevWave, triggerEntranceWave, triggerWave,
    updateStreetCars, updateTrafficCars, explodePoliceCar,
    updateCityPlazaHazards, updateTowerHallHazards, updateGrandElevatorHazards, updateOfficeEntranceHazards, updateBossRoomHazards,
    updateApartmentChaos, updateElevatorChaos, updateLobbyChaos, updateStreetChaos, updateTrainChaos, updateOfficeChaos,
    updateHUD, updateComboUI, checkPlayerAttacks, updateEnemyAI, updateApartmentIntro,
    spawnPickup, spawnHitSpark, spawnFlyingPapers, spawnMoneyRain, spawnComicPopup, clearComicTexts,
    buildFruitProjectileMesh, drawPortrait, drawMiniLifeIcon, renderFrame, togglePause,
  } = DB;

let lastTime = performance.now();
function gameLoop(now) {
  requestAnimationFrame(gameLoop);
  const rawDt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  // Animate gentle ambient floating papers in the office air
  if (S.currentScene === 'office') {
    ambientPapers.forEach((ap) => {
      const tt = now * 0.0012 + ap.phase;
      ap.mesh.position.x = ap.baseX + Math.sin(tt * 1.1) * 0.45;
      ap.mesh.position.y = ap.baseY + Math.cos(tt * 1.4) * 0.22;
      ap.mesh.rotation.set(Math.sin(tt) * 0.7, tt * 0.5, Math.cos(tt * 1.3) * 0.5);
    });
    if (officeBossDoorL && officeBossDoorR) {
      const openOff = S.officeExitOpened ? 1.28 : 0;
      officeBossDoorL.position.z += (-0.2 - 0.68 - openOff - officeBossDoorL.position.z) * Math.min(1, rawDt * 6);
      officeBossDoorR.position.z += (-0.2 + 0.68 + openOff - officeBossDoorR.position.z) * Math.min(1, rawDt * 6);
    }
  } else {
    // Gentle breathing on sleeping corgi dog in apartment
    const breath = 1 + Math.sin(now * 0.0032) * 0.035;
    sleepingDogGroup.scale.set(1, breath, 1);
  }

  if (S.gameState === 'title') {
    const t = now * 0.00032;
    const tx = S.currentScene === 'apartment' ? (7.5 + Math.sin(t) * 4.5) : (6.5 + Math.sin(t) * 4.5);
    camera.position.set(tx, 4.25, 14.2);
    camera.lookAt(tx, 1.95, -0.4);
    skyPlane.position.x = tx;
    skylineGroup.position.x = tx * 0.45;
    renderFrame();
    return;
  }

  if (S.gameState !== 'playing') {
    renderFrame();
    return;
  }

  if (S.hitstopTimer > 0) {
    S.hitstopTimer -= rawDt;
    renderFrame();
    return;
  }

  const dt = rawDt;

  const activeDoors = S.currentScene === 'apartment' ? corridorDoors : officeDoors;
  if (activeDoors) {
    for (let i = 0; i < activeDoors.length; i++) {
      const d = activeDoors[i];
      if (d.openTimer > 0) d.openTimer -= dt;
      const targetRot = d.openTimer > 0 ? -1.25 : 0;
      d.pivot.rotation.y += (targetRot - d.pivot.rotation.y) * Math.min(1, dt * 10.0);
    }
  }

  // Apartment interactive punching bag, door shake & animated elevator doors
  if (S.currentScene === 'apartment') {
    punchingBagState.vel += (-punchingBagState.angle * 22 - punchingBagState.vel * 2.4) * dt;
    punchingBagState.angle += punchingBagState.vel * dt;
    punchingBagPivot.rotation.z = punchingBagState.angle;
    if (exitDoor.shakeTimer > 0) {
      exitDoor.shakeTimer -= dt;
      exitDoor.group.position.x = Math.sin(now * 0.09) * 0.07;
    } else {
      exitDoor.group.position.x = 0;
    }
    const targetElevOpen = (S.elevatorOpened && (!S.elevatorEntering || S.elevatorEnterTimer > 0.42)) ? 1 : 0;
    S.elevatorOpenProgress += (targetElevOpen - S.elevatorOpenProgress) * Math.min(1, dt * 6.0);
    if (elevatorDoorL && elevatorDoorR) {
      elevatorDoorL.position.x = -0.42 - S.elevatorOpenProgress * 0.78;
      elevatorDoorR.position.x = 0.42 + S.elevatorOpenProgress * 0.78;
    }

    // Fade foreground section of dividing wall transparent when walking out through Door 301!
    if (divFrontWallData) {
      const wallX = divFrontWallData.wallXAtZ(S.player ? S.player.z : 0);
      const wantFade = exitDoor.destroyed && S.player && (S.player.x >= wallX - 0.85 || (S.corridorEntered && S.player.x >= wallX - 1.15));
      const targetAlpha = wantFade ? 0.14 : 1.0;
      divFrontWallData.alpha += (targetAlpha - divFrontWallData.alpha) * Math.min(1, dt * 10.0);
      const a = divFrontWallData.alpha;
      const dw = a >= 0.98;
      for (let i = 0; i < divFrontWallData.mats.length; i++) {
        divFrontWallData.mats[i].uniforms.uAlpha.value = a;
        divFrontWallData.mats[i].depthWrite = dw;
      }
      for (let i = 0; i < divFrontWallData.lineMats.length; i++) {
        divFrontWallData.lineMats[i].opacity = a;
      }
    }
  } else if (S.currentScene === 'elevator') {
    if (S.elevPhase === 'riding') {
      S.elevScrollY += dt * 7.8;
      if (elevOutsideScrollGroup) {
        elevOutsideScrollGroup.position.y = S.elevScrollY % (ELEV_STORY_HEIGHT || 12.0);
      }
      S.elevRideTimer -= dt;
      if (S.elevRideTimer <= 0) {
        S.elevPhase = 'fighting';
        if (elevOutsideScrollGroup) elevOutsideScrollGroup.position.y = 0;
        sfx.elevatorDing();
        triggerElevatorWave(S.elevWave);
      }
    } else if (S.elevPhase === 'closing') {
      S.elevRideTimer -= dt;
      if (S.elevRideTimer <= 0) {
        S.elevPhase = 'riding';
        S.elevRideTimer = 1.65;
        const nextFloor = ELEVATOR_WAVES[S.elevWave] ? ELEVATOR_WAVES[S.elevWave].floor : 1;
        S.elevFloor = nextFloor;
        if (setElevatorDisplayFloor) setElevatorDisplayFloor(String(nextFloor), true, 'DESCENDING');
        document.getElementById('hud-stage').textContent = `ELEVATOR: LEVEL ${nextFloor}`;
        document.getElementById('objective-text').textContent = `DESCENDING TO LEVEL ${nextFloor}...`;
      }
    }
    const targetElevOpen = (S.elevPhase === 'fighting' || S.elevPhase === 'arrived') ? 1 : 0;
    S.elevDoorProgress += (targetElevOpen - S.elevDoorProgress) * Math.min(1, dt * 5.8);
    if (elevLeftWallObj) {
      const leftOpen = S.elevPhase === 'arrived' ? 0 : S.elevDoorProgress;
      elevLeftWallObj.doorA.position.z = elevLeftWallObj.zDoorMid - elevLeftWallObj.leafW * 0.5 - leftOpen * 1.28;
      elevLeftWallObj.doorB.position.z = elevLeftWallObj.zDoorMid + elevLeftWallObj.leafW * 0.5 + leftOpen * 1.28;
    }
    if (elevRightWallObj) {
      const rightOpen = S.elevDoorProgress;
      elevRightWallObj.doorA.position.z = elevRightWallObj.zDoorMid - elevRightWallObj.leafW * 0.5 - rightOpen * 1.28;
      elevRightWallObj.doorB.position.z = elevRightWallObj.zDoorMid + elevRightWallObj.leafW * 0.5 + rightOpen * 1.28;
    }
  } else if (S.currentScene === 'lobby') {
    if (lobbyRevolvingDoor) {
      lobbyRevolvingDoor.rotation.y += dt * (S.lobbyExitEntering ? 2.8 : 0.75);
    }
    const targetLobbyElevOpen = S.lobbyElevEnterTimer > 0.25 ? 1 : 0;
    S.lobbyElevDoorProgress += (targetLobbyElevOpen - S.lobbyElevDoorProgress) * Math.min(1, dt * 6.5);
    if (lobbyElevDoorL && lobbyElevDoorR) {
      lobbyElevDoorL.position.x = -0.42 - S.lobbyElevDoorProgress * 0.78;
      lobbyElevDoorR.position.x = 0.42 + S.lobbyElevDoorProgress * 0.78;
    }
  } else if (S.currentScene === 'street') {
    if (streetVendors) {
      for (let i = 0; i < streetVendors.length; i++) {
        const v = streetVendors[i];
        const tt = now * 0.004 + v.phase;
        v.group.position.y = v.baseY + Math.abs(Math.sin(tt)) * 0.03;
        const idleArmX = -0.65 + Math.sin(tt * 2.2) * 0.25;
        if (v.fruitSeller) {
          v.throwCooldown -= dt;
          v.throwAnim = Math.max(0, v.throwAnim - dt);
          const p = S.player;
          const dx = p ? p.x - v.x : 0;
          const dz = p ? p.z - v.z : 0;
          const inRange = p && p.state !== 'dead' && p.state !== 'entering' &&
            S.streetWave >= 1 && !S.streetExitOpened &&
            Math.abs(dx) >= 3.0 && Math.abs(dx) <= 12.0;
          v.group.rotation.y = inRange ? Math.atan2(dx, dz) : 0;
          const throwPose = v.throwAnim > 0
            ? Math.sin((1 - v.throwAnim / 0.32) * Math.PI)
            : 0;
          v.armR.rotation.x = idleArmX - throwPose * 0.9;

          if (inRange && v.throwCooldown <= 0) {
            const startX = v.x + Math.sign(dx) * 0.20;
            const startY = 1.58;
            const startZ = v.z + 0.30;
            const flightDx = p.x - startX;
            const flightDz = p.z - startZ;
            const flightDistance = Math.hypot(flightDx, flightDz);
            const flightTime = Math.min(1.25, Math.max(0.55, flightDistance / 10));
            const gravity = 10.4;
            const targetY = p.y + 0.8;
            const mesh = buildFruitProjectileMesh();
            mesh.position.set(startX, startY, startZ);
            entitiesGroup.add(mesh);
            projectiles.push({
              kind: 'fruit',
              x: startX,
              y: startY,
              z: startZ,
              vx: flightDx / flightTime,
              vy: (targetY - startY + 0.5 * gravity * flightTime * flightTime) / flightTime,
              vz: flightDz / flightTime,
              gravity,
              dir: flightDx >= 0 ? 1 : -1,
              mesh,
              life: flightTime + 0.45,
              fromEnemy: true,
              owner: v
            });
            v.throwCooldown = 2.35;
            v.throwAnim = 0.32;
            sfx.whoosh();
          }
        } else {
          v.armR.rotation.x = idleArmX;
        }
      }
    }
    const targetOpen = S.streetExitOpened ? 1 : 0;
    if (stationDoorL && stationDoorR) {
      const targetLX = 70.25 - 0.70 - targetOpen * 0.92;
      const targetRX = 70.25 + 0.70 + targetOpen * 0.92;
      stationDoorL.position.x += (targetLX - stationDoorL.position.x) * Math.min(1, dt * 6);
      stationDoorR.position.x += (targetRX - stationDoorR.position.x) * Math.min(1, dt * 6);
    }
    if (streetTrainGroup) {
      streetTrainGroup.position.y = 0.26 + Math.sin(now * 0.018) * 0.008;
    }
    if (trainSigGreen && trainSigAmber) {
      const blink = S.streetExitOpened && Math.floor(now * 0.004) % 2 === 0;
      trainSigGreen.material.color.setHex(S.streetExitOpened ? (blink ? 0x00ff88 : 0x00b85c) : 0x00e676);
      trainSigAmber.material.color.setHex(0x554210);
    }
  } else if (S.currentScene === 'train') {
    if (S.trainExitOpened) {
      S.trainSpeed = Math.max(0, S.trainSpeed - 18.0 * dt);
    }
    S.trainScrollX = (S.trainScrollX + S.trainSpeed * dt) % (TRAIN_TRACK_TILE || 24.0);
    if (trainOutsideScrollGroup) {
      trainOutsideScrollGroup.position.x = -S.trainScrollX;
    }
    if (trainCabGroup) {
      trainCabGroup.position.y = S.trainSpeed > 1.0 ? Math.sin(now * 0.022) * 0.012 : 0;
    }
    if (trainStrapPivots) {
      const swayAmp = S.trainSpeed > 1.0 ? 0.14 : 0.02;
      for (let i = 0; i < trainStrapPivots.length; i++) {
        const sp = trainStrapPivots[i];
        sp.rotation.z = Math.sin(now * 0.006 + sp.userData.phase) * swayAmp;
      }
    }
    if (trainGangwayDoors) {
      for (let i = 0; i < trainGangwayDoors.length; i++) {
        const gd = trainGangwayDoors[i];
        const target = gd.open ? 1.52 : 0;
        const targetL = -gd.leafW * 0.5 - target;
        const targetR = gd.leafW * 0.5 + target;
        gd.doorL.position.z += (targetL - gd.doorL.position.z) * Math.min(1, dt * 6.0);
        gd.doorR.position.z += (targetR - gd.doorR.position.z) * Math.min(1, dt * 6.0);
      }
    }
  } else if (S.currentScene === 'cityPlaza') {
    if (cityPigeons) {
      cityPigeons.forEach((pg) => {
        pg.position.y = pg.userData.baseY + Math.abs(Math.sin(now * 0.007 + pg.userData.phase)) * 0.08;
      });
    }
    if (towerEntryDoorL && towerEntryDoorR) {
      const openOff = S.cityExitOpened ? 1.35 : 0;
      towerEntryDoorL.position.x += (71.5 - 0.80 - openOff - towerEntryDoorL.position.x) * Math.min(1, dt * 6);
      towerEntryDoorR.position.x += (71.5 + 0.80 + openOff - towerEntryDoorR.position.x) * Math.min(1, dt * 6);
    }
  } else if (S.currentScene === 'towerHall') {
    if (towerGlobe) towerGlobe.rotation.y += dt * 0.65;
    if (towerGlobeRing) towerGlobeRing.rotation.z += dt * 0.95;
    if (towerLiftDoorL && towerLiftDoorR) {
      const openOff = S.towerExitOpened ? 1.25 : 0;
      towerLiftDoorL.position.z += (-0.4 - 0.68 - openOff - towerLiftDoorL.position.z) * Math.min(1, dt * 6);
      towerLiftDoorR.position.z += (-0.4 + 0.68 + openOff - towerLiftDoorR.position.z) * Math.min(1, dt * 6);
    }
  } else if (S.currentScene === 'grandElevator') {
    if (grandElevChandelier) {
      const swingAmt = S.grandElevEvent === 'turbo' ? 0.14 : 0.04;
      grandElevChandelier.rotation.z = Math.sin(now * 0.006) * swingAmt;
    }
    if (S.grandElevPhase === 'riding') {
      S.grandElevScrollY = (S.grandElevScrollY + dt * (S.grandElevSpeed || 42)) % (GRAND_ELEV_TILE_H || 18.0);
      if (grandElevScrollGroup) grandElevScrollGroup.position.y = -S.grandElevScrollY;
      S.grandElevRideTimer -= dt;
      const targetFl = GRAND_ELEVATOR_WAVES[S.grandElevWave] ? GRAND_ELEVATOR_WAVES[S.grandElevWave].floor : 88;
      S.grandElevDisplayFloor = Math.min(targetFl, Math.round(S.grandElevDisplayFloor + dt * 28));
      if (setGrandElevDisplay) setGrandElevDisplay(`${S.grandElevDisplayFloor}F`, 'ASCENDING FAST!', '#4ade80');
      if (S.grandElevRideTimer <= 0) {
        S.grandElevPhase = 'fighting';
        sfx.elevatorDing();
        triggerGrandElevWave(S.grandElevWave);
      }
    } else if (S.grandElevPhase === 'fighting') {
      S.grandElevScrollY = (S.grandElevScrollY + dt * (S.grandElevSpeed || 42)) % (GRAND_ELEV_TILE_H || 18.0);
      if (grandElevScrollGroup) grandElevScrollGroup.position.y = -S.grandElevScrollY;
    } else if (S.grandElevPhase === 'closing') {
      S.grandElevRideTimer -= dt;
      if (S.grandElevRideTimer <= 0) {
        S.grandElevPhase = 'riding';
        S.grandElevRideTimer = 1.45;
      }
    }
    const targetOpen = (S.grandElevPhase === 'fighting' || S.grandElevPhase === 'arrived') ? 1 : 0;
    S.grandElevDoorProgress += (targetOpen - S.grandElevDoorProgress) * Math.min(1, dt * 5.8);
    if (grandElevLeftWall) {
      const lOpen = S.grandElevPhase === 'arrived' ? 0 : S.grandElevDoorProgress;
      grandElevLeftWall.doorA.position.z = grandElevLeftWall.zDoorMid - grandElevLeftWall.leafW * 0.5 - lOpen * 1.28;
      grandElevLeftWall.doorB.position.z = grandElevLeftWall.zDoorMid + grandElevLeftWall.leafW * 0.5 + lOpen * 1.28;
    }
    if (grandElevRightWall) {
      const rOpen = S.grandElevDoorProgress;
      grandElevRightWall.doorA.position.z = grandElevRightWall.zDoorMid - grandElevRightWall.leafW * 0.5 - rOpen * 1.28;
      grandElevRightWall.doorB.position.z = grandElevRightWall.zDoorMid + grandElevRightWall.leafW * 0.5 + rOpen * 1.28;
    }
  } else if (S.currentScene === 'officeEntrance') {
    if (entranceFishGroup) {
      entranceFishGroup.children.forEach((fg) => {
        fg.position.x = fg.userData.baseX + Math.sin(now * 0.0022 + fg.userData.phase) * 0.35;
        fg.position.y = fg.userData.baseY + Math.cos(now * 0.003 + fg.userData.phase) * 0.12;
      });
    }
    if (entranceExitDoorL && entranceExitDoorR) {
      const openOff = S.entranceExitOpened ? 1.28 : 0;
      entranceExitDoorL.position.z += (-0.4 - 0.68 - openOff - entranceExitDoorL.position.z) * Math.min(1, dt * 6);
      entranceExitDoorR.position.z += (-0.4 + 0.68 + openOff - entranceExitDoorR.position.z) * Math.min(1, dt * 6);
    }
  } else if (S.currentScene === 'bossRoom') {
    if (bossHeliRotor) bossHeliRotor.rotation.y += dt * 18.0;
    if (bossHeliGroup) {
      bossHeliGroup.position.x = 14.0 + Math.sin(now * 0.0012) * 3.5;
      bossHeliGroup.position.y = 4.2 + Math.cos(now * 0.0025) * 0.25;
    }
    if (bossChandelier) bossChandelier.rotation.z = Math.sin(now * 0.004) * 0.03;
  }

  if (S.introPhase !== 'none') {
    updateApartmentIntro(dt, now);
  } else if (S.elevatorEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (67.35 - S.player.x) * 4.5);
    S.player.vz = (-0.66 - S.player.z) * 4.5;
    S.player.update(dt);
    S.elevatorEnterTimer -= dt;
    if (S.elevatorEnterTimer <= 0) {
      enterElevatorScene();
    }
  } else if (S.elevExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (16.6 - S.player.x) * 4.2);
    S.player.vz = (-1.65 - S.player.z) * 4.0;
    S.player.update(dt);
    S.elevExitTimer -= dt;
    if (S.elevExitTimer <= 0) {
      enterLobbyScene();
    }
  } else if (S.lobbyElevEnterTimer > 0) {
    S.lobbyElevEnterTimer -= dt;
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = (2.15 - S.player.x) * 3.8;
    S.player.vz = (0.0 - S.player.z) * 3.8;
    S.player.update(dt);
  } else if (S.lobbyExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (55.4 - S.player.x) * 4.2);
    S.player.vz = (-0.35 - S.player.z) * 4.2;
    S.player.update(dt);
    S.lobbyExitTimer -= dt;
    if (S.lobbyExitTimer <= 0) {
      enterStreetScene();
    }
  } else if (S.streetExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = (70.25 - S.player.x) * 3.8;
    S.player.vz = (-2.6 - S.player.z) * 3.8;
    S.player.update(dt);
    S.streetExitTimer -= dt;
    if (S.streetExitTimer <= 0) {
      enterTrainScene();
    }
  } else if (S.trainExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.update(dt);
    S.trainExitTimer -= dt;
    if (S.trainExitTimer <= 0) {
      enterCityPlazaScene();
    }
  } else if (S.cityExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = (71.5 - S.player.x) * 3.8;
    S.player.vz = (-1.6 - S.player.z) * 3.8;
    S.player.update(dt);
    S.cityExitTimer -= dt;
    if (S.cityExitTimer <= 0) {
      enterTowerHallScene();
    }
  } else if (S.towerExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (59.2 - S.player.x) * 4.0);
    S.player.vz = (-0.4 - S.player.z) * 4.0;
    S.player.update(dt);
    S.towerExitTimer -= dt;
    if (S.towerExitTimer <= 0) {
      enterGrandElevatorScene();
    }
  } else if (S.grandElevExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (16.6 - S.player.x) * 4.2);
    S.player.vz = (-1.65 - S.player.z) * 4.0;
    S.player.update(dt);
    S.grandElevExitTimer -= dt;
    if (S.grandElevExitTimer <= 0) {
      enterOfficeEntranceScene();
    }
  } else if (S.entranceExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (56.6 - S.player.x) * 4.2);
    S.player.vz = (-0.4 - S.player.z) * 4.0;
    S.player.update(dt);
    S.entranceExitTimer -= dt;
    if (S.entranceExitTimer <= 0) {
      enterOfficeScene();
    }
  } else if (S.officeExitEntering) {
    S.player.isRunning = false;
    S.player.facing = 1;
    S.player.vx = Math.max(0, (56.8 - S.player.x) * 4.2);
    S.player.vz = (-0.2 - S.player.z) * 4.0;
    S.player.update(dt);
    S.officeExitTimer -= dt;
    if (S.officeExitTimer <= 0) {
      enterBossRoomScene();
    }
  } else {
    if (S.player.sp < S.player.maxSp) {
      S.player.sp = Math.min(S.player.maxSp, S.player.sp + dt * 3.8);
      document.getElementById('player-sp-fill').style.width = `${(S.player.sp / S.player.maxSp) * 100}%`;
    }
    if (S.comboCount > 0) {
      S.comboResetTimer -= dt;
      if (S.comboResetTimer <= 0) { S.comboCount = 0; updateComboUI(); }
    }

    if (S.player.state === 'grab') {
      let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      let iz = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      if (ix === 0 && iz === 0 && (analogStick.x !== 0 || analogStick.y !== 0)) {
        ix = analogStick.x;
        iz = analogStick.y;
      }
      if (Math.abs(ix) > 0.15) S.player.facing = ix > 0 ? 1 : -1;
      if (Math.hypot(ix, iz) > 0.15) {
        S.player.grabThrowDirX = ix;
        S.player.grabThrowDirZ = iz;
      }
      S.player.isRunning = false;
      S.player.vx = 0;
      S.player.vz = 0;
    } else if (S.player.state === 'idle' || S.player.state === 'walk' || S.player.state === 'jump') {
      let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      let iz = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      if (ix !== 0 && iz !== 0) { ix *= 0.7071; iz *= 0.7071; }
      if (ix === 0 && iz === 0 && (analogStick.x !== 0 || analogStick.y !== 0)) {
        ix = analogStick.x;
        iz = analogStick.y;
      }
      const moveMag = Math.hypot(ix, iz);
      // Running is latched: once started it continues until the player stops moving (idle) or gets hit
      if ((keys.run || S.touchRunActive) && moveMag > 0.12) S.player.runLatched = true;
      if (moveMag <= 0.12) S.player.runLatched = false;
      const wantRun = S.player.runLatched && moveMag > 0.12;
      S.player.isRunning = wantRun;
      const speedMult = wantRun ? 1.58 : 1.0;
      S.player.vx = ix * S.player.speed * speedMult;
      S.player.vz = iz * S.player.speed * speedMult;
      if (Math.abs(ix) > 0.08) S.player.facing = ix > 0 ? 1 : -1;
      if (S.player.pickupTimer > 0) { S.player.vx = 0; S.player.vz = 0; S.player.isRunning = false; S.player.runLatched = false; }

      // Walking right up against a standing enemy grabs them cleanly (skip when sprinting so Shift+Attack runs smoothly)!
      if (moveMag > 0.15 && !wantRun && !(S.player.pickupTimer > 0) && S.player.isGrounded() && S.player.grabCooldown <= 0) {
        for (let gi = 0; gi < S.enemies.length; gi++) {
          const ge = S.enemies[gi];
          if (ge.state === 'dead' || ge.state === 'knockdown' || ge.state === 'grabbed' || ge.state === 'entering' ||
              ge.archetype === 'boss' || ge.archetype === 'trainBoss' || ge.archetype === 'towerBoss' || ge.archetype === 'ceoBoss' ||
              ge.wallPhase !== 'none' || !ge.isGrounded() || ge.invulnTimer > 0) continue;
          const dx = ge.x - S.player.x;
          const dz = Math.abs(ge.z - S.player.z);
          if (Math.abs(dx) < 0.88 && dz < 0.50 && dx * S.player.facing >= -0.25) {
            S.player.state = 'grab';
            S.player.grabTarget = ge;
            S.player.grabTimer = 2.2;
            S.player.facing = dx >= 0 ? 1 : -1;
            S.player.grabThrowDirX = S.player.facing;
            S.player.grabThrowDirZ = 0;
            S.player.vx = 0;
            S.player.vz = 0;
            S.player.isRunning = false;
            ge.state = 'grabbed';
            ge.vx = 0; ge.vz = 0; ge.y = 0;
            ge.facing = -S.player.facing;
            ge.x = S.player.x + S.player.facing * 0.80;
            ge.z = S.player.z;
            sfx.pickup();
            spawnComicPopup('GRAB!', ge.x, 2.25, ge.z, '');
            break;
          }
        }
      }
    } else {
      S.player.isRunning = false;
      if (S.player.state === 'hurt' || S.player.state === 'knockdown' || S.player.state === 'dead' || S.player.state === 'grab' || S.player.state === 'throw') S.player.runLatched = false;
      if (S.player.state === 'attack') {
        if (S.player.isJumpKick || S.player.isRunKick) {
          S.player.vx *= Math.pow(S.player.isRunKick ? 0.55 : 0.82, dt);
          S.player.vz *= Math.pow(0.50, dt);
        } else {
          S.player.vx = 0;
          S.player.vz = 0;
        }
      } else if (S.player.state === 'special') {
        S.player.vx = S.player.facing * 2.4; S.player.vz = 0;
      }
    }

    S.player.update(dt);
    checkPlayerAttacks();
  }
  drawPortrait('portrait-player', 'jack', S.player.rig.currentExpr || 'idle');
  if (S.lastHitEnemy) drawPortrait('portrait-enemy', S.lastHitEnemy.archetype, S.lastHitEnemy.rig.currentExpr || 'idle');

  if (S.player.hp <= 0 && S.player.deadRemoveTimer > 1.0) {
    S.lives--;
    if (S.lives > 0) {
      S.player.hp = S.player.maxHp; S.player.sp = S.player.maxSp;
      S.player.state = 'idle'; S.player.deadRemoveTimer = 0;
      S.player.invulnTimer = 2.0; S.player.rig.root.visible = true;
      updateHUD();
    } else {
      S.gameState = 'gameover';
      resetInputs();
      document.getElementById('go-score').textContent = String(S.score).padStart(7, '0');
      document.getElementById('go-combo').textContent = `${S.maxCombo} HITS`;
      document.getElementById('gameover-title').textContent = S.credits > 0 ? 'CONTINUE?' : 'GAME OVER';
      document.getElementById('gameover-sub').textContent = `CREDITS REMAINING: 0${S.credits}`;
      document.getElementById('btn-continue').style.display = S.credits > 0 ? 'inline-block' : 'none';
      document.getElementById('screen-gameover').classList.remove('hidden');
    }
  }

  for (let i = S.enemies.length - 1; i >= 0; i--) {
    const e = S.enemies[i];
    updateEnemyAI(e, dt);
    e.update(dt);
    if (e.isThrownProjectile && (e.state === 'knockdown' || e.state === 'dead') && e.wallPhase === 'none') {
      for (let j = 0; j < S.enemies.length; j++) {
        const other = S.enemies[j];
        if (other === e || other.state === 'dead' || other.state === 'grabbed' || other.state === 'entering' || other.wallPhase !== 'none') continue;
        if (e.thrownHitSet && e.thrownHitSet.has(other)) continue;
        if (Math.abs(other.x - e.x) < 1.05 && Math.abs(other.z - e.z) < 0.85 && Math.abs(other.y - e.y) < 1.65) {
          if (!e.thrownHitSet) e.thrownHitSet = new Set();
          e.thrownHitSet.add(other);
          const kDir = Math.abs(e.vx) > 0.5 ? Math.sign(e.vx) : (other.x >= e.x ? 1 : -1);
          const chainKnockScale = e.isRunKickLaunch ? 1.15 : 0.72;
          other.takeDamage(e.isRunKickLaunch ? 18 : 16, kDir, true, S.player, chainKnockScale);
          spawnHitSpark(other.x, 1.15, other.z, 1.15);
          spawnComicPopup('CRASH!', other.x, 2.3, other.z, 'smash');
          S.score += 200;
          S.comboCount++;
          S.maxCombo = Math.max(S.maxCombo, S.comboCount);
          S.comboResetTimer = 2.2;
          updateComboUI();
          updateHUD();
          S.shakeTime = 0.12;
          S.shakeMag = 0.13;
        }
      }
    }
    if (e.state === 'dead' && e.deadRemoveTimer > 1.15) {
      entitiesGroup.remove(e.rig.root);
      S.enemies.splice(i, 1);
      S.score += (e.archetype === 'boss' || e.archetype === 'trainBoss' || e.archetype === 'towerBoss' || e.archetype === 'ceoBoss') ? 2500 : 500;
      if (Math.random() < 0.3 && e.archetype !== 'boss' && e.archetype !== 'ceoBoss') {
        const dropType = S.currentScene === 'apartment'
          ? (Math.random() < 0.65 ? 'food' : 'newspaper')
          : (S.currentScene === 'elevator'
            ? (e.archetype === 'workerLadder' ? 'ladder'
              : (e.archetype === 'workerDrill' ? 'drill'
                : (e.archetype === 'oldman' ? 'cane'
                  : (e.archetype === 'umbrellaWoman' ? 'umbrella' : 'food'))))
            : (S.currentScene === 'train'
              ? (e.archetype === 'businessman' ? 'briefcase'
                : (e.archetype === 'workerLadder' ? 'ladder'
                  : (e.archetype === 'workerDrill' ? 'drill'
                    : (e.archetype === 'oldman' ? 'cane'
                      : (e.archetype === 'umbrellaWoman' ? 'umbrella' : 'hotdog')))))
              : (S.currentScene === 'cityPlaza'
                ? (e.archetype === 'scooterBro' ? 'giantMug' : (e.archetype === 'barista' ? 'tray' : 'hotdog'))
                : (S.currentScene === 'towerHall' || S.currentScene === 'grandElevator'
                  ? (e.archetype === 'receptionist' ? 'clipboard' : (e.archetype === 'intern' ? 'keyboard' : 'food'))
                  : (S.currentScene === 'officeEntrance' || S.currentScene === 'bossRoom'
                    ? (e.archetype === 'intern' ? 'keyboard' : 'food')
                    : (S.currentScene === 'lobby'
                      ? (Math.random() < 0.65 ? 'food' : 'mop')
                      : (S.currentScene === 'street'
                        ? (e.archetype === 'hotdogger' ? 'spatula'
                          : (e.archetype === 'skewer' ? 'skewer'
                            : (e.archetype === 'police' ? 'policerod' : 'hotdog')))
                        : (Math.random() < 0.5 ? 'food' : 'stapler'))))))));
        spawnPickup(dropType, e.x, e.z, null, true);
      }
      updateHUD();
    }
  }

  if (S.currentScene === 'apartment') {
    updateApartmentChaos(dt, now);
    if (exitDoor.destroyed && S.introPhase === 'none' && !S.corridorEntered && S.player.x >= 20.15) {
      S.corridorEntered = true;
      S.camLockMaxX = CORRIDOR_WAVES[0].lockX;
      document.getElementById('hud-stage').textContent = 'ROUND 1: APARTMENT CORRIDOR';
      document.getElementById('objective-text').textContent = 'DEFEAT NEIGHBORS!';
      spawnComicPopup('CORRIDOR!', 21.8, 2.5, 0.0, 'smash');
    }

    if (S.corridorEntered) {
      if (!S.corridorWaveActive && S.corridorWave < CORRIDOR_WAVES.length && S.player.x >= CORRIDOR_WAVES[S.corridorWave].triggerX) {
        triggerCorridorWave(S.corridorWave);
      } else if (S.corridorWaveActive && S.enemies.length === 0) {
        S.corridorWaveActive = false;
        S.corridorWave++;
        if (S.corridorWave >= CORRIDOR_WAVES.length) {
          S.elevatorOpened = true;
          S.camLockMaxX = 62.5;
          sfx.elevatorDing();
          sfx.goChime();
          document.getElementById('objective-text').textContent = 'ENTER ELEVATOR!';
          document.getElementById('go-indicator').classList.add('active');
          spawnComicPopup('ELEVATOR!', 64.5, 2.5, -0.3, 'smash');
          updateHUD();
        } else {
          S.camLockMaxX = CORRIDOR_WAVES[S.corridorWave].lockX;
          document.getElementById('objective-text').textContent = 'GO RIGHT!';
          document.getElementById('go-indicator').classList.add('active');
          sfx.goChime();
          updateHUD();
        }
      }

      if (S.elevatorOpened && !S.elevatorEntering && S.player.x >= 65.85 && Math.abs(S.player.z + 0.35) < 1.35) {
        if (S.player.state === 'grab') S.player.releaseGrab();
        S.elevatorEntering = true;
        S.elevatorEnterTimer = 1.05;
        resetInputs();
        S.player.state = 'idle';
        S.player.vx = 0; S.player.vz = 0;
        sfx.elevatorDing();
        document.getElementById('go-indicator').classList.remove('active');
      }
    }
  } else if (S.currentScene === 'elevator') {
    updateElevatorChaos(dt);
    if (S.elevPhase === 'fighting' && S.enemies.length === 0) {
      S.elevWave++;
      if (S.elevWave < ELEVATOR_WAVES.length) {
        S.elevPhase = 'closing';
        S.elevRideTimer = 0.65;
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'DOORS CLOSING...';
      } else {
        S.elevPhase = 'arrived';
        S.elevExitOpened = true;
        if (setElevatorDisplayFloor) setElevatorDisplayFloor('G', false, 'GROUND');
        sfx.elevatorDing();
        document.getElementById('hud-stage').textContent = 'ELEVATOR: GROUND FLOOR';
        document.getElementById('objective-text').textContent = 'EXIT TO LOBBY!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('GROUND FLOOR!', 9.0, 2.75, -1.8, 'smash');
        updateHUD();
      }
    }
    if (S.elevExitOpened && !S.elevExitEntering && S.player.x >= 14.35 && S.player.z <= -0.55) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.elevExitEntering = true;
      S.elevExitTimer = 0.72;
      resetInputs();
      S.player.state = 'idle';
      S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'lobby') {
    updateLobbyChaos(dt);
    if (!S.lobbyWaveActive && S.lobbyWave < LOBBY_WAVES.length && S.player.x >= LOBBY_WAVES[S.lobbyWave].triggerX) {
      triggerLobbyWave(S.lobbyWave);
    } else if (S.lobbyWaveActive && S.enemies.length === 0) {
      S.lobbyWaveActive = false;
      S.lobbyWave++;
      if (S.lobbyWave >= LOBBY_WAVES.length) {
        S.lobbyExitOpened = true;
        S.camLockMaxX = 48.0;
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'EXIT LOBBY!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('EXIT!', 52.4, 2.5, -0.3, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = LOBBY_WAVES[S.lobbyWave].lockX;
        document.getElementById('objective-text').textContent = 'GO RIGHT!';
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
        updateHUD();
      }
    }

    if (S.lobbyExitOpened && !S.lobbyExitEntering && S.player.x >= 53.1 && Math.abs(S.player.z + 0.35) < 1.45) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.lobbyExitEntering = true;
      S.lobbyExitTimer = 0.78;
      resetInputs();
      S.player.state = 'idle';
      S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'street') {
    updateStreetCars(dt);
    updateTrafficCars(dt);
    updateStreetChaos(dt, now);
    const carDriving = S.streetCars && S.streetCars.some((c) => c.phase === 'driving');
    if (!S.streetWaveActive && S.streetWave < STREET_WAVES.length && S.player.x >= STREET_WAVES[S.streetWave].triggerX) {
      triggerStreetWave(S.streetWave);
    } else if (S.streetWaveActive && S.enemies.length === 0 && !carDriving) {
      S.streetWaveActive = false;
      S.streetWave++;
      if (S.streetWave >= STREET_WAVES.length) {
        S.streetExitOpened = true;
        S.camLockMaxX = 73.5;
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'BOARD TRAIN!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('STATION!', 70.25, 2.7, -1.2, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = STREET_WAVES[S.streetWave].lockX;
        document.getElementById('objective-text').textContent = 'GO RIGHT!';
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
        updateHUD();
      }
    }

    if (S.streetExitOpened && !S.streetExitEntering && S.player.x >= 68.1 && S.player.x <= 72.4 && S.player.z <= -0.85) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.streetExitEntering = true;
      S.streetExitTimer = 0.85;
      resetInputs();
      S.player.state = 'idle';
      S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'train') {
    updateTrainChaos(dt);
    if (!S.trainWaveActive && S.trainWave < TRAIN_WAVES.length && S.player.x >= TRAIN_WAVES[S.trainWave].triggerX) {
      triggerTrainWave(S.trainWave);
    } else if (S.trainWaveActive && S.enemies.length === 0) {
      S.trainWaveActive = false;
      const cleared = TRAIN_WAVES[S.trainWave];
      if (cleared && cleared.unlockGangway !== undefined && trainGangwayDoors && trainGangwayDoors[cleared.unlockGangway]) {
        const gd = trainGangwayDoors[cleared.unlockGangway];
        gd.open = true;
        if (gd.goLamp && gd.goLamp.material && gd.goLamp.material.uniforms) {
          gd.goLamp.material.uniforms.uColor.value.setHex(0x22c55e);
        }
        spawnComicPopup('DOOR OPEN!', gd.x, 2.75, 0, 'smash');
      }
      S.trainWave++;
      if (S.trainWave >= TRAIN_WAVES.length) {
        S.trainExitOpened = true;
        S.trainExitEntering = true;
        S.trainExitTimer = 1.65;
        resetInputs();
        S.player.state = 'idle'; S.player.vx = 0; S.player.vz = 0;
        sfx.victory();
        document.getElementById('objective-text').textContent = 'ARRIVING AT CITY PLAZA!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('DRIVER KO!', 106.0, 2.8, 0.2, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = TRAIN_WAVES[S.trainWave].lockX;
        document.getElementById('objective-text').textContent = 'GO RIGHT!';
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
        updateHUD();
      }
    }
  } else if (S.currentScene === 'cityPlaza') {
    updateCityPlazaHazards(dt, now);
    if (!S.cityWaveActive && S.cityWave < CITY_PLAZA_WAVES.length && S.player.x >= CITY_PLAZA_WAVES[S.cityWave].triggerX) {
      triggerCityWave(S.cityWave);
    } else if (S.cityWaveActive && S.enemies.length === 0) {
      S.cityWaveActive = false;
      S.cityWave++;
      if (S.cityWave >= CITY_PLAZA_WAVES.length) {
        S.cityExitOpened = true;
        S.camLockMaxX = 72.5;
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'ENTER APEX TOWER!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('APEX TOWER!', 71.5, 2.7, -1.2, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = CITY_PLAZA_WAVES[S.cityWave].lockX;
        document.getElementById('objective-text').textContent = 'GO RIGHT!';
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
        updateHUD();
      }
    }
    if (S.cityExitOpened && !S.cityExitEntering && S.player.x >= 69.8 && S.player.x <= 73.2 && S.player.z <= -0.6) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.cityExitEntering = true;
      S.cityExitTimer = 0.85;
      resetInputs();
      S.player.state = 'idle'; S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'towerHall') {
    updateTowerHallHazards(dt, now);
    if (!S.towerWaveActive && S.towerWave < TOWER_HALL_WAVES.length && S.player.x >= TOWER_HALL_WAVES[S.towerWave].triggerX) {
      triggerTowerWave(S.towerWave);
    } else if (S.towerWaveActive && S.enemies.length === 0) {
      S.towerWaveActive = false;
      S.towerWave++;
      if (S.towerWave >= TOWER_HALL_WAVES.length) {
        S.towerExitOpened = true;
        S.camLockMaxX = 56.5;
        sfx.elevatorDing();
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'BOARD SKY LIFT!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('SKY LIFT!', 58.2, 2.7, -0.4, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = TOWER_HALL_WAVES[S.towerWave].lockX;
        document.getElementById('objective-text').textContent = 'GO RIGHT!';
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
        updateHUD();
      }
    }
    if (S.towerExitOpened && !S.towerExitEntering && S.player.x >= 57.2 && Math.abs(S.player.z + 0.4) < 1.35) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.towerExitEntering = true;
      S.towerExitTimer = 0.85;
      resetInputs();
      S.player.state = 'idle'; S.player.vx = 0; S.player.vz = 0;
      sfx.elevatorDing();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'grandElevator') {
    updateGrandElevatorHazards(dt, now);
    if (S.grandElevPhase === 'fighting' && S.enemies.length === 0) {
      S.grandElevWave++;
      if (S.grandElevWave < GRAND_ELEVATOR_WAVES.length) {
        S.grandElevPhase = 'closing';
        S.grandElevRideTimer = 0.65;
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'BLASTING HIGHER...';
      } else {
        S.grandElevPhase = 'arrived';
        S.grandElevExitOpened = true;
        if (setGrandElevDisplay) setGrandElevDisplay('88F', 'ARRIVED!', '#4ade80');
        sfx.elevatorDing();
        document.getElementById('hud-stage').textContent = 'SKY LIFT: 88F ARRIVED';
        document.getElementById('objective-text').textContent = 'EXIT TO FLOOR 88!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('88F ARRIVED!', 9.0, 2.75, -1.8, 'smash');
        updateHUD();
      }
    }
    if (S.grandElevExitOpened && !S.grandElevExitEntering && S.player.x >= 14.35 && S.player.z <= -0.55) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.grandElevExitEntering = true;
      S.grandElevExitTimer = 0.72;
      resetInputs();
      S.player.state = 'idle'; S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'officeEntrance') {
    updateOfficeEntranceHazards(dt, now);
    if (!S.entranceWaveActive && S.entranceWave < OFFICE_ENTRANCE_WAVES.length && S.player.x >= OFFICE_ENTRANCE_WAVES[S.entranceWave].triggerX) {
      triggerEntranceWave(S.entranceWave);
    } else if (S.entranceWaveActive && S.enemies.length === 0) {
      S.entranceWaveActive = false;
      S.entranceWave++;
      if (S.entranceWave >= OFFICE_ENTRANCE_WAVES.length) {
        S.entranceExitOpened = true;
        S.camLockMaxX = 53.0;
        sfx.goChime();
        document.getElementById('objective-text').textContent = 'ENTER CUBICLES!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('CUBICLES!', 55.8, 2.6, -0.4, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = OFFICE_ENTRANCE_WAVES[S.entranceWave].lockX;
        document.getElementById('objective-text').textContent = 'GO RIGHT!';
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
        updateHUD();
      }
    }
    if (S.entranceExitOpened && !S.entranceExitEntering && S.player.x >= 54.6 && Math.abs(S.player.z + 0.4) < 1.35) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.entranceExitEntering = true;
      S.entranceExitTimer = 0.80;
      resetInputs();
      S.player.state = 'idle'; S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  } else if (S.currentScene === 'bossRoom') {
    updateBossRoomHazards(dt, now);
    if (S.bossWaveActive && S.enemies.length === 0 && S.bossVictoryTimer <= 0) {
      S.bossWaveActive = false;
      S.bossVictoryTimer = 1.85;
      spawnMoneyRain(12.5, 0.8, 0.2, 28);
      if (setBossTickerText) setBossTickerText('NEW CEO: JACK!! $$$', '#fde047');
      spawnComicPopup('PROMOTED!!', 12.5, 2.8, 0.2, 'smash');
      sfx.cashRegister();
      sfx.victory();
      document.getElementById('objective-text').textContent = 'YOU ARE THE CEO!';
    }
    if (S.bossVictoryTimer > 0) {
      S.bossVictoryTimer -= dt;
      if (S.bossVictoryTimer <= 0) {
        S.gameState = 'victory';
        resetInputs();
        document.getElementById('vic-score').textContent = String(S.score).padStart(7, '0');
        document.getElementById('vic-combo').textContent = `${S.maxCombo} HITS`;
        document.getElementById('screen-victory').classList.remove('hidden');
      }
    }
  } else if (S.currentScene === 'office') {
    updateOfficeChaos(dt);
    if (!S.waveActive && S.currentWave < WAVES.length && S.player.x >= WAVES[S.currentWave].triggerX) {
      triggerWave(S.currentWave);
    } else if (S.waveActive && S.enemies.length === 0) {
      S.waveActive = false;
      S.currentWave++;
      if (S.currentWave >= WAVES.length) {
        S.officeExitOpened = true;
        S.camLockMaxX = 53.5;
        sfx.goChime();
        document.getElementById('objective-hud').style.opacity = '1';
        document.getElementById('objective-text').textContent = 'ENTER CEO SUITE!';
        document.getElementById('go-indicator').classList.add('active');
        spawnComicPopup('CEO SUITE!', 56.0, 2.7, -0.2, 'smash');
        updateHUD();
      } else {
        S.camLockMaxX = WAVES[S.currentWave].lockX;
        document.getElementById('go-indicator').classList.add('active');
        sfx.goChime();
      }
    }
    if (S.officeExitOpened && !S.officeExitEntering && S.player.x >= 55.2 && Math.abs(S.player.z + 0.2) < 1.5) {
      if (S.player.state === 'grab') S.player.releaseGrab();
      S.officeExitEntering = true;
      S.officeExitTimer = 0.85;
      resetInputs();
      S.player.state = 'idle'; S.player.vx = 0; S.player.vz = 0;
      sfx.goChime();
      document.getElementById('go-indicator').classList.remove('active');
    }
  }

  if (DB.updateStageSpectacles) DB.updateStageSpectacles(dt, now);

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const pr = projectiles[i];
    pr.x += pr.vx * dt;
    if (pr.vy !== undefined) {
      pr.y += pr.vy * dt;
      pr.vy -= pr.gravity * dt;
    }
    if (pr.vz !== undefined) pr.z += pr.vz * dt;
    pr.life -= dt;
    pr.mesh.position.set(pr.x, pr.y, pr.z);
    if (!pr.bullet) pr.mesh.rotation.z -= pr.dir * dt * 16;
    let hit = false;
    if (pr.fromEnemy) {
      const p = S.player;
      const fruit = pr.kind === 'fruit' || !!pr.lob;
      const heightHit = !fruit || Math.abs(pr.y - (p ? p.y + 0.8 : 0)) < 0.95;
      if (p && p.state !== 'dead' && p.invulnTimer <= 0 && Math.abs(p.x - pr.x) < 0.85 && Math.abs(p.z - pr.z) < 0.72 && p.y < 1.35 && heightHit) {
        p.takeDamage(pr.dmg || (fruit ? 9 : 16), pr.dir, !fruit, pr.owner || null, fruit ? 0.75 : 1.45);
        spawnHitSpark(p.x, p.y + 1.0, p.z, fruit ? 0.95 : 1.35);
        spawnComicPopup(pr.popup || (fruit ? 'SPLAT!' : 'CLANG!'), p.x, p.y + 2.0, p.z, 'smash');
        S.shakeTime = fruit ? 0.08 : 0.16;
        S.shakeMag = fruit ? 0.08 : 0.18;
        hit = true;
      }
    } else {
      for (const e of S.enemies) {
        if (e.state === 'dead') continue;
        if (Math.abs(e.x - pr.x) < 1.0 && Math.abs(e.z - pr.z) < 0.85) {
          const bul = Boolean(pr.bullet);
          e.takeDamage(pr.dmg || 38, pr.dir, !bul, S.player);
          spawnHitSpark(e.x, 1.35, e.z, bul ? 0.8 : 1.4);
          if (!bul) {
            spawnComicPopup(pr.popup || 'SMASH!', e.x, 2.4, e.z, 'smash');
            spawnFlyingPapers(e.x, 1.0, e.z, 5);
          }
          S.score += bul ? 60 : 400;
          if (!bul) { S.hitstopTimer = 0.065; S.shakeTime = 0.16; S.shakeMag = 0.18; }
          hit = true; break;
        }
      }
      if (!hit && S.currentScene === 'street' && S.streetCars) {
        for (const car of S.streetCars) {
          if (car.phase !== 'parked') continue;
          if (Math.abs(car.x - pr.x) < 1.75 && Math.abs(car.z - pr.z) < 1.15) {
            car.hp -= 38; car.shakeTimer = 0.2;
            spawnHitSpark(pr.x, 1.0, car.z, 1.3);
            spawnComicPopup('CLANG!', car.x, 2.0, car.z, 'smash');
            sfx.hitHeavy();
            if (car.hp <= 0) explodePoliceCar(car);
            hit = true; break;
          }
        }
      }
    }
    if (hit || pr.life <= 0 || ((pr.kind === 'fruit' || pr.lob) && pr.y < 0.1)) {
      entitiesGroup.remove(pr.mesh);
      projectiles.splice(i, 1);
    }
  }

  props.forEach((p) => {
    if (p.shakeTimer > 0) { p.shakeTimer -= dt; p.group.position.x = p.x + Math.sin(now * 0.08) * 0.12; }
    else p.group.position.x = p.x;
  });
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i];
    if (p.pickupCooldown > 0) p.pickupCooldown -= dt;
    if (!p.grounded) {
      p.vy -= 18.0 * dt;
      p.x = Math.max(S.worldMinX, Math.min(S.worldMaxX, p.x + p.vx * dt));
      p.z = Math.max(-1.65, Math.min(3.45, p.z + p.vz * dt));
      p.y += p.vy * dt;
      if (p.y <= 0) {
        if (Math.abs(p.vy) > 2.2) {
          p.y = 0;
          p.vy = Math.abs(p.vy) * 0.42;
          p.vx *= 0.55;
          p.vz *= 0.55;
        } else {
          p.y = 0; p.vy = 0; p.vx = 0; p.vz = 0;
          p.grounded = true;
        }
      }
      p.group.position.set(p.x, 0, p.z);
    }
    if (p.expires && p.grounded) {
      p.lifeTimer = (p.lifeTimer || 0) + dt;
      if (p.lifeTimer >= 10.0) {
        entitiesGroup.remove(p.group);
        pickups.splice(i, 1);
        continue;
      }
      p.group.visible = p.lifeTimer < 5.0 ? true : (Math.floor((p.lifeTimer - 5.0) * 10) % 2 === 0);
    } else {
      p.group.visible = true;
    }
    p.bob += dt * 4.2;
    const baseOffY = p.category === 'weapon' ? 0.18 : 0.30;
    p.mesh.position.y = p.y + baseOffY + (p.grounded ? Math.sin(p.bob) * 0.06 : 0);
    if (p.grounded) p.mesh.rotation.y += dt * 1.6;
    else p.mesh.rotation.y += dt * 9.0;
    if (p.aura) {
      const s = 1.68 + Math.sin(p.bob * 1.4) * 0.18;
      p.aura.scale.set(s, s, 1);
      p.aura.visible = p.grounded;
    }
    if (p.glowRing) p.glowRing.visible = p.grounded;
  }

  for (let i = vfxList.length - 1; i >= 0; i--) {
    const v = vfxList[i];
    if (!v.persist) v.life -= dt;
    const pct = Math.max(0, v.life / v.maxLife);
    if (v.type === 'comicText') {
      if (!v.persist) {
        const elapsed = 1 - pct;
        const popScale = elapsed < 0.22
          ? 0.65 + (elapsed / 0.22) * 0.48
          : (elapsed < 0.36 ? 1.13 - ((elapsed - 0.22) / 0.14) * 0.13 : 1.0);
        v.mesh.scale.setScalar(popScale);
        v.mesh.position.y += v.vy * dt;
        v.mesh.material.opacity = pct < 0.32 ? (pct / 0.32) : 1.0;
      }
      if (v.life <= 0) {
        comicTextGroup.remove(v.mesh);
        if (v.mesh.material.map) v.mesh.material.map.dispose();
        v.mesh.material.dispose();
        v.mesh.geometry.dispose();
        vfxList.splice(i, 1);
      }
      continue;
    }
    if (v.type === 'star') {
      const s = v.baseScale * (0.75 + (1 - pct) * 0.55);
      v.mesh.scale.set(s, s, 1);
      v.mesh.material.opacity = Math.min(1, pct * 1.6);
    } else if (v.type === 'shard') {
      v.mesh.position.x += v.vx * dt;
      v.mesh.position.y += v.vy * dt;
      v.mesh.scale.setScalar(pct);
    } else if (v.type === 'arc') {
      v.mesh.scale.setScalar(1 + (1 - pct) * 0.65);
      if (v.mesh.material.transparent) v.mesh.material.opacity = pct;
    } else if (v.type === 'fireball') {
      v.mesh.position.x += v.vx * dt;
      v.mesh.position.y += v.vy * dt;
      v.mesh.position.z += v.vz * dt;
      v.mesh.scale.setScalar(1 + (1 - pct) * 1.45);
      v.mesh.material.opacity = pct;
    } else if (v.type === 'paper') {
      v.vy -= 6.5 * dt;
      v.mesh.position.x += v.vx * dt;
      v.mesh.position.y = Math.max(0.05, v.mesh.position.y + v.vy * dt);
      v.mesh.position.z += v.vz * dt;
      v.mesh.rotation.x += v.rot * dt;
      v.mesh.rotation.y += v.rot * 0.7 * dt;
    } else if (v.type === 'debris') {
      v.vy -= 14.0 * dt;
      v.mesh.position.x += v.vx * dt;
      v.mesh.position.y = Math.max(0.08, v.mesh.position.y + v.vy * dt);
      v.mesh.position.z += v.vz * dt;
      v.mesh.rotation.x += v.rx * dt;
      v.mesh.rotation.y += v.ry * dt;
      v.mesh.rotation.z += v.rz * dt;
    }
    if (v.life <= 0) { entitiesGroup.remove(v.mesh); vfxList.splice(i, 1); }
  }

  const minCamX = S.currentScene === 'apartment' ? 4.6
    : ((S.currentScene === 'lobby' || S.currentScene === 'towerHall') ? 5.0
      : ((S.currentScene === 'elevator' || S.currentScene === 'grandElevator') ? 9.0
        : (S.currentScene === 'bossRoom' ? 7.0 : 4.8)));
  const targetCamX = Math.max(minCamX, Math.min(S.camLockMaxX, S.player.x + 1.35));
  S.camX += (targetCamX - S.camX) * Math.min(1, dt * 6.5);

  let sx = 0, sy = 0;
  if (S.shakeTime > 0) {
    S.shakeTime -= dt;
    sx = (Math.random() - 0.5) * S.shakeMag;
    sy = (Math.random() - 0.5) * S.shakeMag;
  }

  camera.position.set(S.camX + sx, 4.25 + sy, 14.2);
  camera.lookAt(S.camX + sx, 1.95 + sy, -0.4);
  dirLight.position.set(S.camX + 8, 22, 12);
  dirLight.target.position.set(S.camX, 0, 0);
  skyPlane.position.x = S.camX;
  skylineGroup.position.x = S.camX * 0.45;

  renderFrame();
}

// Expose lightweight inspection helper for automated visual verification
window.__dailyBrawl = {
  getState: () => ({
    gameState: S.gameState, currentScene: S.currentScene, introPhase: S.introPhase,
    elevPhase: S.elevPhase, elevFloor: S.elevFloor, elevWave: S.elevWave, elevExitOpened: S.elevExitOpened,
    trainWave: S.trainWave,
    cityWave: S.cityWave, cityExitOpened: S.cityExitOpened,
    towerWave: S.towerWave, towerExitOpened: S.towerExitOpened,
    grandElevPhase: S.grandElevPhase, grandElevFloor: S.grandElevFloor, grandElevWave: S.grandElevWave, grandElevEvent: S.grandElevEvent, grandElevGravityMult: S.grandElevGravityMult, grandElevExitOpened: S.grandElevExitOpened,
    entranceWave: S.entranceWave, entranceExitOpened: S.entranceExitOpened,
    officeExitOpened: S.officeExitOpened,
    bossPhase2: S.bossPhase2, bossLaserState: S.bossLaserState, bossVictoryTimer: S.bossVictoryTimer,
    exitDoor: { hp: exitDoor.hp, destroyed: exitDoor.destroyed, x: exitDoor.x },
    spectacles: S.spectacles,
    player: S.player, enemies: S.enemies, props, pickups
  }),
  enterElevatorScene,
  enterLobbyScene,
  enterStreetScene,
  enterTrainScene,
  enterCityPlazaScene,
  enterTowerHallScene,
  enterGrandElevatorScene,
  enterOfficeEntranceScene,
  enterOfficeScene,
  enterBossRoomScene,
  triggerShowcaseKick: () => {
    if (!S.player) startNewGame();
    if (S.currentScene !== 'office') enterOfficeScene();
    // Clear transient VFX & comic texts from prior live combat
    clearComicTexts();
    vfxList.forEach((v) => entitiesGroup.remove(v.mesh));
    vfxList.length = 0;
    S.camX = 5.2;
    camera.position.set(S.camX, 4.25, 14.2);
    camera.lookAt(S.camX, 1.95, -0.4);
    camera.updateMatrixWorld();
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    skylineGroup.position.x = S.camX * 0.45;

    S.player.x = 3.85; S.player.z = 0.25; S.player.y = 0; S.player.facing = 1;
    S.player.hp = Math.round(S.player.maxHp * 0.72); S.player.sp = Math.round(S.player.maxSp * 0.62);
    S.player.state = 'attack'; S.player.attackStep = 4; S.player.stateTimer = 0.35; S.player.attackHitDone = true;
    S.player.hitExprTimer = 0.48;
    S.player.rig.setFlash(0);
    if (S.enemies[0]) {
      S.enemies[0].x = 5.65; S.enemies[0].z = 0.25; S.enemies[0].facing = -1;
      S.enemies[0].state = 'hurt'; S.enemies[0].stateTimer = 0.35; S.enemies[0].hp = Math.round(S.enemies[0].maxHp * 0.55);
      S.enemies[0].rig.setFlash(0);
      S.lastHitEnemy = S.enemies[0];
    }
    if (S.enemies[1]) {
      S.enemies[1].x = 8.45; S.enemies[1].z = 0.65; S.enemies[1].facing = -1;
      S.enemies[1].state = 'idle'; S.enemies[1].vx = 0; S.enemies[1].vz = 0;
      S.enemies[1].rig.setFlash(0);
    }
    if (S.enemies[2]) {
      S.enemies[2].x = 2.05; S.enemies[2].z = -0.85; S.enemies[2].facing = 1;
      S.enemies[2].state = 'idle'; S.enemies[2].vx = 2.9; S.enemies[2].vz = 0.2;
      S.enemies[2].rig.setFlash(0);
    }
    S.comboCount = 7; S.score = 48200;
    updateComboUI();
    // Snap poses & expressions immediately before updating HUD portraits!
    for (let i = 0; i < 18; i++) {
      S.player.animateRig(0.03);
      S.enemies.forEach((e) => e.animateRig(0.03));
    }
    updateHUD();
    S.player.rig.root.position.set(S.player.x, 0, S.player.z);
    S.player.rig.body.rotation.y = Math.PI * 0.42;
    S.enemies.forEach((e) => {
      e.rig.root.position.set(e.x, 0, e.z);
      e.rig.body.rotation.y = e.facing > 0 ? Math.PI * 0.36 : -Math.PI * 0.36;
    });
    spawnHitSpark(5.05, 1.24, 0.25, 1.12);
    spawnComicPopup('SMASH!', 5.35, 2.30, 0.25, 'smash', 0);
    document.getElementById('go-indicator').classList.add('active');
    renderFrame();
    S.gameState = 'paused_verify';
  },
  triggerShowcaseExpressions: () => {
    if (!S.player) startNewGame();
    if (S.currentScene !== 'office') enterOfficeScene();
    clearComicTexts();
    vfxList.forEach((v) => entitiesGroup.remove(v.mesh));
    vfxList.length = 0;
    document.querySelectorAll('.comic-popup').forEach((el) => el.remove());
    document.getElementById('combo-box').classList.remove('show');
    // Close-up framing of 4 characters demonstrating fight / hit / hurt / defeated expressions & realistic proportions!
    S.camX = 5.2;
    camera.position.set(S.camX, 2.05, 6.2);
    camera.lookAt(S.camX, 1.48, 0.4);
    camera.updateMatrixWorld();
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    skylineGroup.position.x = S.camX * 0.45;

    // 1. Tactical (far left): FIGHT (attacking battle-cry!)
    if (S.enemies[2]) {
      S.enemies[2].x = 3.2; S.enemies[2].z = 0.4; S.enemies[2].facing = 1;
      S.enemies[2].state = 'attack'; S.enemies[2].attackStep = 1; S.enemies[2].hitExprTimer = 0;
      S.enemies[2].rig.setFlash(0);
    }
    // 2. Jack (center-left): HIT (landing crushing punch/kick triumphant grin!)
    S.player.x = 4.45; S.player.z = 0.4; S.player.y = 0; S.player.facing = 1;
    S.player.state = 'attack'; S.player.attackStep = 2; S.player.hitExprTimer = 0.48;
    S.player.rig.setFlash(0);
    // 3. Guard (center-right): HURT (getting hit wincing pain grimace!)
    if (S.enemies[0]) {
      S.enemies[0].x = 5.75; S.enemies[0].z = 0.4; S.enemies[0].facing = -1;
      S.enemies[0].state = 'hurt'; S.enemies[0].stateTimer = 0.35; S.enemies[0].hp = 20;
      S.enemies[0].rig.setFlash(0);
      S.lastHitEnemy = S.enemies[0];
    }
    // 4. Heavy Guard (far right): DEFEATED (knocked out with KO face!)
    if (S.enemies[1]) {
      S.enemies[1].x = 7.05; S.enemies[1].z = 0.55; S.enemies[1].facing = -1;
      S.enemies[1].state = 'dead'; S.enemies[1].deadRemoveTimer = 0.2; S.enemies[1].hp = 0;
      S.enemies[1].rig.setFlash(0);
    }
    for (let i = 0; i < 18; i++) {
      S.player.animateRig(0.03);
      S.enemies.forEach((e) => e.animateRig(0.03));
    }
    // Face slightly toward camera so all 4 expressions & realistic sculpted faces read crystal-clear!
    S.player.rig.root.position.set(S.player.x, 0, S.player.z);
    S.player.rig.body.rotation.y = 0.25;
    if (S.enemies[2]) { S.enemies[2].rig.root.position.set(S.enemies[2].x, 0, S.enemies[2].z); S.enemies[2].rig.body.rotation.y = 0.25; }
    if (S.enemies[0]) {
      S.enemies[0].rig.root.position.set(S.enemies[0].x, 0, S.enemies[0].z);
      S.enemies[0].rig.body.rotation.y = -0.25;
      // Dramatic mid-recoil guard posture (arms thrown sideways/back instead of straight overhead!)
      S.enemies[0].rig.armR.shoulder.rotation.set(-1.35, 0, 0.72);
      S.enemies[0].rig.armR.forearm.rotation.x = -0.45;
      S.enemies[0].rig.armL.shoulder.rotation.set(-0.85, 0, -0.68);
      S.enemies[0].rig.armL.forearm.rotation.x = -0.62;
    }
    if (S.enemies[1]) {
      S.enemies[1].rig.root.position.set(S.enemies[1].x, 0, S.enemies[1].z);
      S.enemies[1].rig.body.rotation.y = -0.22;
      S.enemies[1].rig.body.rotation.x = -0.42; // Slumped defeated KO posture showing broad jaw & KO expression clearly!
      S.enemies[1].rig.pelvis.position.y = 0.74;
      S.enemies[1].rig.head.rotation.x = 0.26;
      S.enemies[1].rig.head.rotation.z = 0.16;
      S.enemies[1].rig.armL.shoulder.rotation.set(0.32, 0, -0.45);
      S.enemies[1].rig.armL.forearm.rotation.x = -0.48;
      S.enemies[1].rig.armR.shoulder.rotation.set(0.28, 0, 0.52);
      S.enemies[1].rig.armR.forearm.rotation.x = -0.35;
      S.enemies[1].rig.setExpression('defeated');
      S.lastHitEnemy = S.enemies[1];
    }
    updateHUD();
    document.getElementById('go-indicator').classList.remove('active');
    renderFrame();
    S.gameState = 'paused_verify';
  }
};

window.onload = function () {
  if (DB.initStageSpectacles) DB.initStageSpectacles();
  drawPortrait('portrait-player', 'jack');
  drawMiniLifeIcon();
  const params = new URLSearchParams(window.location.search);
  if (params.get('stage') || params.get('scene')) {
    startNewGame();
  }
  requestAnimationFrame(gameLoop);
};
})(window.DailyBrawl);
