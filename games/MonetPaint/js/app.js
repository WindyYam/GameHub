// Promenade à Argenteuil — UI layer (plain DOM, no framework).
// Wires Promenade gameplay, weather & light controls, and Gallery tools
// to the Three.js MonetSceneController.
import { MonetSceneController } from "./scene/MonetSceneController.js";
import { createTouchControls } from "./ui/touchControls.js";

const INITIAL_SETTINGS = {
  mode: "play",
  sandboxTool: "orbit",
  weatherMode: "random",
  timeOfDay: 9.5,
  timePaused: false,
  baseWindSpeed: 7.4,
  windDirectionDeg: 14,
  turbulence: 0.48,
  brushIntensity: 0.78,
  sunWarmth: 0.56,
};

const INITIAL_TELEMETRY = {
  windSpeedMs: 7.4,
  windDirectionDeg: 14,
  beaufortLabel: "Gentle Breeze",
  compassLabel: "E",
  gustIntensity: 0.3,
  weatherLabel: "Clear Sky",
  timePhaseLabel: "Morning",
  clockLabel: "09:30",
  timeOfDay: 9.5,
  rainIntensity: 0,
  biomeLabel: "Argenteuil Hillside",
  movementState: "Poised",
  speedMs: 0,
  onBridge: false,
  hasStartedExploring: false,
  score: 0,
  bestScore: 0,
  streak: 0,
};

const CAMERA_LABELS = [
  { id: "monet", label: "Monet" },
  { id: "meadow", label: "Meadow" },
  { id: "parasol", label: "Parasol" },
  { id: "panorama", label: "Vista" },
];

const TIME_OPTIONS = [
  { id: "dawn", label: "Dawn", hours: 6.35 },
  { id: "morning", label: "Morning", hours: 9.5 },
  { id: "golden", label: "Golden", hours: 18.55 },
  { id: "night", label: "Night", hours: 23.0 },
];

const WEATHER_OPTIONS = [
  { id: "random", label: "Random" },
  { id: "clear", label: "Clear" },
  { id: "breezy", label: "Clouds" },
  { id: "mist", label: "Mist" },
  { id: "rain", label: "Rain" },
  { id: "storm", label: "Storm" },
];

const ICON_PATHS = {
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  image:
    '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  rotate:
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  "chevron-up": '<path d="m18 15-6-6-6 6"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  sliders:
    '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  move3d:
    '<path d="M5 3v16h16"/><path d="m5 19 6-6"/><path d="m2 6 3-3 3 3"/><path d="m18 16 3 3-3 3"/>',
  wind:
    '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  compass:
    '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
  "volume-on":
    '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
  "volume-off":
    '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
};

const CLS = {
  modeOn: "bg-[#2b5d3f] text-[#f8f4ea] shadow-xs",
  modeOff: "text-[#314454] hover:text-[#16222c]",
  toolOn: "bg-[#faf7ef] text-[#1a2733] shadow-xs",
  toolOff: "text-[#445666] hover:text-[#1a2733]",
  toggleOn: "border-[#2b5d3f]/35 bg-[#2b5d3f] text-[#f8f4ea]",
  toggleOff: "border-[#1c2833]/16 bg-[#faf7ef] text-[#2c3e4d] hover:bg-[#ece6d7]",
};

const $ = (id) => document.getElementById(id);
const classes = (str) => str.split(" ").filter(Boolean);

function paint(el, on, onCls, offCls) {
  const [add, remove] = on ? [onCls, offCls] : [offCls, onCls];
  el.classList.remove(...classes(remove));
  el.classList.add(...classes(add));
}

function makeIcon(name, className) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", className);
  svg.innerHTML = ICON_PATHS[name] ?? "";
  return svg;
}

function hydrateIcons(root = document) {
  root.querySelectorAll("i[data-icon]").forEach((node) => {
    node.replaceWith(makeIcon(node.dataset.icon, node.getAttribute("class") || ""));
  });
}

function setIcon(slot, name, className = "inline-block h-3.5 w-3.5") {
  slot.replaceChildren(makeIcon(name, className));
}

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
const state = {
  settings: { ...INITIAL_SETTINGS },
  telemetry: { ...INITIAL_TELEMETRY },
  activeCamera: "monet",
  hudExpanded: true,
  dockExpanded: false,
  soundEnabled: false,
  showReference: false,
  referenceBroken: false,
  contextLost: false,
};

let controller = null;
let touchControls = null;

