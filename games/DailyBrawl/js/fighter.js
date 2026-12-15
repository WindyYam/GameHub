// ===========================================================================
// FIGHTER CLASS (MOVEMENT, 4-HIT MARTIAL ARTS COMBO, JUMP KICK & AI)
// ===========================================================================
(function (DB) {
  'use strict';
  const S = DB.state;
  const {
    LANE_MIN_Z, LANE_MAX_Z, keys, analogStick,
    sfx, entitiesGroup, pickups, projectiles, SculptedFighterRig,
    buildStaplerMesh, spawnPickup, spawnHitSpark, spawnSmearArc, spawnDustRing, spawnFlyingPapers,
    spawnGlassShards, spawnCeilingDust, spawnComicPopup, trainGangwayDoors,
  } = DB;

class Fighter {
  constructor(archetype, x, z, isPlayer = false) {
    this.archetype = archetype;
    this.isPlayer = isPlayer;
    this.x = x; this.y = 0; this.z = z;
    this.vx = 0; this.vy = 0; this.vz = 0;
    this.facing = isPlayer ? 1 : -1;

    const stats = {
      jack:     { hp: 120, speed: 5.4, scale: 1.10, name: 'JACK', weapon: null },
      guard:    { hp: 55,  speed: 2.6, scale: 1.08, name: 'GUARD', weapon: 'baton' },
      tactical: { hp: 72,  speed: 3.4, scale: 1.11, name: 'TACTICAL', weapon: null },
      heavy:    { hp: 96,  speed: 2.2, scale: 1.15, name: 'GUARD', weapon: 'baton' },
      boss:     { hp: 240, speed: 2.9, scale: 1.30, name: 'CHIEF BRIGGS', weapon: 'shockbaton' },
      granny:   { hp: 50,  speed: 3.1, scale: 1.02, name: 'MRS. GABLE', weapon: 'broom' },
      pajama:   { hp: 62,  speed: 2.7, scale: 1.07, name: 'SLEEPY JOE', weapon: 'newspaper' },
      brute:    { hp: 92,  speed: 2.35, scale: 1.16, name: 'BURLY DAN', weapon: 'plunger' },
      janitor:  { hp: 64,  speed: 2.75, scale: 1.06, name: 'CLEANER CARL', weapon: 'mop' },
      delivery:  { hp: 78,  speed: 3.15, scale: 1.06, name: 'EXPRESS EDDIE', weapon: null },
      fatty:     { hp: 135, speed: 1.9,  scale: 1.14, name: 'CHONKY CHARLIE', weapon: null },
      police:    { hp: 70,  speed: 2.85, scale: 1.08, name: 'OFFICER KANE', weapon: 'policerod' },
      hotdogger: { hp: 74,  speed: 2.85, scale: 1.08, name: 'FRANKS FRED', weapon: 'spatula' },
      skewer:    { hp: 72,  speed: 3.05, scale: 1.06, name: 'GRILL GUS', weapon: 'skewer' },
      workerLadder:  { hp: 78,  speed: 2.65, scale: 1.08, name: 'CLIMBER CARL', weapon: 'ladder' },
      workerDrill:   { hp: 72,  speed: 2.95, scale: 1.07, name: 'DRILLER DAN',  weapon: 'drill' },
      oldman:        { hp: 64,  speed: 2.55, scale: 1.00, name: 'GRANDPA GUS',  weapon: 'cane' },
      umbrellaWoman: { hp: 62,  speed: 3.10, scale: 0.98, name: 'MRS. VERA',    weapon: 'umbrella' },
      businessman:   { hp: 72,  speed: 2.90, scale: 1.04, name: 'MR. STERLING', weapon: 'briefcase' },
      trainBoss:     { hp: 300, speed: 3.15, scale: 1.30, name: 'DRIVER BRIGGS',weapon: null },
      scooterBro:    { hp: 70,  speed: 3.25, scale: 1.04, name: 'TECH BRO TYLER', weapon: 'giantMug' },
      barista:       { hp: 66,  speed: 3.05, scale: 1.02, name: 'BARISTA BIANCA', weapon: 'tray' },
      receptionist:  { hp: 68,  speed: 2.95, scale: 1.00, name: 'KAREN FROM HR',  weapon: 'clipboard' },
      intern:        { hp: 52,  speed: 3.55, scale: 0.98, name: 'PANICKED PETE',  weapon: 'keyboard' },
      towerBoss:     { hp: 260, speed: 3.05, scale: 1.26, name: 'CONCIERGE MAXIMUS', weapon: 'bell' },
      ceoBoss:       { hp: 380, speed: 3.25, scale: 1.34, name: 'CEO VICTOR VANCE', weapon: 'golfclub' }
    }[archetype];

    this.maxHp = stats.hp; this.hp = stats.hp;
    this.speed = stats.speed; this.displayName = stats.name;
    this.sp = 100; this.maxSp = 100;

    this.rig = new SculptedFighterRig(archetype, stats.scale);
    this.rig.root.position.set(x, 0, z);
    this.rig.body.rotation.y = this.facing > 0 ? Math.PI * 0.36 : -Math.PI * 0.36;
    entitiesGroup.add(this.rig.root);

    this.state = 'idle';
    this.stateTimer = 0;
    this.attackDuration = 0.24;
    this.attackStep = 0;
    this.attackHitDone = false;
    this.isJumpKick = false;
    this.isRunKick = false;
    this.isWeaponSwing = false;
    this.weaponAttackCooldown = 0;
    this.wallPhase = 'none';
    this.wallNormal = 'top';
    this.wallTimer = 0;
    this.grabTarget = null;
    this.grabTimer = 0;
    this.grabCooldown = 0;
    this.grabThrowDirX = this.facing;
    this.grabThrowDirZ = 0;
    this.isThrownProjectile = false;
    this.isRunKickLaunch = false;
    this.isCarLaunched = false;
    this.thrownHitSet = null;
    this.throwDirX = 1;
    this.throwDirZ = 0;
    this.throwReleased = false;
    this.airTumble = 0;
    this.spawnMode = 'none';
    this.entrancePhase = 0;
    this.entranceTimer = 0;
    this.entrancePhaseTimer = 0;
    this.entranceDoor = null;
    this.entranceWindow = null;
    this.entranceManhole = null;
    this.entranceBrokeCeiling = false;
    this.entranceTargetX = x;
    this.entranceTargetZ = z;
    this.onBike = false;
    this.bikeRideDir = -1;
    this.bikeRideTimer = 0;
    this.bikeHitCooldown = 0;
    this.comboWindow = 0;
    this.comboHitConfirmed = false;
    this.invulnTimer = 0;
    this.flashTimer = 0;
    this.hitExprTimer = 0;
    this.walkCycle = 0;
    this.isRunning = false;
    this.runLatched = false;
    this.runAtk = null;
    this.runPlan = false;
    this.runApproach = false;
    this.landed = false;
    this.smashPhase = null;
    this.smashTimer = 0;
    this.smashCooldown = 2.0 + Math.random() * 2.0;
    this.runAtkCheckTimer = 0.25 + Math.random() * 0.35;
    this.kdPhase = null;
    this.kdTimer = 0;
    this.bossHeavyHitCount = 0;
    this.runDustTimer = 0;
    this.hasStapler = false;
    this.weaponType = null;
    this.weaponDurability = 0;
    this.ammo = 0;
    this.gunCooldown = 0;
    this.targetPickup = null;
    this.pickupCheckTimer = 0.25 + Math.random() * 0.45;
    this.aiCooldown = 1.05 + Math.random() * 0.55;
    this.deadRemoveTimer = 0;
    this.trapPhase = null;
    this.trapFallDepth = 0;
    this.trapCooldown = 0;
    this.trapSafeManhole = null;

    if (stats.weapon) this.equipWeapon(stats.weapon, 999);
  }

  equipWeapon(weaponType, durability = 6, ammo) {
    this.weaponType = weaponType || null;
    this.weaponDurability = weaponType ? durability : 0;
    this.ammo = weaponType === 'pistol' ? (ammo !== undefined ? ammo : 5) : (weaponType === 'smg' ? (ammo !== undefined ? ammo : 50) : 0);
    this.isShooting = false;
    this.rig.setWeapon(this.weaponType);
  }

  dropWeapon(dir = 1) {
    if (!this.weaponType) return false;
    const dropped = this.weaponType;
    const droppedAmmo = this.ammo;
    this.equipWeapon(null);
    spawnPickup(dropped, this.x, this.z, {
      y: 1.15,
      vx: (dir || this.facing) * (2.5 + Math.random() * 1.4),
      vy: 4.8,
      vz: (Math.random() - 0.5) * 2.1
    });
    if (pickups.length) pickups[pickups.length - 1].ammo = droppedAmmo;
    sfx.weaponDrop();
    return true;
  }

  isGrounded() { return this.y <= 0.02; }

  tryPickupOrThrow() {
    if (!this.isPlayer || this.state === 'hurt' || this.state === 'knockdown' || this.state === 'dead' || this.state === 'throw') return false;
    if (this.state === 'attack' && (this.weaponType || this.stateTimer > 0.08)) return false;
    if (this.hasStapler) {
      this.hasStapler = false;
      if (this.rig.heldStapler) this.rig.heldStapler.visible = false;
      this.isJumpKick = false;
      this.isRunKick = false;
      this.state = 'attack'; this.attackStep = 2; this.attackDuration = 0.24; this.stateTimer = 0.24; this.attackHitDone = true;
      sfx.whoosh();
      const mesh = buildStaplerMesh();
      mesh.position.set(this.x + this.facing * 0.6, this.y + 1.25, this.z);
      entitiesGroup.add(mesh);
      projectiles.push({ x: this.x + this.facing * 0.6, y: this.y + 1.25, z: this.z, vx: this.facing * 14, dir: this.facing, mesh, life: 1.1 });
      return true;
    }
    if (this.pickupTimer > 0) return true;
    if (!(this.isRunning || this.runLatched)) {
      for (let i = pickups.length - 1; i >= 0; i--) {
        const p = pickups[i];
        if (p.category === 'weapon' && this.weaponType) continue;
        if (!p.grounded) continue;
        if (Math.hypot(p.x - this.x, p.z - this.z) < 1.35 && this.isGrounded()) {
          this.pickupTarget = p;
          this.pickupTimer = 0.3;
          this.vx = 0; this.vz = 0;
          this.facing = p.x >= this.x ? 1 : -1;
          return true;
        }
      }
    }
    if (this.hasGunAmmo()) {
      if (this.gunCooldown <= 0 && this.isGrounded()) this.fireGun();
      return true;
    }
    if (this.weaponType === 'pistol' && this.isGrounded()) {
      this.throwEmptyGun();
      return true;
    }
    return false;
  }

  hasGunAmmo() {
    return (this.weaponType === 'pistol' || this.weaponType === 'smg') && this.ammo > 0;
  }

  fireGun() {
    const smg = this.weaponType === 'smg';
    this.ammo--;
    this.gunCooldown = smg ? 0.085 : 0.32;
    this.state = 'attack';
    this.isShooting = true;
    this.isJumpKick = false; this.isRunKick = false; this.isWeaponSwing = false;
    this.attackStep = 1;
    this.attackHitDone = true;
    this.attackDuration = smg ? 0.11 : 0.26;
    this.stateTimer = this.attackDuration;
    this.vx = 0; this.vz = 0;
    this.isRunning = false; this.runLatched = false;
    const mx = this.x + this.facing * 0.85, my = this.y + 1.3;
    const mesh = DB.buildBulletMesh();
    mesh.position.set(mx, my, this.z);
    entitiesGroup.add(mesh);
    projectiles.push({ kind: 'bullet', bullet: true, x: mx, y: my, z: this.z, vx: this.facing * 30, dir: this.facing, mesh, life: 0.65, dmg: smg ? 9 : 24 });
    spawnHitSpark(mx + this.facing * 0.1, my, this.z, 0.45);
    sfx.whoosh();
    if (this.ammo <= 0) {
      if (smg) {
        this.weaponDurability = 6;
        spawnComicPopup('OUT OF AMMO!', this.x, 2.45, this.z, '');
      } else {
        spawnComicPopup('EMPTY! THROW IT!', this.x, 2.45, this.z, '');
      }
    } else if (!smg) {
      spawnComicPopup(`${this.ammo} LEFT`, this.x, 2.45, this.z, '');
    }
  }

  throwEmptyGun() {
    this.equipWeapon(null);
    this.state = 'attack';
    this.isShooting = true;
    this.isJumpKick = false; this.isRunKick = false; this.isWeaponSwing = false;
    this.attackStep = 1;
    this.attackHitDone = true;
    this.attackDuration = 0.26; this.stateTimer = 0.26;
    this.vx = 0; this.vz = 0;
    const mesh = DB.buildWeaponMesh('pistol');
    const sx = this.x + this.facing * 0.7, sy = this.y + 1.3;
    mesh.position.set(sx, sy, this.z);
    entitiesGroup.add(mesh);
    projectiles.push({ kind: 'thrownGun', lob: true, x: sx, y: sy, z: this.z, vx: this.facing * 13, vy: 3.2, gravity: 14, dir: this.facing, mesh, life: 0.9, dmg: 16, popup: 'CLONK!' });
    sfx.whoosh();
  }

  applyPickup() {
    const p = this.pickupTarget;
    this.pickupTarget = null;
    const i = pickups.indexOf(p);
    if (!p || i === -1) return;
    sfx.pickup();
    if (p.category === 'food') {
      this.hp = Math.min(this.maxHp, this.hp + 45);
      spawnComicPopup('+45 HP!', this.x, 2.35, this.z, 'heal');
    } else if (!this.isPlayer) {
      this.equipWeapon(p.type, 999);
      spawnComicPopup('ARMED!', this.x, 2.35, this.z, '');
    } else if (p.type === 'stapler') {
      this.hasStapler = true;
      if (this.rig.heldStapler) this.rig.heldStapler.visible = true;
      spawnComicPopup('STAPLER!', this.x, 2.35, this.z, '');
    } else {
      this.equipWeapon(p.type, 5, p.ammo);
      spawnComicPopup(p.type === 'ebike' ? 'E-BIKE!' : (p.type === 'pistol' || p.type === 'smg' ? `${p.type.toUpperCase()} x${this.ammo}!` : `${p.type.toUpperCase()}!`), this.x, 2.35, this.z, p.type === 'ebike' ? 'smash' : '');
    }
    entitiesGroup.remove(p.group);
    pickups.splice(i, 1);
    DB.updateHUD();
  }

  startAttack() {
    if (this.state === 'hurt' || this.state === 'knockdown' || this.state === 'dead' || this.state === 'throw') return;
    if (this.isPlayer && this.hasGunAmmo()) return;
    this.isShooting = false;
    if (!this.isGrounded() && this.state !== 'attack') {
      this.state = 'attack'; this.attackStep = 4; this.isJumpKick = true; this.isRunKick = false; this.isWeaponSwing = false;
      this.attackDuration = 0.44; this.stateTimer = 0.44; this.attackHitDone = false;
      sfx.whoosh();
      spawnSmearArc(this.x, this.y + 1.15, this.z, this.facing, 0x80e5ff);
      return;
    }
    const runningAttack = this.isPlayer && this.isGrounded() && this.state !== 'attack' &&
      (this.isRunning || ((keys.run || S.touchRunActive) && Math.hypot(this.vx, this.vz) > 4.2));
    if (runningAttack) {
      const ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (ix !== 0) this.facing = ix > 0 ? 1 : -1;
      this.state = 'attack';
      this.attackStep = 4;
      this.isJumpKick = false;
      this.isRunKick = true;
      this.isWeaponSwing = false;
      this.attackDuration = 0.68;
      this.stateTimer = 0.68;
      this.attackHitDone = false;
      this.y = Math.max(this.y, 0.05);
      this.vy = 8.2;
      this.vx = this.facing * 10.5;
      this.vz *= 0.35;
      this.isRunning = false;
      this.runLatched = false;
      spawnDustRing(this.x, this.z);
      spawnSmearArc(this.x + this.facing * 0.4, 1.1, this.z, this.facing, 0xffd54f);
      sfx.whoosh();
      return;
    }
    if (this.state === 'attack' && this.stateTimer > 0.08) return;
    if (this.isPlayer && this.weaponType && this.weaponAttackCooldown > 0) return;

    this.state = 'attack';
    this.isJumpKick = false;
    this.isRunKick = false;
    this.attackHitDone = false;
    if (this.isPlayer) {
      // Combo chains when the previous attack hit an enemy or interactive object; otherwise Attack 1!
      this.attackStep = (this.comboWindow > 0 && this.comboHitConfirmed) ? ((this.attackStep % 4) + 1) : 1;
      this.comboHitConfirmed = false;
      this.comboWindow = 0;
      this.isWeaponSwing = Boolean(this.weaponType);
      this.attackDuration = this.isWeaponSwing
        ? 0.20
        : (this.attackStep === 4 ? 0.42 : (this.attackStep === 3 ? 0.30 : 0.24));
      if (this.isWeaponSwing) this.weaponAttackCooldown = 0.50;
      this.stateTimer = this.attackDuration;
      this.vx = 0;
      this.vz = 0;
      if (this.attackStep === 4) spawnDustRing(this.x, this.z);
      spawnSmearArc(this.x, this.attackStep === 4 ? 1.48 : 1.32, this.z, this.facing, (this.isWeaponSwing || this.attackStep >= 3) ? 0xffb74d : 0xfff59d);
    } else {
      const ENEMY_DUR = {
        delivery: 0.28, intern: 0.28, tactical: 0.32, umbrellaWoman: 0.32, scooterBro: 0.32, police: 0.33, workerDrill: 0.33,
        guard: 0.34, hotdogger: 0.34, skewer: 0.34, businessman: 0.34, barista: 0.34, receptionist: 0.35, oldman: 0.35, workerLadder: 0.38,
        janitor: 0.36, pajama: 0.38, boss: 0.42, towerBoss: 0.42, ceoBoss: 0.40, granny: 0.42, brute: 0.44, trainBoss: 0.44, fatty: 0.46, heavy: 0.50
      };
      this.runAtk = null;
      this.isWeaponSwing = false;
      this.attackStep = this.archetype === 'boss' ? 3 : 1;
      this.attackDuration = ENEMY_DUR[this.archetype] || 0.34;
      this.stateTimer = this.attackDuration;
    }
    sfx.whoosh();
  }

  // ---- Enemy running attacks: every archetype has its own move ----
  startRunAttack() {
    const TABLE = {
      guard:     { id: 'baton_charge',    dur: 0.66, vx: 7.0 },
      tactical:  { id: 'flying_kick',     dur: 1.0,  vx: 8.8, vy: 5.4, kick: true },
      heavy:     { id: 'shoulder_charge', dur: 0.80, vx: 8.2 },
      boss:      { id: 'leap_slam',       dur: 1.8,  vx: 6.4, vy: 8.4 },
      granny:    { id: 'broom_spin',      dur: 0.72, vx: 5.2 },
      pajama:    { id: 'pillow_dive',     dur: 1.0,  vx: 8.2, vy: 4.0, kick: true },
      brute:     { id: 'double_slam',     dur: 0.74, vx: 6.4 },
      janitor:   { id: 'mop_sweep',       dur: 0.62, vx: 6.6 },
      delivery:  { id: 'slide_kick',      dur: 0.62, vx: 9.2 },
      fatty:     { id: 'belly_bump',      dur: 0.78, vx: 7.2 },
      police:    { id: 'rod_rush',        dur: 0.68, vx: 7.6 },
      hotdogger: { id: 'spatula_whack',   dur: 0.64, vx: 7.4 },
      skewer:    { id: 'skewer_lunge',    dur: 0.66, vx: 7.8 },
      workerLadder:  { id: 'ladder_charge',     dur: 0.72, vx: 7.4 },
      workerDrill:   { id: 'drill_bore',        dur: 0.66, vx: 8.0 },
      oldman:        { id: 'cane_swipe',        dur: 0.66, vx: 6.4 },
      umbrellaWoman: { id: 'umbrella_joust',    dur: 0.64, vx: 8.2 },
      businessman:   { id: 'briefcase_bash',    dur: 0.66, vx: 7.4 },
      trainBoss:     { id: 'boss_shoulder_ram', dur: 0.96, vx: 13.4 },
      scooterBro:    { id: 'mug_dash',          dur: 0.64, vx: 9.0 },
      barista:       { id: 'tray_spin',         dur: 0.68, vx: 7.2 },
      receptionist:  { id: 'clipboard_slap',    dur: 0.64, vx: 7.4 },
      intern:        { id: 'intern_stampede',   dur: 0.68, vx: 9.8 },
      towerBoss:     { id: 'bell_slam',         dur: 1.5,  vx: 6.8, vy: 8.2 },
      ceoBoss:       { id: 'chair_tornado',     dur: 1.25, vx: 9.2 }
    };
    const m = TABLE[this.archetype] || TABLE.guard;
    this.state = 'attack';
    this.runAtk = m.id;
    this.attackStep = 1;
    this.attackHitDone = false;
    this.isWeaponSwing = false;
    this.isJumpKick = false;
    this.isRunKick = Boolean(m.kick);
    this.attackDuration = m.dur;
    this.stateTimer = m.dur;
    this.landed = false;
    this.runAtkSpeed = m.vx;
    this.vx = this.facing * m.vx;
    this.vz *= 0.3;
    if (m.vy) { this.y = Math.max(this.y, 0.04); this.vy = m.vy; }
    this.isRunning = false;
    spawnDustRing(this.x, this.z);
    sfx.whoosh();
  }

  startSitSmash() {
    this.state = 'attack';
    this.runAtk = 'sit_smash';
    this.smashPhase = 'crouch';
    this.smashTimer = 0.42;
    this.attackStep = 1;
    this.attackHitDone = false;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 99; this.stateTimer = 99;
    this.landed = false;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
  }

  startBossShoulderRam() {
    this.state = 'attack';
    this.runAtk = 'boss_shoulder_ram';
    this.smashPhase = 'windup';
    this.smashTimer = 0.36;
    this.attackStep = 1;
    this.attackHitDone = false;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 99; this.stateTimer = 99;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
    spawnDustRing(this.x, this.z);
    spawnComicPopup('FULL STEAM!', this.x, 2.75, this.z, 'smash');
    sfx.whoosh();
  }

  startBossThrow() {
    this.state = 'attack';
    this.runAtk = 'boss_throw';
    this.throwFired = false;
    this.attackStep = 1;
    this.attackHitDone = false;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 0.52;
    this.stateTimer = 0.52;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
    spawnComicPopup('WRENCH OUT!', this.x, 2.70, this.z, '');
  }

  startBellSlam() {
    this.state = 'attack';
    this.runAtk = 'bell_slam';
    this.attackStep = 1;
    this.attackHitDone = false;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 1.45;
    this.stateTimer = 1.45;
    this.landed = false;
    this.y = Math.max(this.y, 0.05);
    this.vy = 8.8;
    this.vx = this.facing * 5.8;
    this.vz = 0;
    this.isRunning = false;
    spawnDustRing(this.x, this.z);
    spawnComicPopup('ROOM SERVICE!', this.x, 2.75, this.z, 'smash');
    sfx.bellDing();
  }

  startLuggageHurl() {
    this.state = 'attack';
    this.runAtk = 'luggage_hurl';
    this.throwFired = false;
    this.attackStep = 1;
    this.attackHitDone = true;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 0.56;
    this.stateTimer = 0.56;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
    spawnComicPopup('CHECK-OUT!', this.x, 2.75, this.z, '');
  }

  startGolfDrive() {
    this.state = 'attack';
    this.runAtk = 'golf_drive';
    this.throwFired = false;
    this.attackStep = 1;
    this.attackHitDone = true;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 0.58;
    this.stateTimer = 0.58;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
    spawnComicPopup('FORE!!', this.x, 2.85, this.z, 'smash');
  }

  startPinkSlipBarrage() {
    this.state = 'attack';
    this.runAtk = 'pink_slip_barrage';
    this.throwFired = false;
    this.attackStep = 1;
    this.attackHitDone = true;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 0.62;
    this.stateTimer = 0.62;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
    spawnComicPopup('PINK SLIPS!', this.x, 2.85, this.z, 'smash');
  }

  startChairTornado() {
    this.state = 'attack';
    this.runAtk = 'chair_tornado';
    this.attackStep = 1;
    this.attackHitDone = false;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 1.25;
    this.stateTimer = 1.25;
    this.vx = this.facing * 9.0;
    this.vz = 0;
    this.isRunning = false;
    spawnDustRing(this.x, this.z);
    spawnComicPopup('SYNERGY SPIN!', this.x, 2.85, this.z, 'smash');
    sfx.chairSpin();
  }

  holdThrowProp() {
    const mount = this.rig.weaponMount;
    const mesh = this.archetype === 'oldman'
      ? DB.buildDentureMesh()
      : (this.archetype === 'barista' || this.archetype === 'scooterBro'
        ? DB.buildLatteMesh()
        : (this.archetype === 'receptionist' ? DB.buildMemoMesh() : DB.buildHighHeelMesh()));
    mesh.rotation.set(-2.25, Math.PI * 0.5, 0);
    mesh.position.set(0, -0.05, 0.05);
    this._hiddenWeaponKids = mount.children.slice();
    this._hiddenWeaponKids.forEach((c) => { c.visible = false; });
    mount.add(mesh);
    mount.visible = true;
    this.heldProp = mesh;
  }

  releaseHeldProp() {
    if (!this.heldProp) return;
    const mount = this.rig.weaponMount;
    mount.remove(this.heldProp);
    this.heldProp = null;
    (this._hiddenWeaponKids || []).forEach((c) => { c.visible = true; });
    this._hiddenWeaponKids = null;
    mount.visible = Boolean(this.rig.currentWeapon);
  }

  startRangedThrow() {
    this.state = 'attack';
    this.runAtk = 'ranged_throw';
    this.throwFired = false;
    this.attackStep = 1;
    this.attackHitDone = true;
    this.isRunKick = false; this.isJumpKick = false; this.isWeaponSwing = false;
    this.attackDuration = 0.8;
    this.stateTimer = 0.8;
    this.vx = 0; this.vz = 0;
    this.isRunning = false;
    this.holdThrowProp();
    spawnComicPopup(this.archetype === 'oldman' ? 'CATCH!' : (this.archetype === 'barista' ? 'HOT LATTE!' : (this.archetype === 'receptionist' ? 'DENIED!' : 'TAKE THIS!')), this.x, 2.70, this.z, '');
  }

  startJump() {
    if (!this.isGrounded() || this.state === 'hurt' || this.state === 'knockdown' || this.state === 'dead' || this.state === 'throw') return;
    if (this.isPlayer && this.state === 'grab') this.releaseGrab();
    this.vy = 9.5;
    this.state = 'jump';
    spawnDustRing(this.x, this.z);
    sfx.jump();
  }

  startSpecial() {
    if (!this.isPlayer || this.sp < 35 || this.state === 'hurt' || this.state === 'knockdown' || this.state === 'dead' || this.state === 'throw') return;
    if (this.isPlayer && this.state === 'grab') this.releaseGrab();
    this.sp = Math.max(0, this.sp - 35);
    this.isJumpKick = false;
    this.isRunKick = false;
    this.state = 'special';
    if (this.weaponType) this.dropWeapon(-this.facing);
    this.stateTimer = 0.62;
    this.invulnTimer = 0.68;
    this.attackHitDone = false;
    this.vy = Math.max(this.vy, 8.4);
    this.y = Math.max(this.y, 0.08);
    sfx.special();
    spawnDustRing(this.x, this.z);
    spawnSmearArc(this.x, 1.25, this.z, this.facing, 0x80e5ff);
    spawnFlyingPapers(this.x, 0.8, this.z, 8);
    DB.updateHUD();
  }

  releaseGrab() {
    if (this.grabTarget && this.grabTarget.state === 'grabbed') {
      this.grabTarget.state = 'idle';
      this.grabTarget.stateTimer = 0;
      this.grabTarget.vx = 0;
      this.grabTarget.vz = 0;
      this.grabTarget.vy = 0;
      this.grabTarget.y = 0;
      this.grabTarget.rig.pelvis.rotation.x = 0;
      this.grabTarget.rig.body.rotation.x = 0;
    }
    this.grabTarget = null;
    this.throwReleased = false;
    this.grabCooldown = 0.45;
    if (this.state === 'grab' || this.state === 'throw') {
      this.state = 'idle';
      this.stateTimer = 0;
    }
  }

  dismountBike(knockedOff = false) {
    if (!this.onBike) return;
    this.onBike = false;
    this.rig.setBikeVisible(false);
    spawnPickup('ebike', this.x, this.z, knockedOff ? {
      y: 0.35,
      vx: -this.facing * 2.4,
      vy: 4.0,
      vz: (Math.random() - 0.5) * 1.5
    } : null, true);
    sfx.weaponDrop();
  }

  startEntrance(mode, targetX, targetZ, opts = {}) {
    this.spawnMode = mode;
    this.state = 'entering';
    this.entrancePhase = 0;
    this.entranceTimer = 0;
    this.entrancePhaseTimer = 0;
    this.entranceTargetX = targetX;
    this.entranceTargetZ = targetZ;
    this.entranceDoor = opts.door || null;
    this.entranceWindow = opts.win || null;
    this.entranceManhole = opts.manhole || null;
    this.entranceBrokeCeiling = false;
    this.invulnTimer = 0.4;

    if (mode === 'ebike') {
      this.onBike = true;
      this.state = 'idle';
      this.spawnMode = 'none';
      this.rig.setBikeVisible(true, 0);
      this.x = opts.startX !== undefined ? opts.startX : (targetX >= S.camX ? S.camX + 8.6 : S.camX - 8.6);
      this.y = 0;
      this.z = targetZ;
      this.facing = this.x < targetX ? 1 : -1;
      this.bikeRideDir = this.facing;
      this.bikeRideTimer = 0;
      this.bikeHitCooldown = 0;
      this.invulnTimer = 0;
    } else if (mode === 'offscreen') {
      this.x = opts.startX !== undefined ? opts.startX : (targetX >= S.camX ? S.camX + 8.6 : S.camX - 8.6);
      this.y = 0;
      this.z = targetZ;
      this.facing = this.x < targetX ? 1 : -1;
    } else if (mode === 'door') {
      this.x = this.entranceDoor ? this.entranceDoor.x : targetX;
      this.y = opts.startY || 0;
      this.z = -4.38;
      this.facing = 1;
      if (this.entranceDoor) this.entranceDoor.openTimer = 1.25;
      sfx.whoosh();
    } else if (mode === 'elevdoor') {
      this.x = opts.startX !== undefined ? opts.startX : (9.0 + (Math.random() - 0.5) * 2.2);
      this.y = 0;
      this.z = opts.startZ !== undefined ? opts.startZ : -5.35;
      this.facing = targetX >= this.x ? 1 : -1;
    } else if (mode === 'elevside') {
      this.x = opts.startX !== undefined ? opts.startX : (targetX < 9.0 ? 1.55 : 16.45);
      this.y = 0;
      this.z = opts.startZ !== undefined ? opts.startZ : -1.72;
      this.facing = targetX >= this.x ? 1 : -1;
    } else if (mode === 'window') {
      this.x = this.entranceWindow ? this.entranceWindow.x : targetX;
      this.y = 1.25;
      this.z = -4.82;
      this.facing = 1;
    } else if (mode === 'manhole' && this.entranceManhole) {
      this.x = this.entranceManhole.x;
      this.y = -0.82;
      this.z = this.entranceManhole.z;
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.facing = targetX >= (S.player ? S.player.x : targetX) ? -1 : 1;
      this.trapSafeManhole = this.entranceManhole;
      this.trapCooldown = 2.4;
    } else if (mode === 'ceiling') {
      this.x = targetX;
      this.z = targetZ;
      this.y = 6.2;
      this.vy = -2.2;
      this.facing = targetX >= (S.player ? S.player.x : targetX) ? -1 : 1;
    } else if (mode === 'stall') {
      this.x = opts.startX !== undefined ? opts.startX : targetX;
      this.z = opts.startZ !== undefined ? opts.startZ : -3.9;
      this.y = 0;
      this.vy = 4.6;
      this.facing = 1;
      sfx.whoosh();
    } else {
      this.spawnMode = 'none';
      this.state = 'idle';
    }
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.body.position.y = this.y;
  }

  updateManholeTrap(dt) {
    this.vx = 0;
    this.vz = 0;
    if (this.trapPhase === 'sink') {
      this.vy -= 26 * dt;
      this.y += this.vy * dt;
      if (this.y <= -this.trapFallDepth) {
        this.y = -this.trapFallDepth;
        this.hp = Math.max(0, this.hp - 18);
        this.flashTimer = 0.18;
        this.rig.setFlash(1.0);
        this.invulnTimer = 1.0;
        this.state = 'knockdown';
        this.deadRemoveTimer = 0;
        this.kdPhase = null;
        this.trapPhase = 'bounce';
        this.vy = Math.sqrt(44 * (this.trapFallDepth + 1));
        sfx.hitHeavy();
        spawnHitSpark(this.x, 0.25, this.z, 1.15);
        spawnComicPopup('FALL!', this.x, 2.1, this.z, 'smash');
        S.shakeTime = 0.12;
        S.shakeMag = 0.13;
        DB.updateHUD();
      }
    } else if (this.trapPhase === 'bounce') {
      this.y += this.vy * dt;
      this.vy -= 22 * dt;
      if (this.y <= 0 && this.vy < 0) {
        this.y = 0;
        this.vy = 0;
        this.trapPhase = null;
        this.state = this.hp <= 0 ? 'dead' : 'idle';
        this.deadRemoveTimer = 0;
        this.stateTimer = 0;
        this.invulnTimer = Math.max(this.invulnTimer, 0.25);
        this.rig.shadow.visible = true;
        spawnDustRing(this.x, this.z);
      }
    }
  }

  checkManholeTrap() {
    if (S.currentScene !== 'street' || this.trapPhase || this.onBike ||
        this.wallPhase !== 'none' || this.state === 'entering' || this.state === 'dead' ||
        this.state === 'grabbed' || this.state === 'throw' || this.invulnTimer > 0) return;

    if (this.trapSafeManhole) {
      const safe = this.trapSafeManhole;
      if (Math.abs(this.x - safe.x) < 0.72 && Math.abs(this.z - safe.z) < 0.72) return;
      this.trapSafeManhole = null;
    }
    if (this.trapCooldown > 0 || !this.isGrounded()) return;

    for (const manhole of DB.streetManholes || []) {
      const trapRadius = manhole.radius * 0.9;
      if (!manhole.open || Math.abs(this.x - manhole.x) >= trapRadius || Math.abs(this.z - manhole.z) >= trapRadius) continue;
      this.trapSafeManhole = manhole;
      this.trapPhase = 'sink';
      this.trapFallDepth = Math.max(2.6, this.rig.scale * 2.6);
      this.state = 'knockdown';
      this.kdPhase = null;
      this.vy = 0;
      this.y = 0;
      this.rig.shadow.visible = false;
      this.isRunning = false;
      this.isJumpKick = false;
      this.isRunKick = false;
      sfx.whoosh();
      break;
    }
  }

  throwGrabbedEnemy(dirX, dirZ) {
    const e = this.grabTarget;
    if (!e || e.state === 'dead') {
      this.releaseGrab();
      return false;
    }
    let tx = dirX;
    let tz = dirZ;
    if (tx === undefined || tz === undefined) {
      let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      let iz = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      if (ix === 0 && iz === 0 && (analogStick.x !== 0 || analogStick.y !== 0)) {
        ix = analogStick.x;
        iz = analogStick.y;
      }
      if (Math.hypot(ix, iz) > 0.15) {
        tx = ix;
        tz = iz;
      } else {
        tx = this.grabThrowDirX || this.facing;
        tz = this.grabThrowDirZ || 0;
      }
    }
    const len = Math.hypot(tx, tz) || 1;
    tx /= len;
    tz /= len;

    if (Math.abs(tx) > 0.12) this.facing = tx > 0 ? 1 : -1;
    this.grabCooldown = 0.55;
    this.state = 'throw';
    this.attackDuration = 0.36;
    this.stateTimer = 0.36;
    this.throwDirX = tx;
    this.throwDirZ = tz;
    this.throwReleased = false;
    this.attackHitDone = true;
    this.vx = 0;
    this.vz = 0;
    sfx.whoosh();
    return true;
  }

  _launchThrownEnemy(e) {
    const tx = this.throwDirX;
    const tz = this.throwDirZ;
    e.hp = Math.max(0, e.hp - 24);
    e.state = e.hp <= 0 ? 'dead' : 'knockdown';
    e.kdPhase = e.state === 'knockdown' ? 'fly' : null;
    e.kdTimer = 0;
    e.stateTimer = e.state === 'knockdown' ? 99 : 1.15;
    e.runAtk = null;
    e.smashPhase = null;
    e.isRunning = false;
    e.wallPhase = 'none';
    e.wallTimer = 0;
    e.airTumble = 0;
    e.isThrownProjectile = true;
    e.isRunKickLaunch = false;
    e.thrownHitSet = new Set();
    const throwSpeed = 12.5;
    e.vx = tx * throwSpeed;
    e.vz = tz * throwSpeed;
    e.y = Math.max(e.y, 0.92);
    e.vy = 9.4;
    e.facing = Math.abs(tx) > 0.12 ? (tx > 0 ? -1 : 1) : -this.facing;
    e.invulnTimer = 0;
    sfx.hitHeavy();
    if (e.hp <= 0) sfx.ko();
    spawnSmearArc(this.x, 1.45, this.z, this.facing, 0xfff59d);
    spawnComicPopup('THROW!', e.x, 2.35, e.z, 'smash');
    S.lastHitEnemy = e;
    S.score += 220;
    S.comboCount++;
    S.maxCombo = Math.max(S.maxCombo, S.comboCount);
    S.comboResetTimer = 2.2;
    DB.updateComboUI();
    DB.updateHUD();
  }

  enterWallStick(normal) {
    this.wallPhase = 'stick';
    this.wallNormal = normal;
    this.wallTimer = 0.34;
    this.vx = 0;
    this.vz = 0;
    this.vy = 0;
    this.isThrownProjectile = false;
    this.isRunKickLaunch = false;
    this.isCarLaunched = false;
    this.y = Math.max(0.55, Math.min(3.0, this.y));
    spawnHitSpark(this.x, this.y + 0.9, this.z, 1.25);
    spawnComicPopup('SPLAT!', this.x, this.y + 1.85, this.z, 'smash');
    S.shakeTime = 0.14;
    S.shakeMag = 0.16;
    sfx.hitHeavy();
  }

  takeDamage(dmg, knockDir, isHeavy = false, attacker = null, knockScale = 1.0, launchAsProjectile = false) {
    if (this.invulnTimer > 0 || this.state === 'dead' || this.state === 'entering') return;
    const isBoss = this.archetype === 'boss' || this.archetype === 'trainBoss' || this.archetype === 'towerBoss' || this.archetype === 'ceoBoss';
    const hitWasHeavy = isHeavy;
    const bossAttackLocked = !this.isPlayer && isBoss && this.state === 'attack' &&
      attacker && attacker.isPlayer && this.hp > dmg;
    if (!bossAttackLocked) {
      this.runAtk = null;
      this.smashPhase = null;
      this.runLatched = false;
      this.isRunning = false;
      this.isJumpKick = false;
      this.isRunKick = false;
    }
    if (this.isPlayer && (this.state === 'grab' || this.state === 'throw')) this.releaseGrab();
    if (this.onBike) {
      this.dismountBike(true);
      isHeavy = true;
      knockScale = Math.max(knockScale, 1.35);
    }
    this.hp = Math.max(0, this.hp - dmg);
    const bossResistsKnockdown = isBoss && isHeavy && this.hp > 0 && ++this.bossHeavyHitCount < 3;
    if (isBoss && isHeavy && !bossResistsKnockdown) this.bossHeavyHitCount = 0;
    if (bossResistsKnockdown) {
      isHeavy = false;
      launchAsProjectile = false;
    }
    this.flashTimer = 0.14;
    this.rig.setFlash(1.0);
    if (!bossAttackLocked && knockDir !== 0) {
      // Orient body toward incoming impact so knockdown/KO falls and lies in the knockDir direction
      this.facing = knockDir > 0 ? -1 : 1;
    }

    // Drop held weapon to the ground when struck (guaranteed on heavy/KO, probabilistic on light hits!)
    if (!bossAttackLocked && this.weaponType) {
      if (!this.isPlayer && (isHeavy || this.hp <= 0 || Math.random() < 0.45)) {
        this.dropWeapon(knockDir || -this.facing);
        this.pickupCheckTimer = 1.6 + Math.random() * 0.9;
      } else if (this.isPlayer && (isHeavy || this.hp <= 0)) {
        this.dropWeapon(knockDir || 1);
      }
    }

    if (!bossAttackLocked) {
      if (isHeavy || this.hp <= 0) {
        this.state = this.hp <= 0 ? 'dead' : 'knockdown';
        this.kdPhase = this.state === 'knockdown' ? 'fly' : null;
        this.kdTimer = 0;
        this.stateTimer = this.state === 'knockdown' ? 99 : (launchAsProjectile ? 1.35 : 1.0);
        this.wallPhase = 'none';
        this.wallTimer = 0;
        this.airTumble = 0;
        if (launchAsProjectile) {
          this.isThrownProjectile = true;
          this.isRunKickLaunch = true;
          this.thrownHitSet = new Set();
        } else {
          this.isThrownProjectile = false;
          this.isRunKickLaunch = false;
        }
        const maxDeg = launchAsProjectile ? (Math.PI / 10) : (Math.PI / 4); // Tight forward arc for run kick vs +-45 deg cone
        const zBias = attacker ? Math.max(-0.5, Math.min(0.5, (this.z - attacker.z) * 0.45)) : 0;
        const ang = launchAsProjectile
          ? Math.max(-maxDeg, Math.min(maxDeg, zBias * 0.45 + (Math.random() * 2 - 1) * (Math.PI / 18)))
          : Math.max(-maxDeg, Math.min(maxDeg, (Math.random() * 2 - 1) * maxDeg + zBias * 0.45));
        const speedXZ = launchAsProjectile ? 16.5 : ((this.isPlayer ? 7.8 : 5.6) * knockScale);
        this.vx = knockDir * Math.cos(ang) * speedXZ;
        this.vz = Math.sin(ang) * speedXZ;
        this.vy = launchAsProjectile
          ? 8.6
          : (this.isPlayer
            ? (6.6 + Math.max(0, knockScale - 1) * 2.4)
            : ((knockScale < 0.9 ? 3.8 : 5.0) + Math.max(0, knockScale - 1) * 1.3));
        this.y = Math.max(this.y, 0.05);
        sfx.hitHeavy();
        if (this.hp <= 0) sfx.ko();
      } else {
        this.state = 'hurt';
        this.stateTimer = 0.28;
        this.isThrownProjectile = false;
        this.isRunKickLaunch = false;
        this.vx = this.isPlayer ? knockDir * 2.2 : 0;
        this.vz = 0;
        sfx.hitLight();
      }
    } else if (hitWasHeavy) {
      sfx.hitHeavy();
    } else {
      sfx.hitLight();
    }

    if (!this.isPlayer) {
      S.lastHitEnemy = this;
      if (attacker && attacker.isPlayer) attacker.sp = Math.min(attacker.maxSp, attacker.sp + 9);
    } else {
      S.comboCount = 0;
      DB.updateComboUI();
    }
    DB.updateHUD();
  }

  hitByCar(car) {
    if (this.invulnTimer > 0 || this.state === 'dead' || this.state === 'entering' || this.state === 'grabbed') return false;
    this.runAtk = null;
    this.smashPhase = null;
    this.runLatched = false;
    this.isRunning = false;
    this.isJumpKick = false;
    this.isRunKick = false;
    if (this.isPlayer && (this.state === 'grab' || this.state === 'throw')) this.releaseGrab();
    if (this.onBike) this.dismountBike(true);
    if (this.weaponType) this.dropWeapon(this.x >= car.x ? 1 : -1);

    const dmg = this.isPlayer ? 22 : 42;
    this.hp = Math.max(0, this.hp - dmg);
    this.flashTimer = 0.18;
    this.rig.setFlash(1.0);

    const pushX = this.x >= car.x ? 1 : -1;
    this.facing = -pushX;
    this.state = this.hp <= 0 ? 'dead' : 'knockdown';
    this.kdPhase = this.state === 'knockdown' ? 'fly' : null;
    this.kdTimer = 0;
    this.stateTimer = this.state === 'knockdown' ? 99 : 1.35;
    this.wallPhase = 'none';
    this.wallTimer = 0;
    this.airTumble = 0;
    this.isCarLaunched = true;
    this.isThrownProjectile = !this.isPlayer;
    this.isRunKickLaunch = false;
    this.thrownHitSet = !this.isPlayer ? new Set() : null;

    this.vx = pushX * (8.2 + Math.random() * 2.2);
    this.vz = car.dirZ * 4.6;
    this.vy = 11.8;
    this.y = Math.max(this.y, 0.14);

    sfx.hitHeavy();
    if (this.hp <= 0) sfx.ko();
    spawnHitSpark(this.x, 1.15, this.z, 1.35);
    spawnDustRing(this.x, this.z);
    spawnComicPopup(this.hp <= 0 ? 'K.O.!' : 'WHAM!', this.x, 2.55, this.z, 'smash');
    S.shakeTime = 0.24;
    S.shakeMag = 0.24;

    if (!this.isPlayer) {
      S.lastHitEnemy = this;
      S.score += 350;
      S.comboCount++;
      S.maxCombo = Math.max(S.maxCombo, S.comboCount);
      S.comboResetTimer = 2.2;
      DB.updateComboUI();
    } else {
      S.comboCount = 0;
      DB.updateComboUI();
    }
    DB.updateHUD();
    return true;
  }

  update(dt) {
    if (this.gunCooldown > 0) this.gunCooldown -= dt;
    if (this.isPlayer && keys.fire && this.weaponType === 'smg' && this.ammo > 0 && !(this.gunCooldown > 0) && !(this.pickupTimer > 0) &&
        this.isGrounded() && (this.state === 'idle' || this.state === 'walk' || (this.state === 'attack' && this.isShooting))) {
      this.fireGun();
    }
    if (this.pickupTimer > 0) {
      if (this.state === 'hurt' || this.state === 'knockdown' || this.state === 'dead') {
        this.pickupTimer = 0; this.pickupTarget = null;
      } else {
        this.pickupTimer -= dt;
        this.vx = 0; this.vz = 0; this.isRunning = false;
        if (this.pickupTarget && this.pickupTimer <= 0.15) this.applyPickup();
      }
    }
    if (this.comboWindow > 0) this.comboWindow -= dt;
    if (this.weaponAttackCooldown > 0) this.weaponAttackCooldown -= dt;
    if (this.grabCooldown > 0) this.grabCooldown -= dt;
    if (this.trapCooldown > 0) this.trapCooldown -= dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.hitExprTimer > 0) this.hitExprTimer -= dt;
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) this.rig.setFlash(0.0);
    }

    if (this.isPlayer && this.grabTarget && this.state !== 'grab' && this.state !== 'throw') {
      this.releaseGrab();
    }

    if (this.state === 'grab') {
      this.grabTimer -= dt;
      const g = this.grabTarget;
      if (!g || g.state !== 'grabbed' || g.hp <= 0 || this.grabTimer <= 0) {
        this.releaseGrab();
      } else {
        g.x = this.x + this.facing * 0.80;
        g.z = this.z;
        g.y = 0;
        g.facing = -this.facing;
      }
    } else if (this.state === 'throw' && !this.throwReleased) {
      const g = this.grabTarget;
      const throwP = Math.max(0, Math.min(1, 1 - this.stateTimer / Math.max(0.05, this.attackDuration || 0.36)));
      if (!g || g.state !== 'grabbed') {
        this.throwReleased = true;
        this.grabTarget = null;
      } else if (throwP < 0.26) {
        const lift = throwP / 0.26;
        g.x = this.x + this.facing * (0.76 - lift * 0.46);
        g.y = lift * 0.95;
        g.z = this.z + this.throwDirZ * (lift * 0.25);
        g.facing = -this.facing;
      } else {
        this.throwReleased = true;
        this.grabTarget = null;
        g.x = this.x + this.throwDirX * 0.65;
        g.z = this.z + this.throwDirZ * 0.35;
        this._launchThrownEnemy(g);
      }
    }

    if (this.trapPhase) {
      this.updateManholeTrap(dt);
    } else if (this.state === 'entering') {
      this.entranceTimer += dt;
      this.invulnTimer = this.spawnMode === 'ebike' ? 0 : 0.25;
      if (this.spawnMode === 'ebike') {
        this.facing = this.bikeRideDir;
        this.vx = this.bikeRideDir * 8.2;
        this.vz = (this.entranceTargetZ - this.z) * 2.2;
        this.rig.setBikeVisible(true, dt * 18);
        if (Math.abs(this.x - S.camX) < 5.2 && this.entranceTimer > 0.35) {
          this.state = 'idle';
          this.spawnMode = 'none';
          this.bikeRideTimer = 0;
        }
      } else if (this.spawnMode === 'offscreen') {
        const dx = this.entranceTargetX - this.x;
        const dist = Math.abs(dx);
        this.facing = dx >= 0 ? 1 : -1;
        this.vx = this.facing * this.speed * 1.55;
        this.vz = (this.entranceTargetZ - this.z) * 2.5;
        if (dist < 0.35 || Math.abs(this.x - S.camX) < 5.6 && this.entranceTimer > 0.35) {
          this.vx = 0; this.vz = 0;
          this.state = 'idle'; this.spawnMode = 'none';
        }
      } else if (this.spawnMode === 'door') {
        if (this.entranceDoor) this.entranceDoor.openTimer = Math.max(this.entranceDoor.openTimer, 0.35);
        this.vx = (this.entranceTargetX - this.x) * 1.1;
        this.vz = 3.9;
        if (this.y > 0) {
          this.vy -= 22 * dt;
          this.y = Math.max(0, this.y + this.vy * dt);
        }
        if (this.z >= Math.min(-0.6, this.entranceTargetZ) && this.y <= 0.02) {
          this.y = 0; this.vy = 0; this.vx = 0; this.vz = 0;
          this.state = 'idle'; this.spawnMode = 'none';
        }
      } else if (this.spawnMode === 'elevdoor') {
        this.vx = (this.entranceTargetX - this.x) * (this.z > -3.5 ? 2.4 : 0.35);
        this.vz = 5.6;
        this.facing = this.vx >= 0 ? 1 : -1;
        if (this.z >= Math.max(LANE_MIN_Z, Math.min(2.2, this.entranceTargetZ)) || this.entranceTimer > 2.2) {
          this.y = 0; this.vy = 0; this.vx = 0; this.vz = 0;
          this.z = Math.max(LANE_MIN_Z, Math.min(LANE_MAX_Z, this.z));
          this.facing = this.x >= (S.player ? S.player.x : this.x) ? -1 : 1;
          this.state = 'idle'; this.spawnMode = 'none';
        }
      } else if (this.spawnMode === 'elevside') {
        const dx = this.entranceTargetX - this.x;
        const dir = dx >= 0 ? 1 : -1;
        this.facing = dir;
        this.vx = dir * Math.max(4.6, this.speed * 1.9);
        this.vz = (Math.max(-1.68, this.entranceTargetZ) - this.z) * 2.2;
        if (Math.abs(dx) < 0.45 || (this.x > 4.1 && this.x < 13.9 && this.entranceTimer > 0.55) || this.entranceTimer > 2.0) {
          this.y = 0; this.vy = 0; this.vx = 0; this.vz = 0;
          this.z = Math.max(LANE_MIN_Z, Math.min(LANE_MAX_Z, this.z));
          this.facing = this.x >= (S.player ? S.player.x : this.x) ? -1 : 1;
          this.state = 'idle'; this.spawnMode = 'none';
        }
      } else if (this.spawnMode === 'window') {
        if (this.entrancePhase === 0) {
          // Climb up behind window sill before shattering the glass!
          const clP = Math.min(1, this.entranceTimer / 0.38);
          this.y = 1.25 + clP * 0.95;
          this.z = -4.82 + clP * 0.28;
          this.vx = 0; this.vz = 0; this.vy = 0;
          if (this.entranceTimer >= 0.38) {
            this.entrancePhase = 1;
            const win = this.entranceWindow;
            if (win && !win.broken) {
              win.broken = true;
              if (win.glass) win.glass.visible = false;
              if (win.sealMask) win.sealMask.visible = false;
              if (win.brokenGroup) win.brokenGroup.visible = true;
            }
            spawnGlassShards(this.x, 3.25, -4.35, 16);
            spawnHitSpark(this.x, 2.85, -4.25, 1.15);
            sfx.hitHeavy();
            this.vy = 4.6;
            this.vz = 7.4;
            this.vx = (this.entranceTargetX - this.x) * 1.15;
          }
        } else {
          this.y += this.vy * dt;
          this.vy -= 22 * dt;
          if (this.y <= 0) {
            this.y = 0; this.vy = 0;
            spawnDustRing(this.x, this.z);
            if (this.z >= -1.25) {
              this.vx = 0; this.vz = 0;
              this.state = 'idle'; this.spawnMode = 'none';
            } else {
              this.vz = 4.2;
            }
          }
        }
      } else if (this.spawnMode === 'manhole') {
        const manhole = this.entranceManhole;
        if (manhole && manhole.coverInFlight) {
          manhole.coverVy -= 18 * dt;
          manhole.cover.position.y += manhole.coverVy * dt;
          manhole.cover.rotation.z += 4.5 * dt;
          if (manhole.cover.position.y <= manhole.coverHomeY + 0.04 && manhole.coverVy < 0) {
            manhole.cover.position.y = manhole.coverHomeY + 0.04;
            manhole.cover.rotation.set(0, 0, 0.32);
            manhole.coverInFlight = false;
            manhole.coverVy = 0;
          }
        }
        if (this.entrancePhase === 0) {
          this.vx = 0;
          this.vz = 0;
          this.y = -0.82;
          if (this.entranceTimer >= 0.32) {
            this.entrancePhase = 1;
            this.entrancePhaseTimer = 0;
            if (manhole && !manhole.open) {
              manhole.open = true;
              manhole.hole.visible = true;
              manhole.cover.visible = true;
              manhole.coverInFlight = true;
              manhole.coverVy = 5.2;
              manhole.cover.position.y = manhole.coverHomeY + 0.08;
              manhole.cover.rotation.set(0.35, 0, -0.6);
            }
          }
        } else if (this.entrancePhase === 1) {
          this.vx = 0;
          this.vz = 0;
          this.y = -0.82;
          this.entrancePhaseTimer += dt;
          if (this.entrancePhaseTimer >= 0.65) {
            this.entrancePhase = 2;
            this.vy = Math.sqrt(44 * (0.82 + 1.25));
            this.vx = this.facing * 2.8;
            sfx.whoosh();
            spawnDustRing(this.x, this.z);
          }
        } else {
          this.y += this.vy * dt;
          this.vy -= 22 * dt;
          if (this.y <= 0 && this.vy < 0) {
            this.y = 0;
            this.vy = 0;
            this.vx = 0;
            this.vz = 0;
            this.state = 'idle';
            this.spawnMode = 'none';
            if (manhole) manhole.cover.visible = false;
            this.equipWeapon('manhole', 6);
            this.trapCooldown = 2.4;
            spawnDustRing(this.x, this.z);
            spawnComicPopup('SURPRISE!', this.x, 2.25, this.z, 'smash');
          }
        }
      } else if (this.spawnMode === 'ceiling') {
        this.vx = 0; this.vz = 0;
        this.vy -= 24 * dt;
        this.y += this.vy * dt;
        if (!this.entranceBrokeCeiling && this.y <= 5.6) {
          this.entranceBrokeCeiling = true;
          spawnCeilingDust(this.x, 5.5, this.z, 10);
          sfx.whoosh();
        }
        if (this.y <= 0) {
          this.y = 0; this.vy = 0;
          spawnDustRing(this.x, this.z);
          sfx.hitHeavy();
          S.shakeTime = 0.08; S.shakeMag = 0.09;
          this.state = 'idle'; this.spawnMode = 'none';
        }
      } else if (this.spawnMode === 'stall') {
        this.vy -= 18 * dt;
        this.y += this.vy * dt;
        if (this.y <= 0) {
          if (this.vy < -1.5) spawnDustRing(this.x, this.z);
          this.y = 0; this.vy = 0;
        }
        this.vx = (this.entranceTargetX - this.x) * 2.2;
        this.vz = Math.max(3.6, (this.entranceTargetZ - this.z) * 2.0);
        this.facing = 1;
        if ((this.z >= Math.max(LANE_MIN_Z, this.entranceTargetZ - 0.4) && this.y <= 0.02) || this.entranceTimer > 2.2) {
          this.y = 0; this.vy = 0; this.vx = 0; this.vz = 0;
          this.z = Math.max(LANE_MIN_Z, Math.min(LANE_MAX_Z, this.z));
          this.facing = this.x >= (S.player ? S.player.x : this.x) ? -1 : 1;
          this.state = 'idle'; this.spawnMode = 'none';
        }
      }
    } else if (this.state === 'grabbed') {
      const heldByPlayer = S.player && (S.player.state === 'grab' || S.player.state === 'throw') && S.player.grabTarget === this;
      if (!heldByPlayer) {
        this.state = 'idle';
        this.stateTimer = 0;
        this.vx = 0; this.vz = 0; this.vy = 0; this.y = 0;
        this.rig.pelvis.rotation.x = 0;
        this.rig.body.rotation.x = 0;
      } else {
        this.vx = 0;
        this.vz = 0;
        this.vy = 0;
      }
    } else if (this.wallPhase === 'stick') {
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.wallTimer -= dt;
      if (this.wallTimer <= 0) {
        this.wallPhase = 'slip';
      }
    } else if (this.wallPhase === 'slip') {
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.y = Math.max(0, this.y - 1.45 * dt);
      if (this.y <= 0) {
        this.y = 0;
        this.wallPhase = 'sit';
        this.wallTimer = this.state === 'dead' ? 0.95 : 1.05;
        spawnDustRing(this.x, this.z);
      }
    } else if (this.wallPhase === 'sit') {
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.y = 0;
      this.wallTimer -= dt;
      if (this.wallTimer <= 0) {
        if (this.state === 'dead') {
          this.deadRemoveTimer += dt;
        } else {
          this.wallPhase = 'none';
          this.kdPhase = null;
          this.kdTimer = 0;
          this.state = 'idle';
          this.stateTimer = 0;
          this.invulnTimer = 0.5;
        }
      }
    } else {
      if (!this.isGrounded() || this.vy > 0) {
        const gravMult = S.currentScene === 'grandElevator' ? (S.grandElevGravityMult || 1.0) : 1.0;
        this.y += this.vy * dt;
        this.vy -= 26 * gravMult * dt;
        if (this.y <= 0) {
          this.y = 0;
          if ((this.state === 'knockdown' || this.state === 'dead') && Math.abs(this.vy) > 2.2) {
            this.vy = Math.abs(this.vy) * 0.36;
            this.vx *= 0.62;
            this.vz *= 0.62;
            spawnDustRing(this.x, this.z);
            spawnFlyingPapers(this.x, 0.2, this.z, 3);
          } else {
            this.vy = 0;
            this.landed = true;
            this.isThrownProjectile = false;
            this.isRunKickLaunch = false;
            this.isCarLaunched = false;
            if (this.state === 'knockdown' && this.kdPhase === 'fly') {
              this.kdPhase = 'lie';
              this.kdTimer = this.isPlayer ? 0.65 : 0.45;
              spawnDustRing(this.x, this.z);
            }
            if (this.state === 'jump') this.state = 'idle';
            if (this.state === 'attack' && (this.isJumpKick || this.isRunKick)) {
              this.isJumpKick = false;
              this.isRunKick = false;
              this.state = 'idle';
              this.stateTimer = 0;
              spawnDustRing(this.x, this.z);
            }
            if (this.state === 'special' && this.stateTimer < 0.20) {
              this.state = 'idle';
              this.stateTimer = 0;
              spawnDustRing(this.x, this.z);
            }
          }
        }
      }

      if (!this.isGrounded() && (this.state === 'knockdown' || this.state === 'dead')) {
        this.airTumble += dt * ((this.isThrownProjectile || this.isCarLaunched) ? 11.5 : 5.5);
      }

      if (this.state === 'knockdown') {
        if (this.kdPhase === 'fly') {
          const fastFly = this.isThrownProjectile || this.isCarLaunched;
          const airDragX = fastFly ? 0.80 : 0.58;
          const airDragZ = fastFly ? 0.82 : 0.68;
          this.vx *= Math.pow(this.isGrounded() ? 0.05 : airDragX, dt);
          this.vz *= Math.pow(this.isGrounded() ? 0.05 : airDragZ, dt);
          if (this.isGrounded() && this.vy <= 0) {
            this.kdPhase = 'lie';
            this.kdTimer = this.isPlayer ? 0.65 : 0.45;
          }
        } else if (this.kdPhase === 'lie') {
          this.vx *= Math.pow(0.03, dt);
          this.vz *= Math.pow(0.03, dt);
          this.kdTimer -= dt;
          if (this.kdTimer <= 0) {
            this.kdPhase = 'getup';
            this.kdTimer = 0.42;
            this.vx = 0;
            this.vz = 0;
          }
        } else if (this.kdPhase === 'getup') {
          this.vx = 0;
          this.vz = 0;
          this.kdTimer -= dt;
          this.invulnTimer = Math.max(this.invulnTimer, 0.35);
          if (this.kdTimer <= 0) {
            this.kdPhase = null;
            this.invulnTimer = 0.75;
            this.isThrownProjectile = false;
            this.isRunKickLaunch = false;
            this.isCarLaunched = false;
            this.state = 'idle';
            this.stateTimer = 0;
          }
        } else {
          this.kdPhase = null;
          this.invulnTimer = 0.5;
          this.state = 'idle';
          this.stateTimer = 0;
        }
      } else if (this.state === 'attack' || this.state === 'throw' || this.state === 'special' || this.state === 'hurt') {
        this.stateTimer -= dt;
        if (this.state === 'hurt') {
          this.vx *= Math.pow(0.08, dt);
        }
        if (this.stateTimer <= 0) {
          this.isJumpKick = false;
          this.isRunKick = false;
          this.isWeaponSwing = false;
          this.isThrownProjectile = false;
          this.isRunKickLaunch = false;
          this.state = this.isGrounded() ? 'idle' : 'jump';
        }
      }

      if (this.state === 'dead') {
        const airDragX = this.isThrownProjectile ? 0.80 : 0.58;
        const airDragZ = this.isThrownProjectile ? 0.82 : 0.68;
        this.vx *= Math.pow(this.isGrounded() ? 0.05 : airDragX, dt);
        this.vz *= Math.pow(this.isGrounded() ? 0.05 : airDragZ, dt);
        this.deadRemoveTimer += dt;
      }
    }

    if (this.onBike && this.state !== 'entering') {
      this.bikeRideTimer += dt;
      if (this.bikeHitCooldown > 0) this.bikeHitCooldown -= dt;
      this.rig.setBikeVisible(true, dt * Math.max(8, Math.abs(this.vx) * 2.4));
      if (this.bikeHitCooldown <= 0 && S.player && S.player.state !== 'dead' && S.player.invulnTimer <= 0 &&
          Math.abs(this.x - S.player.x) < 1.15 && Math.abs(this.z - S.player.z) < 0.72 && S.player.y < 0.95) {
        this.bikeHitCooldown = 0.85;
        const dir = Math.abs(this.vx) > 0.5 ? Math.sign(this.vx) : this.facing;
        S.player.takeDamage(14, dir, false, this, 1.0);
        spawnHitSpark((this.x + S.player.x) * 0.5, 1.1, S.player.z, 1.15);
        S.shakeTime = 0.14; S.shakeMag = 0.15;
      }
    }

    const prevX = this.x;
    let stepVx = this.vx;
    let stepVz = this.vz;
    if (S.currentScene === 'towerHall' && this.isGrounded() && this.state !== 'entering' && this.state !== 'dead') {
      for (const wz of (DB.towerWetZones || [])) {
        if (this.x >= wz.minX && this.x <= wz.maxX && this.z >= wz.minZ && this.z <= wz.maxZ) {
          stepVx *= 1.38;
          stepVz *= 1.38;
          break;
        }
      }
    }
    this.x += stepVx * dt;
    this.z += stepVz * dt;

    const topWallZ = S.currentScene === 'street' ? -5.12 : -3.92;
    const isAirLaunched = !this.isPlayer && (this.state === 'knockdown' || this.state === 'dead') && this.wallPhase === 'none';
    if (this.state === 'entering' && (this.spawnMode === 'door' || this.spawnMode === 'window' || this.spawnMode === 'stall' || this.spawnMode === 'elevdoor' || this.spawnMode === 'elevside')) {
      this.z = Math.max(-5.8, Math.min(LANE_MAX_Z, this.z));
    } else if (this.wallPhase !== 'none') {
      this.z = Math.max(topWallZ - 0.05, Math.min(LANE_MAX_Z, this.z));
    } else if (isAirLaunched && (this.vz < -0.6 || this.z < LANE_MIN_Z)) {
      if (this.y > 0.25 && this.vz < -1.0 && this.z <= topWallZ) {
        this.z = topWallZ;
        this.enterWallStick('top');
      }
      this.z = Math.max(topWallZ - 0.05, Math.min(LANE_MAX_Z, this.z));
    } else if (isAirLaunched && this.vz > 1.0 && this.z >= LANE_MAX_Z - 0.08) {
      if (this.y > 0.25) {
        this.z = LANE_MAX_Z - 0.04;
        this.enterWallStick('bottom');
      } else {
        this.z = LANE_MAX_Z;
      }
    } else if (!this.isPlayer && this.z < LANE_MIN_Z) {
      // Enemy recovering from top wall walks smoothly back into lane
      this.z = Math.min(LANE_MAX_Z, this.z + Math.max(0, 2.4 * dt));
    } else {
      this.z = Math.max(LANE_MIN_Z, Math.min(LANE_MAX_Z, this.z));
    }

    const arenaMinX = Math.max(S.worldMinX, S.camX - 6.8);
    const arenaMaxX = Math.min(S.worldMaxX, S.camLockMaxX + 6.4);
    let minX = this.isPlayer ? arenaMinX : (this.state === 'entering' ? S.worldMinX - 12 : S.worldMinX - 2);
    let maxX = this.isPlayer ? arenaMaxX : (this.state === 'entering' ? S.worldMaxX + 12 : S.worldMaxX + 2);
    if (this.isPlayer && S.currentScene === 'apartment') {
      const elevWallX = 66.4 + 0.32492 * (this.z + 0.35);
      if (!DB.exitDoor.destroyed) {
        maxX = Math.min(maxX, 20.15 + 0.32492 * (this.z + 0.35) - 0.52);
      } else if (!S.elevatorOpened) {
        maxX = Math.min(maxX, elevWallX - 0.55);
      } else if (!S.elevatorEntering) {
        const inElevMouth = Math.abs(this.z + 0.35) < 1.15;
        maxX = Math.min(maxX, inElevMouth ? 67.35 : elevWallX - 0.55);
      } else {
        maxX = Math.min(maxX, 67.45);
      }

      // Only pass through the Door 301 opening (z in [-1.05, +0.35]) when crossing the dividing wall
      if (DB.exitDoor.destroyed) {
        const divWallX = 20.15 + 0.32492 * (this.z + 0.35);
        const inDoorway = this.z >= -1.05 && this.z <= 0.35;
        if (!inDoorway && Math.abs(this.x - divWallX) < 0.48) {
          this.x = prevX < divWallX ? (divWallX - 0.48) : (divWallX + 0.48);
        }
      }
    } else if (this.isPlayer && S.currentScene === 'lobby') {
      const lobbyLeftWallX = -0.35 - 0.32492 * (this.z + 0.35);
      const lobbyRightWallX = 54.4 + 0.32492 * (this.z + 0.35);
      if (S.lobbyElevEnterTimer > 0) {
        minX = Math.min(minX, -1.6);
      } else {
        minX = Math.max(minX, lobbyLeftWallX + 0.55);
      }
      if (!S.lobbyExitOpened) {
        maxX = Math.min(maxX, lobbyRightWallX - 0.55);
      } else if (!S.lobbyExitEntering) {
        const inRevMouth = Math.abs(this.z + 0.35) < 1.35;
        maxX = Math.min(maxX, inRevMouth ? 54.8 : lobbyRightWallX - 0.55);
      } else {
        maxX = Math.min(maxX, 55.6);
      }
    } else if (this.isPlayer && S.currentScene === 'elevator') {
      const elevLeftWallX = 3.15 - 0.08 * (this.z + 4.28);
      const elevRightWallX = 14.85 + 0.08 * (this.z + 4.28);
      minX = Math.max(minX, elevLeftWallX + 0.55);
      if (!S.elevExitOpened) {
        maxX = Math.min(maxX, elevRightWallX - 0.55);
      } else if (!S.elevExitEntering) {
        const inExitDoor = this.z <= -0.55;
        maxX = Math.min(maxX, inExitDoor ? 16.0 : (elevRightWallX - 0.55));
      } else {
        maxX = Math.min(maxX, 17.0);
      }
    } else if (this.isPlayer && S.currentScene === 'grandElevator') {
      const elevLeftWallX = 3.15 - 0.08 * (this.z + 4.28);
      const elevRightWallX = 14.85 + 0.08 * (this.z + 4.28);
      minX = Math.max(minX, elevLeftWallX + 0.55);
      if (!S.grandElevExitOpened) {
        maxX = Math.min(maxX, elevRightWallX - 0.55);
      } else if (!S.grandElevExitEntering) {
        const inExitDoor = this.z <= -0.55;
        maxX = Math.min(maxX, inExitDoor ? 16.0 : (elevRightWallX - 0.55));
      } else {
        maxX = Math.min(maxX, 17.0);
      }
    } else if (this.isPlayer && S.currentScene === 'cityPlaza') {
      minX = Math.max(minX, 0.5);
      if (!S.cityExitOpened) {
        maxX = Math.min(maxX, 72.0);
      } else if (!S.cityExitEntering) {
        const inDoor = this.x >= 69.2 && this.x <= 73.8 && this.z <= -0.6;
        maxX = Math.min(maxX, inDoor ? 74.5 : 73.2);
      }
    } else if (this.isPlayer && S.currentScene === 'towerHall') {
      minX = Math.max(minX, 0.5);
      if (!S.towerExitOpened) {
        maxX = Math.min(maxX, 58.0);
      } else if (!S.towerExitEntering) {
        const inLift = Math.abs(this.z + 0.4) < 1.35;
        maxX = Math.min(maxX, inLift ? 60.2 : 58.2);
      }
    } else if (this.isPlayer && S.currentScene === 'officeEntrance') {
      minX = Math.max(minX, 0.5);
      if (!S.entranceExitOpened) {
        maxX = Math.min(maxX, 55.5);
      } else if (!S.entranceExitEntering) {
        const inExit = Math.abs(this.z + 0.4) < 1.35;
        maxX = Math.min(maxX, inExit ? 57.4 : 55.6);
      }
    } else if (this.isPlayer && S.currentScene === 'office') {
      if (S.officeExitOpened) {
        maxX = Math.min(maxX, 57.6);
      }
    } else if (this.isPlayer && S.currentScene === 'bossRoom') {
      minX = Math.max(minX, -1.6);
      maxX = Math.min(maxX, 25.4);
    } else if (this.isPlayer && S.currentScene === 'train') {
      minX = Math.max(minX, 0.75);
      maxX = Math.min(maxX, 109.2);
      if (trainGangwayDoors) {
        const inGangway = Math.abs(this.z) <= 1.32;
        for (let di = 0; di < trainGangwayDoors.length; di++) {
          const gd = trainGangwayDoors[di];
          const wallCenter = gd.x + 0.5;
          if (!gd.open || !inGangway) {
            if (prevX <= wallCenter && this.x > gd.x - 0.35) this.x = gd.x - 0.35;
            else if (prevX >= wallCenter && this.x < gd.x + 1.35) this.x = gd.x + 1.35;
          }
        }
      }
    } else if (!this.isPlayer && this.wallPhase === 'none') {
      const canStickSide = (this.state === 'knockdown' || this.state === 'dead') && this.y > 0.25;
      if (S.currentScene === 'train') {
        minX = Math.max(minX, 0.65);
        maxX = Math.min(maxX, 109.0);
        if (this.x <= 0.68) {
          this.x = 0.68;
          if (canStickSide && this.vx < -1.2) this.enterWallStick('left');
        } else if (this.x >= 108.95) {
          this.x = 108.95;
          if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
        }
        if (trainGangwayDoors) {
          const inGangway = Math.abs(this.z) <= 1.32;
          for (let di = 0; di < trainGangwayDoors.length; di++) {
            const gd = trainGangwayDoors[di];
            const wallCenter = gd.x + 0.5;
            if (!gd.open || !inGangway) {
              if (prevX <= wallCenter && this.x > gd.x - 0.40) {
                this.x = gd.x - 0.40;
                if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
              } else if (prevX >= wallCenter && this.x < gd.x + 1.40) {
                this.x = gd.x + 1.40;
                if (canStickSide && this.vx < -1.2) this.enterWallStick('left');
              }
            }
          }
        }
      }
      if (S.currentScene === 'lobby') {
        const lobbyLeftWallX = -0.35 - 0.32492 * (this.z + 0.35);
        const lobbyRightWallX = 54.4 + 0.32492 * (this.z + 0.35);
        if (this.x <= lobbyLeftWallX + 0.48) {
          this.x = lobbyLeftWallX + 0.48;
          if (canStickSide && this.vx < -1.2) this.enterWallStick('left');
        } else if (this.x >= lobbyRightWallX - 0.48) {
          this.x = lobbyRightWallX - 0.48;
          if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
        }
      } else if (S.currentScene === 'elevator') {
        const elevLeftWallX = 3.15 - 0.08 * (this.z + 4.28);
        const elevRightWallX = 14.85 + 0.08 * (this.z + 4.28);
        if (this.x <= elevLeftWallX + 0.48) {
          this.x = elevLeftWallX + 0.48;
          if (canStickSide && this.vx < -1.2) this.enterWallStick('left');
        } else if (this.x >= elevRightWallX - 0.48) {
          this.x = elevRightWallX - 0.48;
          if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
        }
      } else if (S.currentScene === 'grandElevator') {
        const elevLeftWallX = 3.15 - 0.08 * (this.z + 4.28);
        const elevRightWallX = 14.85 + 0.08 * (this.z + 4.28);
        if (this.x <= elevLeftWallX + 0.48) {
          this.x = elevLeftWallX + 0.48;
          if (canStickSide && this.vx < -1.2) this.enterWallStick('left');
        } else if (this.x >= elevRightWallX - 0.48) {
          this.x = elevRightWallX - 0.48;
          if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
        }
      } else if (S.currentScene === 'apartment') {
        const divWallX = 20.15 + 0.32492 * (this.z + 0.35);
        const inDoorway = DB.exitDoor.destroyed && this.z >= -1.05 && this.z <= 0.35;
        if (!inDoorway) {
          if (prevX < divWallX && this.x >= divWallX - 0.45) {
            this.x = divWallX - 0.45;
            if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
          } else if (prevX > divWallX && this.x <= divWallX + 0.45) {
            this.x = divWallX + 0.45;
            if (canStickSide && this.vx < -1.2) this.enterWallStick('left');
          }
        }
        const elevWallX = 66.4 + 0.32492 * (this.z + 0.35);
        if (this.x >= elevWallX - 0.48) {
          this.x = elevWallX - 0.48;
          if (canStickSide && this.vx > 1.2) this.enterWallStick('right');
        }
      }
      if (canStickSide && this.wallPhase === 'none') {
        if (this.x <= arenaMinX + 0.08 && this.vx < -1.5) {
          this.x = arenaMinX + 0.05;
          this.enterWallStick('left');
        } else if (this.x >= arenaMaxX - 0.08 && this.vx > 1.5) {
          this.x = arenaMaxX - 0.05;
          this.enterWallStick('right');
        }
      }
    }
    this.x = Math.max(minX, Math.min(maxX, this.x));

    this.checkManholeTrap();
    this.rig.root.position.set(this.x, 0, this.z);
    this.rig.body.position.y = this.y;
    this.rig.shadow.scale.setScalar(Math.max(0.45, 1 - this.y / 6));

    // Heroic 3/4 Arcade Facing Angle (or wall-pinned facing when sticking to wall!)
    let targetRotY;
    if (this.wallPhase !== 'none') {
      if (this.wallNormal === 'top') targetRotY = 0;
      else if (this.wallNormal === 'bottom') targetRotY = this.rig.body.rotation.y >= 0 ? Math.PI : -Math.PI;
      else targetRotY = this.wallNormal === 'left' ? Math.PI * 0.46 : -Math.PI * 0.46;
    } else if (this.state === 'throw') {
      if (Math.abs(this.throwDirZ) > 0.35 && Math.abs(this.throwDirX) < 0.45) {
        targetRotY = this.throwDirZ < 0 ? (this.facing > 0 ? Math.PI : -Math.PI) : 0;
      } else if (Math.abs(this.throwDirZ) > 0.35) {
        targetRotY = Math.atan2(this.throwDirX, this.throwDirZ);
      } else {
        targetRotY = this.facing > 0 ? Math.PI * 0.36 : -Math.PI * 0.36;
      }
    } else if (this.onBike) {
      targetRotY = this.facing > 0 ? Math.PI * 0.46 : -Math.PI * 0.46;
    } else if (this.state === 'entering' && (this.spawnMode === 'door' || this.spawnMode === 'window' || this.spawnMode === 'stall')) {
      targetRotY = 0;
    } else if (this.state === 'attack' && (this.isJumpKick || this.isRunKick || (!this.isGrounded() && this.attackStep === 4))) {
      const kAngle = this.isRunKick ? 0.24 : 0.16;
      targetRotY = this.facing > 0 ? kAngle : -kAngle;
    } else if (this.state === 'special') {
      targetRotY = this.rig.body.rotation.y + dt * 26 * this.facing;
    } else {
      targetRotY = this.facing > 0 ? Math.PI * 0.36 : -Math.PI * 0.36;
    }
    const rotLerp = (this.state === 'knockdown' || this.state === 'dead' || this.wallPhase !== 'none' || (this.state === 'attack' && (this.isJumpKick || this.isRunKick))) ? Math.min(1, dt * 26) : Math.min(1, dt * 16);
    this.rig.body.rotation.y = this.state === 'special'
      ? targetRotY
      : (this.rig.body.rotation.y + (targetRotY - this.rig.body.rotation.y) * rotLerp);

    this.animateRig(dt);
  }

  poseRunAttack(dt, mirror, cam) {
    const p = Math.max(0, Math.min(1, 1 - this.stateTimer / Math.max(0.05, this.attackDuration || 0.6)));
    this.walkCycle += dt * 18;
    const s = Math.sin(this.walkCycle);
    const runLegs = {
      legLX: s * 1.05, legLZ: -0.05, kneeLX: Math.max(0.1, -s * 1.0 + 0.3),
      legRX: -s * 1.05, legRZ: 0.05, kneeRX: Math.max(0.1, s * 1.0 + 0.3)
    };
    const R = this.rig;
    switch (this.runAtk) {
      case 'baton_charge': {
        const raise = p < 0.35;
        const k = raise ? 0 : (p - 0.35) / 0.65;
        R.applyPose(Object.assign({
          pelvisY: 1.0 + Math.abs(s) * 0.05, torsoX: 0.40 + k * 0.2, torsoY: raise ? 0.35 : -0.35,
          headX: -0.15, headY: cam * 0.6,
          armRX: raise ? -2.5 : -2.5 + k * 2.2, armRZ: 0.25, foreRX: raise ? -0.6 : -0.1,
          armLX: -0.9 - s * 0.4, armLZ: -0.25, foreLX: -1.2
        }, runLegs), 0.55, mirror);
        break;
      }
      case 'flying_kick': {
        R.applyPose({
          pelvisY: 1.0, torsoX: -0.30, headX: 0.1, headY: cam * 0.5,
          armLX: 0.4, armLZ: -0.8, foreLX: -0.4, armRX: 0.5, armRZ: 0.8, foreRX: -0.4,
          legRX: -1.65, legRZ: 0.1, kneeRX: 0.08, footRX: 0.3,
          legLX: 0.25, kneeLX: 1.1
        }, 0.6, mirror);
        break;
      }
      case 'shoulder_charge': {
        R.applyPose(Object.assign({
          pelvisY: 0.90 + Math.abs(s) * 0.04, torsoX: 0.78, torsoY: -0.5, headX: -0.35, headY: cam * 0.5,
          armLX: -1.25, armLZ: -0.5, foreLX: -0.55,
          armRX: -0.9, armRZ: 0.3, foreRX: -1.1
        }, runLegs), 0.55, mirror);
        break;
      }
      case 'leap_slam': {
        if (!this.isGrounded() && !this.landed) {
          R.applyPose({
            pelvisY: 1.1, torsoX: -0.15, headX: -0.1, headY: cam * 0.5,
            armLX: -2.7, armLZ: -0.25, foreLX: -0.3, armRX: -2.7, armRZ: 0.25, foreRX: -0.3,
            legLX: -0.9, kneeLX: 1.3, legRX: -0.4, kneeRX: 1.0
          }, 0.5, mirror);
        } else {
          R.applyPose({
            pelvisY: 0.78, torsoX: 0.7, headX: -0.2, headY: cam * 0.5,
            armLX: -0.2, armLZ: -0.3, foreLX: -0.2, armRX: -0.2, armRZ: 0.3, foreRX: -0.2,
            legLX: -0.5, legLZ: -0.3, kneeLX: 0.9, legRX: 0.5, legRZ: 0.3, kneeRX: 0.8
          }, 0.6, mirror);
        }
        break;
      }
      case 'broom_spin': {
        R.applyPose(Object.assign({
          pelvisY: 1.02, torsoX: 0.2, torsoY: p * 14, headX: -0.1, headY: cam * 0.3,
          armLX: -1.5, armLZ: -1.3, foreLX: -0.2, armRX: -1.5, armRZ: 1.3, foreRX: -0.2
        }, runLegs), 0.8, mirror);
        break;
      }
      case 'pillow_dive': {
        R.applyPose({
          bodyX: 1.15, pelvisY: 1.0, torsoX: 0.1, headX: -0.5, headY: cam * 0.3,
          armLX: -2.8, armLZ: -0.2, foreLX: -0.1, armRX: -2.8, armRZ: 0.2, foreRX: -0.1,
          legLX: 0.45, kneeLX: 0.5, legRX: 0.25, kneeRX: 0.3
        }, 0.6, mirror);
        break;
      }
      case 'double_slam': {
        const slam = p >= 0.5;
        R.applyPose(Object.assign({
          pelvisY: slam ? 0.84 : 1.0, torsoX: slam ? 0.85 : 0.35, headX: slam ? -0.3 : -0.1, headY: cam * 0.5,
          armLX: slam ? -0.15 : -2.6, armLZ: -0.2, foreLX: slam ? -0.1 : -0.5,
          armRX: slam ? -0.15 : -2.6, armRZ: 0.2, foreRX: slam ? -0.1 : -0.5
        }, slam ? { legLX: -0.5, kneeLX: 0.7, legRX: 0.5, kneeRX: 0.5 } : runLegs), 0.7, mirror);
        break;
      }
      case 'mop_sweep': {
        R.applyPose(Object.assign({
          pelvisY: 0.92, torsoX: 0.5, torsoY: 0.9 - p * 1.8, headX: -0.1, headY: cam * 0.5,
          armLX: -1.1, armLZ: -0.5, foreLX: -0.2, armRX: -1.2, armRZ: 0.5, foreRX: -0.2
        }, runLegs), 0.75, mirror);
        break;
      }
      case 'slide_kick': {
        R.applyPose({
          bodyX: -1.0, pelvisY: 0.5, torsoX: -0.2, headX: 0.3, headY: cam * 0.4,
          armLX: 0.6, armLZ: -0.5, foreLX: -0.3, armRX: 0.6, armRZ: 0.5, foreRX: -0.3,
          legRX: -1.5, kneeRX: 0.1, legLX: -1.25, kneeLX: 0.25
        }, 0.6, mirror);
        break;
      }
      case 'belly_bump': {
        R.applyPose(Object.assign({
          pelvisY: 0.97 + Math.abs(s) * 0.05, torsoX: 0.55, torsoY: -0.2, headX: -0.25, headY: cam * 0.5,
          armLX: 0.6, armLZ: -0.7, foreLX: -0.5, armRX: 0.6, armRZ: 0.7, foreRX: -0.5
        }, runLegs), 0.5, mirror);
        break;
      }
      case 'rod_rush': {
        const sp = Math.sin(p * Math.PI * 2.5);
        R.applyPose(Object.assign({
          pelvisY: 0.98 + Math.abs(s) * 0.05, torsoX: 0.44, torsoY: -0.35 + sp * 0.5, headX: -0.18, headY: cam * 0.55,
          armRX: -1.45, armRZ: 0.25 + sp * 0.55, foreRX: -0.20,
          armLX: -0.75 - s * 0.35, armLZ: -0.35, foreLX: -1.30
        }, runLegs), 0.68, mirror);
        break;
      }
      case 'spatula_whack': {
        const sp = Math.sin(p * Math.PI * 3.0);
        R.applyPose(Object.assign({
          pelvisY: 0.99 + Math.abs(s) * 0.05, torsoX: 0.38, torsoY: sp * 0.55, headX: -0.14, headY: cam * 0.55,
          armRX: -1.55, armRZ: 0.25 + sp * 0.65, foreRX: -0.18,
          armLX: -0.82 - s * 0.3, armLZ: -0.32, foreLX: -1.25
        }, runLegs), 0.70, mirror);
        break;
      }
      case 'skewer_lunge': {
        R.applyPose(Object.assign({
          pelvisY: 0.95 + Math.abs(s) * 0.04, torsoX: 0.50, torsoY: -0.45, headX: -0.18, headY: cam * 0.55,
          armRX: -1.58, armRZ: 0.08, foreRX: -0.10,
          armLX: 0.35, armLZ: -0.42, foreLX: -0.60
        }, runLegs), 0.68, mirror);
        break;
      }
      case 'ladder_charge': {
        R.applyPose(Object.assign({
          pelvisY: 0.92 + Math.abs(s) * 0.04, torsoX: 0.42, torsoY: -0.18, headX: -0.14, headY: cam * 0.55,
          armRX: -1.35, armRZ: 0.16, foreRX: -0.55,
          armLX: -1.15, armLZ: -0.16, foreLX: -0.65
        }, runLegs), 0.65, mirror);
        break;
      }
      case 'drill_bore': {
        const buzz = Math.sin(p * Math.PI * 10.0) * 0.06;
        R.applyPose(Object.assign({
          pelvisY: 0.96 + Math.abs(s) * 0.04, torsoX: 0.46, torsoY: -0.40, headX: -0.16, headY: cam * 0.55,
          armRX: -1.56 + buzz, armRZ: 0.10, foreRX: -0.14,
          armLX: -0.95, armLZ: -0.25, foreLX: -1.25
        }, runLegs), 0.72, mirror);
        break;
      }
      case 'cane_swipe': {
        const sw = Math.sin(p * Math.PI * 2.2);
        R.applyPose(Object.assign({
          pelvisY: 0.98 + Math.abs(s) * 0.04, torsoX: 0.28, torsoY: sw * 0.52, headX: -0.10, headY: cam * 0.55,
          armRX: -1.48, armRZ: 0.20 + sw * 0.72, foreRX: -0.25,
          armLX: 0.25, armLZ: -0.42, foreLX: -0.65
        }, runLegs), 0.68, mirror);
        break;
      }
      case 'umbrella_joust': {
        R.applyPose(Object.assign({
          pelvisY: 0.98 + Math.abs(s) * 0.04, torsoX: 0.44, torsoY: -0.42, headX: -0.16, headY: cam * 0.55,
          armRX: -1.60, armRZ: 0.06, foreRX: -0.08,
          armLX: 0.30, armLZ: -0.52, foreLX: -0.75
        }, runLegs), 0.72, mirror);
        break;
      }
      case 'briefcase_bash': {
        const osc = Math.sin(p * Math.PI * 2.0);
        R.applyPose(Object.assign({
          pelvisY: 0.96 + Math.abs(s) * 0.04, torsoX: 0.34, torsoY: osc * 0.45, headX: -0.14, headY: cam * 0.55,
          armRX: -1.48, armRZ: 0.18 + osc * 0.65, foreRX: -0.22,
          armLX: -0.82, armLZ: -0.35, foreLX: -1.15
        }, runLegs), 0.68, mirror);
        break;
      }
      case 'boss_shoulder_ram': {
        if (this.smashPhase === 'windup') {
          R.setExpression('fight');
          R.applyPose({
            pelvisY: 0.80, torsoX: 0.58, torsoY: -0.52, headX: -0.18, headY: cam * 0.5,
            armLX: -0.35, armLZ: -0.48, foreLX: -1.45,
            armRX: 0.25, armRZ: 0.55, foreRX: -1.35,
            legLX: -0.68, kneeLX: 1.25, legRX: 0.48, kneeRX: 0.72
          }, 0.62, mirror);
        } else {
          R.setExpression('hit');
          R.applyPose(Object.assign({
            pelvisY: 0.88, torsoX: 0.55, torsoY: -0.72, headX: -0.20, headY: cam * 0.45,
            armLX: 0.45, armLZ: -0.55, foreLX: -1.25,
            armRX: -0.52, armRZ: 0.42, foreRX: -1.60
          }, runLegs), 0.78, mirror);
        }
        break;
      }
      case 'ranged_throw': {
        // wind-up (hold prop up beside head, lean back) -> whip forward -> follow-through
        const wind = Math.min(1, p / 0.55);
        const rel = p < 0.55 ? 0 : Math.min(1, (p - 0.55) / 0.2);
        const hold = wind * (1 - rel);
        R.setExpression('fight');
        R.applyPose({
          pelvisY: 0.98, torsoX: -0.18 * wind + rel * 0.55, torsoY: 0.45 * hold - rel * 0.55, headX: -0.05, headY: cam * 0.55,
          armRX: -0.4 - 2.2 * wind + rel * 2.4, armRZ: 0.3 * wind, foreRX: -1.6 * hold - 0.1 * rel,
          armLX: -0.7, armLZ: -0.45, foreLX: -1.0,
          legLX: -0.35 + rel * 0.5, kneeLX: 0.45, legRX: 0.4 - rel * 0.3, kneeRX: 0.3
        }, 0.72, mirror);
        break;
      }
      case 'boss_throw':
      case 'luggage_hurl':
      case 'golf_drive':
      case 'pink_slip_barrage': {
        const rel = Math.min(1, p / 0.46);
        R.setExpression('fight');
        R.applyPose({
          pelvisY: 0.98, torsoX: -0.24 + rel * 0.64, torsoY: 0.58 - rel * 1.15, headX: -0.05, headY: cam * 0.55,
          armRX: -2.65 + rel * 1.65, armRZ: 0.25, foreRX: -0.75 + rel * 0.65,
          armLX: -0.85, armLZ: -0.45, foreLX: -1.15,
          legLX: -0.45, kneeLX: 0.55, legRX: 0.45, kneeRX: 0.36
        }, 0.72, mirror);
        break;
      }
      case 'bell_slam': {
        if (!this.isGrounded() && !this.landed) {
          R.applyPose({
            pelvisY: 1.1, torsoX: -0.15, headX: -0.1, headY: cam * 0.5,
            armLX: -2.7, armLZ: -0.25, foreLX: -0.3, armRX: -2.7, armRZ: 0.25, foreRX: -0.3,
            legLX: -0.9, kneeLX: 1.3, legRX: -0.4, kneeRX: 1.0
          }, 0.5, mirror);
        } else {
          R.applyPose({
            pelvisY: 0.78, torsoX: 0.7, headX: -0.2, headY: cam * 0.5,
            armLX: -0.2, armLZ: -0.3, foreLX: -0.2, armRX: -0.2, armRZ: 0.3, foreRX: -0.2,
            legLX: -0.5, legLZ: -0.3, kneeLX: 0.9, legRX: 0.5, legRZ: 0.3, kneeRX: 0.8
          }, 0.6, mirror);
        }
        break;
      }
      case 'chair_tornado':
      case 'tray_spin': {
        R.setExpression('fight');
        R.applyPose(Object.assign({
          pelvisY: 0.98, torsoX: 0.16, torsoY: p * 18, headX: -0.05, headY: cam * 0.3,
          armLX: -1.5, armLZ: -1.35, foreLX: -0.2, armRX: -1.5, armRZ: 1.35, foreRX: -0.2
        }, runLegs), 0.82, mirror);
        break;
      }
      case 'mug_dash':
      case 'clipboard_slap':
      case 'intern_stampede': {
        const osc = Math.sin(p * Math.PI * 3.0);
        R.setExpression('fight');
        R.applyPose(Object.assign({
          pelvisY: 0.96 + Math.abs(s) * 0.05, torsoX: 0.42, torsoY: osc * 0.55, headX: -0.16, headY: cam * 0.55,
          armRX: -1.65 + osc * 0.5, armRZ: 0.28, foreRX: -0.35,
          armLX: -1.25 - osc * 0.4, armLZ: -0.35, foreLX: -0.85
        }, runLegs), 0.72, mirror);
        break;
      }
      case 'sit_smash': {
        const ph = this.smashPhase;
        if (ph === 'crouch') {
          R.setExpression('fight');
          R.applyPose({
            pelvisY: 0.74, torsoX: 0.55, headX: -0.1, headY: cam * 0.5,
            armLX: -0.3, armLZ: -0.55, foreLX: -0.9, armRX: -0.3, armRZ: 0.55, foreRX: -0.9,
            legLX: -0.7, legLZ: -0.25, kneeLX: 1.45, legRX: -0.7, legRZ: 0.25, kneeRX: 1.45
          }, 0.55, mirror);
        } else if (ph === 'air') {
          R.applyPose({
            pelvisY: 1.12, torsoX: -0.1, headX: 0.15, headY: cam * 0.5,
            armLX: -2.6, armLZ: -0.8, foreLX: -0.3, armRX: -2.6, armRZ: 0.8, foreRX: -0.3,
            legLX: -1.1, legLZ: -0.3, kneeLX: 1.2, legRX: -1.1, legRZ: 0.3, kneeRX: 1.2
          }, 0.5, mirror);
        } else if (ph === 'rise') {
          const k = Math.max(0, Math.min(1, 1 - this.smashTimer / 0.8));
          R.setExpression('fight');
          R.applyPose({
            pelvisY: 0.40 + k * 0.64, torsoX: 0.1 + Math.sin(k * Math.PI) * 0.55, headX: 0.2 - k * 0.3, headY: cam * 0.5,
            armLX: 0.2 - k * 0.5, armLZ: -0.7, foreLX: -0.3, armRX: 0.2 - k * 0.5, armRZ: 0.7, foreRX: -0.3,
            legLX: -1.3 + k * 1.0, legLZ: -0.3, kneeLX: 0.3 + k * 0.6, legRX: -1.25 + k * 0.95, legRZ: 0.3, kneeRX: 0.3 + k * 0.6
          }, 0.4, mirror);
        } else {
          // 'sit' and 'bounce' - belly-first seated pose, wobbling arms
          const wob = Math.sin(performance.now() * 0.03) * 0.25;
          R.setExpression(ph === 'bounce' ? 'hit' : 'hurt');
          R.applyPose({
            pelvisY: ph === 'bounce' ? 0.50 : 0.36, torsoX: -0.12, headX: 0.2, headY: cam * 0.5,
            armLX: -0.6 + wob, armLZ: -1.0, foreLX: -0.4, armRX: -0.6 - wob, armRZ: 1.0, foreRX: -0.4,
            legLX: -1.42, legLZ: -0.35, kneeLX: 0.2, legRX: -1.36, legRZ: 0.35, kneeRX: 0.24
          }, 0.7, mirror);
        }
        break;
      }
      default:
        R.applyPose(Object.assign({ pelvisY: 1.0, torsoX: 0.4 }, runLegs), 0.5, mirror);
    }
  }

  // ---- Distinct close-range attack poses per enemy archetype ----
  poseEnemyAttack(p, mirror, cam) {
    const R = this.rig;
    const sw = Math.min(1, Math.max(0, (p - 0.30) / 0.35));
    switch (this.archetype) {
      case 'guard': // Crisp diagonal baton slash
        R.applyPose({
          pelvisY: 1.01,
          torsoX: -0.10 + sw * 0.44, torsoY: 0.42 - sw * 0.88,
          headX: -0.06, headY: cam * 0.55,
          armRX: -2.35 + sw * 1.15, armRZ: 0.42 - sw * 0.48, foreRX: -0.60 + sw * 0.55,
          armLX: -0.45 + sw * 0.72, armLZ: -0.35, foreLX: -1.15,
          legLX: -0.36, kneeLX: 0.46, legRX: 0.38, kneeRX: 0.34
        }, 0.64, mirror);
        break;
      case 'tactical': // High martial-arts roundhouse kick
        R.applyPose({
          pelvisY: 1.05, pelvisZ: -0.18 * sw,
          torsoX: -0.24 * sw, torsoY: 0.36 * sw,
          headY: cam * 0.5,
          armLX: -0.85, armLZ: -0.55, foreLX: -1.35,
          armRX: -0.65, armRZ: 0.60, foreRX: -1.35,
          legRX: -0.25 - 1.35 * sw, legRZ: 1.05 * sw, kneeRX: 0.90 - 0.85 * sw, footRX: 0.30,
          legLX: 0.15, kneeLX: 0.25
        }, 0.68, mirror);
        break;
      case 'heavy': // Slow overhead two-handed heavy crush
        R.applyPose({
          pelvisY: p < 0.44 ? 1.08 : 0.90,
          torsoX: p < 0.44 ? -0.32 : 0.62, torsoY: 0.12,
          headX: p < 0.44 ? 0.12 : -0.24, headY: cam * 0.5,
          armRX: p < 0.44 ? -2.75 : -0.58, armRZ: 0.12, foreRX: p < 0.44 ? -0.55 : -0.10,
          armLX: p < 0.44 ? -2.65 : -0.54, armLZ: -0.12, foreLX: p < 0.44 ? -0.55 : -0.10,
          legLX: -0.52, kneeLX: 0.72, legRX: 0.46, kneeRX: 0.42
        }, 0.62, mirror);
        break;
      case 'boss': // Sweeping power uppercut / shock-baton cleave
        R.applyPose({
          pelvisY: 0.98 + sw * 0.10,
          torsoX: 0.32 - sw * 0.52, torsoY: 0.62 - sw * 1.15,
          headX: -0.05, headY: cam * 0.5,
          armRX: 0.35 - sw * 2.55, armRZ: 0.45 - sw * 0.30, foreRX: -0.75 + sw * 0.55,
          armLX: -0.60, armLZ: -0.42, foreLX: -1.25,
          legLX: -0.50, kneeLX: 0.62, legRX: 0.48, kneeRX: 0.35
        }, 0.68, mirror);
        break;
      case 'granny': { // Rapid double broom/hand swat
        const osc = Math.sin(p * Math.PI * 3.0);
        R.applyPose({
          pelvisY: 1.02,
          torsoX: 0.28, torsoY: osc * 0.65,
          headY: cam * 0.5,
          armRX: -1.45, armRZ: 0.25 + osc * 0.72, foreRX: -0.25,
          armLX: -0.75, armLZ: -0.45, foreLX: -0.95,
          legLX: -0.35, kneeLX: 0.42, legRX: 0.35, kneeRX: 0.34
        }, 0.75, mirror);
        break;
      }
      case 'pajama': // Wild floppy backhand haymaker
        R.applyPose({
          pelvisY: 1.00,
          torsoX: 0.15 + sw * 0.25, torsoY: -0.55 + sw * 1.10,
          headX: -0.10, headY: cam * 0.5,
          armLX: -1.35, armLZ: -1.15 + sw * 1.85, foreLX: -0.15,
          armRX: -0.45, armRZ: 0.40, foreRX: -1.05,
          legLX: -0.40, kneeLX: 0.50, legRX: 0.40, kneeRX: 0.40
        }, 0.62, mirror);
        break;
      case 'brute': // Loaded-back heavy gut hook
        R.applyPose({
          pelvisY: 0.96,
          torsoX: -0.10 + sw * 0.48, torsoY: 0.78 - sw * 1.38,
          headX: -0.12, headY: cam * 0.5,
          armRX: -1.28, armRZ: 1.15 - sw * 1.45, foreRX: -1.05 + sw * 0.50,
          armLX: -0.65, armLZ: -0.48, foreLX: -1.40,
          legLX: -0.52, kneeLX: 0.66, legRX: 0.48, kneeRX: 0.40
        }, 0.65, mirror);
        break;
      case 'janitor': // Two-handed long forward mop thrust
        R.applyPose({
          pelvisY: 0.94,
          torsoX: 0.10 + sw * 0.46, torsoY: 0.18 - sw * 0.42,
          headX: -0.14, headY: cam * 0.5,
          armRX: -0.85 - sw * 0.75, armRZ: 0.18, foreRX: -1.25 + sw * 1.15,
          armLX: -0.75 - sw * 0.72, armLZ: -0.18, foreLX: -1.15 + sw * 1.05,
          legLX: -0.58, kneeLX: 0.70, legRX: 0.52, kneeRX: 0.34
        }, 0.68, mirror);
        break;
      case 'delivery': // Snappy front snap-kick with tight guard
        R.applyPose({
          pelvisY: 1.04,
          torsoX: -0.18 * sw, torsoY: -0.12,
          headY: cam * 0.55,
          armLX: -0.90, armLZ: -0.25, foreLX: -1.65,
          armRX: -0.90, armRZ: 0.25, foreRX: -1.65,
          legRX: -1.65 * sw, legRZ: 0.08, kneeRX: 0.80 - 0.72 * sw, footRX: 0.28,
          legLX: 0.16, kneeLX: 0.28
        }, 0.74, mirror);
        break;
      case 'police': // Crisp side-arm police rod whip + jab
        R.applyPose({
          pelvisY: 1.00,
          torsoX: 0.05 + sw * 0.36, torsoY: 0.52 - sw * 1.04,
          headX: -0.06, headY: cam * 0.55,
          armRX: -1.55, armRZ: 0.95 - sw * 1.35, foreRX: -0.55 + sw * 0.50,
          armLX: -0.95, armLZ: -0.28, foreLX: -1.45,
          legLX: -0.42, kneeLX: 0.52, legRX: 0.44, kneeRX: 0.34
        }, 0.72, mirror);
        break;
      case 'hotdogger': { // Fast grill spatula backhand-forehand slap
        const osc = Math.sin(p * Math.PI * 2.5);
        R.applyPose({
          pelvisY: 1.01,
          torsoX: 0.16, torsoY: osc * 0.60,
          headX: -0.04, headY: cam * 0.55,
          armRX: -1.42, armRZ: 0.25 + osc * 0.85, foreRX: -0.22,
          armLX: -0.88, armLZ: -0.35, foreLX: -1.25,
          legLX: -0.38, kneeLX: 0.46, legRX: 0.38, kneeRX: 0.36
        }, 0.74, mirror);
        break;
      }
      case 'skewer': // Long forward BBQ skewer fence thrust
        R.applyPose({
          pelvisY: 0.94,
          torsoX: 0.14 + sw * 0.44, torsoY: 0.34 - sw * 0.76,
          headX: -0.10, headY: cam * 0.55,
          armRX: -0.95 - sw * 0.65, armRZ: 0.14, foreRX: -1.10 + sw * 1.02,
          armLX: 0.28, armLZ: -0.45, foreLX: -0.65,
          legLX: -0.56, kneeLX: 0.68, legRX: 0.52, kneeRX: 0.32
        }, 0.72, mirror);
        break;
      case 'workerLadder': // Heavy wide overhead/diagonal ladder slam
        R.applyPose({
          pelvisY: p < 0.40 ? 1.06 : 0.91,
          torsoX: p < 0.40 ? -0.26 : 0.58, torsoY: 0.28 - sw * 0.52,
          headX: p < 0.40 ? 0.10 : -0.22, headY: cam * 0.52,
          armRX: p < 0.40 ? -2.45 : -0.62, armRZ: 0.22, foreRX: p < 0.40 ? -0.65 : -0.18,
          armLX: p < 0.40 ? -2.25 : -0.58, armLZ: -0.22, foreLX: p < 0.40 ? -0.65 : -0.18,
          legLX: -0.50, kneeLX: 0.66, legRX: 0.46, kneeRX: 0.38
        }, 0.64, mirror);
        break;
      case 'workerDrill': { // Rapid buzzing power-drill forward thrust
        const buzz = Math.sin(p * Math.PI * 10.0) * 0.08;
        R.applyPose({
          pelvisY: 0.95,
          torsoX: 0.18 + sw * 0.36, torsoY: 0.24 - sw * 0.62,
          headX: -0.10, headY: cam * 0.55,
          armRX: -1.05 - sw * 0.55 + buzz, armRZ: 0.10, foreRX: -0.95 + sw * 0.85,
          armLX: -0.82, armLZ: -0.32, foreLX: -1.30,
          legLX: -0.48, kneeLX: 0.58, legRX: 0.46, kneeRX: 0.34
        }, 0.74, mirror);
        break;
      }
      case 'oldman': // Spry hunched-forward cane hook & sweep
        R.applyPose({
          pelvisY: 0.97,
          torsoX: 0.14 + sw * 0.40, torsoY: 0.48 - sw * 0.96,
          headX: -0.06, headY: cam * 0.55,
          armRX: -1.65 + sw * 0.45, armRZ: 0.85 - sw * 1.35, foreRX: -0.38,
          armLX: 0.24, armLZ: -0.42, foreLX: -0.75,
          legLX: -0.40, kneeLX: 0.52, legRX: 0.40, kneeRX: 0.42
        }, 0.68, mirror);
        break;
      case 'umbrellaWoman': // Elegant umbrella fence jab & flick
        R.applyPose({
          pelvisY: 1.00,
          torsoX: 0.06 + sw * 0.38, torsoY: 0.42 - sw * 0.88,
          headX: -0.04, headY: cam * 0.55,
          armRX: -1.05 - sw * 0.55, armRZ: 0.28 - sw * 0.24, foreRX: -0.85 + sw * 0.78,
          armLX: 0.30, armLZ: -0.58, foreLX: -0.70,
          legLX: -0.44, kneeLX: 0.54, legRX: 0.44, kneeRX: 0.36
        }, 0.76, mirror);
        break;
      case 'businessman': // Crisp briefcase uppercut swing
        R.applyPose({
          pelvisY: 1.00,
          torsoX: -0.06 + sw * 0.42, torsoY: 0.46 - sw * 0.92,
          headX: -0.06, headY: cam * 0.55,
          armRX: -0.65 - sw * 1.15, armRZ: 0.32 - sw * 0.28, foreRX: -0.45 + sw * 0.30,
          armLX: -0.88, armLZ: -0.35, foreLX: -1.35,
          legLX: -0.40, kneeLX: 0.48, legRX: 0.42, kneeRX: 0.34
        }, 0.72, mirror);
        break;
      case 'trainBoss': // Crushing twin-fisted locomotive driver overhead haymaker
        R.applyPose({
          pelvisY: p < 0.42 ? 1.06 : 0.88,
          torsoX: p < 0.42 ? -0.30 : 0.62, torsoY: 0.24 - sw * 0.56,
          headX: p < 0.42 ? 0.10 : -0.22, headY: cam * 0.48,
          armRX: p < 0.42 ? -2.75 : -0.62, armRZ: 0.16, foreRX: p < 0.42 ? -0.58 : -0.14,
          armLX: p < 0.42 ? -2.65 : -0.58, armLZ: -0.16, foreLX: p < 0.42 ? -0.58 : -0.14,
          legLX: -0.56, kneeLX: 0.74, legRX: 0.48, kneeRX: 0.42
        }, 0.66, mirror);
        break;
      case 'scooterBro':
      case 'barista':
      case 'receptionist':
      case 'intern':
        R.applyPose({
          pelvisY: 0.98,
          torsoX: -0.08 + sw * 0.44, torsoY: 0.48 - sw * 0.96,
          headX: -0.06, headY: cam * 0.55,
          armRX: -0.82 - sw * 1.12, armRZ: 0.28 - sw * 0.25, foreRX: -0.35 + sw * 0.24,
          armLX: -0.78, armLZ: -0.36, foreLX: -1.25,
          legLX: -0.42, kneeLX: 0.50, legRX: 0.42, kneeRX: 0.34
        }, 0.72, mirror);
        break;
      case 'towerBoss':
      case 'ceoBoss':
        R.applyPose({
          pelvisY: p < 0.40 ? 1.04 : 0.90,
          torsoX: p < 0.40 ? -0.26 : 0.56, torsoY: 0.36 - sw * 0.86,
          headX: -0.08, headY: cam * 0.50,
          armRX: p < 0.40 ? -2.60 : -0.58, armRZ: 0.22, foreRX: p < 0.40 ? -0.55 : -0.12,
          armLX: -0.85, armLZ: -0.38, foreLX: -1.15,
          legLX: -0.50, kneeLX: 0.64, legRX: 0.46, kneeRX: 0.38
        }, 0.68, mirror);
        break;
      case 'fatty': // Two-handed sumo palm thrust + belly shove
      default:
        R.applyPose({
          pelvisY: 0.92,
          torsoX: -0.18 + sw * 0.58, torsoY: 0,
          headX: -0.12, headY: cam * 0.55,
          armLX: -0.55 - sw * 1.05, armLZ: -0.35 + sw * 0.20, foreLX: -1.15 + sw * 1.05,
          armRX: -0.55 - sw * 1.05, armRZ: 0.35 - sw * 0.20, foreRX: -1.15 + sw * 1.05,
          legLX: -0.48, legLZ: -0.22, kneeLX: 0.64,
          legRX: 0.48, legRZ: 0.22, kneeRX: 0.42
        }, 0.64, mirror);
        break;
    }
  }

  // Anticipation crouch layer: sink during the wind-up, release as the strike lands (pose timing untouched)
  attackBias(p) {
    const ramp = p < 0.25 ? Math.sin((p / 0.25) * Math.PI * 0.5) : Math.max(0, 1 - (p - 0.25) / 0.35);
    const sink = ramp * ramp * (3 - 2 * ramp);
    return { pelvisY: -0.032 * sink - 0.010, torsoX: 0.06 * sink, kneeX: 0.20 * sink + 0.05, legX: -0.09 * sink };
  }

  animateRig(dt) {
    if (this.heldProp && !(this.state === 'attack' && this.runAtk === 'ranged_throw' && !this.throwFired)) this.releaseHeldProp();
    const mirror = this.facing < 0;
    this.rig.setMirror(mirror);
    this.rig.beginFrame(dt);
    const busy = this.wallPhase !== 'none' || this.state === 'attack' || this.state === 'special' || this.state === 'hurt' ||
      this.state === 'knockdown' || this.state === 'dead' || this.state === 'throw' || this.state === 'grab' ||
      this.state === 'grabbed' || this.state === 'entering';
    const lifeSpeed = Math.hypot(this.vx, this.vz);
    this.rig.lifeAmt = (busy || this.onBike || !this.isGrounded()) ? 0.05 : (lifeSpeed > 0.35 ? (this.isRunning ? 0.12 : 0.4) : 1);
    const kickTieWhip = (this.state === 'special' || (this.state === 'attack' && (this.isJumpKick || this.isRunKick || this.attackStep === 4))) ? -1.15 : (this.isPlayer && this.isRunning ? -0.35 : 0);
    this.rig.updateTie(dt, this.vx, this.facing, kickTieWhip);
    const t = performance.now() * 0.008;
    // Canonical facing-right head yaw toward camera; applyPose(..., mirror) flips automatically for left facing
    const camLookHeadY = -0.32;

    // WALL STICK -> SLOW SLIP DOWN -> SIT ON GROUND
    if (this.onBike) {
      this.rig.setExpression('fight');
      this.rig.applyPose({
        pelvisY: 1.00,
        torsoX: 0.28, headX: -0.14, headY: camLookHeadY * 0.72,
        armLX: -1.12, armLZ: -0.22, foreLX: -0.45,
        armRX: -1.12, armRZ: 0.22, foreRX: -0.45,
        legLX: -0.78, kneeLX: 1.25,
        legRX: -0.78, kneeRX: 1.25
      }, 0.56, mirror);
      return;
    }

    if (this.pickupTimer > 0 && (this.state === 'idle' || this.state === 'walk')) {
      // KNEEL ON ONE KNEE & SCOOP ITEM UP BY HAND
      const k = 1 - this.pickupTimer / 0.3;
      const c = Math.max(0, Math.min(1, Math.min(k / 0.3, (1 - k) / 0.3)));
      const reach = Math.sin(Math.min(1, k / 0.6) * Math.PI * 0.5) * (k > 0.6 ? 1 - (k - 0.6) / 0.4 * 0.6 : 1);
      this.rig.setExpression('fight');
      this.rig.applyPose({
        pelvisY: 1.0 - 0.42 * c, torsoX: 0.45 * c, headX: 0.15 * c, headY: camLookHeadY * 0.7,
        armRX: -0.2 - 0.9 * reach, armRZ: 0.12, foreRX: -0.25 * reach,
        armLX: 0.25 * c, armLZ: -0.3, foreLX: -0.5 * c,
        legLX: -1.15 * c, kneeLX: 1.25 * c,
        legRX: 0.35 * c, kneeRX: 1.55 * c
      }, 0.5, mirror);
      return;
    }

    if (this.state === 'entering') {
      this.rig.setExpression('fight');
      if (this.spawnMode === 'manhole') {
        const jumpingOut = this.entrancePhase === 2;
        this.rig.applyPose({
          bodyX: jumpingOut ? 0.18 : 0,
          pelvisY: 1.04,
          torsoX: jumpingOut ? 0.18 : 0.02,
          headX: jumpingOut ? -0.12 : 0,
          headY: camLookHeadY * 0.4,
          armLX: jumpingOut ? -1.50 : -0.30, armLZ: -0.32, foreLX: -0.30,
          armRX: jumpingOut ? -1.50 : -0.30, armRZ: 0.32, foreRX: -0.30,
          legLX: jumpingOut ? -0.72 : -0.04, kneeLX: jumpingOut ? 1.20 : 0.12,
          legRX: jumpingOut ? -0.52 : 0.04, kneeRX: jumpingOut ? 1.00 : 0.12
        }, jumpingOut ? 0.68 : 0.50, mirror);
        return;
      }
      if (this.spawnMode === 'window') {
        if (this.entrancePhase === 0) {
          // Climbing up outside the window sill
          const cl = Math.sin(this.entranceTimer * 18) * 0.25;
          this.rig.applyPose({
            pelvisY: 1.06, torsoX: 0.24, headX: -0.20, headY: 0,
            armLX: -2.25 + cl, armLZ: -0.25, foreLX: -0.65,
            armRX: -2.25 - cl, armRZ: 0.25, foreRX: -0.65,
            legLX: -0.75 - cl, kneeLX: 1.25,
            legRX: -0.75 + cl, kneeRX: 1.25
          }, 0.52, false);
        } else {
          // Diving/vaulting forward through shattered glass!
          this.rig.applyPose({
            bodyX: 0.28, pelvisY: 1.02, torsoX: 0.25, headX: -0.15, headY: 0,
            armLX: -1.45, armLZ: -0.45, foreLX: -0.35,
            armRX: -1.45, armRZ: 0.45, foreRX: -0.35,
            legLX: -0.88, kneeLX: 1.55,
            legRX: -0.68, kneeRX: 1.35
          }, 0.58, false);
        }
        return;
      }
      if (this.spawnMode === 'ceiling') {
        this.rig.applyPose({
          pelvisY: 1.04, torsoX: 0.20, headX: 0.10, headY: camLookHeadY * 0.7,
          armLX: -1.15, armLZ: -0.65, foreLX: -0.85,
          armRX: -1.15, armRZ: 0.65, foreRX: -0.85,
          legLX: -0.82, kneeLX: 1.45,
          legRX: -0.55, kneeRX: 1.15
        }, 0.55, mirror);
        return;
      }
      // Door walk-in / Stall vault-in / Offscreen run-in
      this.walkCycle += dt * (this.spawnMode === 'offscreen' ? 14.5 : 10.5);
      const s = Math.sin(this.walkCycle);
      const fwdIn = this.spawnMode === 'door' || this.spawnMode === 'stall';
      this.rig.applyPose({
        pelvisY: 1.06 + Math.abs(s) * 0.05,
        torsoX: 0.20, torsoY: s * 0.20,
        headX: -0.06, headY: fwdIn ? 0 : camLookHeadY * 0.8,
        armLX: -s * 0.85 - 0.15, armLZ: -0.18, foreLX: -1.15,
        armRX: s * 0.85 - 0.15, armRZ: 0.18, foreRX: -1.15,
        legLX: s * 0.80, kneeLX: Math.max(0.12, -s * 0.75 + 0.2),
        legRX: -s * 0.80, kneeRX: Math.max(0.12, s * 0.75 + 0.2)
      }, 0.44, fwdIn ? false : mirror);
      return;
    }

    if (this.trapPhase) {
      const fallingIn = this.trapPhase === 'sink';
      this.rig.setExpression(fallingIn ? 'hurt' : 'fight');
      this.rig.applyPose({
        bodyX: 0, pelvisY: 1.04, pelvisX: 0,
        torsoX: fallingIn ? 0 : -0.10,
        headX: fallingIn ? 0.02 : -0.10,
        headY: camLookHeadY * 0.4,
        armLX: fallingIn ? -0.55 : -1.45, armLZ: -0.18, foreLX: fallingIn ? -0.45 : -0.20,
        armRX: fallingIn ? -0.55 : -1.45, armRZ: 0.18, foreRX: fallingIn ? -0.45 : -0.20,
        legLX: fallingIn ? -0.04 : -0.28, kneeLX: fallingIn ? 0.12 : 0.48,
        legRX: fallingIn ? 0.04 : -0.20, kneeRX: fallingIn ? 0.12 : 0.42
      }, 0.65, mirror);
      return;
    }

    if (this.wallPhase === 'stick') {
      if (Math.abs(this.rig.pelvis.rotation.x) > Math.PI) {
        this.rig.pelvis.rotation.x = ((this.rig.pelvis.rotation.x % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      }
      this.rig.setExpression(this.state === 'dead' ? 'defeated' : 'hurt');
      this.rig.applyPose({
        bodyX: -0.06, pelvisY: 0.96,
        torsoX: -0.10, headX: -0.18, headY: 0,
        armLX: -0.70, armLZ: -0.72, foreLX: -0.35,
        armRX: -0.70, armRZ: 0.72, foreRX: -0.35,
        legLX: -0.15, legLZ: -0.28, kneeLX: 0.25,
        legRX: -0.15, legRZ: 0.28, kneeRX: 0.25
      }, 0.65, false);
      return;
    }
    if (this.wallPhase === 'slip') {
      this.rig.setExpression(this.state === 'dead' ? 'defeated' : 'hurt');
      this.rig.applyPose({
        bodyX: 0.05, pelvisY: 0.90,
        torsoX: 0.08, headX: 0.34, headY: 0,
        armLX: -2.42, armLZ: -0.36, foreLX: -0.20,
        armRX: -2.42, armRZ: 0.36, foreRX: -0.20,
        legLX: -0.32, legLZ: -0.18, kneeLX: 0.62,
        legRX: -0.32, legRZ: 0.18, kneeRX: 0.62
      }, 0.45, false);
      return;
    }
    if (this.wallPhase === 'sit') {
      this.rig.setExpression('defeated');
      this.rig.applyPose({
        bodyX: 0.04, pelvisY: 0.32,
        torsoX: 0.24, headX: 0.46, headY: 0,
        armLX: -0.26, armLZ: -0.24, foreLX: -0.38,
        armRX: -0.26, armRZ: 0.24, foreRX: -0.38,
        legLX: -1.40, legLZ: -0.24, kneeLX: 0.22,
        legRX: -1.34, legRZ: 0.24, kneeRX: 0.26
      }, 0.42, false);
      if (this.state === 'dead' && this.deadRemoveTimer > 0.6) {
        this.rig.root.visible = Math.floor(this.deadRemoveTimer * 18) % 2 === 0;
      }
      return;
    }

    // GRAB, THROW & GRABBED POSES
    if (this.isPlayer && this.grabTarget && this.state !== 'grab' && this.state !== 'throw') {
      this.releaseGrab();
    }

    if (this.state === 'grab') {
      this.rig.setExpression('fight');
      this.rig.applyPose({
        pelvisY: 1.00,
        torsoX: 0.18, torsoY: -0.10,
        headX: 0.04, headY: camLookHeadY * 0.85,
        armLX: -1.42, armLZ: -0.12, foreLX: -0.28,
        armRX: -1.42, armRZ: 0.12, foreRX: -0.28,
        legLX: -0.44, legLZ: -0.16, kneeLX: 0.50,
        legRX: 0.42, legRZ: 0.16, kneeRX: 0.34
      }, 0.58, mirror);
      return;
    }
    if (this.state === 'throw') {
      this.rig.setExpression('fight');
      const throwP = Math.max(0, Math.min(1, 1 - this.stateTimer / Math.max(0.05, this.attackDuration || 0.36)));
      if (throwP < 0.26) {
        const lift = throwP / 0.26;
        this.rig.applyPose({
          pelvisY: 0.86 + lift * 0.06,
          pelvisYRot: 0.18 * lift,
          torsoX: 0.28 - lift * 0.34, torsoY: 0.32 * lift,
          headX: 0.08 - lift * 0.18, headY: camLookHeadY * 0.7,
          armLX: -1.55 - lift * 0.85, armLZ: -0.16, foreLX: -0.95,
          armRX: -1.55 - lift * 0.85, armRZ: 0.16, foreRX: -0.95,
          legLX: -0.62, legLZ: -0.18, kneeLX: 0.84,
          legRX: 0.52, legRZ: 0.18, kneeRX: 0.72
        }, 0.76, mirror);
      } else {
        const sw = Math.min(1, (throwP - 0.26) / 0.42);
        this.rig.applyPose({
          pelvisY: 0.92 + sw * 0.12,
          pelvisYRot: 0.18 - 0.54 * sw,
          torsoX: -0.06 + 0.44 * sw, torsoY: 0.32 - 0.90 * sw,
          headX: -0.10 + 0.16 * sw, headY: camLookHeadY * 0.8,
          armLX: -2.40 + 1.25 * sw, armLZ: -0.22, foreLX: -0.95 + 0.85 * sw,
          armRX: -2.40 + 1.25 * sw, armRZ: 0.22, foreRX: -0.95 + 0.85 * sw,
          legLX: -0.68, legLZ: -0.18, kneeLX: 0.72 - 0.25 * sw,
          legRX: 0.56, legRZ: 0.18, kneeRX: 0.42
        }, 0.80, mirror);
      }
      return;
    }
    if (this.state === 'grabbed') {
      this.rig.setExpression('hurt');
      const hoisted = Math.min(1, this.y / 0.85);
      this.rig.applyPose({
        bodyX: 0,
        pelvisY: 1.04,
        pelvisX: -0.92 * hoisted,
        torsoX: -0.22 - 0.26 * hoisted,
        headX: -0.20, headY: camLookHeadY * 0.6,
        armLX: -0.95 - 1.15 * hoisted, armLZ: -0.68, foreLX: -0.55,
        armRX: -0.95 - 1.15 * hoisted, armRZ: 0.68, foreRX: -0.55,
        legLX: -0.22 - 0.62 * hoisted, kneeLX: 0.48 + 0.35 * hoisted,
        legRX: 0.26 - 0.75 * hoisted, kneeRX: 0.42 + 0.35 * hoisted
      }, 0.65, mirror);
      return;
    }

    // KNOCKDOWN / DEFEATED (Airborne fly-away -> Lie on ground -> Push-up Getup!)
    if (this.state === 'dead' || this.state === 'knockdown') {
      if (this.state === 'knockdown' && this.kdPhase === 'getup') {
        const k = Math.max(0, Math.min(1, 1 - this.kdTimer / 0.42));
        this.rig.setExpression('fight');
        this.rig.applyPose({
          bodyX: -1.44 * (1 - k),
          pelvisY: 0.26 + k * 0.78,
          pelvisX: 0,
          torsoX: -0.18 + Math.sin(k * Math.PI) * 0.62 + k * 0.30,
          headX: -0.26 + k * 0.22,
          headY: camLookHeadY * 0.75,
          armLX: -1.35 + k * 0.60, armLZ: -0.65 + k * 0.45, foreLX: -0.45 - k * 1.10,
          armRX: -1.10 + k * 0.15, armRZ: 0.72 - k * 0.50, foreRX: -0.35 - k * 0.95,
          legLX: -0.20 - Math.sin(k * Math.PI) * 0.75 + k * 0.40, kneeLX: 0.45 + Math.sin(k * Math.PI) * 0.95 - k * 0.20,
          legRX: 0.28 - k * 0.55, kneeRX: 0.28 + k * 0.22
        }, 0.52, mirror);
        return;
      }
      const inAir = !this.isGrounded();
      this.rig.setExpression(this.state === 'dead' || !inAir ? 'defeated' : 'hurt');
      if (inAir) {
        const flail = Math.sin(this.airTumble * 1.4) * 0.42;
        this.rig.applyPose({
          bodyX: 0,
          pelvisY: 1.04,
          pelvisX: (this.isThrownProjectile || this.isCarLaunched) ? (-0.45 - this.airTumble) : (-0.75 - Math.max(-0.4, Math.min(0.4, this.vy * 0.05))),
          torsoX: -0.24, headX: -0.22, headY: camLookHeadY * 0.4,
          armLX: -1.85 + flail, armLZ: -0.78, foreLX: -0.35,
          armRX: -1.85 - flail, armRZ: 0.78, foreRX: -0.35,
          legLX: -0.55 - flail, kneeLX: 0.65,
          legRX: 0.25 + flail, kneeRX: 0.55
        }, 0.62, mirror);
      } else {
        if (Math.abs(this.rig.pelvis.rotation.x) > Math.PI) {
          this.rig.pelvis.rotation.x = ((this.rig.pelvis.rotation.x % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
        }
        this.rig.applyPose({
          bodyX: -1.44, pelvisY: 0.26, pelvisX: 0,
          torsoX: -0.18, headX: -0.26, headY: camLookHeadY * 0.55,
          armLX: -0.10, armLZ: -0.82, foreLX: -0.45,
          armRX: -0.10, armRZ: 0.82, foreRX: -0.45,
          legLX: -0.20, kneeLX: 0.45,
          legRX: 0.28, kneeRX: 0.28
        }, 0.36, mirror);
      }
      if (this.state === 'dead' && this.deadRemoveTimer > 0.6) {
        this.rig.root.visible = Math.floor(this.deadRemoveTimer * 18) % 2 === 0;
      }
      return;
    }

    // DRAMATIC HIT-STUN RECOIL (getting hit: agonized pain expression + recoil!)
    if (this.state === 'hurt') {
      this.rig.setExpression('hurt');
      this.rig.applyPose({
        pelvisY: 1.04,
        bodyX: -0.22,
        torsoX: -0.50, torsoY: -0.24,
        headX: -0.40, headY: camLookHeadY * 0.95,
        armLX: -1.15, armLZ: -0.78, foreLX: -0.55,
        armRX: -2.55, armRZ: 0.36, foreRX: -0.18,
        legLX: -0.64, legLZ: -0.14, kneeLX: 0.88,
        legRX: 0.24,  legRZ: 0.14,  kneeRX: 0.32
      }, 0.52, mirror);
      return;
    }

    // HURRICANE SPINNING AIR KICK SPECIAL
    if (this.state === 'special') {
      this.rig.setExpression(this.hitExprTimer > 0 ? 'hit' : 'fight');
      this.rig.applyPose({
        bodyX: 0,
        pelvisY: 1.08,
        pelvisZ: 0.22,
        torsoX: -0.08, torsoZ: -0.06,
        headX: 0.08, headY: 0.25,
        armLX: -0.95, armLZ: -0.55, foreLX: -1.45,
        armRX: -0.95, armRZ: 0.55, foreRX: -1.45,
        legRX: -0.22, legRZ: 1.48, kneeRX: 0.04, footRX: 0.35, footRZ: -0.20,
        legLX: -0.65, legLZ: -0.35, kneeLX: 1.88, footLX: 0.38
      }, 0.58, mirror);
      return;
    }

    // ATTACKS (4-HIT MARTIAL ARTS COMBO + FLYING JUMP KICK + ENEMY BATON SWING)
    if (this.state === 'attack') {
      this.rig.setExpression(this.hitExprTimer > 0 ? 'hit' : 'fight');
      if (!this.isPlayer && this.runAtk) {
        this.poseRunAttack(dt, mirror, camLookHeadY);
        return;
      }
      if (!this.isPlayer) {
        const eAtkP = Math.max(0, Math.min(1, 1 - this.stateTimer / Math.max(0.05, this.attackDuration || 0.34)));
        if (this.isGrounded()) this.rig.poseBias = this.attackBias(eAtkP);
        this.poseEnemyAttack(eAtkP, mirror, camLookHeadY);
        return;
      }

      const atkP = Math.max(0, Math.min(1, 1 - this.stateTimer / Math.max(0.05, this.attackDuration || 0.24)));
      if (this.isGrounded() && !this.isRunKick && !this.isJumpKick && this.attackStep !== 4) this.rig.poseBias = this.attackBias(atkP);

      if (this.isShooting) {
        const recoil = Math.max(0, 1 - atkP / 0.25);
        this.rig.applyPose({
          pelvisY: 0.99, torsoX: 0.05 - recoil * 0.08, torsoY: -0.32, headX: -0.02, headY: camLookHeadY * 0.6,
          armRX: -1.52 + recoil * 0.22, armRY: 0, armRZ: 0.08, foreRX: -0.05,
          armLX: -0.55, armLZ: -0.38, foreLX: -1.25,
          legLX: -0.42, kneeLX: 0.42, legRX: 0.36, kneeRX: 0.30
        }, 0.85, mirror);
        return;
      }
      if (this.isRunKick) {
        // FLYING DOUBLE-FOOT DROPKICK: body pitched back, BOTH legs thrust parallel straight ahead, arms swept back for balance!
        const ch = Math.max(0, 1 - atkP / 0.10);
        this.rig.applyPose({
          bodyX: 0,
          pelvisY: 0.94,
          pelvisYRot: -0.08,
          pelvisZ: 0.62 * (1 - ch * 0.45),
          torsoX: -0.06, torsoY: 0.10, torsoZ: 0.10,
          headX: 0.08, headY: 0.24, headZ: -0.40,
          legRX: -0.14, legRY: 0.06, legRZ: 1.24 - ch * 0.72, kneeRX: 0.04 + ch * 1.48, footRX: 0.26, footRZ: -0.22,
          legLX:  0.18, legLY: 0.08, legLZ: 1.18 - ch * 0.72, kneeLX: 0.06 + ch * 1.48, footLX: 0.26, footLZ: -0.22,
          armLX: -0.35, armLY: 0.10, armLZ: -0.72, foreLX: -1.10,
          armRX:  0.35, armRY: -0.10, armRZ: 0.75, foreRX: -1.15
        }, 0.86, mirror);
      } else if (this.isJumpKick || (!this.isGrounded() && this.attackStep === 4)) {
        // FLYING SIDE KICK (matching reference): chest open to camera leaning left, kicking leg + right fist extended straight right, left fist tucked across chest, left knee folded under!
        const ch = Math.max(0, 1 - atkP / 0.10);
        this.rig.applyPose({
          bodyX: 0,
          pelvisY: 1.04,
          pelvisYRot: -0.06,
          pelvisZ: 0.34 * (1 - ch * 0.45),
          torsoX: -0.06, torsoY: 0.06, torsoZ: -0.08,
          headX: 0.08, headY: 0.38, headZ: -0.18,
          legRX: -0.14, legRY: 0.08, legRZ: 1.52 - ch * 0.72, kneeRX: 0.04 + ch * 1.45, footRX: 0.25, footRZ: -0.28,
          legLX: -0.42, legLY: 0.42, legLZ: -0.68, kneeLX: 2.08, footLX: 0.38,
          armRX: -0.14, armRY: -0.06, armRZ: 1.42, foreRX: -0.14,
          armLX: -0.15, armLY: 0.15, armLZ: -1.58, foreLX: -0.55, foreLZ: 2.15
        }, 0.84, mirror);
      } else if (this.isWeaponSwing || this.rig.currentWeapon) {
        // Fast Melee Weapon Swing (alternating forehand / backhand cleaves!)
        const backhand = (this.attackStep % 2) === 0;
        const windupEnd = 0.08;
        if (atkP < windupEnd) {
          this.rig.applyPose(backhand ? {
            pelvisY: 1.00,
            pelvisYRot: -0.26,
            torsoX: 0.22, torsoY: -0.48,
            headX: 0.04, headY: camLookHeadY * 0.72,
            armRX: -0.68, armRY: 0.55, armRZ: 0.85, foreRX: -0.58,
            armLX: -0.48, armLZ: -0.34, foreLX: -1.65,
            legLX: -0.44, legLZ: -0.16, kneeLX: 0.54,
            legRX: 0.46,  legRZ: 0.18,  kneeRX: 0.34
          } : {
            pelvisY: 1.03,
            pelvisYRot: 0.22,
            torsoX: -0.14, torsoY: 0.46,
            headX: 0.04, headY: camLookHeadY * 0.72,
            armRX: -2.48, armRY: -0.35, armRZ: 0.46, foreRX: -0.52,
            armLX: -0.52, armLZ: -0.32, foreLX: -1.60,
            legLX: -0.46, legLZ: -0.16, kneeLX: 0.52,
            legRX: 0.44,  legRZ: 0.18,  kneeRX: 0.34
          }, 0.86, mirror);
        } else {
          const sw = Math.min(1, (atkP - windupEnd) / 0.82);
          this.rig.applyPose(backhand ? {
            pelvisY: 1.02,
            pelvisYRot: -0.26 + 0.56 * sw,
            torsoX: 0.22 - 0.38 * sw, torsoY: -0.48 + 0.98 * sw,
            headX: -0.04 * sw, headY: camLookHeadY * 0.78,
            armRX: -0.68 - 1.56 * sw, armRY: 0.55 - 1.05 * sw, armRZ: 0.85 - 0.52 * sw, foreRX: -0.58 + 0.50 * sw,
            armLX: -0.48 + 0.65 * sw, armLZ: -0.34, foreLX: -1.65 + 0.45 * sw,
            legLX: -0.44, legLZ: -0.16, kneeLX: 0.52,
            legRX: 0.48,  legRZ: 0.18,  kneeRX: 0.32
          } : {
            pelvisY: 1.00,
            pelvisYRot: 0.22 - 0.54 * sw,
            torsoX: -0.14 + 0.46 * sw, torsoY: 0.46 - 1.08 * sw,
            headX: 0.06, headY: camLookHeadY * 0.78,
            armRX: -2.48 + 1.72 * sw, armRY: -0.35 + 0.90 * sw, armRZ: 0.46 - 0.32 * sw, foreRX: -0.52 + 0.44 * sw,
            armLX: -0.52 + 0.82 * sw, armLZ: -0.32, foreLX: -1.60 + 0.52 * sw,
            legLX: -0.54, legLZ: -0.16, kneeLX: 0.58,
            legRX: 0.50,  legRZ: 0.18,  kneeRX: 0.32
          }, 0.86, mirror);
        }
      } else if (this.attackStep === 1) {
        // Hit 1: Snappy Step-In Lead Jab (tight guard -> explosive snap -> crisp recoil)
        const ext = atkP < 0.12
          ? 0
          : (atkP < 0.42 ? Math.min(1, (atkP - 0.12) / 0.16) : Math.max(0.22, 1 - ((atkP - 0.42) / 0.58) * 0.78));
        this.rig.applyPose({
          pelvisY: 1.00 - 0.02 * ext,
          pelvisYRot: -0.08 + 0.30 * ext,
          torsoX: 0.12 + 0.14 * ext,
          torsoY: -0.06 + 0.42 * ext,
          headX: 0.04, headY: camLookHeadY * 0.85,
          armLX: -0.78 - 0.84 * ext, armLY: 0.14 - 0.28 * ext, armLZ: -0.14 + 0.16 * ext, foreLX: -1.82 + 1.78 * ext,
          armRX: -0.96, armRY: -0.14, armRZ: 0.18, foreRX: -2.04,
          legLX: -0.44 - 0.16 * ext, legLZ: -0.16, kneeLX: 0.48 + 0.14 * ext,
          legRX: 0.44 + 0.08 * ext,  legRZ: 0.18,  kneeRX: 0.34
        }, 0.78, mirror);
      } else if (this.attackStep === 2) {
        // Hit 2: Explosive Hip-Torque Cross
        const snap = Math.min(1, atkP / 0.26);
        this.rig.applyPose({
          pelvisY: 1.00,
          pelvisYRot: -0.18 * snap,
          torsoX: 0.24, torsoY: -0.36 * snap,
          headX: 0.06, headY: camLookHeadY * 0.78,
          armRX: -1.64 * snap - 0.45 * (1 - snap), armRZ: -0.06, foreRX: -0.02,
          armLX: -0.62, armLZ: -0.24, foreLX: -1.92,
          legLX: -0.42, legLZ: -0.16, kneeLX: 0.52,
          legRX: 0.52,  legRZ: 0.18,  kneeRX: 0.32
        }, 0.68, mirror);
      } else if (this.attackStep === 3) {
        // Hit 3: Rising Dragon Uppercut (coil down -> explode up!)
        const rise = Math.min(1, Math.max(0, (atkP - 0.10) / 0.36));
        this.rig.applyPose({
          pelvisY: 0.96 + rise * 0.20,
          pelvisYRot: -0.32 * rise,
          torsoX: 0.28 - rise * 0.56, torsoY: -0.66 * rise,
          headX: -0.18 * rise, headY: camLookHeadY * 0.65,
          armRX: -0.45 - rise * 2.18, armRZ: 0.18, foreRX: -1.65 + rise * 1.15,
          armLX: 0.38 * rise - 0.60 * (1 - rise), armLZ: -0.38, foreLX: -1.55,
          legLX: -0.32 - rise * 0.42, kneeLX: 0.48 + rise * 0.42,
          legRX: 0.42, kneeRX: 0.34
        }, 0.60, mirror);
      } else {
        // Hit 4: Mighty Power Side-Kick Finisher (deep lean, bent planted pivot leg, tight fighting fists, chest-high thrust!)
        const turn = Math.min(1, atkP / 0.16);
        const ext = atkP < 0.14
          ? 0
          : (atkP < 0.68 ? Math.min(1, (atkP - 0.14) / 0.14) : Math.max(0.22, 1 - ((atkP - 0.68) / 0.32) * 0.78));
        this.rig.applyPose({
          bodyX: 0,
          pelvisY: 1.08,
          pelvisYRot: -0.92 * turn,
          pelvisZ: 0.44 * ext,
          torsoX: 0.04, torsoY: 0.10 * turn, torsoZ: 0.20 * ext,
          headX: 0.08 * ext, headY: 0.46 * turn, headZ: -0.28 * ext,
          legRX: -0.18 * ext - 1.25 * (1 - ext), legRY: 0.08 * turn, legRZ: 1.64 * ext + 0.22 * (1 - ext), kneeRX: 1.94 - 1.90 * ext, footRX: 0.24 * ext, footRZ: -0.26 * ext,
          legLX: -0.16 * ext, legLY: 0.22 * turn, legLZ: -0.34 * ext - 0.08, kneeLX: 0.40 * ext + 0.22 * (1 - ext),
          armLX: -0.74, armLY: 0.16, armLZ: -0.26, foreLX: -1.96,
          armRX: -0.52 * ext - 0.85 * (1 - ext), armRY: -0.18, armRZ: 0.44 * ext + 0.16, foreRX: -1.88
        }, 0.82, mirror);
      }
      return;
    }

    // AIRBORNE JUMP
    this.rig.setExpression(this.hitExprTimer > 0 ? 'hit' : 'idle');
    if (!this.isGrounded()) {
      this.rig.applyPose({
        pelvisY: 1.12,
        torsoX: 0.18, headY: camLookHeadY * 0.6,
        legLX: -0.78, kneeLX: 1.15,
        legRX: 0.32, kneeRX: 0.68,
        armLX: -1.05, armLZ: -0.38, foreLX: -1.05,
        armRX: 0.35, armRZ: 0.42, foreRX: -0.95
      }, 0.34, mirror);
      return;
    }

    // COOL POISED WALK vs HIGH-SPEED ATHLETIC SPRINT
    const moveSpeed = Math.hypot(this.vx, this.vz);
    if (moveSpeed > 0.35) {
      const sprinting = this.isRunning;
      const speedRatio = Math.min(1.65, moveSpeed / Math.max(0.1, this.speed));

      if (sprinting) {
        this.rig.setExpression(this.hitExprTimer > 0 ? 'hit' : 'fight');
        this.runDustTimer -= dt;
        if (this.runDustTimer <= 0) {
          this.runDustTimer = 0.18;
          spawnDustRing(this.x - this.facing * 0.22, this.z);
        }
        this.walkCycle += dt * 19.5;
        const s = Math.sin(this.walkCycle);
        const c = Math.cos(this.walkCycle);
        this.rig.applyPose({
          pelvisY: 0.99 + (0.55 * Math.abs(s) + 0.45 * s * s) * 0.085,
          pelvisX: 0.08,
          pelvisYRot: -s * 0.17,
          pelvisZ: -c * 0.05,
          torsoX: 0.46,
          torsoY: s * 0.34,
          torsoZ: c * 0.04,
          headX: -0.26, headY: camLookHeadY * 0.72,
          armLX: -s * 1.10 - 0.25, armLZ: -0.18, foreLX: -1.42 - Math.max(0, -s) * 0.30,
          armRX: s * 1.10 - 0.25,  armRZ: 0.18,  foreRX: -1.42 - Math.max(0, s) * 0.30,
          legLX: s * 1.18 - 0.08,  legLZ: -0.05, kneeLX: Math.max(0.08, -s * 1.12 + 0.28), footLX: s * 0.32,
          legRX: -s * 1.18 - 0.08, legRZ: 0.05,  kneeRX: Math.max(0.08, s * 1.12 + 0.28), footRX: -s * 0.32
        }, 0.46, mirror);
        return;
      }

      this.runDustTimer = 0;
      if (this.isPlayer) {
        // Combat battle-stance walk: lowered kung-fu/boxing crouch, raised fighting guard fists pumping smoothly with footwork!
        this.walkCycle += dt * (9.2 * Math.max(0.65, speedRatio));
        const s = Math.sin(this.walkCycle);
        const c = Math.cos(this.walkCycle);
        this.rig.applyPose({
          pelvisY: 1.03 + (0.6 * Math.abs(c) + 0.4 * c * c) * 0.034,
          pelvisYRot: -0.20 - s * 0.08,
          pelvisZ: -c * 0.045,
          torsoX: 0.15,
          torsoY: -0.06 + s * 0.12,
          torsoZ: -0.02 + c * 0.03,
          headX: 0.04, headY: camLookHeadY * 0.88,
          armLX: -0.76 - s * 0.24, armLY: 0.18, armLZ: -0.18,
          foreLX: -1.78 - Math.max(0, -s) * 0.18,
          armRX: (this.hasStapler ? -1.00 : -1.08) + s * 0.26, armRY: -0.16, armRZ: 0.18,
          foreRX: (this.hasStapler ? -1.32 : -1.44) - Math.max(0, s) * 0.18,
          legLX: s * 0.48 - 0.06,  legLZ: -0.12, kneeLX: Math.max(0.22, 0.34 - c * 0.38 + Math.max(0, s) * 0.10), footLX: s * 0.20,
          legRX: -s * 0.48 - 0.06, legRZ: 0.12,  kneeRX: Math.max(0.22, 0.34 + c * 0.38 + Math.max(0, -s) * 0.10), footRX: -s * 0.20
        }, 0.50, mirror);
      } else {
        this.walkCycle += dt * 9.8;
        const s = Math.sin(this.walkCycle);
        const c = Math.cos(this.walkCycle);
        this.rig.applyPose({
          pelvisY: 1.00 + (0.6 * Math.abs(c) + 0.4 * c * c) * 0.035,
          pelvisYRot: -s * 0.08,
          pelvisZ: -c * 0.04,
          torsoX: 0.16,
          torsoY: 0.10 + s * 0.14,
          torsoZ: c * 0.03,
          headX: -0.06, headY: camLookHeadY * 0.82,
          armLX: -0.45 - s * 0.26, armLZ: -0.24, foreLX: -1.15 - Math.max(0, -s) * 0.18,
          armRX: -0.62 + s * 0.26, armRZ: 0.28,  foreRX: -0.88 - Math.max(0, s) * 0.18,
          legLX: s * 0.50,  legLZ: -0.10, kneeLX: Math.max(0.20, 0.30 - c * 0.38 + Math.max(0, s) * 0.10), footLX: s * 0.20,
          legRX: -s * 0.50, legRZ: 0.10,  kneeRX: Math.max(0.20, 0.30 + c * 0.38 + Math.max(0, -s) * 0.10), footRX: -s * 0.20
        }, 0.44, mirror);
      }
      return;
    }
    this.runDustTimer = 0;

    // COOL MARTIAL ARTIST IDLE STANCES (Open boxing / kung-fu guard!)
    const b = Math.sin(t * 0.78);
    if (this.isPlayer) {
      this.rig.applyPose({
        pelvisY: 0.99 + b * b * 0.022,
        pelvisYRot: -0.22,
        torsoX: 0.14, torsoY: -0.06, torsoZ: -0.03,
        headX: 0.05, headY: camLookHeadY * 0.85,
        armLX: -0.78 + b * 0.04, armLY: 0.18, armLZ: -0.16, foreLX: -1.82 + b * 0.04,
        armRX: (this.hasStapler ? -1.04 : -1.14) - b * 0.04, armRY: -0.16, armRZ: 0.16, foreRX: (this.hasStapler ? -1.32 : -1.46) - b * 0.04,
        legLX: 0.34,  legLY: -0.18, legLZ: -0.18, kneeLX: 0.12, footLX: -0.10,
        legRX: -0.44, legRY: 0.14,  legRZ: 0.14,  kneeRX: 0.56, footRX: -0.10
      }, 0.42, mirror);
    } else {
      this.rig.applyPose({
        pelvisY: 1.04 + b * 0.028,
        torsoX: 0.15, torsoY: 0.16,
        headX: -0.07, headY: camLookHeadY * 0.85,
        armRX: -0.58 + b * 0.06, armRZ: 0.34, foreRX: -0.68,
        armLX: -0.35 - b * 0.05, armLZ: -0.30, foreLX: -0.95,
        legLX: -0.26, legLZ: -0.18, kneeLX: 0.42,
        legRX: 0.26,  legRZ: 0.18,  kneeRX: 0.38
      }, 0.26, mirror);
    }
  }
}

  DB.Fighter = Fighter;
})(window.DailyBrawl);
