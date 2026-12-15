// Promenade à Argenteuil — UI layer (plain DOM, no framework).
// The static markup lives in index.html; this file wires controls to the
// Three.js scene controller and keeps the readouts in sync with its telemetry.
import { MonetSceneController } from './scene/MonetSceneController.js';

const INITIAL_SETTINGS = {
  mode: 'sandbox',
  sandboxTool: 'orbit',
  baseWindSpeed: 7.4,
  windDirectionDeg: 14,
  turbulence: 0.48,
  brushIntensity: 0.78,
  sunWarmth: 0.56,
};

const INITIAL_TELEMETRY = {
  windSpeedMs: 7.4,
  windDirectionDeg: 14,
  beaufortLabel: 'Gentle Breeze',
  compassLabel: 'E',
  gustIntensity: 0.3,
  squallWarning: 0,
  score: 0,
  bestScore: 0,
  streak: 0,
  stability: 100,
  aeroStatus: 'Balanced',
  gameOver: false,
};

const CAMERA_LABELS = [
  { id: 'monet', label: 'Monet' },
  { id: 'meadow', label: 'Meadow' },
  { id: 'parasol', label: 'Parasol' },
  { id: 'panorama', label: 'Vista' },
];

// Small inline icons (Lucide-style strokes) so no icon package is needed.
const ICON_PATHS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  rotate:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  sliders:
    '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  move3d: '<path d="M5 3v16h16"/><path d="m5 19 6-6"/><path d="m2 6 3-3 3 3"/><path d="m18 16 3 3-3 3"/>',
  wind:
    '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  compass:
    '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  'volume-on':
    '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  'volume-off':
    '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
};

const CLS = {
  modeOn: 'bg-[#2b5d3f] text-[#f8f4ea] shadow-xs',
  modeOff: 'text-[#314454] hover:text-[#16222c]',
  toolOn: 'bg-[#faf7ef] text-[#1a2733] shadow-xs',
  toolOff: 'text-[#445666] hover:text-[#1a2733]',
  toggleOn: 'border-[#2b5d3f]/35 bg-[#2b5d3f] text-[#f8f4ea]',
  toggleOff: 'border-[#1c2833]/16 bg-[#faf7ef] text-[#2c3e4d] hover:bg-[#ece6d7]',
  stabGood: 'bg-[#2b6a43]',
  stabWarn: 'bg-[#b57c24]',
  stabBad: 'bg-[#a63b2b]',
};

const $ = (id) => document.getElementById(id);
const classes = (str) => str.split(' ').filter(Boolean);

/** Swap between an "on" and "off" class set on an element. */
function paint(el, on, onCls, offCls) {
  const [add, remove] = on ? [onCls, offCls] : [offCls, onCls];
  el.classList.remove(...classes(remove));
  el.classList.add(...classes(add));
}

function makeIcon(name, className) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', className);
  svg.innerHTML = ICON_PATHS[name] ?? '';
  return svg;
}

/** Replace static <i data-icon="..."> placeholders in the markup with SVG icons. */
function hydrateIcons(root = document) {
  root.querySelectorAll('i[data-icon]').forEach((node) => {
    node.replaceWith(makeIcon(node.dataset.icon, node.getAttribute('class') || ''));
  });
}

