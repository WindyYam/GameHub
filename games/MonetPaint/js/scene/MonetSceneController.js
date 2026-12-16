import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { WindEngine } from "../engine/windEngine.js";
import { WeatherEngine } from "../engine/weatherEngine.js";
import { ProceduralAudioEngine } from "../engine/audioEngine.js";
import { createPainterlyTextures } from "./painterlyTextures.js";
import {
  createImpressionistSkyMaterial,
  createSharedPainterlyUniforms,
  ImpressionistCanvasShader,
} from "./painterlyShaders.js";
import { buildCamilleMonet, buildJeanMonet } from "./monetFigures.js";
import { CamilleCharacterController } from "./characterController.js";
import { ImpressionistWorldManager } from "../world/chunkManager.js";
import { createMonetFoliageCarpet } from "./foliageCarpet.js";
import { createMonetWaterSystem } from "./monetWater.js";
import { createWeatherVisualsSystem } from "./weatherVisuals.js";
import { createWindVisualsSystem } from "./windParticles.js";
import { createCountrysideWildlifeSystem } from "./countrysideWildlife.js";
import {
  WATER_LEVEL,
  groundHeightAt,
  walkableHeightAt,
  sampleBiome,
  sampleRiverInfo,
} from "../world/worldGen.js";

const CAMERA_PRESETS = {
  // Faithfully reproduces Monet's iconic monumental low-angle uphill framing from the meadow
  // Y values include +1.08 m to follow the raised starting crest (groundHeightAt), so Camille
  // keeps the same framing relative to the camera as before the hill was raised.
  monet: {
    position: new THREE.Vector3(-0.258, 2.715, 6.06),
    target: new THREE.Vector3(0.16, 2.9, 0),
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
    position: new THREE.Vector3(2.45, 5.2, 10.5),
    target: new THREE.Vector3(6.0, 1.2, -4.0),
    fov: 48,
  },
};

const BEST_SCORE_KEY = "promenade_argenteuil_best_score";