// ---------------------------------------------------------------------------
// DOM references
// ---------------------------------------------------------------------------
const el = {
  mount: $("canvas-mount"),
  contextLost: $("context-lost"),
  header: $("header"),
  hudToggle: $("hud-toggle"),
  hudToggleIcon: $("hud-toggle-icon"),
  hudDetails: $("hud-details"),
  biome: $("tel-biome"),
  clock: $("tel-clock"),
  phase: $("tel-phase"),
  weather: $("tel-weather"),
  windVal: $("tel-wind"),
  direction: $("tel-direction"),
  playHud: $("play-hud"),
  moveState: $("tel-state"),
  speedVal: $("tel-speed"),
  score: $("tel-score"),
  streakWrap: $("tel-streak-wrap"),
  streak: $("tel-streak"),
  onboardingHint: $("onboarding-hint"),
  reference: $("reference"),
  referenceImg: $("reference-img"),
  referenceFallback: $("reference-fallback"),
  referenceClose: $("reference-close"),
  dockToggle: $("dock-toggle"),
  dockToggleLabel: $("dock-toggle-label"),
  dock: $("dock"),
  dockPanel: $("dock-panel"),
  modeSandbox: $("btn-mode-sandbox"),
  modePlay: $("btn-mode-play"),
  timePresets: $("time-presets"),
  weatherPresets: $("weather-presets"),
  timeSlider: $("sl-time"),
  timeVal: $("val-time"),
  timePauseBtn: $("btn-time-pause"),
  sandboxTools: $("sandbox-tools"),
  toolOrbit: $("btn-tool-orbit"),
  toolTour: $("btn-tool-tour"),
  tourLabel: $("btn-tour-label"),
  toolWind: $("btn-tool-wind"),
  cameraPresets: $("camera-presets"),
  playHint: $("play-hint"),
  gust: $("btn-gust"),
  hillside: $("btn-hillside"),
  sound: $("btn-sound"),
  soundIcon: $("sound-icon"),
  referenceBtn: $("btn-reference"),
  dockIcon: $("dock-icon"),
  sliders: {
    baseWindSpeed: { input: $("sl-wind"), out: $("val-wind"), fmt: (v) => `${v.toFixed(1)} m/s` },
    windDirectionDeg: { input: $("sl-dir"), out: $("val-dir"), fmt: (v) => `${Math.round(v)}°` },
    brushIntensity: { input: $("sl-brush"), out: $("val-brush"), fmt: (v) => `${Math.round(v * 100)}%` },
    sunWarmth: { input: $("sl-sun"), out: $("val-sun"), fmt: (v) => `${Math.round(v * 100)}%` },
  },
};

const cameraButtons = CAMERA_LABELS.map((cam) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = cam.label;
  btn.className = "rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0";
  btn.addEventListener("click", () => handleSelectCamera(cam.id));
  el.cameraPresets.appendChild(btn);
  return { id: cam.id, btn };
});

const timeButtons = TIME_OPTIONS.map((t) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = t.label;
  btn.className = "rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0";
  btn.addEventListener("click", () => {
    controller?.setTimeOfDay(t.hours);
    render();
  });
  el.timePresets.appendChild(btn);
  return { ...t, btn };
});

const weatherButtons = WEATHER_OPTIONS.map((w) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = w.label;
  btn.className = "rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0";
  btn.addEventListener("click", () => updateSetting("weatherMode", w.id));
  el.weatherPresets.appendChild(btn);
  return { id: w.id, btn };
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
  if (state.settings.sandboxTool === "tour") {
    state.settings = { ...state.settings, sandboxTool: "orbit" };
  }
  state.activeCamera = preset;
  controller?.setCameraPreset(preset);
  controller?.applySettings(state.settings);
  render();
}

function handleToggleTour() {
  const starting = state.settings.sandboxTool !== "tour";
  if (starting) handleSelectCamera("panorama");
  updateSetting("sandboxTool", starting ? "tour" : "orbit");
}

function handleStartPlayMode() {
  state.settings = {
    ...state.settings,
    mode: "play",
    sandboxTool: state.settings.sandboxTool === "tour" ? "orbit" : state.settings.sandboxTool,
  };
  controller?.applySettings(state.settings);
  render();
}

