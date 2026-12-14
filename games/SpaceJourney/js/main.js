import { DEFAULT_SHIP_CONFIG } from './space/orbitalMechanics.js';
import { generateSolarSystem } from './space/solarSystem.js';
import { SpaceFlightEngine } from './space/spaceEngine.js';
import { createFlightHud } from './ui/flightHud.js';
import { createPauseModal } from './ui/pauseModal.js';
import { createShipHangar } from './ui/shipHangar.js';
import { createSystemMap } from './ui/systemMap.js';
import { createTitleScreen } from './ui/titleScreen.js';

const STORAGE_SHIP_KEY = 'aphelion_ship_config_v2';
// A fresh random system on every page load or refresh. Up to 2^31-1 so every seed-derived
// hash and uint shader uniform stays within 32-bit range.
const INITIAL_SEED = Math.floor(1 + Math.random() * 2147483646);

const INITIAL_TELEMETRY = {
  altitudeKm: 185,
  terrainAltitudeM: 185000,
  speedMs: 0,
  verticalSpeedMs: 0,
  horizontalSpeedMs: 0,
  throttle: 0.5,
  fuelPct: 100,
  hullTempC: 22,
  gForce: 0,
  atmPressureAtm: 0,
  flightPhase: 'orbit',
  systemName: 'Eridani-122',
  starClass: 'G',
  dominantBodyId: 'planet-1',
  dominantBodyName: 'Veridia',
  dominantBodyCategory: 'planet',
  dominantBodyBiome: 'terrestrial',
  dominantBodyLandable: true,
  targetBodyId: 'planet-1',
  targetBodyName: 'Veridia',
  targetDistanceKm: 705,
  orbital: {
    semiMajorAxisKm: 705,
    eccentricity: 0.002,
    apoapsisKm: 186,
    periapsisKm: 184,
    orbitalPeriodS: 2040,
    speedMs: 2140,
    escapeSpeedMs: 3020,
    circularSpeedMs: 2140,
    isEscaping: false,
  },
  sasMode: 'stability',
  gearDeployed: false,
  timeWarp: 1,
  cameraMode: 'chase',
  autopilotMode: 'none',
  hyperSpeedActive: false,
  hyperSpeedFactor: 0,
  antiGravityEnabled: true,
  simTimeS: 0,
  surfaceSlopeDeg: 0,
};

function loadSavedShipConfig() {
  try {
    const raw = window.localStorage.getItem(STORAGE_SHIP_KEY);
    if (!raw) return { ...DEFAULT_SHIP_CONFIG };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SHIP_CONFIG, ...parsed };
  } catch {
    return { ...DEFAULT_SHIP_CONFIG };
  }
}

