import { icon, escHtml } from './icons.js';

function formatAltitude(altKm, terrainAltM) {
  if (terrainAltM < 2500) {
    return { value: Math.round(terrainAltM).toString(), unit: 'm AGL' };
  }
  if (altKm < 100) {
    return { value: altKm.toFixed(1), unit: 'km' };
  }
  return { value: Math.round(altKm).toLocaleString(), unit: 'km' };
}

function formatVelocity(speedMs) {
  const kmS = speedMs / 1000;
  if (kmS >= 2997.9) {
    return { value: (kmS / 299792.458).toFixed(3), unit: 'c' };
  }
  if (kmS >= 10) {
    return { value: Math.round(kmS).toLocaleString(), unit: 'km/s' };
  }
  return { value: Math.round(speedMs).toLocaleString(), unit: 'm/s' };
}

function formatApsis(km) {
  if (!Number.isFinite(km)) return 'ESC';
  if (km < 0) return 'SUB';
  return `${Math.round(km)} km`;
}

const PHASE_LABELS = {
  deep_space: 'INTERPLANETARY',
  orbit: 'ORBITAL',
  atmosphere: 'ATMOSPHERE',
  descent: 'FINAL DESCENT',
  landed: 'SURFACE LANDED',
  hyperdrive: 'HYPERDRIVE',
};

const SAS_MODES = [
  ['surface_level', 'Level'],
];

const WARP_STEPS = [1, 10, 100, 1000];

