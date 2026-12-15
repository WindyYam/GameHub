import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { WindEngine, ParasolAeroResult } from '../engine/windEngine';
import { ProceduralAudioEngine } from '../engine/audioEngine';
import { createPainterlyTextures } from './painterlyTextures';
import {
  createImpressionistSkyMaterial,
  createSharedPainterlyUniforms,
  ImpressionistCanvasShader,
} from './painterlyShaders';
import { buildHillsideMeadow, groundHeightAt } from './hillsideTerrain';
import { buildCamilleMonet, buildJeanMonet } from './monetFigures';
import { createWindVisualsSystem } from './windParticles';

export type AppMode = 'sandbox' | 'play';
export type SandboxTool = 'orbit' | 'tour' | 'wind';
export type CameraPresetId = 'monet' | 'meadow' | 'parasol' | 'panorama';

export interface SceneTelemetry {
  windSpeedMs: number;
  windDirectionDeg: number;
  beaufortLabel: string;
  compassLabel: string;
  gustIntensity: number;
  squallWarning: number;
  // Play mode telemetry
  score: number;
  bestScore: number;
  streak: number;
  stability: number; // 0..100
  aeroStatus: 'Shielded' | 'Balanced' | 'Gust Load';
  gameOver: boolean;
}

export interface SceneSettings {
  mode: AppMode;
  sandboxTool: SandboxTool;
  baseWindSpeed: number;
  windDirectionDeg: number;
  turbulence: number;
  brushIntensity: number;
  sunWarmth: number;
}

interface CameraPreset {
  position: THREE.Vector3;
  target: THREE.Vector3;
  fov: number;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  // Faithfully reproduces Monet's iconic monumental low-angle uphill framing from the meadow
  monet: {
    position: new THREE.Vector3(-0.258, 1.635, 6.06),
    target: new THREE.Vector3(0.16, 1.82, 0),
    fov: 40,
  },
  meadow: {
    position: new THREE.Vector3(-2.24, 1.72, 4.78),
    target: new THREE.Vector3(0.32, 1.88, 0.05),
    fov: 46,
  },
  parasol: {
    position: new THREE.Vector3(-0.51, 2.8, 2.85),
    target: new THREE.Vector3(0.31, 2.88, 0.14),
    fov: 40,
  },
  panorama: {
    position: new THREE.Vector3(2.45, 3.68, 7.85),
    target: new THREE.Vector3(0.12, 1.68, -0.12),
    fov: 44,
  },
};