/** Put an icon into a slot element (used for icons that change with state). */
function setIcon(slot, name, className = 'inline-block h-3.5 w-3.5') {
  slot.replaceChildren(makeIcon(name, className));
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const state = {
  settings: { ...INITIAL_SETTINGS },
  telemetry: { ...INITIAL_TELEMETRY },
  activeCamera: 'monet',
  dockExpanded: false,
  soundEnabled: false,
  showReference: false,
  referenceBroken: false,
  contextLost: false,
};

let controller = null;

// ---------------------------------------------------------------------------
// Element references
// ---------------------------------------------------------------------------
const el = {
  mount: $('canvas-mount'),
  contextLost: $('context-lost'),
  header: $('header'),
  windVal: $('tel-wind'),
  beaufort: $('tel-beaufort'),
  direction: $('tel-direction'),
  playHud: $('play-hud'),
  score: $('tel-score'),
  best: $('tel-best'),
  streakWrap: $('tel-streak-wrap'),
  streak: $('tel-streak'),
  stability: $('tel-stability'),
  aero: $('tel-aero'),
  squall: $('tel-squall'),
  reference: $('reference'),
  referenceImg: $('reference-img'),
  referenceFallback: $('reference-fallback'),
  referenceClose: $('reference-close'),
  gameOver: $('game-over'),
  overScore: $('over-score'),
  overBest: $('over-best'),
  playAgain: $('btn-play-again'),
  overSandbox: $('btn-over-sandbox'),
  dockToggle: $('dock-toggle'),
  dockToggleLabel: $('dock-toggle-label'),
  dock: $('dock'),
  dockPanel: $('dock-panel'),
  modeSandbox: $('btn-mode-sandbox'),
  modePlay: $('btn-mode-play'),
  sandboxTools: $('sandbox-tools'),
  toolOrbit: $('btn-tool-orbit'),
  toolTour: $('btn-tool-tour'),
  tourLabel: $('btn-tour-label'),
  toolWind: $('btn-tool-wind'),
  cameraPresets: $('camera-presets'),
  playHint: $('play-hint'),
  gust: $('btn-gust'),
  restart: $('btn-restart'),
  sound: $('btn-sound'),
  soundIcon: $('sound-icon'),
  referenceBtn: $('btn-reference'),
  dockIcon: $('dock-icon'),
  sliders: {
    baseWindSpeed: { input: $('sl-wind'), out: $('val-wind'), fmt: (v) => `${v.toFixed(1)} m/s` },
    windDirectionDeg: { input: $('sl-dir'), out: $('val-dir'), fmt: (v) => `${Math.round(v)}°` },
    brushIntensity: { input: $('sl-brush'), out: $('val-brush'), fmt: (v) => `${Math.round(v * 100)}%` },
    sunWarmth: { input: $('sl-sun'), out: $('val-sun'), fmt: (v) => `${Math.round(v * 100)}%` },
  },
};

// Camera preset buttons are generated from CAMERA_LABELS.
const cameraButtons = CAMERA_LABELS.map((cam) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = cam.label;
  btn.className =
    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0';
  btn.addEventListener('click', () => handleSelectCamera(cam.id));
  el.cameraPresets.appendChild(btn);
  return { id: cam.id, btn };
});

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------
function updateSetting(key, value) {
  state.settings = { ...state.settings, [key]: value };
  controller?.applySettings(state.settings);
  render();
}

function handleSelectCamera(preset) {
  if (state.settings.sandboxTool === 'tour') {
    state.settings = { ...state.settings, sandboxTool: 'orbit' };
  }
  state.activeCamera = preset;
  controller?.setCameraPreset(preset);
  controller?.applySettings(state.settings);
  render();
}

function handleToggleTour() {
  const starting = state.settings.sandboxTool !== 'tour';
  if (starting) handleSelectCamera('panorama');
  updateSetting('sandboxTool', starting ? 'tour' : 'orbit');
}

function handleStartPlayMode() {
  state.activeCamera = 'monet';
  state.settings = {
    ...state.settings,
    mode: 'play',
    sandboxTool: state.settings.sandboxTool === 'tour' ? 'orbit' : state.settings.sandboxTool,
  };
  controller?.applySettings(state.settings);
  render();
}

function handleReturnSandbox() {
  state.settings = { ...state.settings, mode: 'sandbox' };
  controller?.applySettings(state.settings);
  render();
}

function handleToggleSound() {
  state.soundEnabled = controller?.audio.toggle() ?? false;
  render();
}

function handleTriggerGust() {
  controller?.triggerManualGust();
}