function detectSoftwareWebGL() {
  try {
    const probeCanvas = document.createElement("canvas");
    const gl = probeCanvas.getContext("webgl2") || probeCanvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

class MonetSceneController {
  constructor(container, initialSettings, onTelemetry, onContextLostChange) {
    this.container = container;
    this.settings = { ...initialSettings };
    this.onTelemetry = onTelemetry;
    this.onContextLostChange = onContextLostChange;
    this.isSoftwareGl = detectSoftwareWebGL();
    this.sharedUniforms = createSharedPainterlyUniforms();

    // Camera transition state (Sandbox / Gallery presets)
    this.cameraAnimating = false;
    this.camTargetLook = new THREE.Vector3();
    this.camOrbit = new THREE.Spherical();
    this.camDestination = new THREE.Spherical();
    this.camTargetFov = 42;

    // Third-person Promenade follow camera state
    this.hasStartedExploring = false;
    this.followYaw = -0.35; // Initial scenic vantage looking toward valley & river
    this.followPitch = 0.22;
    this.followDistance = 6.2;
    this.followLookAt = new THREE.Vector3(0.62, 1.82, 0.14);
    this.draggingCamera = false;
    this.lastPointerX = 0;
    this.lastPointerY = 0;

    // Interactive input state
    this.desiredParasolPitch = 0;
    this.desiredParasolRoll = 0;
    this.pointerNormX = 0;
    this.pointerNormY = 0;
    this.pointerDraggingWind = false;
    this.lastWindWorldPos = new THREE.Vector3();
    this.keysPressed = new Set();
    // Touch / on-screen control state (virtual joystick + buttons)
    this.touchAxis = { x: 0, y: 0 };
    this.touchRunLatched = false;
    this.touchJumpHeld = false;
    this.activePointers = new Map(); // pointerId -> {x, y} for canvas touches (look + pinch zoom)
    this._pinchDist = 0;

    // Exploration collectibles / score
    this.score = 0;
    this.bestScore = 0;
    this.streak = 0;
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_KEY);
      if (saved) this.bestScore = Math.max(0, parseInt(saved, 10) || 0);
    } catch {
      // ignore storage errors
    }

    // Loop & lifecycle
    this.lastFrameTime = 0;
    this.frameId = 0;
    this.disposed = false;
    this.telemetryAccum = 0;

    // Pre-allocated scratch helpers (zero GC in loop)
    this._raycaster = new THREE.Raycaster();
    this._pointerNdc = new THREE.Vector2();
    this._dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.2);
    this._hitPoint = new THREE.Vector3();
    this._parasolCenter = new THREE.Vector3();
    this._parasolAxis = new THREE.Vector3();
    this._aeroResult = {
      load: 0,
      feathering: 1,
      scoopFactor: 0.5,
      torquePitch: 0,
      torqueRoll: 0,
      flutter: 0,
    };
    this._windDir2 = new THREE.Vector2();
    this._biomeScratch = {};
    this._riverScratch = {};
    this._desiredCamPos = new THREE.Vector3();
    this._desiredLook = new THREE.Vector3();
    this._bounceGoldCol = new THREE.Color("#ffae70");
    this._bounceNightCol = new THREE.Color("#5c84bd");

    // Spring-damped cloth dynamics & wading ripple trail state
    this._clothLagVel = new THREE.Vector3();
    this._clothLagRate = new THREE.Vector3();
    this._clothTurnSpin = 0;
    this._prevFacingYaw = -0.38;
    this._landingBloom = 0;
    this._landingBloomVel = 0;
    this._lastWakeX = 0;
    this._lastWakeZ = 0;
    this._wakeCooldown = 0;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.25));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.isSoftwareGl ? THREE.BasicShadowMap : THREE.PCFShadowMap;
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.fog = new THREE.FogExp2(0xb4cfe0, 0.0085);
    this.scene.fog = this.fog;

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = this.envTexture;
    this.scene.environmentIntensity = 0.3;
    pmrem.dispose();

    // Camera (far plane extended so vast rolling hills & LODs remain solid & continuous to 1400m+)
    const initPreset = CAMERA_PRESETS.monet;
    this.camera = new THREE.PerspectiveCamera(initPreset.fov, width / height, 0.12, 2400);
    this.fitPortraitFrame();
    this.camera.position.copy(initPreset.position);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(initPreset.target);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.065;
    this.controls.maxPolarAngle = Math.PI * 0.51;
    this.controls.minPolarAngle = 0.2;
    this.controls.minDistance = 2.1;
    this.controls.maxDistance = 24.0;
    this.controls.autoRotateSpeed = 1.5;
    this.controls.enablePan = false;
    this.controls.update();

    // Dynamic lighting system (follows Camille with snapped shadow texels!)
    this.hemiLight = new THREE.HemisphereLight(0xb7d9ff, 0xbdaf8c, 1.38);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4d6, 2.85);
    this.sunLight.position.copy(this.sharedUniforms.uSunDirection.value).multiplyScalar(32);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.setScalar(this.isSoftwareGl ? 512 : 1536);
    this.sunLight.shadow.radius = 2.5;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 96;
    const shadowSpan = 28;
    this.sunLight.shadow.camera.left = -shadowSpan;
    this.sunLight.shadow.camera.right = shadowSpan;
    this.sunLight.shadow.camera.top = shadowSpan;
    this.sunLight.shadow.camera.bottom = -shadowSpan;
    this.sunLight.shadow.bias = -0.00055;
    this.sunLight.shadow.normalBias = 0.035;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.meadowBounce = new THREE.DirectionalLight(0xfff1dd, 0.82);
    this.meadowBounce.position.set(-4.8, 2.6, 7.2);
    this.scene.add(this.meadowBounce);

    // Core simulation engines
    this.wind = new WindEngine({
      baseSpeed: initialSettings.baseWindSpeed,
      directionDeg: initialSettings.windDirectionDeg,
      turbulence: initialSettings.turbulence,
    });
    this.weather = new WeatherEngine(
      initialSettings.weatherMode || "random",
      initialSettings.timeOfDay ?? 9.5
    );
    this.audio = new ProceduralAudioEngine();
    this.textures = createPainterlyTextures(this.renderer.capabilities.getMaxAnisotropy());

    // Sky dome (follows camera so horizon is infinite beyond 1400m distant rolling hills)
    const skyGeo = new THREE.SphereGeometry(1950, 64, 32);
    this.skyMaterial = createImpressionistSkyMaterial(
      this.sharedUniforms,
      this.textures.skyOilPainting,
      this.textures.cloudBrushMap
    );
    this.skyDome = new THREE.Mesh(skyGeo, this.skyMaterial);
    this.skyDome.name = "ImpressionistSkyDome";
    this.scene.add(this.skyDome);

    // Endless procedural Impressionist world (terrain, forests, villages, bridges, water lilies)
    this.world = new ImpressionistWorldManager(this.textures, this.sharedUniforms, this.isSoftwareGl);
    this.scene.add(this.world.group);

    // Clever player-following Toroidal LOD grass & wildflower carpet (full hillside density everywhere!)
    this.foliageCarpet = createMonetFoliageCarpet(this.textures, this.sharedUniforms, this.isSoftwareGl);
    this.scene.add(this.foliageCarpet.group);

    // Believable Monet Water with real-time planar reflections & horizontal impasto dabs
    this.water = createMonetWaterSystem(this.sharedUniforms, this.isSoftwareGl);
    this.scene.add(this.water.mesh);

    // Camille (playable protagonist with umbrella) & Jean Monet (on starting hillside)
    this.character = new CamilleCharacterController(0.62, 0.14);
    this.camille = buildCamilleMonet(this.textures, this.sharedUniforms);
    this.scene.add(this.camille.root);
    this.scene.add(this.camille.contactShadow);

    this.jean = buildJeanMonet(this.textures, this.sharedUniforms);
    this.scene.add(this.jean.root);
    this.scene.add(this.jean.contactShadow);

    // Dynamic wind particles, footstep puffs, sunlit petals & weather visuals (rain, splashes, mist)
    this.windVisuals = createWindVisualsSystem();
    this.scene.add(this.windVisuals.group);

    this.weatherVisuals = createWeatherVisualsSystem(
      this.textures,
      this.isSoftwareGl,
      this.sharedUniforms
    );
    this.scene.add(this.weatherVisuals.group);

    // Living countryside details: butterflies, soaring birds, swimming ducks, dragonflies & falling leaves
    this.wildlife = createCountrysideWildlifeSystem(this.sharedUniforms, this.isSoftwareGl);
    this.scene.add(this.wildlife.group);

    // Post-processing Impressionist Kuwahara brushwork & linen canvas pass
    if (!this.isSoftwareGl) {
      // EffectComposer renders into its own offscreen targets, which do not inherit the canvas
      // `antialias` flag. Give them MSAA explicitly so edges are resolved before the Kuwahara pass.
      const msaaSamples = Math.min(4, this.renderer.capabilities.maxSamples || 0);
      const composerTarget = new THREE.WebGLRenderTarget(
        Math.max(1, Math.round(width * this.renderer.getPixelRatio())),
        Math.max(1, Math.round(height * this.renderer.getPixelRatio())),
        { type: THREE.HalfFloatType, samples: msaaSamples }
      );
      composerTarget.texture.name = "MonetComposer.rt1";
      this.composer = new EffectComposer(this.renderer, composerTarget);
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

    // Adaptive internal resolution state (see _adaptRenderScale)
    this.renderScale = 1;
    this.minRenderScale = 0.55;
    this._scaleUpDelay = 8000;
    this._bindEvents();
    this.applySettings(initialSettings);
    this.lastFrameTime = performance.now();
    this.tick();
  }

  _bindEvents() {
    this.handleControlsStart = () => {
      this.cameraAnimating = false;
    };

    this.handleResize = () => {
      if (this.disposed) return;
      const width = Math.max(1, this.container.clientWidth);
      const height = Math.max(1, this.container.clientHeight);
      this.camera.aspect = width / height;
      this.fitPortraitFrame();
      this.renderer.setSize(width, height);
      if (this.composer && this.canvasPass) {
        this._applyRenderScale();
      }
    };

    this.handleKeyDown = (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const code = e.code;
      const wasDown = this.keysPressed.has(code);
      this.keysPressed.add(code);

      const isMoveKey =
        code === "KeyW" ||
        code === "KeyA" ||
        code === "KeyS" ||
        code === "KeyD" ||
        code === "ArrowUp" ||
        code === "ArrowDown" ||
        code === "ArrowLeft" ||
        code === "ArrowRight";

      if (this.settings.mode === "play") {
        if (isMoveKey && !this.hasStartedExploring) {
          this.beginPromenadeCamera();
        }
        if (code === "Space") {
          e.preventDefault();
          if (!this.hasStartedExploring) this.beginPromenadeCamera();
          if (!wasDown) this.character.queueJump();
        }
        if (code === "KeyG") {
          this.triggerManualGust();
        }
        if (code === "KeyR") {
          this.returnToHillside();
        }
      } else {
        if (code === "Space") {
          e.preventDefault();
          this.triggerManualGust();
        }
      }
    };

    this.handleKeyUp = (e) => {
      this.keysPressed.delete(e.code);
      if (e.code === "Space") {
        this.character.releaseJump();
      }
    };

    this.handlePointerDown = (e) => {
      if (this.settings.mode === "sandbox" && (this.settings.sandboxTool === "wind" || e.shiftKey)) {
        this.pointerDraggingWind = true;
        this.controls.enabled = false;
        if (this.raycastWindPlane(e.clientX, e.clientY, this._hitPoint)) {
          this.lastWindWorldPos.copy(this._hitPoint);
          this.wind.triggerGustPulse(this._hitPoint.x, this._hitPoint.z, void 0, void 0, 9.5, 4.8);
          this.windVisuals.spawnStreamlineAt(
            this._hitPoint.x,
            Math.max(groundHeightAt(this._hitPoint.x, this._hitPoint.z) + 0.9, this._hitPoint.y),
            this._hitPoint.z
          );
          this.audio.playGustSwell();
        }
        return;
      }

      if (this.settings.mode === "play") {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (this.activePointers.size === 2) {
          const [a, b] = [...this.activePointers.values()];
          this._pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
        }
        this.draggingCamera = true;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        if (!this.hasStartedExploring) {
          this.beginPromenadeCamera();
        }
      }
    };

    this.handlePointerMove = (e) => {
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
            Math.min(16, 7.5 + dist * 4),
            4.8
          );
          this.windVisuals.spawnStreamlineAt(
            this._hitPoint.x,
            Math.max(groundHeightAt(this._hitPoint.x, this._hitPoint.z) + 0.85, 1.45),
            this._hitPoint.z
          );
          this.lastWindWorldPos.copy(this._hitPoint);
        }
        return;
      }

      const tracked = this.activePointers.get(e.pointerId);
      if (tracked && this.activePointers.size >= 2 && this.settings.mode === "play") {
        // Two-finger pinch zooms the follow camera
        tracked.x = e.clientX;
        tracked.y = e.clientY;
        const [a, b] = [...this.activePointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (this._pinchDist > 0) {
          this.followDistance = THREE.MathUtils.clamp(
            this.followDistance - (d - this._pinchDist) * 0.022,
            3.4,
            13.5
          );
        }
        this._pinchDist = d;
        return;
      }
      if (tracked) {
        tracked.x = e.clientX;
        tracked.y = e.clientY;
      }

      if (this.draggingCamera && this.settings.mode === "play") {
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        this.followYaw -= dx * 0.0055;
        this.followPitch = THREE.MathUtils.clamp(this.followPitch + dy * 0.0042, -0.18, 0.92);
      }
    };

    this.handlePointerUp = (e) => {
      if (this.pointerDraggingWind) {
        this.pointerDraggingWind = false;
        this.controls.enabled = this.settings.mode === "sandbox" && this.settings.sandboxTool !== "wind";
      }
      // Only canvas pointers affect camera dragging (joystick/button releases must not)
      if (e && this.activePointers.has(e.pointerId)) {
        this.activePointers.delete(e.pointerId);
        this._pinchDist = 0;
        if (this.activePointers.size === 0) {
          this.draggingCamera = false;
        } else {
          // Resume single-finger look from the remaining pointer without a jump
          const rest = [...this.activePointers.values()][0];
          this.lastPointerX = rest.x;
          this.lastPointerY = rest.y;
        }
      } else if (!e) {
        this.activePointers.clear();
        this.draggingCamera = false;
      }
    };

    this.handleWheel = (e) => {
      if (this.settings.mode === "play") {
        e.preventDefault();
        if (!this.hasStartedExploring) this.beginPromenadeCamera();
        this.followDistance = THREE.MathUtils.clamp(this.followDistance + e.deltaY * 0.0045, 3.4, 13.5);
      }
    };

    this.handleContextLost = (e) => {
      e.preventDefault();
      this.onContextLostChange?.(true);
    };

    this.handleContextRestored = () => {
      this.onContextLostChange?.(false);
    };

    this.handlePetalCollected = () => {
      this.streak += 1;
      const points = 100 + Math.min(this.streak - 1, 8) * 25;
      this.score += points;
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

    this.controls.addEventListener("start", this.handleControlsStart);
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    const dom = this.renderer.domElement;
    dom.addEventListener("pointerdown", this.handlePointerDown);
    dom.addEventListener("pointermove", this.handlePointerMove);
    dom.addEventListener("wheel", this.handleWheel, { passive: false });
    window.addEventListener("pointerup", this.handlePointerUp);
    window.addEventListener("pointercancel", this.handlePointerUp);
    dom.addEventListener("webglcontextlost", this.handleContextLost, false);
    dom.addEventListener("webglcontextrestored", this.handleContextRestored, false);
  }

  // ---- On-screen touch controls API (used by js/ui/touchControls.js) ----
  setTouchMove(x, y) {
    this.touchAxis.x = x;
    this.touchAxis.y = y;
    if ((x || y) && this.settings.mode === "play" && !this.hasStartedExploring) {
      this.beginPromenadeCamera();
    }
  }

  setTouchRun(on) {
    this.touchRunLatched = !!on;
  }

  setTouchJump(down) {
    if (this.settings.mode === "play") {
      if (down) {
        if (!this.hasStartedExploring) this.beginPromenadeCamera();
        this.character.queueJump();
      } else {
        this.character.releaseJump();
      }
      this.touchJumpHeld = !!down;
    } else if (down) {
      this.triggerManualGust();
    }
  }

  beginPromenadeCamera() {
    this.hasStartedExploring = true;
    // Align follow camera cleanly with current view angle so transition is silky smooth
    const dx = this.camera.position.x - this.character.position.x;
    const dz = this.camera.position.z - this.character.position.z;
    this.followYaw = Math.atan2(dx, dz);
    this.followPitch = 0.24;
    this.followDistance = 6.2;
    this.followLookAt.set(
      this.character.position.x,
      this.character.position.y + 1.55,
      this.character.position.z
    );
  }

  returnToHillside() {
    this.character.resetToPaintingPose();
    this.camille.root.position.set(
      this.character.position.x,
      this.character.position.y - 0.03,
      this.character.position.z
    );
    this.camille.root.rotation.y = this.character.facingYaw;
    this.jean.resetToPaintingPose();
    this.foliageCarpet.update(this.character.position.x, this.character.position.z, true);
    this.water.updateGridAround(this.character.position.x, this.character.position.z, true);
    this.hasStartedExploring = false;
    this.setCameraPreset("monet");
    this.emitTelemetry();
  }

  /** Far-village LOD groups to hide while rendering the water reflection (cached by child count). */
  _reflectionHideList() {
    const kids = this.world.group.children;
    if (this._reflHideCount !== kids.length) {
      this._reflHideCount = kids.length;
      this._reflHide = kids.filter((k) => k.name && k.name.startsWith("VillageLod1_"));
    }
    return this._reflHide;
  }

  /** Effective post-processing pixel ratio = device-capped ratio x adaptive scale. */
  _applyRenderScale() {
    if (!this.composer || !this.canvasPass) return;
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    const pr = this.renderer.getPixelRatio() * this.renderScale;
    this.composer.setPixelRatio(pr);
    this.composer.setSize(width, height);
    this.canvasPass.uniforms.uResolution.value.set(width * pr, height * pr);
  }

  /**
   * Dynamic resolution: if frames keep missing the display refresh, render the scene at a lower
   * internal resolution (the Kuwahara canvas pass upsamples it, which suits the painterly look);
   * creep back up when there is sustained headroom. Hysteresis avoids oscillating.
   */
  _adaptRenderScale(frameTime) {
    if (!this.composer || this.disposed) return;
    if (document.hidden || frameTime > 0.5) return; // ignore tab switches / hitches
    const a = this._frameEma ?? frameTime;
    this._frameEma = a + (frameTime - a) * 0.06;
    const now = performance.now();
    if (now - (this._lastScaleChange ?? 0) < 1500) return;
    // Display refresh estimate: best frame interval seen recently
    this._bestFrame = Math.min(this._bestFrame ?? frameTime, frameTime) * 1.0005 + 1e-6;
    const target = Math.max(1 / 60, this._bestFrame);
    let next = this.renderScale;
    if (this._frameEma > target * 1.12) {
      next = Math.max(this.minRenderScale, this.renderScale - 0.1);
    } else if (this._frameEma < target * 1.04 && now - (this._lastScaleDown ?? 0) > this._scaleUpDelay) {
      next = Math.min(1, this.renderScale + 0.05);
    }
    if (Math.abs(next - this.renderScale) > 1e-3) {
      if (next < this.renderScale) {
        // Penalise going back up if we just came from above (prevents ping-pong)
        this._scaleUpDelay = now - (this._lastScaleDown ?? 0) < 12000 ? Math.min(60000, this._scaleUpDelay * 2) : 8000;
        this._lastScaleDown = now;
      }
      this.renderScale = next;
      this._lastScaleChange = now;
      this._applyRenderScale();
    }
  }

  tick = () => {
    if (this.disposed) return;
    const nowMs = performance.now();
    const frameTime = Math.max(0.001, (nowMs - this.lastFrameTime) * 0.001);
    this.lastFrameTime = nowMs;
    const dt = Math.min(frameTime, 0.05);
    const playActive = this.settings.mode === "play";

    // 1. Update dynamic weather, sun light & atmosphere
    this.weather.update(dt, this.settings.sunWarmth);
    const effWindBase = THREE.MathUtils.clamp(this.settings.baseWindSpeed + this.weather.windBoost, 0.5, 22);
    const effTurb = THREE.MathUtils.clamp(this.settings.turbulence + this.weather.turbulenceBoost, 0.08, 1.0);
    this.wind.setConfig({
      baseSpeed: effWindBase,
      directionDeg: this.settings.windDirectionDeg,
      turbulence: effTurb,
    });
    this.wind.update(dt, false, 0);

    // Sync sky, fog, sun, moon, Golden Hour, Night & shared painterly shader uniforms
    const effWarmth = this.weather.getEffectiveSunWarmth(this.settings.sunWarmth);
    this.sharedUniforms.uTime.value = this.wind.elapsedTime;
    this.wind.getPrevailingVector(this._windDir2);
    this.sharedUniforms.uWindDir.value.copy(this._windDir2);
    this.sharedUniforms.uWindSpeed.value = this.wind.currentSpeed;
    this.sharedUniforms.uWindTravel.value.addScaledVector(this._windDir2, dt * this.wind.currentSpeed);
    this.sharedUniforms.uWindPhase.value += dt * this.wind.currentSpeed;
    this.sharedUniforms.uGustIntensity.value = this.wind.gustIntensity;
    this.sharedUniforms.uSunDirection.value.copy(this.weather.sunDirection);
    this.sharedUniforms.uSunColor.value.copy(this.weather.sunColor);
    this.sharedUniforms.uMoonDirection.value.copy(this.weather.moonDirection);
    this.sharedUniforms.uMoonIntensity.value = this.weather.moonIntensity;
    this.sharedUniforms.uDaylight.value = this.weather.daylight;
    this.sharedUniforms.uGoldenFactor.value = this.weather.goldenFactor;
    this.sharedUniforms.uTwilightFactor.value = this.weather.twilightFactor;
    this.sharedUniforms.uNightFactor.value = this.weather.nightFactor;
    this.sharedUniforms.uLightningFlash.value = this.weather.lightningFlash;
    this.sharedUniforms.uSunWarmth.value = effWarmth;
    this.sharedUniforms.uRainIntensity.value = this.weather.rainIntensity;
    this.sharedUniforms.uCloudCover.value = this.weather.cloudCover;
    this.sharedUniforms.uWetness.value = this.weather.wetness;

    if (this.canvasPass) {
      this.canvasPass.uniforms.uSunWarmth.value = effWarmth;
    }

    this.fog.color.copy(this.weather.fogColor);
    this.fog.density = this.weather.fogDensity;
    this.hemiLight.color.copy(this.weather.hemiSkyColor);
    this.hemiLight.groundColor.copy(this.weather.hemiGroundColor);
    this.hemiLight.intensity = this.weather.hemiIntensity;
    this.sunLight.color.copy(this.weather.keyLightColor);
    this.sunLight.intensity = this.weather.keyLightIntensity;

    // Bounce light & IBL environment adapt smoothly to Golden Hour and Moonlit Night
    this.meadowBounce.intensity = THREE.MathUtils.lerp(
      0.82,
      0.24 + this.weather.moonIntensity * 0.22,
      this.weather.nightFactor
    );
    this.meadowBounce.color
      .setHex(0xfff1dd)
      .lerp(this._bounceGoldCol, this.weather.goldenFactor * 0.72)
      .lerp(this._bounceNightCol, this.weather.nightFactor);
    this.scene.environmentIntensity = THREE.MathUtils.lerp(
      0.32,
      0.10 + this.weather.moonIntensity * 0.12,
      this.weather.nightFactor
    );
    this.world.setNightGlow(this.weather.nightFactor, this.weather.goldenFactor);

    // Update strongest wind gust pulse uniform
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
      this.sharedUniforms.uPulsePos.value.set(strongestPulse.x, strongestPulse.z, strongestPulse.radius, maxScore);
    } else {
      this.sharedUniforms.uPulsePos.value.set(0, 0, 5, 0);
    }

    // 2. Update Camille's character physics (Promenade mode)
    if (playActive) {
      // Optional Q / E camera orbit keys
      if (this.keysPressed.has("KeyQ")) {
        if (!this.hasStartedExploring) this.beginPromenadeCamera();
        this.followYaw += 1.75 * dt;
      }
      if (this.keysPressed.has("KeyE")) {
        if (!this.hasStartedExploring) this.beginPromenadeCamera();
        this.followYaw -= 1.75 * dt;
      }

      const touchMag = Math.hypot(this.touchAxis.x, this.touchAxis.y);
      const clamp1 = (v) => Math.max(-1, Math.min(1, v));
      const fwd = clamp1(
        (this.keysPressed.has("KeyW") || this.keysPressed.has("ArrowUp") ? 1 : 0) -
          (this.keysPressed.has("KeyS") || this.keysPressed.has("ArrowDown") ? 1 : 0) +
          this.touchAxis.y
      );
      const right = clamp1(
        (this.keysPressed.has("KeyD") || this.keysPressed.has("ArrowRight") ? 1 : 0) -
          (this.keysPressed.has("KeyA") || this.keysPressed.has("ArrowLeft") ? 1 : 0) +
          this.touchAxis.x
      );
      // Pushing the stick to its rim (or latching the Run button) runs
      const run =
        this.keysPressed.has("ShiftLeft") ||
        this.keysPressed.has("ShiftRight") ||
        this.touchRunLatched ||
        touchMag > 0.92;
      const jumpHeld = this.keysPressed.has("Space") || this.touchJumpHeld;

      this.character.update(
        dt,
        { forward: fwd, right, run, jumpHeld },
        this.followYaw,
        this.wind,
        this.world,
        {
          onFootstep: (pos, surf, isRun) => {
            this.audio.playFootstep(surf, isRun);
            if (surf === "water") {
              this.water.emitWakeRipple(pos.x, pos.z, isRun ? 0.95 : 0.68);
              this._lastWakeX = pos.x;
              this._lastWakeZ = pos.z;
              this._wakeCooldown = 0.24;
            }
            if (isRun || surf === "water") {
              this.windVisuals.spawnBurst(pos.x, pos.y, pos.z, surf, surf === "water" ? 5 : 3, isRun ? 0.95 : 0.65);
            }
          },
          onJump: (pos, surf) => {
            this.audio.playGustSwell();
            if (surf === "water") {
              this.water.triggerSplash(pos.x, pos.z, 0.92);
            }
            this.windVisuals.spawnBurst(pos.x, pos.y, pos.z, surf, 8, 1.15);
          },
          onLand: (pos, impact, surf) => {
            this.audio.playFootstep(surf, true);
            this._landingBloomVel += Math.min(7.8, impact * 0.88);
            this.windVisuals.spawnBurst(pos.x, pos.y, pos.z, surf, 10, Math.min(1.5, impact * 0.18));
          },
          onWaterSplash: (x, z, strength) => {
            this.water.triggerSplash(x, z, strength);
            this._lastWakeX = x;
            this._lastWakeZ = z;
            this._wakeCooldown = 0.28;
            this.windVisuals.spawnBurst(x, WATER_LEVEL, z, "water", 10, strength * 1.15);
          },
        }
      );

      this.camille.root.position.set(
        this.character.position.x,
        this.character.position.y - 0.03,
        this.character.position.z
      );
      this.camille.root.rotation.y = this.character.facingYaw;

      // Continuous world-anchored water wake trail when wading or turning in water
      if (this.character.inWater) {
        this._wakeCooldown = Math.max(0, this._wakeCooldown - dt);
        const wDist = Math.hypot(
          this.character.position.x - this._lastWakeX,
          this.character.position.z - this._lastWakeZ
        );
        if ((wDist > 0.52 && this._wakeCooldown <= 0) || (this.character.speedXZ < 0.2 && this._wakeCooldown <= 0)) {
          const isMoving = this.character.speedXZ > 0.25;
          const str = isMoving ? THREE.MathUtils.clamp(0.45 + this.character.speedXZ * 0.14, 0.48, 1.05) : 0.26;
          this.water.emitWakeRipple(this.character.position.x, this.character.position.z, str);
          this._lastWakeX = this.character.position.x;
          this._lastWakeZ = this.character.position.z;
          this._wakeCooldown = isMoving ? 0.22 : 1.05;
        }
      }
    }

    const loco = this.character.getLocomotionState();
    const floorHere = walkableHeightAt(this.character.position.x, this.character.position.z);
    this.camille.updateContactShadow(Math.max(floorHere.y, WATER_LEVEL - 0.01));

    // Spring-damped cloth inertia (smooth start/stop momentum, turn swirl, jump drag & landing hem bloom!)
    const targetV = this.character.velocity;
    const kXZ = 26.0;
    const dXZ = 7.4;
    const kY = 34.0;
    const dY = 8.2;
    this._clothLagRate.x += ((targetV.x - this._clothLagVel.x) * kXZ - this._clothLagRate.x * dXZ) * dt;
    this._clothLagRate.z += ((targetV.z - this._clothLagVel.z) * kXZ - this._clothLagRate.z * dXZ) * dt;
    this._clothLagRate.y += ((targetV.y - this._clothLagVel.y) * kY - this._clothLagRate.y * dY) * dt;
    this._clothLagVel.addScaledVector(this._clothLagRate, dt);

    const yawDelta = Math.atan2(
      Math.sin(this.character.facingYaw - this._prevFacingYaw),
      Math.cos(this.character.facingYaw - this._prevFacingYaw)
    );
    this._prevFacingYaw = this.character.facingYaw;
    const yawRate = THREE.MathUtils.clamp(yawDelta / Math.max(dt, 0.001), -5.5, 5.5);
    this._clothTurnSpin = THREE.MathUtils.damp(this._clothTurnSpin, -yawRate * 0.28, 6.2, dt);

    // Damped harmonic spring for landing skirt flare (puffs wide on impact, settles gracefully)
    this._landingBloomVel += (-42.0 * this._landingBloom - 8.5 * this._landingBloomVel) * dt;
    this._landingBloom = THREE.MathUtils.clamp(this._landingBloom + this._landingBloomVel * dt, -0.25, 1.15);

    const targetWalkBlend = this.character.isIdleInPaintingPose ? 0.0 : 1.0;
    this.sharedUniforms.uWalkBlend.value = THREE.MathUtils.damp(
      this.sharedUniforms.uWalkBlend.value,
      targetWalkBlend,
      5.5,
      dt
    );

    // Sync player physics into shared shaders (dress cloth inertia, stride, turn swirl, jump billow, grass parting, water wake!)
    this.sharedUniforms.uPlayerPos.value.copy(this.character.position);
    this.sharedUniforms.uPlayerVel.value.copy(this.character.velocity);
    this.sharedUniforms.uPlayerSpeed.value = this.character.speedXZ;
    this.sharedUniforms.uStridePhase.value = this.character.stridePhase;
    this.sharedUniforms.uStrideAmp.value = this.character.strideAmp;
    this.sharedUniforms.uAirborne.value = this.character.airborneBlend;
    this.sharedUniforms.uClothLagVel.value.copy(this._clothLagVel);
    this.sharedUniforms.uClothTurnSpin.value = this._clothTurnSpin;
    this.sharedUniforms.uLandingBloom.value = this._landingBloom;
    const clothLagSpeed = Math.hypot(this._clothLagVel.x, this._clothLagVel.z);
    const waveRate = 2.0 + Math.min(clothLagSpeed, 6.0) * 0.38 + Math.min(this.wind.currentSpeed, 18.0) * 0.16;
    this.sharedUniforms.uClothWavePhase.value += dt * waveRate;

    // 3. Parasol aerodynamic torque & Camille figure kinematics
    const naturalPitch = Math.sin(this.wind.elapsedTime * 0.85) * 0.05;
    const naturalRoll = Math.cos(this.wind.elapsedTime * 0.7) * 0.06;
    this.desiredParasolPitch = THREE.MathUtils.damp(this.desiredParasolPitch, naturalPitch, 4, dt);
    this.desiredParasolRoll = THREE.MathUtils.damp(this.desiredParasolRoll, naturalRoll, 4, dt);

    this.camille.getParasolWorldFrame(this._parasolCenter, this._parasolAxis);
    this.wind.computeParasolForces(this._parasolCenter, this._parasolAxis, this._aeroResult);

    this.camille.updateKinematics(
      this.wind,
      dt,
      this.desiredParasolPitch + this._aeroResult.torquePitch * 0.22,
      this.desiredParasolRoll + this._aeroResult.torqueRoll * 0.26,
      this._aeroResult.flutter,
      loco,
      this.weather.rainIntensity
    );
    this.jean.update(
      this.wind,
      dt,
      {
        position: this.character.position,
        facingYaw: this.character.facingYaw,
        isIdleInPaintingPose: this.character.isIdleInPaintingPose,
      },
      this.world,
      (wx, wz, strength) => this.water.emitWakeRipple(wx, wz, strength)
    );

    // 4. Stream procedural Impressionist world chunks, toroidal meadow carpet & water grid around Camille
    const px = this.character.position.x;
    const pz = this.character.position.z;
    this.world.update(px, pz, this.wind.elapsedTime, false);
    this.foliageCarpet.update(px, pz, false);
    this.water.updateGridAround(px, pz);
    this.wildlife.update(dt, this.wind, this.weather, this.character.position, (wx, wz, strength) =>
      this.water.emitWakeRipple(wx, wz, strength)
    );

    // Snap directional shadow camera smoothly to Camille (follows Sun by day, Moon by night!)
    const snap = 0.5;
    const sx = Math.round(px / snap) * snap;
    const sz = Math.round(pz / snap) * snap;
    this.sunLight.target.position.set(sx, this.character.position.y, sz);
    this.sunLight.position
      .copy(this.weather.keyLightDirection)
      .multiplyScalar(42)
      .add(this.sunLight.target.position);
    this.sunLight.target.updateMatrixWorld();

    // Update ambient audio (wind + grass + rain patter + river babble)
    sampleRiverInfo(px, pz, this._riverScratch);
    const riverProx = THREE.MathUtils.clamp(Math.max(this._riverScratch.bank, this._riverScratch.channel), 0, 1);
    this.audio.updateAtmosphere(
      this.wind.currentSpeed,
      this.wind.gustIntensity,
      this.weather.rainIntensity,
      riverProx
    );

    // 5. Update wind visuals, sunlit petals & weather effects (rain, splashes, mist)
    this.camille.getParasolWorldFrame(this._parasolCenter, this._parasolAxis);
    this.windVisuals.update(
      this.wind,
      dt,
      playActive && this.hasStartedExploring,
      this._parasolCenter,
      this._aeroResult.scoopFactor,
      this.handlePetalCollected,
      this.character.position
    );
    this.weatherVisuals.update(
      dt,
      this.weather,
      this.wind,
      this.camera,
      this.character.position,
      this._parasolCenter
    );

    // 6. Camera Update (Promenade Third-Person Follow vs Sandbox Gallery Orbit)
    if (playActive && this.hasStartedExploring) {
      const targetFov = this.character.isRunning ? 49 : this.character.isGliding ? 51 : 45;
      if (Math.abs(this.camera.fov - targetFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.damp(this.camera.fov, targetFov, 4.5, dt);
        this.camera.updateProjectionMatrix();
      }

      this._desiredLook.set(px, this.character.position.y + 1.55, pz);
      this.followLookAt.lerp(this._desiredLook, 1 - Math.exp(-9.5 * dt));

      const cosP = Math.cos(this.followPitch);
      const sinP = Math.sin(this.followPitch);
      const sinY = Math.sin(this.followYaw);
      const cosY = Math.cos(this.followYaw);

      const cx = this.followLookAt.x + sinY * cosP * this.followDistance;
      const cz = this.followLookAt.z + cosY * cosP * this.followDistance;
      let cy = this.followLookAt.y + sinP * this.followDistance;

      // Prevent camera from dipping below hills or water surface
      const camFloor = Math.max(walkableHeightAt(cx, cz).y, WATER_LEVEL) + 0.58;
      if (cy < camFloor) cy = camFloor;

      this._desiredCamPos.set(cx, cy, cz);
      this.camera.position.lerp(this._desiredCamPos, 1 - Math.exp(-10.5 * dt));
      this.camera.lookAt(this.followLookAt);
      this.controls.target.copy(this.followLookAt);
    } else if (this.cameraAnimating) {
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
      if (
        Math.abs(turn) < 0.002 &&
        Math.abs(current.phi - goal.phi) < 0.002 &&
        Math.abs(current.radius - goal.radius) < 0.01 &&
        this.controls.target.distanceTo(this.camTargetLook) < 0.01
      ) {
        current.copy(goal);
        this.controls.target.copy(this.camTargetLook);
        this.camera.fov = this.camTargetFov;
        this.cameraAnimating = false;
      }
      this.camera.position.setFromSpherical(current).add(this.controls.target);
      this.camera.updateProjectionMatrix();
      this.controls.update(Math.min(frameTime, 1));
    } else if (!playActive) {
      this.controls.autoRotate =
        this.controls.enabled && !this.cameraAnimating && this.settings.sandboxTool === "tour";
      this.controls.update(Math.min(frameTime, 1));
    } else {
      // Opening iconic Monet painting framing before first movement
      const basePos = CAMERA_PRESETS.monet.position;
      const swayX = Math.sin(this.wind.elapsedTime * 0.45) * 0.06;
      const swayY = Math.cos(this.wind.elapsedTime * 0.36) * 0.03;
      this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, basePos.x + swayX, 3.0, dt);
      this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, basePos.y + swayY, 3.0, dt);
      this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, basePos.z, 3.0, dt);
      this.camera.lookAt(CAMERA_PRESETS.monet.target);
    }

    // Center sky dome horizontally on camera (centered at WATER_LEVEL for exact planar reflections!)
    this.skyDome.position.set(this.camera.position.x, WATER_LEVEL, this.camera.position.z);

    // 7. Render Monet Planar Water Reflection Pass (skipping micro-detail Tier 1 grass for max FPS),
    //    then Main Impressionist Canvas Pass!
    // Profiling showed the planar reflection pass costs ~25% of frame time (CPU draw submission
    // and GPU). The 512px reflection is soft, so refresh it every other frame and skip the tiny
    // far-village LOD groups whose reflections are sub-pixel.
    this._frameIndex = (this._frameIndex || 0) + 1;
    if (this._frameIndex % 2 === 0 || !this._reflectionPrimed) {
      this._reflectionPrimed = true;
      const hidden = this._reflectionHideList();
      for (let i = 0; i < hidden.length; i++) hidden[i].visible = false;
      this.foliageCarpet.setReflectionMode(true);
      this.water.renderReflection(this.renderer, this.scene, this.camera);
      this.foliageCarpet.setReflectionMode(false);
      for (let i = 0; i < hidden.length; i++) hidden[i].visible = true;
    }

    if (this.composer && !this.isSoftwareGl) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    this.telemetryAccum += dt;
    if (this.telemetryAccum >= 0.1) {
      this.telemetryAccum = 0;
      this.emitTelemetry();
    }

    this._adaptRenderScale(frameTime);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  applySettings(next) {
    const prevMode = this.settings.mode;
    this.settings = { ...this.settings, ...next };

    this.wind.setConfig({
      baseSpeed: this.settings.baseWindSpeed,
      directionDeg: this.settings.windDirectionDeg,
      turbulence: this.settings.turbulence,
    });
    if (next.weatherMode !== undefined) {
      this.weather.setWeatherMode(next.weatherMode);
    }
    if (next.timePaused !== undefined) {
      this.weather.setTimePaused(next.timePaused);
    }
    this.sharedUniforms.uBrushIntensity.value = this.settings.brushIntensity;
    this.sharedUniforms.uSunWarmth.value = this.settings.sunWarmth;
    if (this.canvasPass) {
      this.canvasPass.uniforms.uBrushIntensity.value = this.settings.brushIntensity;
      this.canvasPass.uniforms.uSunWarmth.value = this.settings.sunWarmth;
    }

    const allowOrbit = this.settings.mode === "sandbox" && this.settings.sandboxTool !== "wind";
    this.controls.enabled = allowOrbit;

    if (prevMode !== this.settings.mode) {
      if (this.settings.mode === "sandbox") {
        // Point OrbitControls around Camille's current location so player can inspect anywhere!
        this.controls.target.set(
          this.character.position.x,
          this.character.position.y + 1.45,
          this.character.position.z
        );
        this.controls.update();
      } else {
        // Entering Promenade mode
        this.cameraAnimating = false;
      }
    }
  }

  setTimeOfDay(hours) {
    this.weather.setTimeOfDay(hours);
    this.emitTelemetry();
  }

  startNewGame() {
    this.score = 0;
    this.streak = 0;
    this.windVisuals.resetCollectibles();
    this.returnToHillside();
  }

  setCameraPreset(presetId) {
    const preset = CAMERA_PRESETS[presetId];
    if (!preset) return;
    // Offset preset relative to Camille if she's explored away from origin (except 'monet' returns to hillside!)
    if (presetId === "monet") {
      this.character.resetToPaintingPose();
      this.camille.root.position.set(
        this.character.position.x,
        this.character.position.y - 0.03,
        this.character.position.z
      );
      this.camille.root.rotation.y = this.character.facingYaw;
      this.camTargetLook.copy(preset.target);
      this.camDestination.setFromVector3(preset.position.clone().sub(preset.target));
    } else {
      const offX = this.character.position.x - 0.62;
      const offZ = this.character.position.z - 0.14;
      const offY = this.character.position.y - groundHeightAt(0.62, 0.14);
      this.camTargetLook.copy(preset.target).add(new THREE.Vector3(offX, offY, offZ));
      const pos = preset.position.clone().add(new THREE.Vector3(offX, offY, offZ));
      this.camDestination.setFromVector3(pos.sub(this.camTargetLook));
    }
    this.camTargetFov = preset.fov;
    this.cameraAnimating = true;
  }

  triggerManualGust() {
    this.wind.getPrevailingVector(this._windDir2);
    const px = this.character.position.x;
    const pz = this.character.position.z;
    this.wind.triggerGustPulse(
      px - this._windDir2.x * 6.5,
      pz - this._windDir2.y * 6.5,
      this._windDir2.x,
      this._windDir2.y,
      12.5,
      7.5
    );
    for (let i = 0; i < 4; i++) {
      const side = (i - 1.5) * 1.8;
      this.windVisuals.spawnStreamlineAt(
        px - this._windDir2.x * 5.2 - this._windDir2.y * side,
        this.character.position.y + 1.4 + i * 0.45,
        pz - this._windDir2.y * 5.2 + this._windDir2.x * side
      );
    }
    this.audio.playGustSwell();
  }

  fitPortraitFrame() {
    this.camera.zoom = Math.min(1, this.camera.aspect / 0.6);
    this.camera.updateProjectionMatrix();
  }

  raycastWindPlane(clientX, clientY, out) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this._pointerNdc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this._dragPlane.constant = -(this.character.position.y + 0.9);
    this._raycaster.setFromCamera(this._pointerNdc, this.camera);
    return this._raycaster.ray.intersectPlane(this._dragPlane, out) !== null;
  }

  emitTelemetry() {
    const dirDeg = ((THREE.MathUtils.radToDeg(this.wind.currentDirectionRad) % 360) + 360) % 360;
    const px = this.character.position.x;
    const pz = this.character.position.z;
    sampleBiome(px, pz, this._biomeScratch);

    let movementState = "Poised";
    if (this.character.isGliding) movementState = "Parasol Gliding";
    else if (!this.character.grounded) movementState = "Leaping";
    else if (this.character.inWater) movementState = this.character.speedXZ > 0.3 ? "Wading" : "In Shallows";
    else if (this.character.isRunning && this.character.speedXZ > 3.2) movementState = "Running";
    else if (this.character.speedXZ > 0.35) movementState = "Strolling";

    this.onTelemetry({
      windSpeedMs: this.wind.currentSpeed,
      windDirectionDeg: dirDeg,
      beaufortLabel: WindEngine.getBeaufortLabel(this.wind.currentSpeed),
      compassLabel: WindEngine.getCompassLabel(dirDeg),
      gustIntensity: this.wind.gustIntensity,
      weatherLabel: this.weather.activeWeatherLabel,
      timePhaseLabel: this.weather.timePhaseLabel,
      clockLabel: this.weather.formatClock(),
      timeOfDay: this.weather.timeOfDay,
      rainIntensity: this.weather.rainIntensity,
      biomeLabel: this._biomeScratch.label || "Argenteuil Meadow",
      movementState,
      speedMs: this.character.speedXZ,
      onBridge: this.character.onBridge,
      bridgeStyle: this.character.bridgeStyle,
      hasStartedExploring: this.hasStartedExploring,
      score: this.score,
      bestScore: this.bestScore,
      streak: this.streak,
    });
  }

  afterDraw(cb) {
    const gl = this.renderer.getContext();
    if (typeof gl.fenceSync === "function") {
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

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("pointerup", this.handlePointerUp);
    window.removeEventListener("pointercancel", this.handlePointerUp);
    const dom = this.renderer.domElement;
    dom.removeEventListener("pointerdown", this.handlePointerDown);
    dom.removeEventListener("pointermove", this.handlePointerMove);
    dom.removeEventListener("wheel", this.handleWheel);
    dom.removeEventListener("webglcontextlost", this.handleContextLost);
    dom.removeEventListener("webglcontextrestored", this.handleContextRestored);
    this.controls.removeEventListener("start", this.handleControlsStart);
    this.controls.dispose();
    this.audio.dispose();
    this.world.dispose();
    this.foliageCarpet.dispose();
    this.water.dispose();
    this.camille.dispose();
    this.jean.dispose();
    this.windVisuals.dispose();
    this.weatherVisuals.dispose();
    this.wildlife.dispose();
    this.sunLight.shadow.dispose();
    this.skyMaterial.dispose();
    this.skyDome.geometry.dispose();
    this.textures.dispose();
    this.envTexture.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}

export { MonetSceneController };
