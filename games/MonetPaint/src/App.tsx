import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Image as ImageIcon,
  Move3d,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Wind,
  X,
} from 'lucide-react';
import {
  AppMode,
  CameraPresetId,
  MonetSceneController,
  SandboxTool,
  SceneSettings,
  SceneTelemetry,
} from './scene/MonetSceneController';

const REFERENCE_IMAGE_PATH = '/assets/aistudio/images_-_2026-12-15T132324.719_10ca82de.jpeg';

const INITIAL_SETTINGS: SceneSettings = {
  mode: 'sandbox',
  sandboxTool: 'orbit',
  baseWindSpeed: 7.4,
  windDirectionDeg: 14,
  turbulence: 0.48,
  brushIntensity: 0.78,
  sunWarmth: 0.56,
};

const INITIAL_TELEMETRY: SceneTelemetry = {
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

const CAMERA_LABELS: Array<{ id: CameraPresetId; label: string }> = [
  { id: 'monet', label: 'Monet' },
  { id: 'meadow', label: 'Meadow' },
  { id: 'parasol', label: 'Parasol' },
  { id: 'panorama', label: 'Vista' },
];

export default function App() {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<MonetSceneController | null>(null);

  const [settings, setSettings] = useState<SceneSettings>(INITIAL_SETTINGS);
  const [telemetry, setTelemetry] = useState<SceneTelemetry>(INITIAL_TELEMETRY);
  const [activeCamera, setActiveCamera] = useState<CameraPresetId>('monet');
  const [dockExpanded, setDockExpanded] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [referenceBroken, setReferenceBroken] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  // Initialize Three.js scene once in dedicated mount ref
  useEffect(() => {
    const mountEl = canvasMountRef.current;
    if (!mountEl) return;

    const controller = new MonetSceneController(
      mountEl,
      INITIAL_SETTINGS,
      (nextTelemetry) => setTelemetry(nextTelemetry),
      (lost) => setContextLost(lost)
    );
    controllerRef.current = controller;

    return () => {
      controller.dispose();
      controllerRef.current = null;
    };
  }, []);

  // Push setting changes without tearing down WebGL
  useEffect(() => {
    controllerRef.current?.applySettings(settings);
  }, [settings]);

  // Global keyboard shortcut 'H' to toggle controls visibility
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setDockExpanded((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const updateSetting = <K extends keyof SceneSettings>(key: K, value: SceneSettings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectCamera = (preset: CameraPresetId) => {
    if (settings.sandboxTool === 'tour') updateSetting('sandboxTool', 'orbit');
    setActiveCamera(preset);
    controllerRef.current?.setCameraPreset(preset);
  };

  const handleToggleTour = () => {
    const starting = settings.sandboxTool !== 'tour';
    if (starting) handleSelectCamera('panorama');
    updateSetting('sandboxTool', starting ? 'tour' : 'orbit');
  };

  const handleTriggerGust = () => {
    controllerRef.current?.triggerManualGust();
  };

  const handleToggleSound = () => {
    const next = controllerRef.current?.audio.toggle() ?? false;
    setSoundEnabled(next);
  };

  const handleStartPlayMode = () => {
    setActiveCamera('monet');
    setSettings((prev) => ({ ...prev, mode: 'play', sandboxTool: prev.sandboxTool === 'tour' ? 'orbit' : prev.sandboxTool }));
  };

  const handleReturnSandbox = () => {
    setSettings((prev) => ({ ...prev, mode: 'sandbox' }));
  };

  const handleRestartGame = () => {
    controllerRef.current?.startNewGame();
  };

  const stabilityColorClass =
    telemetry.stability > 55
      ? 'bg-[#2b6a43]'
      : telemetry.stability > 28
        ? 'bg-[#b57c24]'
        : 'bg-[#a63b2b]';

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none bg-[#6c9fc6]">
      {/* Dedicated Isolated WebGL Canvas Container */}
      <div
        ref={canvasMountRef}
        className={`h-full w-full ${
          settings.mode === 'sandbox' && settings.sandboxTool === 'wind'
            ? 'cursor-crosshair'
            : settings.mode === 'play'
              ? 'cursor-grab'
              : 'cursor-default'
        }`}
        aria-label="Interactive 3D Impressionist Hillside Scene"
      />

      {/* Graceful WebGL Context Lost Fallback */}
      {contextLost && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#f4efe2]/95 p-6 text-center">
          <div className="max-w-sm border border-[#1c2833]/15 bg-[#faf7ef] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1c2833]">
              Canvas Context Restoring
            </h2>
            <p className="mt-2 text-sm text-[#435464]">
              WebGL rendering paused briefly. Your hillside scene will resume automatically.
            </p>
          </div>
        </div>
      )}

      {/* Minimal Top-Left Title & Clean Unboxed Telemetry Readout */}
      <header className={`pointer-events-none absolute top-5 left-5 z-10 max-w-md ${
        settings.mode === 'sandbox' && !dockExpanded ? 'max-md:hidden' : ''
      }`}>
        <div className="pointer-events-auto inline-block rounded-lg border border-[#1c2833]/14 bg-[#f7f3e8]/90 px-4 py-3 shadow-sm">
          <h1 className="font-display text-2xl leading-tight font-semibold tracking-tight text-[#1a2733]">
            Promenade à Argenteuil
          </h1>

          {/* Unboxed typographic wind readout (zero pill clutter) */}
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#3b4d5d]">
            <span className="font-mono-tabular font-medium text-[#1e4d35]">
              {telemetry.windSpeedMs.toFixed(1)} m/s
            </span>
            <span aria-hidden="true">·</span>
            <span>{telemetry.beaufortLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">
              {Math.round(telemetry.windDirectionDeg)}° {telemetry.compassLabel}
            </span>
          </div>

          {/* Play Mode Minimal Score & Parasol Stability Readout */}
          {settings.mode === 'play' && (
            <div className="mt-2.5 border-t border-[#1c2833]/12 pt-2.5">
              <div className="flex items-center justify-between gap-5 text-xs text-[#2d3e4d]">
                <div className="flex items-center gap-2">
                  <span>
                    Score{' '}
                    <strong className="font-mono-tabular font-semibold text-[#1a2733]">
                      {telemetry.score}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Best{' '}
                    <strong className="font-mono-tabular font-semibold text-[#1a2733]">
                      {telemetry.bestScore}
                    </strong>
                  </span>
                  {telemetry.streak > 1 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#2b6a43]">
                        Streak ×{telemetry.streak}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-2 flex items-center gap-2.5">
                <span className="text-[11px] font-medium text-[#415363] whitespace-nowrap">
                  Parasol Balance
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1c2833]/14">
                  <div
                    className={`h-full transition-all duration-150 ${stabilityColorClass}`}
                    style={{ width: `${Math.round(telemetry.stability)}%` }}
                  />
                </div>
                <span className="font-mono-tabular text-[11px] font-medium text-[#243442] whitespace-nowrap">
                  {telemetry.aeroStatus}
                </span>
              </div>

              {telemetry.squallWarning > 0.25 && !telemetry.gameOver && (
                <p className="mt-1.5 text-[11px] font-medium text-[#8f4c1c]">
                  Hilltop gust building — tilt parasol into the wind
                </p>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Discreet Optional Reference Comparison Card (Top-Right, only when toggled on) */}
      {showReference && (
        <aside className="absolute top-5 right-5 z-20 w-52 overflow-hidden rounded-lg border border-[#1c2833]/18 bg-[#f7f3e8]/95 p-2.5 shadow-md">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-[#243442]">Reference Painting</span>
            <button
              type="button"
              onClick={() => setShowReference(false)}
              className="rounded p-1 text-[#415363] transition-colors hover:bg-[#1c2833]/10 hover:text-[#1a2733] focus-visible:outline-2 focus-visible:outline-[#2b6a43]"
              aria-label="Close reference painting"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          {!referenceBroken ? (
            <img
              src={REFERENCE_IMAGE_PATH}
              alt="Impressionist reference painting of woman with green parasol on a breezy hillside"
              referrerPolicy="no-referrer"
              onError={() => setReferenceBroken(true)}
              className="aspect-[3/4] w-full rounded object-cover"
            />
          ) : (
            <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded bg-[#dce7ee] p-3 text-center text-xs text-[#3b4d5d]">
              <ImageIcon className="mb-1.5 h-5 w-5 opacity-60" />
              <span>Reference preview unavailable</span>
            </div>
          )}
        </aside>
      )}

      {/* Play Mode Round Finished Dialog */}
      {settings.mode === 'play' && telemetry.gameOver && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#182530]/35 p-4">
          <div className="w-full max-w-sm rounded-xl border border-[#1c2833]/18 bg-[#f8f4ea] p-6 text-center shadow-lg">
            <h2 className="font-display text-3xl font-semibold text-[#1a2733]">
              The Gust Swept Past
            </h2>
            <p className="mt-1.5 text-sm text-[#435566]">
              Camille steadied her parasol as the Argenteuil breeze carried the wildflowers onward.
            </p>
            <div className="mt-4 flex items-center justify-center gap-6 border-y border-[#1c2833]/12 py-3 text-sm">
              <div>
                <div className="text-xs text-[#546778]">Final Score</div>
                <div className="font-mono-tabular text-xl font-semibold text-[#1a2733]">
                  {telemetry.score}
                </div>
              </div>
              <div className="h-7 w-px bg-[#1c2833]/12" />
              <div>
                <div className="text-xs text-[#546778]">Best Score</div>
                <div className="font-mono-tabular text-xl font-semibold text-[#2b6a43]">
                  {telemetry.bestScore}
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestartGame}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#2b5d3f] px-4 py-2 text-sm font-medium text-[#f8f4ea] transition-colors hover:bg-[#234d34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b5d3f] whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                Play Again
              </button>
              <button
                type="button"
                onClick={handleReturnSandbox}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1c2833]/20 bg-transparent px-4 py-2 text-sm font-medium text-[#243442] transition-colors hover:bg-[#1c2833]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b5d3f] whitespace-nowrap"
              >
                Sandbox
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unified Collapsible Bottom Control Dock (Zero Center Occlusion) */}
      <div
        className="pointer-events-none fixed bottom-0 left-1/2 z-20 flex w-[min(940px,95vw)] flex-col items-center transition-transform duration-200 ease-out"
        style={{
          transform: dockExpanded
            ? 'translate(-50%, -16px)'
            : 'translate(-50%, calc(100% - 30px))',
        }}
      >
        {/* Collapse / Expand Handle */}
        <button
          type="button"
          onClick={() => setDockExpanded((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-[#1c2833]/16 bg-[#f7f3e8]/95 px-3.5 py-1.5 text-xs font-medium text-[#2c3e4d] shadow-xs transition-colors hover:bg-[#efe9da] hover:text-[#16222c] focus-visible:outline-2 focus-visible:outline-[#2b5d3f] whitespace-nowrap"
          aria-expanded={dockExpanded}
        >
          {dockExpanded ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              Hide Controls
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              Show Controls
            </>
          )}
        </button>

        {/* Main Horizontal Atelier Control Bar */}
        <section
          aria-label="Wind and painting controls"
          inert={!dockExpanded}
          className="pointer-events-auto max-h-[65vh] w-full overflow-y-auto rounded-xl border border-[#1c2833]/16 bg-[#f7f3e8]/95 px-4 py-3 shadow-md"
        >
          {/* Row 1: Mode, Interaction Tool / Play Hints, Camera Presets & Primary Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Mode Switcher */}
            <div className="flex items-center gap-1 rounded-lg bg-[#1c2833]/8 p-1">
              <button
                type="button"
                onClick={handleReturnSandbox}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  settings.mode === 'sandbox'
                    ? 'bg-[#2b5d3f] text-[#f8f4ea] shadow-xs'
                    : 'text-[#314454] hover:text-[#16222c]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Sandbox
              </button>
              <button
                type="button"
                onClick={handleStartPlayMode}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  settings.mode === 'play'
                    ? 'bg-[#2b5d3f] text-[#f8f4ea] shadow-xs'
                    : 'text-[#314454] hover:text-[#16222c]'
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                Play Game
              </button>
            </div>

            {/* Sandbox Tool Switcher OR Play Controls Guide */}
            {settings.mode === 'sandbox' ? (
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 rounded-lg bg-[#1c2833]/8 p-1">
                  <button
                    type="button"
                    onClick={() => updateSetting('sandboxTool', 'orbit')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      settings.sandboxTool === 'orbit'
                        ? 'bg-[#faf7ef] text-[#1a2733] shadow-xs'
                        : 'text-[#445666] hover:text-[#1a2733]'
                    }`}
                  >
                    <Move3d className="h-3.5 w-3.5" />
                    Orbit
                  </button>
                  <button
                    type="button"
                    aria-pressed={settings.sandboxTool === 'tour'}
                    onClick={handleToggleTour}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                      settings.sandboxTool === 'tour' ? 'bg-[#faf7ef] text-[#1a2733] shadow-xs' : 'text-[#445666] hover:text-[#1a2733]'
                    }`}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {settings.sandboxTool === 'tour' ? 'Stop Tour' : '360° Tour'}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSetting('sandboxTool', 'wind')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      settings.sandboxTool === 'wind'
                        ? 'bg-[#faf7ef] text-[#1a2733] shadow-xs'
                        : 'text-[#445666] hover:text-[#1a2733]'
                    }`}
                  >
                    <Wind className="h-3.5 w-3.5" />
                    Wind Brush
                  </button>
                </div>

                {/* Camera Presets */}
                <div className="flex items-center gap-1 rounded-lg bg-[#1c2833]/8 p-1">
                  {CAMERA_LABELS.map((cam) => (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => handleSelectCamera(cam.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        activeCamera === cam.id
                          ? 'bg-[#faf7ef] text-[#1a2733] shadow-xs'
                          : 'text-[#445666] hover:text-[#1a2733]'
                      }`}
                    >
                      {cam.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-[#3b4d5d]">
                Move pointer or <strong className="font-semibold text-[#1a2733]">WASD</strong> to
                angle parasol · Scoop sunlit petals · Feather into heavy gusts
              </p>
            )}

            {/* Utility Actions */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTriggerGust}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#2b5d3f]/30 bg-[#e6efe5] px-3 py-1.5 text-xs font-medium text-[#1e4d35] transition-colors hover:bg-[#d8e7d6] focus-visible:outline-2 focus-visible:outline-[#2b5d3f] whitespace-nowrap shrink-0"
                title="Trigger a hillside gust front (Space)"
              >
                <Wind className="h-3.5 w-3.5" />
                Gust
              </button>

              {settings.mode === 'play' && (
                <button
                  type="button"
                  onClick={handleRestartGame}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1c2833]/16 bg-[#faf7ef] px-2.5 py-1.5 text-xs font-medium text-[#2c3e4d] transition-colors hover:bg-[#ece6d7] whitespace-nowrap shrink-0"
                  title="Restart round"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restart
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleSound}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  soundEnabled
                    ? 'border-[#2b5d3f]/35 bg-[#2b5d3f] text-[#f8f4ea]'
                    : 'border-[#1c2833]/16 bg-[#faf7ef] text-[#2c3e4d] hover:bg-[#ece6d7]'
                }`}
                aria-pressed={soundEnabled}
                title="Toggle procedural hillside wind soundscape"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5" />
                )}
                Sound
              </button>

              <button
                type="button"
                onClick={() => setShowReference((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showReference
                    ? 'border-[#2b5d3f]/35 bg-[#2b5d3f] text-[#f8f4ea]'
                    : 'border-[#1c2833]/16 bg-[#faf7ef] text-[#2c3e4d] hover:bg-[#ece6d7]'
                }`}
                aria-pressed={showReference}
                title="Compare against reference painting"
              >
                <ImageIcon className="h-3.5 w-3.5" />
                Reference
              </button>
            </div>
          </div>

          {/* Row 2: Precision Wind & Painterly Shader Sliders */}
          <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-2.5 border-t border-[#1c2833]/10 pt-2.5 sm:grid-cols-4">
            <label className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#3b4d5d]">
                <span>Wind Speed</span>
                <span className="font-mono-tabular text-[#1a2733]">
                  {settings.baseWindSpeed.toFixed(1)} m/s
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                step={0.2}
                value={settings.baseWindSpeed}
                onChange={(e) => updateSetting('baseWindSpeed', parseFloat(e.target.value))}
                className="atelier-slider w-full"
              />
            </label>

            <label className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#3b4d5d]">
                <span className="inline-flex items-center gap-1">
                  <Compass className="h-3 w-3 opacity-75" />
                  Direction
                </span>
                <span className="font-mono-tabular text-[#1a2733]">
                  {Math.round(settings.windDirectionDeg)}°
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={359}
                step={1}
                value={settings.windDirectionDeg}
                onChange={(e) => updateSetting('windDirectionDeg', parseFloat(e.target.value))}
                className="atelier-slider w-full"
              />
            </label>

            <label className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#3b4d5d]">
                <span>Brushwork</span>
                <span className="font-mono-tabular text-[#1a2733]">
                  {Math.round(settings.brushIntensity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={settings.brushIntensity}
                onChange={(e) => updateSetting('brushIntensity', parseFloat(e.target.value))}
                className="atelier-slider w-full"
              />
            </label>

            <label className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[11px] font-medium text-[#3b4d5d]">
                <span>Sunlight Warmth</span>
                <span className="font-mono-tabular text-[#1a2733]">
                  {Math.round(settings.sunWarmth * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={settings.sunWarmth}
                onChange={(e) => updateSetting('sunWarmth', parseFloat(e.target.value))}
                className="atelier-slider w-full"
              />
            </label>
          </div>
        </section>
      </div>
    </div>
  );
}