export function createFlightHud(callbacks) {
  let dockCollapsed = true;
  let telemetryCollapsed = false;
  let evaRunActive = false;
  let evaAimActive = false;
  let lastTelemetry = null;

  const root = document.createElement('div');
  root.className = 'flight-hud hidden dock-collapsed';
  root.dataset.flightPhase = 'orbit';

  root.innerHTML = `
    <div class="hyper-vignette" data-role="hyper-vignette" aria-hidden="true"></div>

    <div class="center-reticle">
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">
        <path data-reticle="wings" d="M16 28H23M33 28H40" stroke="#e2e8f0" stroke-opacity="0.6" stroke-width="1.4" />
        <path data-reticle="top" d="M28 19V24" stroke="#e2e8f0" stroke-opacity="0.55" stroke-width="1.2" />
        <circle data-reticle="dot" cx="28" cy="28" r="2" fill="#f59e0b" fill-opacity="0.9" />
        <path data-reticle="chevron" d="M22 33L28 36L34 33" stroke="#f59e0b" stroke-opacity="0.65" stroke-width="1.2" />
      </svg>
    </div>

    <div data-marker="prograde" class="nav-marker" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" class="nav-marker-inner">
        <circle cx="13" cy="13" r="6" stroke="#38bdf8" stroke-width="1.6" />
        <path d="M13 3V7M3 13H7M19 13H23" stroke="#38bdf8" stroke-width="1.6" />
      </svg>
    </div>

    <div data-marker="retrograde" class="nav-marker" aria-hidden="true">
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" class="nav-marker-inner">
        <circle cx="13" cy="13" r="6" stroke="#f59e0b" stroke-width="1.5" />
        <path d="M9 9L17 17M17 9L9 17" stroke="#f59e0b" stroke-width="1.5" />
      </svg>
    </div>

    <div data-marker="target" class="nav-marker" aria-hidden="true">
      <div class="nav-target-inner">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M11 2L20 11L11 20L2 11Z" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1.2" />
        </svg>
        <span class="nav-target-label" data-role="target-label"></span>
      </div>
    </div>

    <!-- Compact Flight Telemetry -->
    <div class="telemetry-card" data-testid="flight-telemetry">
      <div class="telemetry-header">
        <div class="telemetry-title-wrap">
          <div class="telemetry-body-name" data-role="dom-name">Veridia</div>
          <div class="telemetry-body-meta" data-role="dom-meta">Eridani-122 · PLANET</div>
        </div>
        <div class="telemetry-header-right">
          <span class="telemetry-phase phase-orbit" data-role="phase-label">ORBITAL</span>
          <button type="button" tabindex="-1" data-action="toggle-telemetry" class="telemetry-collapse-btn" aria-label="Toggle Telemetry Details" title="Compact / Expand Telemetry" data-role="telemetry-toggle">
            ${icon('chevronUp', 13)}
          </button>
        </div>
      </div>

      <div class="telemetry-hero-grid">
        <div>
          <div class="telemetry-kicker">Velocity</div>
          <div class="telemetry-hero-val tabular-nums" data-role="vel-wrap">
            <span data-role="vel-val">2,140</span><span class="telemetry-hero-unit" data-role="vel-unit">m/s</span>
          </div>
        </div>
        <div>
          <div class="telemetry-kicker">Altitude</div>
          <div class="telemetry-hero-val tabular-nums" data-role="alt-wrap">
            <span data-role="alt-val">185</span><span class="telemetry-hero-unit" data-role="alt-unit">km</span>
          </div>
        </div>
      </div>

      <div class="telemetry-sec-grid tabular-nums">
        <div>
          <span class="telemetry-sec-label">APOAPSIS</span>
          <span data-role="apoapsis">186 km</span>
        </div>
        <div>
          <span class="telemetry-sec-label">PERIAPSIS</span>
          <span data-role="periapsis">184 km</span>
        </div>
        <div>
          <span class="telemetry-sec-label">V-SPEED</span>
          <span data-role="vspeed">+0 m/s</span>
        </div>
      </div>

      <div class="telemetry-env-row tabular-nums">
        <span data-role="atm-bar">ATM 0.00 bar</span>
        <span data-role="hull-temp">HULL 22°C</span>
      </div>
    </div>

    <!-- Top-Right Utility Buttons -->
    <div class="top-right-actions">
      <button type="button" tabindex="-1" data-action="map" aria-label="Open Universe Map" title="Universe & System Map (N)" class="hud-util-btn">
        ${icon('globe', 16, 'color:#38bdf8;')}
      </button>

      <button type="button" tabindex="-1" data-action="hangar" aria-label="Open Ship Hangar" title="Customize Ship (H)" class="hud-util-btn">
        ${icon('wrench', 16, 'color:#fbbf24;')}
      </button>

      <button type="button" tabindex="-1" data-action="mute" aria-label="Mute Audio" title="Mute / Unmute (M)" class="hud-util-btn hud-util-icon-btn" data-role="mute-btn">
        ${icon('volume2', 16)}
      </button>

      <button type="button" tabindex="-1" data-action="pause" aria-label="Pause Simulation" title="Pause (Esc)" class="hud-util-btn hud-util-icon-btn">
        ${icon('pause', 16)}
      </button>
    </div>

    <!-- Left-Hand Touch Virtual Joystick & EVA Sprint -->
    <div class="mobile-stick-zone" data-role="stick-zone">
      <button type="button" tabindex="-1" data-action="eva-run" class="mobile-pill-btn mobile-run-btn hidden" data-role="eva-run-btn" aria-pressed="false">
        RUN
      </button>
      <div class="mobile-stick-base" data-role="stick-base" role="application" aria-label="Movement and Thrust Virtual Joystick">
        <span class="mobile-stick-label" data-role="stick-label">MOVE</span>
        <div class="mobile-stick-knob" data-role="stick-knob"></div>
      </div>
    </div>

    <!-- Right-Hand Action Cluster (Desktop Weapons + Mobile Helm/EVA Touch Controls) -->
    <div class="right-hud-controls" data-role="right-hud-controls">
      <div class="mobile-helm-bar" role="group" aria-label="Mobile flight actions">
        <button type="button" tabindex="-1" data-action="interact" class="mobile-pill-btn mobile-stand-btn" aria-label="Stand up from helm" title="Leave Helm (F)">
          Cabin
        </button>
        <button type="button" tabindex="-1" data-action="hyper" class="mobile-pill-btn mobile-hyper-btn" data-role="mobile-hyper-btn" aria-label="Toggle Hyper Speed">
          ${icon('zap', 13)}
          <span>Hyper</span>
        </button>
        <div class="mobile-roll-controls" role="group" aria-label="Mobile roll controls">
          <button type="button" tabindex="-1" data-roll="1" aria-label="Roll left" title="Roll left (Q)">Q</button>
          <button type="button" tabindex="-1" data-roll="-1" aria-label="Roll right" title="Roll right (E)">E</button>
        </div>
      </div>

      <div class="weapons-hud hidden" data-role="weapons-hud" role="group" aria-label="Combat Weapons">
        <button type="button" tabindex="-1" data-fire="laser" class="weapon-trigger-btn is-laser" title="Fire Quad Laser Blasters (Hold J / Shift / Left Click)">
          <span class="weapon-dot"></span>
          <span class="weapon-name">LASER</span>
          <kbd>J</kbd>
        </button>
        <button type="button" tabindex="-1" data-fire="plasma" class="weapon-trigger-btn is-plasma" title="Fire Heavy Plasma Cannons (Hold K / Right Click)">
          <span class="weapon-dot"></span>
          <span class="weapon-name">PLASMA</span>
          <kbd>K</kbd>
        </button>
      </div>

      <div class="mobile-eva-actions hidden" data-role="mobile-eva-actions" role="group" aria-label="EVA Touch Controls">
        <div class="mobile-eva-row">
          <button type="button" tabindex="-1" data-action="eva-jump" class="mobile-pill-btn mobile-jump-btn" aria-label="Jump">
            JUMP
          </button>
          <button type="button" tabindex="-1" data-action="eva-aim" class="mobile-pill-btn mobile-aim-btn" data-role="eva-aim-btn" aria-pressed="false" aria-label="Aim Zoom">
            AIM
          </button>
        </div>
        <button type="button" tabindex="-1" data-eva-fire="true" class="mobile-fire-btn" data-role="eva-fire-btn" aria-label="Fire Plasma Pistol">
          <span class="weapon-dot"></span>
          <span>FIRE</span>
        </button>
      </div>

      <div class="eva-weapon-hud hidden" data-role="eva-weapon-hud" role="group" aria-label="EVA Weapon Slot">
        <button type="button" tabindex="-1" data-action="eva-weapon" class="weapon-trigger-btn is-plasma" title="Equip / Unarm Plasma Pistol (1)">
          <span class="weapon-dot"></span>
          <span class="weapon-name" data-role="eva-weapon-name">PLASMA PISTOL</span>
          <kbd>1</kbd>
        </button>
      </div>
    </div>

    <div class="walk-dot" aria-hidden="true"></div>
    <button type="button" tabindex="-1" data-action="interact" class="interact-prompt hidden" data-role="interact-prompt" aria-live="polite"></button>

    <!-- Unified Collapsible Bottom Flight Dock -->
    <div class="flight-dock-wrap">
      <div class="surface-controls hidden" data-role="surface-controls"></div>
      <button type="button" tabindex="-1" data-action="toggle-dock" aria-label="Show Flight Controls" title="Show Flight Controls" class="dock-toggle-btn" data-role="dock-toggle">
        ${icon('chevronUp', 14)}
        <span>Show Controls</span>
      </button>

      <div class="flight-dock hidden" data-role="flight-dock">
        <div class="dock-throttle-group">
          <label for="hud-throttle" class="dock-throttle-label" title="Maximum Speed Throttle (Z / X / Scroll)">
            MAX <span class="dock-throttle-val tabular-nums" data-role="thr-pct">50%</span>
          </label>
          <input id="hud-throttle" type="range" min="0" max="100" value="50" aria-label="Max Speed Throttle" class="dock-throttle-slider" />
          <button type="button" tabindex="-1" data-action="thr-toggle" class="dock-btn-sm" data-role="thr-toggle">Cut</button>
        </div>

        <div class="dock-sep"></div>

        <div class="sas-group" role="group" aria-label="Horizon Alignment">
          ${icon('compass', 14, 'color:#94a3b8;margin-right:4px;')}
          ${SAS_MODES.map(([mode, label]) => `
            <button type="button" tabindex="-1" data-sas="${mode}" class="sas-btn" title="Align ship level with horizon">${label}</button>
          `).join('')}
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="hyper" class="dock-action-btn btn-hyper is-ready" data-role="hyper-btn">
            ${icon('zap', 14)}
            <span data-role="hyper-label">Hyper Speed</span>
          </button>

          <button type="button" tabindex="-1" data-action="brake" class="dock-action-btn btn-brake" data-role="brake-btn" title="Stop spacecraft motion">
            Stop
          </button>

          <button type="button" tabindex="-1" data-action="land" class="dock-action-btn btn-land" data-role="land-btn">
            ${icon('planeLanding', 14)}
            <span data-role="land-label">Descend &amp; Land</span>
          </button>
        </div>

        <div class="dock-sep"></div>

        <div class="dock-group">
          <button type="button" tabindex="-1" data-action="camera" class="dock-action-btn" data-role="cam-btn">
            ${icon('eye', 14, 'color:#94a3b8;')}
            <span data-role="cam-label">Chase</span>
          </button>

          <div class="warp-group">
            ${WARP_STEPS.map((w) => `
              <button type="button" tabindex="-1" data-warp="${w}" class="warp-btn tabular-nums">${w}x</button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  const hyperVignetteEl = root.querySelector('[data-role="hyper-vignette"]');
  const reticleWingsEl = root.querySelector('[data-reticle="wings"]');
  const reticleTopEl = root.querySelector('[data-reticle="top"]');
  const reticleDotEl = root.querySelector('[data-reticle="dot"]');
  const reticleChevronEl = root.querySelector('[data-reticle="chevron"]');

  const progradeEl = root.querySelector('[data-marker="prograde"]');
  const retrogradeEl = root.querySelector('[data-marker="retrograde"]');
  const targetEl = root.querySelector('[data-marker="target"]');
  const targetLabelEl = root.querySelector('[data-role="target-label"]');

  const domNameEl = root.querySelector('[data-role="dom-name"]');
  const domMetaEl = root.querySelector('[data-role="dom-meta"]');
  const phaseLabelEl = root.querySelector('[data-role="phase-label"]');
  const velWrapEl = root.querySelector('[data-role="vel-wrap"]');
  const velValEl = root.querySelector('[data-role="vel-val"]');
  const velUnitEl = root.querySelector('[data-role="vel-unit"]');
  const altValEl = root.querySelector('[data-role="alt-val"]');
  const altUnitEl = root.querySelector('[data-role="alt-unit"]');
  const apoapsisEl = root.querySelector('[data-role="apoapsis"]');
  const periapsisEl = root.querySelector('[data-role="periapsis"]');
  const vspeedEl = root.querySelector('[data-role="vspeed"]');
  const atmBarEl = root.querySelector('[data-role="atm-bar"]');
  const hullTempEl = root.querySelector('[data-role="hull-temp"]');

  const muteBtn = root.querySelector('[data-role="mute-btn"]');
  const telemetryToggleBtn = root.querySelector('[data-role="telemetry-toggle"]');
  const stickBaseEl = root.querySelector('[data-role="stick-base"]');
  const stickKnobEl = root.querySelector('[data-role="stick-knob"]');
  const stickLabelEl = root.querySelector('[data-role="stick-label"]');
  const evaRunBtn = root.querySelector('[data-role="eva-run-btn"]');
  const mobileHyperBtn = root.querySelector('[data-role="mobile-hyper-btn"]');
  const mobileEvaActionsEl = root.querySelector('[data-role="mobile-eva-actions"]');
  const evaAimBtn = root.querySelector('[data-role="eva-aim-btn"]');
  const evaFireBtn = root.querySelector('[data-role="eva-fire-btn"]');
  const weaponsHudEl = root.querySelector('[data-role="weapons-hud"]');
  const evaWeaponHudEl = root.querySelector('[data-role="eva-weapon-hud"]');
  const evaWeaponBtn = root.querySelector('button[data-action="eva-weapon"]');
  const evaWeaponNameEl = root.querySelector('[data-role="eva-weapon-name"]');
  const laserFireBtn = root.querySelector('button[data-fire="laser"]');
  const plasmaFireBtn = root.querySelector('button[data-fire="plasma"]');
  const surfaceControls = root.querySelector('[data-role="surface-controls"]');
  const promptEl = root.querySelector('[data-role="interact-prompt"]');
  const dockToggleBtn = root.querySelector('[data-role="dock-toggle"]');
  const flightDockEl = root.querySelector('[data-role="flight-dock"]');
  const throttleSlider = root.querySelector('#hud-throttle');
  const thrPctEl = root.querySelector('[data-role="thr-pct"]');
  const thrToggleBtn = root.querySelector('[data-role="thr-toggle"]');
  const hyperBtn = root.querySelector('[data-role="hyper-btn"]');
  const hyperLabelEl = root.querySelector('[data-role="hyper-label"]');
  const circBtn = root.querySelector('[data-role="circ-btn"]');
  const brakeBtn = root.querySelector('[data-role="brake-btn"]');
  const landBtn = root.querySelector('[data-role="land-btn"]');
  const landLabelEl = root.querySelector('[data-role="land-label"]');
  const antigravBtn = root.querySelector('[data-role="antigrav-btn"]');
  const camLabelEl = root.querySelector('[data-role="cam-label"]');

  const sasBtns = [...root.querySelectorAll('[data-sas]')];
  const warpBtns = [...root.querySelectorAll('[data-warp]')];
  let rollPointerId = null;
  let firePointerId = null;
  let firePointerKind = null;
  let evaFirePointerId = null;
  let stickPointerId = null;

  function resetStick() {
    stickPointerId = null;
    stickBaseEl?.classList.remove('is-active');
    if (stickKnobEl) stickKnobEl.style.transform = 'translate3d(0px, 0px, 0px)';
    callbacks.onMoveInput?.(0, 0);
  }

  function updateStickFromEvent(e) {
    if (!stickBaseEl || !stickKnobEl) return;
    const rect = stickBaseEl.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = Math.max(20, rect.width * 0.38);
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      const k = maxR / dist;
      dx *= k;
      dy *= k;
    }
    stickKnobEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px)`;
    const nx = dx / maxR;
    const ny = dy / maxR;
    const mag = Math.hypot(nx, ny);
    if (mag < 0.12) {
      callbacks.onMoveInput?.(0, 0);
      return;
    }
    const scaled = (mag - 0.12) / 0.88;
    const fwd = (-ny / mag) * Math.min(1, scaled);
    const right = (nx / mag) * Math.min(1, scaled);
    callbacks.onMoveInput?.(fwd, right);
  }

  throttleSlider.addEventListener('input', () => {
    callbacks.onThrottleChange(Number(throttleSlider.value) / 100);
  });

  root.addEventListener('pointerdown', (e) => {
    if (stickBaseEl && e.target.closest('[data-role="stick-base"]') && stickPointerId === null) {
      e.preventDefault();
      stickPointerId = e.pointerId;
      try {
        stickBaseEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture errors
      }
      stickBaseEl.classList.add('is-active');
      updateStickFromEvent(e);
      return;
    }
    const evaFireBtnTarget = e.target.closest('button[data-eva-fire]');
    if (evaFireBtnTarget && evaFirePointerId === null) {
      e.preventDefault();
      evaFirePointerId = e.pointerId;
      try {
        evaFireBtnTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture errors
      }
      evaFireBtnTarget.classList.add('is-firing');
      callbacks.onEvaFireHold?.(true);
      return;
    }
    const fireBtn = e.target.closest('button[data-fire]');
    if (fireBtn && firePointerId === null) {
      e.preventDefault();
      firePointerId = e.pointerId;
      firePointerKind = fireBtn.dataset.fire;
      fireBtn.setPointerCapture(e.pointerId);
      fireBtn.classList.add('is-firing');
      callbacks.onWeaponHold?.(firePointerKind, true);
      return;
    }
    const rollBtn = e.target.closest('button[data-roll]');
    if (!rollBtn || rollPointerId !== null) return;
    e.preventDefault();
    rollPointerId = e.pointerId;
    rollBtn.setPointerCapture(e.pointerId);
    callbacks.onRollChange(Number(rollBtn.dataset.roll));
  });

  root.addEventListener('pointermove', (e) => {
    if (e.pointerId === stickPointerId) {
      e.preventDefault();
      updateStickFromEvent(e);
    }
  });

  const stopMobileRoll = (e) => {
    if (e.pointerId === stickPointerId) {
      resetStick();
    }
    if (e.pointerId === evaFirePointerId) {
      evaFirePointerId = null;
      evaFireBtn?.classList.remove('is-firing');
      callbacks.onEvaFireHold?.(false);
    }
    if (e.pointerId === firePointerId) {
      firePointerId = null;
      const kind = firePointerKind;
      firePointerKind = null;
      laserFireBtn?.classList.remove('is-firing');
      plasmaFireBtn?.classList.remove('is-firing');
      if (kind) callbacks.onWeaponHold?.(kind, false);
    }
    if (e.pointerId !== rollPointerId) return;
    rollPointerId = null;
    callbacks.onRollChange(0);
  };
  root.addEventListener('pointerup', stopMobileRoll);
  root.addEventListener('pointercancel', stopMobileRoll);

  root.addEventListener('click', (e) => {
    const sasBtn = e.target.closest('button[data-sas]');
    if (sasBtn) {
      sasBtn.blur();
      const mode = sasBtn.dataset.sas;
      const cur = lastTelemetry?.sasMode;
      callbacks.onSASChange(cur === mode ? 'off' : mode);
      return;
    }

    const warpBtn = e.target.closest('button[data-warp]');
    if (warpBtn) {
      warpBtn.blur();
      callbacks.onTimeWarpChange(Number(warpBtn.dataset.warp));
      return;
    }

    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    btn.blur();

    const action = btn.dataset.action;
    if (action === 'map') callbacks.onOpenMap();
    else if (action === 'hangar') callbacks.onOpenHangar();
    else if (action === 'mute') callbacks.onToggleMute();
    else if (action === 'pause') callbacks.onPause();
    else if (action === 'toggle-telemetry') {
      telemetryCollapsed = !telemetryCollapsed;
      root.classList.toggle('telemetry-collapsed', telemetryCollapsed);
      if (telemetryToggleBtn) {
        telemetryToggleBtn.innerHTML = telemetryCollapsed ? icon('chevronDown', 13) : icon('chevronUp', 13);
      }
    } else if (action === 'interact') {
      callbacks.onInteract?.();
    } else if (action === 'eva-run') {
      evaRunActive = !evaRunActive;
      evaRunBtn?.classList.toggle('is-active', evaRunActive);
      evaRunBtn?.setAttribute('aria-pressed', String(evaRunActive));
      callbacks.onEvaRunToggle?.(evaRunActive);
    } else if (action === 'eva-jump') {
      callbacks.onEvaJump?.();
    } else if (action === 'eva-aim') {
      evaAimActive = !evaAimActive;
      evaAimBtn?.classList.toggle('is-active', evaAimActive);
      evaAimBtn?.setAttribute('aria-pressed', String(evaAimActive));
      callbacks.onEvaAimZoom?.(evaAimActive);
    } else if (action === 'toggle-dock') {
      dockCollapsed = !dockCollapsed;
      if (!dockCollapsed) resetStick();
      root.classList.toggle('dock-collapsed', dockCollapsed);
      flightDockEl.classList.toggle('hidden', dockCollapsed);
      dockToggleBtn.setAttribute(
        'aria-label',
        dockCollapsed ? 'Show Flight Controls' : 'Hide Flight Controls'
      );
      dockToggleBtn.innerHTML = dockCollapsed
        ? `${icon('chevronUp', 14)}<span>Show Controls</span>`
        : `${icon('chevronDown', 14)}<span>Hide Controls</span>`;
    } else if (action === 'thr-toggle') {
      const curThr = lastTelemetry?.throttle ?? 0;
      callbacks.onThrottleChange(curThr > 0.05 ? 0 : 1);
    } else if (action === 'hyper') {
      callbacks.onToggleHyperSpeed();
    } else if (action === 'circularize') {
      callbacks.onAutopilot('circularize');
    } else if (action === 'brake') {
      callbacks.onBrake();
    } else if (action === 'land') {
      if (lastTelemetry?.flightPhase === 'deep_space' && lastTelemetry.autopilotMode !== 'descent') {
        callbacks.onLowApproach();
      } else {
        callbacks.onAutopilot('descent');
      }
    } else if (action === 'antigrav') {
      callbacks.onToggleAntiGravity();
    } else if (action === 'eva-weapon') {
      callbacks.onToggleEvaWeapon?.();
    } else if (action === 'camera') {
      const order = ['chase', 'cockpit', 'orbit'];
      const cur = lastTelemetry?.cameraMode || 'chase';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      callbacks.onCameraChange(next);
    }
  });

  function updateNavMarkers(markers, w, h) {
    const apply = (el, m) => {
      if (!m.visible) {
        el.style.opacity = '0';
      } else {
        el.style.opacity = '1';
        el.style.transform = `translate3d(${(m.x * w).toFixed(1)}px, ${(m.y * h).toFixed(1)}px, 0)`;
      }
    };
    apply(progradeEl, markers.prograde);
    apply(retrogradeEl, markers.retrograde);
    apply(targetEl, markers.target);
  }

  function updateMute(muted) {
    muteBtn.setAttribute('aria-label', muted ? 'Unmute Audio' : 'Mute Audio');
    muteBtn.innerHTML = muted
      ? icon('volumeX', 16, 'color:#94a3b8;')
      : icon('volume2', 16);
  }

  function updateTelemetry(t) {
    lastTelemetry = t;
    root.dataset.flightPhase = t.flightPhase;
    const mode = t.interior?.mode;
    const walking = mode === 'walk';
    const atHelm = mode === 'helm';
    root.classList.toggle('on-foot', !!t.eva || walking);
    root.classList.toggle('walking', walking);
    root.classList.toggle('eva', !!t.eva);
    root.classList.toggle('eva-unarmed', !!t.eva && !t.eva.armed);
    root.classList.toggle('eva-aim', !!t.eva?.armed && !!t.eva?.aimZoom);
    root.classList.toggle('eva-run', !!t.eva?.running);
    const prompt = walking
      ? t.interior.prompt
      : t.eva?.canBoard
      ? { id: 'board', label: 'Board Ship', key: 'F' }
      : null;
    promptEl.classList.toggle('hidden', !prompt);
    promptEl.classList.toggle('is-passive', !!prompt && !prompt.key);
    if (prompt) {
      const text = `${prompt.key ? `<kbd class="key-badge">${prompt.key}</kbd><span class="tap-badge">TAP</span>` : ''}<span>${escHtml(prompt.label)}</span>`;
      if (promptEl.dataset.text !== text) {
        promptEl.dataset.text = text;
        promptEl.innerHTML = text;
      }
    }
    if (stickLabelEl) {
      stickLabelEl.textContent = atHelm ? 'THRUST' : 'MOVE';
    }
    if (!t.eva && (evaRunActive || evaAimActive)) {
      evaRunActive = false;
      evaAimActive = false;
      evaRunBtn?.classList.remove('is-active');
      evaRunBtn?.setAttribute('aria-pressed', 'false');
      evaAimBtn?.classList.remove('is-active');
      evaAimBtn?.setAttribute('aria-pressed', 'false');
    } else if (t.eva && !t.eva.armed && evaAimActive) {
      evaAimActive = false;
      evaAimBtn?.classList.remove('is-active');
      evaAimBtn?.setAttribute('aria-pressed', 'false');
    }
    evaRunBtn?.classList.toggle('hidden', !t.eva);
    mobileEvaActionsEl?.classList.toggle('hidden', !t.eva);
    evaAimBtn?.classList.toggle('hidden', !t.eva?.armed);
    evaFireBtn?.classList.toggle('hidden', !t.eva?.armed);
    weaponsHudEl.classList.toggle('hidden', !atHelm || !!t.hyperSpeedActive);
    evaWeaponHudEl.classList.toggle('hidden', !t.eva);
    if (t.eva) {
      evaWeaponBtn?.classList.toggle('is-selected', !!t.eva.armed);
      evaWeaponBtn?.classList.toggle('is-unarmed', !t.eva.armed);
      if (evaWeaponNameEl) evaWeaponNameEl.textContent = t.eva.armed ? 'PLASMA PISTOL' : 'UNARMED';
    }
    laserFireBtn?.classList.toggle('is-selected', t.selectedWeapon !== 'plasma');
    plasmaFireBtn?.classList.toggle('is-selected', t.selectedWeapon === 'plasma');
    surfaceControls.classList.toggle('hidden', !t.eva && !walking && !atHelm);
    if (walking) {
      surfaceControls.textContent = 'WASD Move · Mouse Look · F Use station · Walk to the glowing console to take the helm';
    } else if (atHelm) {
      surfaceControls.textContent = 'V Change view · Mouse steer · W/S Thrust · Q/E Roll · Click/J Laser · RMB/K Plasma · F Stand up';
    } else if (t.eva) {
      const look = t.eva.mouseLocked ? (t.eva.armed ? 'Mouse aim · Esc release' : 'Mouse orbit · Esc release') : (t.eva.armed ? 'Click/drag aim' : 'Drag orbit view');
      const board = t.eva.canBoard ? 'F Board' : 'Return to ship';
      surfaceControls.textContent = t.eva.armed
        ? `1 Unarm · WASD Walk · Shift Run · Space Jump · Click/J Fire · RMB Zoom · ${look} · ${board} (${Math.round(t.eva.distanceM)} m)`
        : `1 Plasma Pistol · WASD Walk · Shift Run · Space Jump · ${look} · Wheel Zoom · ${board} (${Math.round(t.eva.distanceM)} m)`;
    }

    const hyperOpacity = Math.max(0, Math.min(1, t.hyperSpeedFactor));
    hyperVignetteEl.style.opacity = hyperOpacity > 0.02 ? String(hyperOpacity * 0.72) : '0';

    const flashLaser = t.weaponFlashKind === 'laser';
    const flashPlasma = t.weaponFlashKind === 'plasma';
    const evaDefaultColor = t.eva ? '#38e8ff' : '#e2e8f0';
    const evaAccentColor = t.eva ? '#67e8f9' : '#f59e0b';
    reticleWingsEl.setAttribute('stroke', flashLaser ? '#ff4d4d' : flashPlasma ? '#a5f3fc' : t.hyperSpeedActive ? '#67e8f9' : evaDefaultColor);
    reticleWingsEl.setAttribute('stroke-opacity', flashLaser || flashPlasma ? '0.98' : t.hyperSpeedActive || t.eva ? '0.88' : '0.6');
    reticleTopEl.setAttribute('stroke', flashLaser ? '#ff4d4d' : flashPlasma ? '#a5f3fc' : t.hyperSpeedActive ? '#67e8f9' : evaDefaultColor);
    reticleDotEl.setAttribute('fill', flashLaser ? '#ff3333' : flashPlasma ? '#a5f3fc' : t.hyperSpeedActive ? '#38bdf8' : evaAccentColor);
    reticleChevronEl.setAttribute('stroke', flashLaser ? '#ff4d4d' : flashPlasma ? '#a5f3fc' : t.hyperSpeedActive ? '#38bdf8' : evaAccentColor);
    root.classList.toggle('reticle-flash', !!(flashLaser || flashPlasma));

    targetLabelEl.textContent = t.targetBodyName;
    domNameEl.textContent = t.dominantBodyName;

    const catLabel =
      t.dominantBodyCategory === 'star'
        ? t.starClass === 'BH'
          ? 'BLACK HOLE'
          : t.starClass === 'NS'
          ? 'NEUTRON PULSAR'
          : `CLASS ${t.starClass} STAR`
        : t.dominantBodyCategory.replace('_', ' ').toUpperCase();
    domMetaEl.textContent = `${t.systemName} · ${catLabel}`;

    phaseLabelEl.textContent = t.eva ? 'ON FOOT' : walking ? 'ABOARD' : PHASE_LABELS[t.flightPhase] || t.flightPhase.toUpperCase();
    phaseLabelEl.className = 'telemetry-phase ' + (
      t.flightPhase === 'hyperdrive'
        ? 'phase-hyperdrive'
        : t.flightPhase === 'landed'
        ? 'phase-landed'
        : t.flightPhase === 'descent' || t.flightPhase === 'atmosphere'
        ? 'phase-warning'
        : 'phase-orbit'
    );

    const vel = t.eva ? { value: t.eva.speed.toFixed(1), unit: 'm/s' } : formatVelocity(t.speedMs);
    velValEl.textContent = vel.value;
    velUnitEl.textContent = vel.unit;
    velWrapEl.classList.toggle('is-hyper', t.hyperSpeedActive);

    const alt = t.eva ? { value: t.eva.height.toFixed(1), unit: 'm AGL' } : formatAltitude(t.altitudeKm, t.terrainAltitudeM);
    altValEl.textContent = alt.value;
    altUnitEl.textContent = alt.unit;

    apoapsisEl.textContent = formatApsis(t.orbital.apoapsisKm);
    periapsisEl.textContent = formatApsis(t.orbital.periapsisKm);

    const vSpeedInt = Math.round(t.verticalSpeedMs);
    vspeedEl.textContent = `${vSpeedInt >= 0 ? `+${vSpeedInt}` : vSpeedInt} m/s`;
    vspeedEl.style.color =
      vSpeedInt < -25 && t.terrainAltitudeM < 1000 ? '#fbbf24' : '';

    atmBarEl.textContent = `ATM ${t.atmPressureAtm.toFixed(2)} bar`;

    const tempC = Math.round(t.hullTempC);
    const highHeat = tempC > 340;
    hullTempEl.className = highHeat ? 'telemetry-heat-warn' : '';
    hullTempEl.innerHTML = highHeat
      ? `${icon('flame', 12)}HULL ${tempC}°C`
      : `HULL ${tempC}°C`;

    // Bottom Dock
    const thrPct = Math.round(t.throttle * 100);
    thrPctEl.textContent = `${thrPct}%`;
    if (document.activeElement !== throttleSlider) {
      throttleSlider.value = String(thrPct);
    }
    thrToggleBtn.textContent = t.throttle > 0.05 ? 'Cut' : 'Full';

    sasBtns.forEach((btn) => {
      btn.classList.toggle('is-active', t.sasMode === btn.dataset.sas);
    });

    const hyperAvailable =
      t.hyperSpeedActive || (t.flightPhase !== 'landed' && t.terrainAltitudeM >= 8000);
    hyperBtn.disabled = !hyperAvailable;
    hyperBtn.title = hyperAvailable
      ? 'Engage / Disengage Hyper Speed (Space or B)'
      : 'Climb above 4 km altitude to engage Hyper Speed';
    hyperBtn.classList.toggle('is-active', t.hyperSpeedActive);
    hyperBtn.classList.toggle('is-ready', !t.hyperSpeedActive && hyperAvailable);
    hyperLabelEl.textContent = t.hyperSpeedActive ? 'Hyper Active' : 'Hyper Speed';
    if (mobileHyperBtn) {
      mobileHyperBtn.disabled = !hyperAvailable;
      mobileHyperBtn.classList.toggle('is-active', t.hyperSpeedActive);
      mobileHyperBtn.classList.toggle('is-ready', !t.hyperSpeedActive && hyperAvailable);
    }

    if (circBtn) circBtn.classList.toggle('is-active', t.autopilotMode === 'circularize');
    brakeBtn.classList.toggle('is-active', t.autopilotMode === 'brake');
    brakeBtn.disabled = t.flightPhase === 'landed' || t.speedMs < 0.5;

    const showLand = t.dominantBodyLandable && t.flightPhase !== 'landed';
    landBtn.classList.toggle('hidden', !showLand);
    landBtn.classList.toggle('is-active', t.autopilotMode === 'descent');
    landLabelEl.textContent =
      t.autopilotMode === 'descent'
        ? 'Landing Active'
        : t.altitudeKm > 28
        ? 'Descend & Land'
        : 'Auto-Land';

    if (antigravBtn) {
      antigravBtn.setAttribute('aria-checked', String(t.antiGravityEnabled));
      antigravBtn.classList.toggle('is-active', t.antiGravityEnabled);
    }

    camLabelEl.textContent =
      t.cameraMode === 'chase'
        ? 'Chase'
        : t.cameraMode === 'cockpit'
        ? 'Interior'
        : 'Orbit Cam';

    warpBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.warp) === t.timeWarp);
    });
  }

  function setVisible(visible) {
    root.classList.toggle('hidden', !visible);
    if (!visible) {
      resetStick();
      if (evaFirePointerId !== null) {
        evaFirePointerId = null;
        evaFireBtn?.classList.remove('is-firing');
        callbacks.onEvaFireHold?.(false);
      }
      if (firePointerId !== null) {
        const kind = firePointerKind;
        firePointerId = null;
        firePointerKind = null;
        laserFireBtn?.classList.remove('is-firing');
        plasmaFireBtn?.classList.remove('is-firing');
        if (kind) callbacks.onWeaponHold?.(kind, false);
      }
      if (rollPointerId !== null) {
        rollPointerId = null;
        callbacks.onRollChange(0);
      }
    }
  }

  return { element: root, updateTelemetry, updateNavMarkers, updateMute, setVisible };
}
