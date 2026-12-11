// ===========================================================================
// KEYBOARD, VIRTUAL ANALOG STICK & TOUCH/UI CONTROLS
// ===========================================================================
(function (DB) {
  'use strict';
  const S = DB.state;
  const {
    gameContainer, keys, analogStick, sfx,
    resetInputs, startNewGame, useContinue,
  } = DB;

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (S.gameState === 'title' && (k === 'enter' || k === ' ')) { startNewGame(); return; }
  if ((k === 'p' || k === 'escape') && (S.gameState === 'playing' || S.gameState === 'paused')) { togglePause(); return; }
  if (S.gameState !== 'playing' || S.introPhase !== 'none') return;

  if (k === 'arrowleft' || k === 'a') keys.left = true;
  if (k === 'arrowright' || k === 'd') keys.right = true;
  if (k === 'arrowup' || k === 'w') keys.up = true;
  if (k === 'arrowdown' || k === 's') keys.down = true;
  if (k === 'shift') keys.run = true;
  if (k === 'j' || k === 'z') {
    keys.fire = true;
    if (S.player.state === 'grab') S.player.throwGrabbedEnemy();
    else if (!S.player.tryPickupOrThrow()) S.player.startAttack();
  }
  if (k === 'k' || k === 'x') {
    if (S.player.state === 'grab') S.player.releaseGrab();
    else S.player.startJump();
  }
  if (k === 'l' || k === 'c') S.player.startSpecial();
});

window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'arrowleft' || k === 'a') keys.left = false;
  if (k === 'arrowright' || k === 'd') keys.right = false;
  if (k === 'arrowup' || k === 'w') keys.up = false;
  if (k === 'arrowdown' || k === 's') keys.down = false;
  if (k === 'shift') keys.run = false;
  if (k === 'j' || k === 'z') keys.fire = false;
});

window.addEventListener('blur', resetInputs);

function togglePause() {
  if (S.gameState === 'playing') {
    S.gameState = 'paused';
    resetInputs();
    document.getElementById('screen-pause').classList.remove('hidden');
  } else if (S.gameState === 'paused') {
    S.gameState = 'playing';
    document.getElementById('screen-pause').classList.add('hidden');
  }
}

// Virtual Analog Stick (supports standard landscape & CSS force-landscape 90deg rotation)
const joyZone = document.getElementById('joystick-zone');
const joyKnob = document.getElementById('joystick-knob');
if (joyZone && joyKnob) {
  const JOY_MAX_R = 42;
  const JOY_DEADZONE = 0.14;

  const updateJoystick = (clientX, clientY) => {
    const rect = joyZone.getBoundingClientRect();
    const vx = clientX - (rect.left + rect.width * 0.5);
    const vy = clientY - (rect.top + rect.height * 0.5);
    // When #game-container is rotated 90deg clockwise (.force-landscape),
    // viewport +Y maps to local +X and viewport +X maps to local -Y.
    const isRotated = gameContainer.classList.contains('force-landscape');
    const lx = isRotated ? vy : vx;
    const ly = isRotated ? -vx : vy;

    const dist = Math.hypot(lx, ly);
    const scale = dist > JOY_MAX_R ? JOY_MAX_R / dist : 1;
    const kx = lx * scale;
    const ky = ly * scale;
    joyKnob.style.transform = `translate(${kx}px, ${ky}px)`;

    const normDist = Math.min(1, dist / JOY_MAX_R);
    if (normDist <= JOY_DEADZONE || dist === 0) {
      analogStick.x = 0;
      analogStick.y = 0;
    } else {
      const adjMag = (normDist - JOY_DEADZONE) / (1 - JOY_DEADZONE);
      analogStick.x = (lx / dist) * adjMag;
      analogStick.y = (ly / dist) * adjMag;
    }
  };

  const endJoystick = (ev) => {
    if (analogStick.pointerId === null || (ev && ev.pointerId !== undefined && ev.pointerId !== analogStick.pointerId)) return;
    analogStick.pointerId = null;
    analogStick.active = false;
    analogStick.x = 0;
    analogStick.y = 0;
    joyZone.classList.remove('active');
    joyKnob.style.transform = 'translate(0px, 0px)';
  };

  joyZone.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    analogStick.pointerId = ev.pointerId;
    analogStick.active = true;
    joyZone.classList.add('active');
    if (joyZone.setPointerCapture) {
      try { joyZone.setPointerCapture(ev.pointerId); } catch (e) {}
    }
    updateJoystick(ev.clientX, ev.clientY);
  });

  joyZone.addEventListener('pointermove', (ev) => {
    if (!analogStick.active || ev.pointerId !== analogStick.pointerId) return;
    ev.preventDefault();
    ev.stopPropagation();
    updateJoystick(ev.clientX, ev.clientY);
  });

  joyZone.addEventListener('pointerup', endJoystick);
  joyZone.addEventListener('pointercancel', endJoystick);
  joyZone.addEventListener('lostpointercapture', endJoystick);
}

document.querySelectorAll('.act-btn').forEach((btn) => {
  const act = btn.dataset.action;
  if (act === 'run') {
    const startRun = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if (S.gameState !== 'playing' || !S.player) return;
      S.runPointerId = ev.pointerId;
      S.touchRunActive = true;
      btn.classList.add('is-active');
      if (btn.setPointerCapture) {
        try { btn.setPointerCapture(ev.pointerId); } catch (e) {}
      }
    };
    const stopRun = (ev) => {
      if (S.runPointerId !== null && ev && ev.pointerId !== undefined && ev.pointerId !== S.runPointerId) return;
      S.runPointerId = null;
      S.touchRunActive = false;
      btn.classList.remove('is-active');
    };
    btn.addEventListener('pointerdown', startRun);
    btn.addEventListener('pointerup', stopRun);
    btn.addEventListener('pointercancel', stopRun);
    btn.addEventListener('lostpointercapture', stopRun);
    return;
  }

  const trigger = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    btn.classList.add('is-active');
    if (S.gameState !== 'playing' || !S.player || S.introPhase !== 'none') return;
    if (act === 'attack') {
      keys.fire = true;
      if (S.player.state === 'grab') S.player.throwGrabbedEnemy();
      else if (!S.player.tryPickupOrThrow()) S.player.startAttack();
    }
    if (act === 'jump') {
      if (S.player.state === 'grab') S.player.releaseGrab();
      else S.player.startJump();
    }
    if (act === 'special') S.player.startSpecial();
  };
  const release = () => { btn.classList.remove('is-active'); if (act === 'attack') keys.fire = false; };
  btn.addEventListener('pointerdown', trigger);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);
  btn.addEventListener('pointerleave', release);
});

document.getElementById('btn-start').addEventListener('click', startNewGame);
document.getElementById('btn-resume').addEventListener('click', togglePause);
document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-restart-pause').addEventListener('click', startNewGame);
document.getElementById('btn-restart-go').addEventListener('click', startNewGame);
document.getElementById('btn-continue').addEventListener('click', useContinue);
document.getElementById('btn-play-again').addEventListener('click', startNewGame);
document.getElementById('btn-mute').addEventListener('click', (e) => {
  sfx.init(); sfx.sfxMuted = !sfx.sfxMuted;
  e.target.textContent = sfx.sfxMuted ? 'SFX: OFF' : 'SFX: ON';
});
document.getElementById('btn-bgm').addEventListener('click', (e) => {
  sfx.init(); sfx.bgmMuted = !sfx.bgmMuted;
  e.target.textContent = sfx.bgmMuted ? 'BGM: OFF' : 'BGM: ON';
});

  DB.togglePause = togglePause;
})(window.DailyBrawl);