function initApp() {
  const syncTouchClass = () => {
    const coarse = window.matchMedia?.('(pointer: coarse)')?.matches;
    if (coarse) document.documentElement.classList.add('touch-device');
  };
  syncTouchClass();
  window.matchMedia?.('(pointer: coarse)')?.addEventListener?.('change', syncTouchClass);
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType === 'touch') {
        document.documentElement.classList.add('touch-device');
      }
    },
    { passive: true }
  );

  const appEl = document.getElementById('app');
  if (!appEl) return;

  const canvasContainer = document.createElement('div');
  canvasContainer.className = 'space-canvas-container';
  canvasContainer.dataset.testid = 'space-canvas-container';
  appEl.appendChild(canvasContainer);

  let gameState = 'title';
  let overlayView = 'none';
  let muted = false;
  let currentSystem = generateSolarSystem(INITIAL_SEED);
  let shipConfig = loadSavedShipConfig();
  let currentTelemetry = { ...INITIAL_TELEMETRY };
  let engine = null;

  function syncVisibility() {
    titleScreen.setVisible(gameState === 'title' && overlayView === 'none');
    flightHud.setVisible(gameState === 'playing' && overlayView === 'none');
    shipHangar.setVisible(overlayView === 'hangar');
    systemMap.setVisible(
      overlayView === 'map',
      currentSystem,
      currentTelemetry.dominantBodyId,
      currentTelemetry.targetBodyId
    );
    pauseModal.setVisible(gameState === 'paused' && overlayView === 'none');
    if (gameState === 'paused' && overlayView === 'none') {
      pauseModal.update(currentTelemetry, currentSystem.name);
    }
  }

  function updateGameState(next) {
    gameState = next;
    document.body.dataset.state = next;
    engine?.setGameState(next);
    syncVisibility();
  }

  function updateOverlay(next) {
    overlayView = next;
    engine?.setOverlayView(next);
    syncVisibility();
  }

  function handleShipConfigChange(next) {
    shipConfig = next;
    shipHangar.update(next);
    engine?.updateShipConfig(next);
    try {
      window.localStorage.setItem(STORAGE_SHIP_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }

  function handleNewRandomSystem() {
    const nextSeed = Math.floor(1000 + Math.random() * 89999);
    engine?.regenerateSystem(nextSeed);
  }

  function handleGenerateSeed(seed) {
    engine?.regenerateSystem(seed);
  }

  function handleToggleMute() {
    muted = !muted;
    engine?.audio.setMuted(muted);
    flightHud.updateMute(muted);
  }

  const titleScreen = createTitleScreen({
    onStart: () => updateGameState('playing'),
    onOpenHangar: () => {
      updateGameState('playing');
      updateOverlay('hangar');
    },
    onNewSystem: handleNewRandomSystem,
  });

  const flightHud = createFlightHud({
    onThrottleChange: (v) => engine?.setThrottle(v),
    onMoveInput: (fwd, right) => engine?.setMoveInput(fwd, right),
    onRollChange: (v) => engine?.setRollInput(v),
    onInteract: () => engine?.interactAction(),
    onEvaJump: () => engine?.jumpEvaAction(),
    onEvaRunToggle: (active) => engine?.setEvaRun(active),
    onEvaAimZoom: (active) => engine?.setEvaAimZoom(active),
    onEvaFireHold: (active) => engine?.setEvaFireHold(active),
    onSASChange: (m) => engine?.setSASMode(m),
    onCameraChange: (c) => engine?.setCameraMode(c),
    onTimeWarpChange: (w) => engine?.setTimeWarp(w),
    onAutopilot: (m) => engine?.engageAutopilot(m),
    onBrake: () => engine?.engageAutopilot('brake'),
    onLowApproach: () => engine?.initiateLowApproach(currentTelemetry.dominantBodyId),
    onToggleHyperSpeed: () => engine?.toggleHyperSpeed(),
    onToggleAntiGravity: () => engine?.toggleAntiGravity(),
    onToggleMute: handleToggleMute,
    onWeaponHold: (kind, active) => engine?.setWeaponHold(kind, active),
    onSelectWeapon: (kind) => engine?.setSelectedWeapon(kind),
    onToggleEvaWeapon: () => engine?.toggleEvaWeapon(),
    onOpenMap: () => updateOverlay('map'),
    onOpenHangar: () => updateOverlay('hangar'),
    onPause: () => updateGameState('paused'),
  });

  const shipHangar = createShipHangar({
    onChange: handleShipConfigChange,
    onClose: () => updateOverlay('none'),
  });

  const systemMap = createSystemMap({
    onSelectTarget: (id) => engine?.setTargetBody(id),
    onTransferToOrbit: (id) => engine?.spawnAtPlanet(id, 0.34),
    onApproachSurface: (id) => engine?.initiateLowApproach(id),
    onJumpToStarSystem: (node, arriveAtCentral) =>
      engine?.jumpToStarSystem(node, arriveAtCentral),
    onGenerateSeed: handleGenerateSeed,
    onClose: () => updateOverlay('none'),
  });

  const pauseModal = createPauseModal({
    onResume: () => updateGameState('playing'),
    onOpenHangar: () => {
      updateGameState('playing');
      updateOverlay('hangar');
    },
    onOpenMap: () => {
      updateGameState('playing');
      updateOverlay('map');
    },
    onNewSystem: () => {
      handleNewRandomSystem();
      updateGameState('playing');
    },
    onReturnTitle: () => updateGameState('title'),
  });

  appEl.appendChild(titleScreen.element);
  appEl.appendChild(flightHud.element);
  appEl.appendChild(shipHangar.element);
  appEl.appendChild(systemMap.element);
  appEl.appendChild(pauseModal.element);

  titleScreen.update(currentSystem);
  shipHangar.update(shipConfig);
  systemMap.setSystem(currentSystem);
  flightHud.updateTelemetry(currentTelemetry);
  flightHud.updateMute(muted);

  const params = new URLSearchParams(window.location.search);
  const shouldAutostart = params.get('autostart') === '1';

  engine = new SpaceFlightEngine(canvasContainer, INITIAL_SEED, shipConfig, {
    onTelemetry: (snap) => {
      currentTelemetry = snap;
      flightHud.updateTelemetry(snap);
      systemMap.setDominantBody(snap.dominantBodyId);
      if (gameState === 'paused' && overlayView === 'none') {
        pauseModal.update(snap, currentSystem.name);
      }
    },
    onNavMarkers: (markers) => {
      const w = canvasContainer.clientWidth || window.innerWidth;
      const h = canvasContainer.clientHeight || window.innerHeight;
      flightHud.updateNavMarkers(markers, w, h);
    },
    onRequestOverlay: (name) => updateOverlay(name),
    onSystemChanged: (sys) => {
      currentSystem = sys;
      titleScreen.update(sys);
      systemMap.setSystem(sys);
    },
  });

  if (params.get('debug') === '1') window.__sj = engine;

  if (shouldAutostart) {
    gameState = 'playing';
    document.body.dataset.state = 'playing';
    engine.setGameState('playing');
  } else {
    document.body.dataset.state = 'title';
  }
  syncVisibility();

  window.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (gameState === 'title' && overlayView === 'none') {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        updateGameState('playing');
      }
      return;
    }

    if (e.code === 'Escape') {
      e.preventDefault();
      if (overlayView !== 'none') {
        updateOverlay('none');
      } else if (gameState === 'playing') {
        updateGameState('paused');
      } else if (gameState === 'paused') {
        updateGameState('playing');
      }
      return;
    }

    if (e.code === 'KeyP' && overlayView === 'none') {
      if (gameState === 'playing') updateGameState('paused');
      else if (gameState === 'paused') updateGameState('playing');
    } else if (e.code === 'KeyH' && gameState === 'playing') {
      updateOverlay(overlayView === 'hangar' ? 'none' : 'hangar');
    } else if (e.code === 'KeyN' && gameState === 'playing') {
      updateOverlay(overlayView === 'map' ? 'none' : 'map');
    } else if (e.code === 'KeyM' && gameState === 'playing') {
      handleToggleMute();
    }
  });

  window.addEventListener('beforeunload', () => {
    engine?.dispose();
    engine = null;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