function handleRestartGame() {
  controller?.startNewGame();
}

function setDockExpanded(expanded) {
  state.dockExpanded = expanded;
  render();
}

// ---------------------------------------------------------------------------
// Rendering (keeps DOM in sync with state; sliders keep focus while dragging)
// ---------------------------------------------------------------------------
function renderMode() {
  const { settings } = state;
  const sandbox = settings.mode === 'sandbox';

  paint(el.modeSandbox, sandbox, CLS.modeOn, CLS.modeOff);
  paint(el.modePlay, !sandbox, CLS.modeOn, CLS.modeOff);

  el.sandboxTools.classList.toggle('hidden', !sandbox);
  el.sandboxTools.classList.toggle('flex', sandbox);
  el.playHint.classList.toggle('hidden', sandbox);
  el.restart.classList.toggle('hidden', sandbox);
  el.restart.classList.toggle('inline-flex', !sandbox);
  el.playHud.classList.toggle('hidden', sandbox);

  el.header.classList.toggle('max-md:hidden', sandbox && !state.dockExpanded);

  const cursor =
    sandbox && settings.sandboxTool === 'wind'
      ? 'cursor-crosshair'
      : settings.mode === 'play'
        ? 'cursor-grab'
        : 'cursor-default';
  el.mount.classList.remove('cursor-crosshair', 'cursor-grab', 'cursor-default');
  el.mount.classList.add(cursor);
}

function renderTools() {
  const { settings } = state;
  paint(el.toolOrbit, settings.sandboxTool === 'orbit', CLS.toolOn, CLS.toolOff);
  paint(el.toolWind, settings.sandboxTool === 'wind', CLS.toolOn, CLS.toolOff);
  const touring = settings.sandboxTool === 'tour';
  paint(el.toolTour, touring, CLS.toolOn, CLS.toolOff);
  el.toolTour.setAttribute('aria-pressed', String(touring));
  el.tourLabel.textContent = touring ? 'Stop Tour' : '360° Tour';

  for (const { id, btn } of cameraButtons) {
    paint(btn, state.activeCamera === id, CLS.toolOn, CLS.toolOff);
  }
}

function renderSliders() {
  for (const [key, ref] of Object.entries(el.sliders)) {
    const value = state.settings[key];
    if (document.activeElement !== ref.input) ref.input.value = value;
    ref.out.textContent = ref.fmt(value);
  }
}

function renderDock() {
  const expanded = state.dockExpanded;
  el.dock.style.transform = expanded
    ? 'translate(-50%, -16px)'
    : 'translate(-50%, calc(100% - 30px))';
  el.dockToggle.setAttribute('aria-expanded', String(expanded));
  el.dockToggleLabel.textContent = expanded ? 'Hide Controls' : 'Show Controls';
  setIcon(el.dockIcon, expanded ? 'chevron-down' : 'chevron-up');
  el.dockPanel.inert = !expanded;
}

function renderUtilities() {
  paint(el.sound, state.soundEnabled, CLS.toggleOn, CLS.toggleOff);
  el.sound.setAttribute('aria-pressed', String(state.soundEnabled));
  setIcon(el.soundIcon, state.soundEnabled ? 'volume-on' : 'volume-off');

  paint(el.referenceBtn, state.showReference, CLS.toggleOn, CLS.toggleOff);
  el.referenceBtn.setAttribute('aria-pressed', String(state.showReference));
}

function renderReference() {
  el.reference.classList.toggle('hidden', !state.showReference);
  el.referenceImg.classList.toggle('hidden', state.referenceBroken);
  el.referenceFallback.classList.toggle('hidden', !state.referenceBroken);
  el.referenceFallback.classList.toggle('flex', state.referenceBroken);
}