const BEST_SCORE_KEY = 'promenade_argenteuil_best_score';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class MonetSceneController {
  private readonly container: HTMLElement;
  private readonly isSoftwareGl: boolean;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly controls: OrbitControls;
  private readonly composer: EffectComposer | null;
  private readonly canvasPass: ShaderPass | null;

  public readonly wind: WindEngine;
  public readonly audio: ProceduralAudioEngine;

  private readonly sharedUniforms = createSharedPainterlyUniforms();
  private readonly skyMaterial: THREE.ShaderMaterial;
  private readonly sunLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly fog: THREE.FogExp2;
  private readonly textures: ReturnType<typeof createPainterlyTextures>;
  private readonly hillside: ReturnType<typeof buildHillsideMeadow>;
  private readonly camille: ReturnType<typeof buildCamilleMonet>;
  private readonly jean: ReturnType<typeof buildJeanMonet>;
  private readonly windVisuals: ReturnType<typeof createWindVisualsSystem>;
  private readonly envTexture: THREE.Texture;

  private settings: SceneSettings;
  private readonly onTelemetry: (t: SceneTelemetry) => void;
  private readonly onContextLostChange?: (lost: boolean) => void;

  // Camera transition state
  private cameraAnimating = false;
  private readonly camTargetLook = new THREE.Vector3();
  private readonly camOrbit = new THREE.Spherical();
  private readonly camDestination = new THREE.Spherical();
  private camTargetFov = 42;

  // Interactive controls state (parasol & wind painting)
  private desiredParasolPitch = 0;
  private desiredParasolRoll = 0;
  private pointerNormX = 0;
  private pointerNormY = 0;
  private pointerDraggingWind = false;
  private lastWindWorldPos = new THREE.Vector3();
  private readonly keysPressed = new Set<string>();

  // Play mode state
  private score = 0;
  private bestScore = 0;
  private streak = 0;
  private stability = 100;
  private playElapsed = 0;
  private gameOver = false;
  private aeroStatus: 'Shielded' | 'Balanced' | 'Gust Load' = 'Balanced';

  // Loop & lifecycle
  private readonly clock = new THREE.Clock();
  private frameId = 0;
  private disposed = false;
  private telemetryAccum = 0;

  // Pre-allocated scratch helpers (zero GC in loop)
  private readonly _raycaster = new THREE.Raycaster();
  private readonly _pointerNdc = new THREE.Vector2();
  private readonly _dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.2);
  private readonly _hitPoint = new THREE.Vector3();
  private readonly _parasolCenter = new THREE.Vector3();
  private readonly _parasolAxis = new THREE.Vector3();
  private readonly _aeroResult: ParasolAeroResult = {
    load: 0,
    feathering: 1,
    scoopFactor: 0.5,
    torquePitch: 0,
    torqueRoll: 0,
    flutter: 0,
  };
  private readonly _windDir2 = new THREE.Vector2();

  constructor(
    container: HTMLElement,
    initialSettings: SceneSettings,
    onTelemetry: (t: SceneTelemetry) => void,
    onContextLostChange?: (lost: boolean) => void
  ) {
    this.container = container;
    this.settings = { ...initialSettings };
    this.onTelemetry = onTelemetry;
    this.onContextLostChange = onContextLostChange;
    this.isSoftwareGl = detectSoftwareWebGL();

    try {
      const saved = window.localStorage.getItem(BEST_SCORE_KEY);
      if (saved) this.bestScore = Math.max(0, parseInt(saved, 10) || 0);
    } catch {
      // ignore storage restrictions
    }

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    // 1. Renderer setup with software-WebGL guard
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.isSoftwareGl ? THREE.BasicShadowMap : THREE.PCFShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    // 2. Scene, Environment Map, Fog
    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2(0xc8dfe4, 0.021);
    this.scene.fog = this.fog;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTexture;
    this.scene.environmentIntensity = 0.32;
    pmrem.dispose();

    // 3. Camera & OrbitControls
    const initPreset = CAMERA_PRESETS.monet;
    this.camera = new THREE.PerspectiveCamera(initPreset.fov, width / height, 0.1, 180);
    this.fitPortraitFrame();
    this.camera.position.copy(initPreset.position);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(initPreset.target);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.065;
    this.controls.maxPolarAngle = Math.PI * 0.51;
    this.controls.minPolarAngle = 0.25;
    this.controls.minDistance = 2.1;
    this.controls.maxDistance = 14.5;
    this.controls.autoRotateSpeed = 1.5;
    this.controls.enablePan = false;
    this.controls.update();

    this.controls.addEventListener('start', this.handleControlsStart);

    // 4. Three-point sunlit Impressionist lighting rig
    this.hemiLight = new THREE.HemisphereLight(0xb7d8ff, 0xbdb08c, 1.35);
    this.scene.add(this.hemiLight);

    // Key sun behind-right casting Camille's signature forward-left hillside shadow
    this.sunLight = new THREE.DirectionalLight(0xfff1cf, 2.4);
    this.sunLight.position.copy(this.sharedUniforms.uSunDirection.value).multiplyScalar(16);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.setScalar(this.isSoftwareGl ? 512 : 1536);
    this.sunLight.shadow.radius = 3;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 32;
    this.sunLight.shadow.camera.left = -7.5;
    this.sunLight.shadow.camera.right = 7.5;
    this.sunLight.shadow.camera.top = 7.5;
    this.sunLight.shadow.camera.bottom = -7.5;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.02;
    this.scene.add(this.sunLight);

    // Gentle sunlit bounce fill from foreground-left meadow
    const meadowBounce = new THREE.DirectionalLight(0xffefdd, 0.82);
    meadowBounce.position.set(-4.8, 2.6, 7.2);
    this.scene.add(meadowBounce);

    // 5. Engines & Procedural Painterly World
    this.wind = new WindEngine({
      baseSpeed: initialSettings.baseWindSpeed,
      directionDeg: initialSettings.windDirectionDeg,
      turbulence: initialSettings.turbulence,
    });
    this.audio = new ProceduralAudioEngine();

    this.textures = createPainterlyTextures(this.renderer.capabilities.getMaxAnisotropy());

    // Oil-painted sweeping Impressionist sky dome
    const skyGeo = new THREE.SphereGeometry(145, 64, 32);
    this.skyMaterial = createImpressionistSkyMaterial(this.sharedUniforms, this.textures.skyOilPainting);
    const skyDome = new THREE.Mesh(skyGeo, this.skyMaterial);
    skyDome.name = 'ImpressionistSkyDome';
    this.scene.add(skyDome);

    // Rolling terrain and wind-driven meadow
    this.hillside = buildHillsideMeadow(this.textures, this.sharedUniforms, this.isSoftwareGl);
    this.scene.add(this.hillside.group);

    // Camille Monet + articulated parasol + silk veils
    this.camille = buildCamilleMonet(this.textures, this.sharedUniforms);
    this.scene.add(this.camille.root);

    // Young Jean Monet in straw hat & blue smock
    this.jean = buildJeanMonet(this.textures, this.sharedUniforms);
    this.scene.add(this.jean.root);

    // Floating pollen, wind streamlines, and Play-mode collectibles
    this.windVisuals = createWindVisualsSystem();
    this.scene.add(this.windVisuals.group);

    // 6. Optional Post-Processing Canvas Brush Pass (Hardware GPU only)
    if (!this.isSoftwareGl) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.canvasPass = new ShaderPass(ImpressionistCanvasShader);
      this.canvasPass.uniforms.uResolution.value.set(
        width * this.renderer.getPixelRatio(),
        height * this.renderer.getPixelRatio()
      );
      this.canvasPass.uniforms.uBrushIntensity.value = initialSettings.brushIntensity;
      this.canvasPass.uniforms.uSunWarmth.value = initialSettings.sunWarmth;
      this.composer.addPass(this.canvasPass);
      this.renderer.compile(this.scene, this.camera);
    } else {
      this.composer = null;
      this.canvasPass = null;
    }

    this.applySettings(initialSettings);

    // 7. Listeners
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);

    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.handlePointerDown);
    dom.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    dom.addEventListener('webglcontextlost', this.handleContextLost, false);
    dom.addEventListener('webglcontextrestored', this.handleContextRestored, false);

    // Start animation loop
    this.clock.start();
    this.tick();
  }

  public applySettings(next: Partial<SceneSettings>): void {
    const prevMode = this.settings.mode;
    this.settings = { ...this.settings, ...next };

    this.wind.setConfig({
      baseSpeed: this.settings.baseWindSpeed,
      directionDeg: this.settings.windDirectionDeg,
      turbulence: this.settings.turbulence,
    });

    this.sharedUniforms.uBrushIntensity.value = this.settings.brushIntensity;
    this.sharedUniforms.uSunWarmth.value = this.settings.sunWarmth;

    if (this.canvasPass) {
      this.canvasPass.uniforms.uBrushIntensity.value = this.settings.brushIntensity;
      this.canvasPass.uniforms.uSunWarmth.value = this.settings.sunWarmth;
    }

    // Update sunlight warmth & fog tint smoothly
    const warmth = this.settings.sunWarmth;
    this.sunLight.color.setRGB(
      THREE.MathUtils.lerp(0.95, 1.0, warmth),
      THREE.MathUtils.lerp(0.96, 0.91, warmth),
      THREE.MathUtils.lerp(1.0, 0.74, warmth)
    );
    this.sunLight.intensity = THREE.MathUtils.lerp(2.65, 3.55, warmth);
    this.fog.color.setRGB(
      THREE.MathUtils.lerp(0.54, 0.78, warmth),
      THREE.MathUtils.lerp(0.72, 0.79, warmth),
      THREE.MathUtils.lerp(0.88, 0.72, warmth)
    );

    // Configure OrbitControls interaction based on mode & tool
    const allowOrbit = this.settings.mode === 'sandbox' && this.settings.sandboxTool !== 'wind';
    this.controls.enabled = allowOrbit;

    if (prevMode !== this.settings.mode) {
      if (this.settings.mode === 'play') {
        this.startNewGame();
      } else {
        this.windVisuals.resetCollectibles();
        this.gameOver = false;
      }
    }
  }

  public startNewGame(): void {
    this.score = 0;
    this.streak = 0;
    this.stability = 100;
    this.playElapsed = 0;
    this.gameOver = false;
    this.aeroStatus = 'Balanced';
    this.desiredParasolPitch = 0;
    this.desiredParasolRoll = 0;
    this.windVisuals.resetCollectibles();
    this.setCameraPreset('monet');
    this.emitTelemetry();
  }

  public setCameraPreset(presetId: CameraPresetId): void {
    const preset = CAMERA_PRESETS[presetId];
    this.camTargetLook.copy(preset.target);
    this.camDestination.setFromVector3(preset.position.clone().sub(preset.target));
    this.camTargetFov = preset.fov;
    this.cameraAnimating = true;
  }

  public triggerManualGust(): void {
    this.wind.getPrevailingVector(this._windDir2);
    this.wind.triggerGustPulse(
      -this._windDir2.x * 6.5,
      -this._windDir2.y * 6.5,
      this._windDir2.x,
      this._windDir2.y,
      12.5,
      7.2
    );
    // Spawn several celebratory painterly wind ribbons
    for (let i = 0; i < 3; i++) {
      const side = (i - 1) * 1.8;
      this.windVisuals.spawnStreamlineAt(
        -this._windDir2.x * 5.2 - this._windDir2.y * side,
        1.6 + i * 0.55,
        -this._windDir2.y * 5.2 + this._windDir2.x * side
      );
    }
    this.audio.playGustSwell();
  }

  private readonly handleControlsStart = (): void => {
    this.cameraAnimating = false;
  };

  private fitPortraitFrame(): void {
    // Keep Jean's straw brim and Camille's train inside narrow phone screens.
    this.camera.zoom = Math.min(1, this.camera.aspect / 0.6);
    this.camera.updateProjectionMatrix();
  }

  private readonly handleResize = (): void => {
    if (this.disposed) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    this.camera.aspect = width / height;
    this.fitPortraitFrame();
    this.renderer.setSize(width, height);
    if (this.composer && this.canvasPass) {
      this.composer.setSize(width, height);
      const pr = this.renderer.getPixelRatio();
      this.canvasPass.uniforms.uResolution.value.set(width * pr, height * pr);
    }
  };

  private readonly handleKeyDown = (e: KeyboardEvent): void => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const code = e.code;
    this.keysPressed.add(code);
    if (code === 'Space') {
      e.preventDefault();
      this.triggerManualGust();
    }
  };

  private readonly handleKeyUp = (e: KeyboardEvent): void => {
    this.keysPressed.delete(e.code);
  };

  private raycastWindPlane(clientX: number, clientY: number, out: THREE.Vector3): boolean {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this._pointerNdc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this._raycaster.setFromCamera(this._pointerNdc, this.camera);
    return this._raycaster.ray.intersectPlane(this._dragPlane, out) !== null;
  }

  private readonly handlePointerDown = (e: PointerEvent): void => {
    if (this.settings.mode === 'sandbox' && (this.settings.sandboxTool === 'wind' || e.shiftKey)) {
      this.pointerDraggingWind = true;
      this.controls.enabled = false;
      if (this.raycastWindPlane(e.clientX, e.clientY, this._hitPoint)) {
        this.lastWindWorldPos.copy(this._hitPoint);
        this.wind.triggerGustPulse(this._hitPoint.x, this._hitPoint.z, undefined, undefined, 9.5, 4.8);
        this.windVisuals.spawnStreamlineAt(
          this._hitPoint.x,
          Math.max(groundHeightAt(this._hitPoint.x, this._hitPoint.z) + 0.9, this._hitPoint.y),
          this._hitPoint.z
        );
        this.audio.playGustSwell();
      }
    }
  };

  private readonly handlePointerMove = (e: PointerEvent): void => {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNormX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    this.pointerNormY = THREE.MathUtils.clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

    if (this.pointerDraggingWind && this.raycastWindPlane(e.clientX, e.clientY, this._hitPoint)) {
      const dx = this._hitPoint.x - this.lastWindWorldPos.x;
      const dz = this._hitPoint.z - this.lastWindWorldPos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.35) {
        this.wind.triggerGustPulse(
          this._hitPoint.x,
          this._hitPoint.z,
          dx / dist,
          dz / dist,
          Math.min(16, 7.5 + dist * 4.0),
          4.8
        );
        this.windVisuals.spawnStreamlineAt(
          this._hitPoint.x,
          Math.max(groundHeightAt(this._hitPoint.x, this._hitPoint.z) + 0.85, 1.45),
          this._hitPoint.z
        );
        this.lastWindWorldPos.copy(this._hitPoint);
      }
    }
  };

  private readonly handlePointerUp = (): void => {
    if (this.pointerDraggingWind) {
      this.pointerDraggingWind = false;
      this.controls.enabled = this.settings.mode === 'sandbox' && this.settings.sandboxTool !== 'wind';
    }
  };

  private readonly handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.onContextLostChange?.(true);
  };

  private readonly handleContextRestored = (): void => {
    this.onContextLostChange?.(false);
  };

  private readonly handlePetalCollected = (): void => {
    if (this.gameOver) return;
    this.streak += 1;
    const points = 100 + Math.min(this.streak - 1, 8) * 25;
    this.score += points;
    this.stability = Math.min(100, this.stability + 6.5);
    if (this.score > this.bestScore) {
      this.bestScore = this.score;
      try {
        window.localStorage.setItem(BEST_SCORE_KEY, String(this.bestScore));
      } catch {
        // ignore
      }
    }
    this.audio.playPetalChime(this.streak);
    this.emitTelemetry();
  };

  private emitTelemetry(): void {
    const dirDeg = ((THREE.MathUtils.radToDeg(this.wind.currentDirectionRad) % 360) + 360) % 360;
    this.onTelemetry({
      windSpeedMs: this.wind.currentSpeed,
      windDirectionDeg: dirDeg,
      beaufortLabel: WindEngine.getBeaufortLabel(this.wind.currentSpeed),
      compassLabel: WindEngine.getCompassLabel(dirDeg),
      gustIntensity: this.wind.gustIntensity,
      squallWarning: this.wind.squallWarning,
      score: this.score,
      bestScore: this.bestScore,
      streak: this.streak,
      stability: this.stability,
      aeroStatus: this.aeroStatus,
      gameOver: this.gameOver,
    });
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  private readonly tick = (): void => {
    if (this.disposed) return;

    const frameTime = this.clock.getDelta();
    const dt = Math.min(frameTime, 0.05);
    const playActive = this.settings.mode === 'play' && !this.gameOver;

    if (playActive) {
      this.playElapsed += dt;
    }

    const difficulty = THREE.MathUtils.clamp(this.playElapsed / 55, 0, 1);

    // 1. Update Wind Engine
    this.wind.update(dt, playActive, difficulty);
    this.audio.updateWind(this.wind.currentSpeed, this.wind.gustIntensity);

    // Update shared shader uniforms from live wind field
    this.sharedUniforms.uTime.value = this.wind.elapsedTime;
    this.wind.getPrevailingVector(this._windDir2);
    this.sharedUniforms.uWindDir.value.copy(this._windDir2);
    this.sharedUniforms.uWindSpeed.value = this.wind.currentSpeed;
    this.sharedUniforms.uWindTravel.value.addScaledVector(this._windDir2, dt * this.wind.currentSpeed);
    this.sharedUniforms.uWindPhase.value += dt * this.wind.currentSpeed;
    this.sharedUniforms.uGustIntensity.value = this.wind.gustIntensity;

    // Pass strongest active gust pulse to grass vertex shader
    let strongestPulse = this.wind.pulses[0];
    let maxScore = 0;
    for (let i = 0; i < this.wind.pulses.length; i++) {
      const p = this.wind.pulses[i];
      if (!p.active) continue;
      const life = 1 - p.age / p.maxAge;
      const eff = p.strength * life * life;
      if (eff > maxScore) {
        maxScore = eff;
        strongestPulse = p;
      }
    }
    if (maxScore > 0.05) {
      this.sharedUniforms.uPulsePos.value.set(
        strongestPulse.x,
        strongestPulse.z,
        strongestPulse.radius,
        maxScore
      );
    } else {
      this.sharedUniforms.uPulsePos.value.set(0, 0, 5, 0);
    }

    // 2. Parasol Steering & Aerodynamic Forces
    if (this.settings.mode === 'play' && !this.gameOver) {
      // Combine smooth pointer steering & WASD / Arrow keyboard control
      let keyRoll = 0;
      let keyPitch = 0;
      if (this.keysPressed.has('KeyA') || this.keysPressed.has('ArrowLeft')) keyRoll += 1;
      if (this.keysPressed.has('KeyD') || this.keysPressed.has('ArrowRight')) keyRoll -= 1;
      if (this.keysPressed.has('KeyW') || this.keysPressed.has('ArrowUp')) keyPitch -= 1;
      if (this.keysPressed.has('KeyS') || this.keysPressed.has('ArrowDown')) keyPitch += 1;

      const targetRoll = THREE.MathUtils.clamp(-this.pointerNormX * 0.65 + keyRoll * 0.55, -0.78, 0.78);
      const targetPitch = THREE.MathUtils.clamp(this.pointerNormY * 0.52 + keyPitch * 0.45, -0.62, 0.62);

      this.desiredParasolRoll = THREE.MathUtils.damp(this.desiredParasolRoll, targetRoll, 7.5, dt);
      this.desiredParasolPitch = THREE.MathUtils.damp(this.desiredParasolPitch, targetPitch, 7.5, dt);
    } else {
      // Gentle natural parasol balance sway in Sandbox mode
      const naturalPitch = Math.sin(this.wind.elapsedTime * 0.85) * 0.05;
      const naturalRoll = Math.cos(this.wind.elapsedTime * 0.7) * 0.06;
      this.desiredParasolPitch = THREE.MathUtils.damp(this.desiredParasolPitch, naturalPitch, 4.0, dt);
      this.desiredParasolRoll = THREE.MathUtils.damp(this.desiredParasolRoll, naturalRoll, 4.0, dt);
    }

    // Compute live aerodynamic load on Camille's parasol
    this.camille.getParasolWorldFrame(this._parasolCenter, this._parasolAxis);
    this.wind.computeParasolForces(this._parasolCenter, this._parasolAxis, this._aeroResult);

    // Apply physical wind torque offset to parasol
    const pitchWithTorque = this.desiredParasolPitch + this._aeroResult.torquePitch * 0.24;
    const rollWithTorque = this.desiredParasolRoll + this._aeroResult.torqueRoll * 0.28;

    this.camille.updateKinematics(
      this.wind,
      dt,
      pitchWithTorque,
      rollWithTorque,
      this._aeroResult.flutter
    );
    this.jean.update(this.wind, dt);

    // Update Play Mode Stability & Aero Feedback
    if (playActive) {
      if (this._aeroResult.load > 0.72) {
        this.aeroStatus = 'Gust Load';
        const drain = (this._aeroResult.load - 0.68) * 19.5;
        this.stability = Math.max(0, this.stability - drain * dt);
        if (this._aeroResult.load > 1.15 && this.streak > 0) {
          this.streak = 0;
        }
      } else if (this._aeroResult.feathering > 0.68) {
        this.aeroStatus = 'Shielded';
        this.stability = Math.min(100, this.stability + 4.2 * dt);
      } else {
        this.aeroStatus = 'Balanced';
        this.stability = Math.min(100, this.stability + 1.4 * dt);
      }

      if (this.stability <= 0.1) {
        this.stability = 0;
        this.gameOver = true;
        this.emitTelemetry();
      }
    }

    // 3. Update Wind Particles, Streamlines & Collectible Sunlit Petals
    this.camille.getParasolWorldFrame(this._parasolCenter, this._parasolAxis);
    this.windVisuals.update(
      this.wind,
      dt,
      playActive,
      this._parasolCenter,
      this._aeroResult.scoopFactor,
      this.handlePetalCollected
    );

    // 4. Smooth Camera Presets & Play-Mode Breath Sway
    if (this.cameraAnimating) {
      // Follow the shorter arc back to a preset instead of flying through the figures.
      const current = this.camOrbit.setFromVector3(this.camera.position.sub(this.controls.target));
      const goal = this.camDestination;
      const delta = goal.theta - current.theta;
      const turn = Math.atan2(Math.sin(delta), Math.cos(delta));
      const blend = 1 - Math.exp(-4.8 * Math.min(frameTime, 0.2));
      current.theta += turn * blend;
      current.phi = THREE.MathUtils.lerp(current.phi, goal.phi, blend);
      current.radius = THREE.MathUtils.lerp(current.radius, goal.radius, blend);
      this.controls.target.lerp(this.camTargetLook, blend);
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.camTargetFov, blend);
      if (Math.abs(turn) < 0.002 && Math.abs(current.phi - goal.phi) < 0.002 &&
          Math.abs(current.radius - goal.radius) < 0.01 && this.controls.target.distanceTo(this.camTargetLook) < 0.01) {
        current.copy(goal);
        this.controls.target.copy(this.camTargetLook);
        this.camera.fov = this.camTargetFov;
        this.cameraAnimating = false;
      }
      this.camera.position.setFromSpherical(current).add(this.controls.target);
      this.camera.updateProjectionMatrix();
    } else if (this.settings.mode === 'play') {
      // Subtle atmospheric camera sway reacting to gusts in Play mode
      const basePos = CAMERA_PRESETS.monet.position;
      const swayX = Math.sin(this.wind.elapsedTime * 0.55) * 0.08 + this.pointerNormX * 0.14;
      const swayY = Math.cos(this.wind.elapsedTime * 0.42) * 0.04;
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, basePos.x + swayX, 3.5, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, basePos.y + swayY, 3.5, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, basePos.z, 3.5, dt);
    }

    this.controls.autoRotate = this.controls.enabled && !this.cameraAnimating && this.settings.sandboxTool === 'tour';
    // Keep tour speed independent of software rendering latency without jumping after a tab suspension.
    this.controls.update(Math.min(frameTime, 1));

    // 5. Render Frame
    if (this.composer && !this.isSoftwareGl) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    // Throttled HUD telemetry update (~12 Hz keeps React HUD silky & zero overhead)
    this.telemetryAccum += dt;
    if (this.telemetryAccum >= 0.085) {
      this.telemetryAccum = 0;
      this.emitTelemetry();
    }

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);

    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('pointerup', this.handlePointerUp);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.handlePointerDown);
    dom.removeEventListener('pointermove', this.handlePointerMove);
    dom.removeEventListener('webglcontextlost', this.handleContextLost);
    dom.removeEventListener('webglcontextrestored', this.handleContextRestored);

    this.controls.removeEventListener('start', this.handleControlsStart);
    this.controls.dispose();

    this.audio.dispose();
    this.hillside.dispose();
    this.camille.dispose();
    this.jean.dispose();
    this.windVisuals.dispose();
    this.sunLight.shadow.dispose();
    this.skyMaterial.dispose();
    this.textures.dispose();
    this.envTexture.dispose();
    this.composer?.dispose();
    this.renderer.dispose();

    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