function handleReturnSandbox() {
  state.settings = { ...state.settings, mode: "sandbox" };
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

function handleReturnHillside() {
  controller?.returnToHillside();
}

function setDockExpanded(expanded) {
  state.dockExpanded = expanded;
  render();
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
function renderMode() {
  const { settings } = state;
  const sandbox = settings.mode === "sandbox";

  paint(el.modeSandbox, sandbox, CLS.modeOn, CLS.modeOff);
  paint(el.modePlay, !sandbox, CLS.modeOn, CLS.modeOff);

  el.sandboxTools.classList.toggle("hidden", !sandbox);
  el.sandboxTools.classList.toggle("flex", sandbox);
  el.playHint.classList.toggle("hidden", sandbox);
  el.playHud.classList.toggle("hidden", sandbox);
  el.playHud.classList.toggle("flex", !sandbox);

  const cursor =
    sandbox && settings.sandboxTool === "wind"
      ? "cursor-crosshair"
      : settings.mode === "play"
        ? "cursor-grab"
        : "cursor-default";
  el.mount.classList.remove("cursor-crosshair", "cursor-grab", "cursor-default");
  el.mount.classList.add(cursor);
}

let lastTimeBucket = null;

function renderTimeButtons() {
  const curHour = state.telemetry.timeOfDay ?? 9.5;
  const bucket =
    curHour >= 5.2 && curHour < 7.2
      ? "dawn"
      : curHour >= 7.2 && curHour < 16.8
        ? "morning"
        : curHour >= 16.8 && curHour < 20.2
          ? "golden"
          : "night";
  if (bucket === lastTimeBucket) return;
  lastTimeBucket = bucket;
  for (const item of timeButtons) {
    paint(item.btn, item.id === bucket, CLS.toolOn, CLS.toolOff);
  }
}

function renderTools() {
  const { settings } = state;
  paint(el.toolOrbit, settings.sandboxTool === "orbit", CLS.toolOn, CLS.toolOff);
  paint(el.toolWind, settings.sandboxTool === "wind", CLS.toolOn, CLS.toolOff);
  const touring = settings.sandboxTool === "tour";
  paint(el.toolTour, touring, CLS.toolOn, CLS.toolOff);
  el.toolTour.setAttribute("aria-pressed", String(touring));
  el.tourLabel.textContent = touring ? "Stop Tour" : "360° Tour";

  for (const { id, btn } of cameraButtons) {
    paint(btn, state.activeCamera === id, CLS.toolOn, CLS.toolOff);
  }
  for (const { id, btn } of weatherButtons) {
    paint(btn, settings.weatherMode === id, CLS.toolOn, CLS.toolOff);
  }
  lastTimeBucket = null;
  renderTimeButtons();
  el.timePauseBtn.textContent = settings.timePaused ? "Resume" : "Pause";
}

function renderSliders() {
  for (const [key, ref] of Object.entries(el.sliders)) {
    const value = state.settings[key];
    if (document.activeElement !== ref.input) ref.input.value = value;
    ref.out.textContent = ref.fmt(value);
  }
}

function renderHud() {
  const expanded = state.hudExpanded;
  el.hudDetails.classList.toggle("hidden", !expanded);
  el.hudDetails.classList.toggle("flex", expanded);
  el.hudToggle.setAttribute("aria-expanded", String(expanded));
  el.hudToggle.setAttribute(
    "aria-label",
    expanded ? "Collapse atmosphere readout" : "Expand atmosphere readout"
  );
  setIcon(el.hudToggleIcon, expanded ? "chevron-up" : "chevron-down", "inline-block h-3 w-3");
}

function renderDock() {
  const expanded = state.dockExpanded;
  el.dock.style.transform = expanded
    ? "translate(-50%, -16px)"
    : "translate(-50%, calc(100% - 26px))";
  el.dockToggle.setAttribute("aria-expanded", String(expanded));
  el.dockToggleLabel.textContent = expanded ? "Hide Controls" : "Show Controls";
  setIcon(el.dockIcon, expanded ? "chevron-down" : "chevron-up");
  el.dockPanel.inert = !expanded;
}

function renderUtilities() {
  paint(el.sound, state.soundEnabled, CLS.toggleOn, CLS.toggleOff);
  el.sound.setAttribute("aria-pressed", String(state.soundEnabled));
  setIcon(el.soundIcon, state.soundEnabled ? "volume-on" : "volume-off");

  paint(el.referenceBtn, state.showReference, CLS.toggleOn, CLS.toggleOff);
  el.referenceBtn.setAttribute("aria-pressed", String(state.showReference));
}

function renderReference() {
  el.reference.classList.toggle("hidden", !state.showReference);
}

function renderTelemetry() {
  const t = state.telemetry;
  el.biome.textContent = t.onBridge
    ? t.bridgeStyle === "japanese"
      ? "Giverny Japanese Bridge"
      : t.bridgeStyle === "stone"
        ? "Normandy Stone Bridge"
        : "Giverny River Bridge"
    : t.biomeLabel;
  el.clock.textContent = t.clockLabel || "09:30";
  el.phase.textContent = t.timePhaseLabel || "Morning";
  el.weather.textContent = t.weatherLabel;
  el.windVal.textContent = `${t.windSpeedMs.toFixed(1)} m/s`;
  el.direction.textContent = `${Math.round(t.windDirectionDeg)}° ${t.compassLabel}`;

  if (document.activeElement !== el.timeSlider && t.timeOfDay !== undefined) {
    el.timeSlider.value = t.timeOfDay.toFixed(2);
  }
  el.timeVal.textContent = t.clockLabel || "09:30";
  renderTimeButtons();

  el.moveState.textContent = t.movementState;
  el.speedVal.textContent = `${t.speedMs.toFixed(1)} m/s`;
  el.score.textContent = t.score;
  el.streakWrap.classList.toggle("hidden", !(t.streak > 1));
  el.streakWrap.classList.toggle("flex", t.streak > 1);
  el.streak.textContent = `Streak ×${t.streak}`;

  // Hide onboarding prompt once player has begun exploring or switched to Gallery
  const hideHint = t.hasStartedExploring || state.settings.mode !== "play" || state.dockExpanded;
  el.onboardingHint.style.opacity = hideHint ? "0" : "1";

  el.contextLost.classList.toggle("hidden", !state.contextLost);
  el.contextLost.classList.toggle("flex", state.contextLost);
}

function render() {
  renderMode();
  renderTools();
  renderSliders();
  renderHud();
  renderDock();
  renderUtilities();
  renderReference();
  renderTelemetry();
  touchControls?.update();
}

// ---------------------------------------------------------------------------
// Wiring
// ---------------------------------------------------------------------------
function wireControls() {
  el.modeSandbox.addEventListener("click", handleReturnSandbox);
  el.modePlay.addEventListener("click", handleStartPlayMode);
  el.toolOrbit.addEventListener("click", () => updateSetting("sandboxTool", "orbit"));
  el.toolTour.addEventListener("click", handleToggleTour);
  el.toolWind.addEventListener("click", () => updateSetting("sandboxTool", "wind"));
  el.gust.addEventListener("click", handleTriggerGust);
  el.hillside.addEventListener("click", handleReturnHillside);
  el.sound.addEventListener("click", handleToggleSound);
  el.referenceBtn.addEventListener("click", () => {
    state.showReference = !state.showReference;
    render();
  });
  el.referenceClose.addEventListener("click", () => {
    state.showReference = false;
    render();
  });
  el.dockToggle.addEventListener("click", () => setDockExpanded(!state.dockExpanded));
  el.hudToggle.addEventListener("click", () => {
    state.hudExpanded = !state.hudExpanded;
    renderHud();
  });

  for (const [key, ref] of Object.entries(el.sliders)) {
    ref.input.addEventListener("input", () => updateSetting(key, parseFloat(ref.input.value)));
  }

  el.timeSlider.addEventListener("input", () => {
    controller?.setTimeOfDay(parseFloat(el.timeSlider.value));
  });
  el.timePauseBtn.addEventListener("click", () => {
    updateSetting("timePaused", !state.settings.timePaused);
  });

  // 'H' toggles dock; '1'-'6' quickly switches Impressionist weather moods
  window.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.key === "h" || e.key === "H") setDockExpanded(!state.dockExpanded);
    const idx = parseInt(e.key, 10);
    if (idx >= 1 && idx <= WEATHER_OPTIONS.length) {
      updateSetting("weatherMode", WEATHER_OPTIONS[idx - 1].id);
    }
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
  // Expose controller for clean debugging / verification
  window.__monetController = controller;

  // Phones / tablets: virtual joystick + Jump / Run / Gust buttons, compact HUD
  touchControls = createTouchControls({
    getController: () => controller,
    getMode: () => state.settings.mode,
    isDockOpen: () => state.dockExpanded,
  }, { force: new URLSearchParams(location.search).has("touch") });
  if (touchControls) {
    state.hudExpanded = false;
    el.onboardingHint.innerHTML =
      '<strong class="font-semibold text-[#1a2733]">Stick</strong> Walk (rim = run) · ' +
      '<strong class="font-semibold text-[#1a2733]">Hold Jump</strong> Glide · ' +
      '<strong class="font-semibold text-[#1a2733]">Drag</strong> Look · ' +
      '<strong class="font-semibold text-[#1a2733]">Pinch</strong> Zoom';
    el.playHint.innerHTML =
      '<strong class="font-semibold text-[#1a2733]">Stick</strong> Walk (push to the rim to run) · ' +
      '<strong class="font-semibold text-[#1a2733]">Hold Jump</strong> Parasol Glide · ' +
      '<strong class="font-semibold text-[#1a2733]">Drag</strong> Orbit · ' +
      '<strong class="font-semibold text-[#1a2733]">Pinch</strong> Zoom';
    el.dockToggleLabel.dataset.touch = "1";
  }
} catch (err) {
  console.error("Promenade: scene failed to start", err);
  el.mount.replaceChildren();
  const msg = document.createElement("p");
  msg.className = "m-auto max-w-sm p-6 text-center text-sm text-[#1c2833]";
  msg.textContent =
    "This painting needs WebGL 2, which this browser or device does not support. Try a newer browser.";
  el.mount.appendChild(msg);
}
render();