function renderTelemetry() {
  const t = state.telemetry;
  const play = state.settings.mode === 'play';

  el.windVal.textContent = `${t.windSpeedMs.toFixed(1)} m/s`;
  el.beaufort.textContent = t.beaufortLabel;
  el.direction.textContent = `${Math.round(t.windDirectionDeg)}° ${t.compassLabel}`;

  el.score.textContent = t.score;
  el.best.textContent = t.bestScore;
  el.streakWrap.classList.toggle('hidden', !(t.streak > 1));
  el.streakWrap.classList.toggle('flex', t.streak > 1);
  el.streak.textContent = `Streak ×${t.streak}`;

  const stab = Math.round(t.stability);
  const colour = t.stability > 55 ? CLS.stabGood : t.stability > 28 ? CLS.stabWarn : CLS.stabBad;
  el.stability.classList.remove('bg-[#2b6a43]', 'bg-[#b57c24]', 'bg-[#a63b2b]');
  el.stability.classList.add(...classes(colour));
  el.stability.style.width = `${stab}%`;
  el.aero.textContent = t.aeroStatus;

  el.squall.classList.toggle('hidden', !(play && t.squallWarning > 0.25 && !t.gameOver));

  el.gameOver.classList.toggle('hidden', !(play && t.gameOver));
  el.gameOver.classList.toggle('flex', play && t.gameOver);
  el.overScore.textContent = t.score;
  el.overBest.textContent = t.bestScore;

  el.contextLost.classList.toggle('hidden', !state.contextLost);
  el.contextLost.classList.toggle('flex', state.contextLost);
}

function render() {
  renderMode();
  renderTools();
  renderSliders();
  renderDock();
  renderUtilities();
  renderReference();
  renderTelemetry();
}

// ---------------------------------------------------------------------------
// Wiring
// ---------------------------------------------------------------------------
function wireControls() {
  el.modeSandbox.addEventListener('click', handleReturnSandbox);
  el.modePlay.addEventListener('click', handleStartPlayMode);
  el.toolOrbit.addEventListener('click', () => updateSetting('sandboxTool', 'orbit'));
  el.toolTour.addEventListener('click', handleToggleTour);
  el.toolWind.addEventListener('click', () => updateSetting('sandboxTool', 'wind'));
  el.gust.addEventListener('click', handleTriggerGust);
  el.restart.addEventListener('click', handleRestartGame);
  el.playAgain.addEventListener('click', handleRestartGame);
  el.overSandbox.addEventListener('click', handleReturnSandbox);
  el.sound.addEventListener('click', handleToggleSound);
  el.referenceBtn.addEventListener('click', () => {
    state.showReference = !state.showReference;
    render();
  });
  el.referenceClose.addEventListener('click', () => {
    state.showReference = false;
    render();
  });
  el.referenceImg.addEventListener('error', () => {
    state.referenceBroken = true;
    render();
  });
  el.dockToggle.addEventListener('click', () => setDockExpanded(!state.dockExpanded));

  for (const [key, ref] of Object.entries(el.sliders)) {
    ref.input.addEventListener('input', () => updateSetting(key, parseFloat(ref.input.value)));
  }

  // 'H' toggles the control dock unless the user is typing in a field.
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === 'h' || e.key === 'H') setDockExpanded(!state.dockExpanded);
  });
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
hydrateIcons();
wireControls();

try {
  controller = new MonetSceneController(
    el.mount,
    INITIAL_SETTINGS,
    (nextTelemetry) => {
      state.telemetry = nextTelemetry;
      renderTelemetry();
    },
    (lost) => {
      state.contextLost = lost;
      renderTelemetry();
    }
  );
} catch (err) {
  // Three.js r187 requires WebGL 2; older devices/browsers fail here.
  console.error('Promenade: scene failed to start', err);
  el.mount.replaceChildren();
  const msg = document.createElement('p');
  msg.className = 'm-auto max-w-sm p-6 text-center text-sm text-[#1c2833]';
  msg.textContent =
    'This painting needs WebGL 2, which this browser or device does not support. Try a newer browser.';
  el.mount.appendChild(msg);
}

render();
