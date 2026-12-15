// ===========================================================================
// CORE RENDERING PIPELINE, SHADERS, HELPERS & SHARED GAME STATE
// ===========================================================================
(function () {
  'use strict';

  const DB = (window.DailyBrawl = window.DailyBrawl || {});

  DB.state = {
    gameState: 'title',
    currentScene: 'apartment',
    introPhase: 'none',
    introTimer: 0,
    alarmSfxTimer: 0,
    zzzPopupTimer: 0,
    worldMinX: 0.4,
    worldMaxX: 68.5,
    camX: 4.6,
    camLockMaxX: 16.0,
    corridorEntered: false,
    corridorWave: 0,
    corridorWaveActive: false,
    elevatorOpened: false,
    elevatorOpenProgress: 0,
    elevatorEntering: false,
    elevatorEnterTimer: 0,
    elevWave: 0,
    elevPhase: 'idle',
    elevRideTimer: 0,
    elevFloor: 6,
    elevDoorProgress: 0,
    elevScrollY: 0,
    elevExitOpened: false,
    elevExitEntering: false,
    elevExitTimer: 0,
    lobbyWave: 0,
    lobbyWaveActive: false,
    lobbyElevEnterTimer: 0,
    lobbyElevDoorProgress: 0,
    lobbyExitOpened: false,
    lobbyExitEntering: false,
    lobbyExitTimer: 0,
    streetWave: 0,
    streetWaveActive: false,
    streetExitOpened: false,
    streetExitEntering: false,
    streetExitTimer: 0,
    streetCars: [],
    trafficCars: [],
    trafficSpawnTimer: 2.0,
    trafficLastLane: 0,
    trainWave: 0,
    trainWaveActive: false,
    trainScrollX: 0,
    trainSpeed: 28,
    trainExitOpened: false,
    trainExitEntering: false,
    trainExitTimer: 0,
    cityWave: 0,
    cityWaveActive: false,
    cityExitOpened: false,
    cityExitEntering: false,
    cityExitTimer: 0,
    cityVehicles: [],
    cityVehicleTimer: 2.0,
    cityScooters: [],
    cityScooterTimer: 3.5,
    cityWreckAngle: 0,
    towerWave: 0,
    towerWaveActive: false,
    towerExitOpened: false,
    towerExitEntering: false,
    towerExitTimer: 0,
    towerBuffer: null,
    towerGateCooldown: 0,
    grandElevWave: 0,
    grandElevPhase: 'idle',
    grandElevRideTimer: 0,
    grandElevFloor: 1,
    grandElevDisplayFloor: 1,
    grandElevDoorProgress: 0,
    grandElevScrollY: 0,
    grandElevSpeed: 42,
    grandElevExitOpened: false,
    grandElevExitEntering: false,
    grandElevExitTimer: 0,
    grandElevEventTimer: 6.5,
    grandElevEvent: 'none',
    grandElevEventDur: 0,
    grandElevGravityMult: 1.0,
    entranceWave: 0,
    entranceWaveActive: false,
    entranceExitOpened: false,
    entranceExitEntering: false,
    entranceExitTimer: 0,
    entranceChairs: [],
    entranceLaserPhase: 0,
    entranceVendingCooldown: 0,
    officeExitOpened: false,
    officeExitEntering: false,
    officeExitTimer: 0,
    aptCorgiActive: false,
    aptCorgi: null,
    aptCorgiTimer: 2.5,
    aptNeighborThrowTimer: 4.5,
    aptBagBonusDropped: false,
    elevSlipTimer: 5.5,
    elevIntercomCooldown: 0,
    lobbyCart: null,
    lobbyCartTimer: 4.5,
    lobbySoapZones: [],
    streetSeagulls: [],
    streetSeagullTimer: 4.5,
    streetSteamTimer: 4.0,
    trainEventTimer: 6.0,
    trainTunnelTimer: 0,
    trainTrolley: null,
    officeChairs: [],
    officeCopierCooldown: 0,
    officeDropTimer: 5.5,
    bossWaveActive: false,
    bossPhase2: false,
    bossLaserState: 'idle',
    bossLaserTimer: 4.5,
    bossLaserX: 14,
    bossLaserZ: 0.2,
    bossDroneTimer: 7.0,
    bossDrone: null,
    bossChairs: [],
    bossVictoryTimer: 0,
    player: null,
    enemies: [],
    currentWave: 0,
    waveActive: false,
    shakeTime: 0,
    shakeMag: 0,
    hitstopTimer: 0,
    score: 0,
    lives: 3,
    credits: 2,
    comboCount: 0,
    maxCombo: 0,
    comboResetTimer: 0,
    lastHitEnemy: null,
    touchRunActive: false,
    runPointerId: null,
    comboTextMesh: null,
    comboTextValue: 0,
    spectacles: {},
  };

  DB.ALARM_DURATION = 1.45;
  DB.WAKEUP_DURATION = 0.78;

  DB.keys = { left: false, right: false, up: false, down: false, run: false };
  DB.analogStick = { x: 0, y: 0, active: false, pointerId: null };

  DB.props = [];
  DB.pickups = [];
  DB.projectiles = [];
  DB.vfxList = [];
  DB.ambientPapers = [];

  // 2. CRISP COMIC CEL-SHADED GLSL PIPELINE (ARCADE 2.5D BEAT-'EM-UP)
  // =========================================================================
  const LANE_MIN_Z = -1.75;
  const LANE_MAX_Z = 3.65;
  const INK_HEX = 0x161a24;
  const REFLECTION_GROUND_COLOR = new THREE.Color(0x59636f);

  const gameContainer = document.getElementById('game-container');
  const canvas = document.getElementById('game-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputEncoding = THREE.LinearEncoding;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const skyBgColor = new THREE.Color(0x9ec4dc);
  scene.background = skyBgColor;

  // Dedicated layer for comic sound texts & combo callouts rendered BEHIND characters!
  const comicTextScene = new THREE.Scene();
  const comicTextGroup = new THREE.Group();
  comicTextScene.add(comicTextGroup);

  // Classic 2.5D Arcade Camera showing ceiling fluorescent fixtures, cubicles, carpet lane & foreground desks
  const camera = new THREE.PerspectiveCamera(31, window.innerWidth / window.innerHeight, 0.5, 160);
  camera.position.set(5, 4.25, 14.2);
  camera.lookAt(5, 1.95, -0.4);

  // Automatic Landscape View (syncs cleanly with GameHub outer framework so we never double-rotate!)
  let allowAutoLandscape = true;
  function tryLockNativeLandscape() {
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (e) {}
  }

  function syncLandscapeMode() {
    const isPortrait = window.innerHeight > window.innerWidth;
    const shouldRotate = allowAutoLandscape && isPortrait;
    gameContainer.classList.toggle('force-landscape', shouldRotate);
  }

  window.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'gamehub-landscape-state') {
      // When outer framework explicitly toggles landscape off, allow portrait; otherwise default to landscape
      allowAutoLandscape = data.forcedPortrait ? false : true;
      handleResize();
    }
  });

  if (window.parent && window.parent !== window) {
    try {
      window.parent.postMessage({ type: 'gamehub-prefer-landscape', landscape: true }, '*');
    } catch (e) {}
  }

  function handleResize() {
    syncLandscapeMode();
    const w = Math.max(1, gameContainer.clientWidth || window.innerWidth);
    const h = Math.max(1, gameContainer.clientHeight || window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => setTimeout(handleResize, 60));
  handleResize();

  // Overhead office fluorescent + right-side window daylight setup (high contrast!)
  const dirLight = new THREE.DirectionalLight(0xfff5e0, 0.72);
  dirLight.position.set(16, 20, 9);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 65;
  dirLight.shadow.camera.left = -20;
  dirLight.shadow.camera.right = 20;
  dirLight.shadow.camera.top = 14;
  dirLight.shadow.camera.bottom = -14;
  dirLight.shadow.bias = -0.0005;
  scene.add(dirLight);
  scene.add(dirLight.target);
  scene.add(new THREE.HemisphereLight(0xd8ebff, 0x26354a, 0.56));

  // Dramatic upper-right window + overhead fluorescent key light for crisp light/shadow planes!
  const KEY_LIGHT_DIR = new THREE.Vector3(0.56, 0.74, 0.37).normalize();
  const inkLineMat = new THREE.LineBasicMaterial({ color: INK_HEX });
  const faintInkMat = new THREE.LineBasicMaterial({ color: 0x263040 });

  // High-Contrast Graphic-Novel 3-Band Cel-Shader with Ground AO, Specular & Crisp Rim
  const CEL_VERT = `
    varying vec3 vNormalW;
    varying vec3 vWorldPos;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      vNormalW = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `;

  const CEL_FRAG = `
    uniform vec3 uColor;
    uniform sampler2D uMap;
    uniform float uHasMap;
    uniform vec3 uLightDir;
    uniform vec3 uShadowTint;
    uniform vec3 uRimColor;
    uniform float uRimStrength;
    uniform float uSpecStrength;
    uniform float uSpecPower;
    uniform float uReflectionStrength;
    uniform vec3 uSkyColor;
    uniform vec3 uGroundColor;
    uniform float uFlash;
    uniform float uEmissive;
    uniform float uEnvAO;
    uniform float uAlpha;
    varying vec3 vNormalW;
    varying vec3 vWorldPos;
    varying vec2 vUv;

    void main() {
      vec3 base = uColor;
      if (uHasMap > 0.5) {
        vec4 tex = texture2D(uMap, vUv);
        base *= tex.rgb;
      }

      vec3 N = normalize(vNormalW);
      vec3 L = normalize(uLightDir);
      vec3 V = normalize(cameraPosition - vWorldPos);
      float NdotL = dot(N, L);

      // High-contrast graphic-novel 3-band cel-shading (deep cool shadow vs crisp lit highlight!)
      float shadowBand = smoothstep(0.06, 0.14, NdotL);
      float highBand   = smoothstep(0.54, 0.62, NdotL);

      vec3 deepShadow = base * uShadowTint;
      vec3 midTone    = base * vec3(0.95, 0.96, 0.99);
      vec3 litTone    = min(vec3(1.0), base * vec3(1.13, 1.11, 1.05));

      vec3 col = mix(deepShadow, midTone, shadowBand);
      col = mix(col, litTone, highBand);

      // Ground & depth ambient occlusion for rich architectural light-dark contrast
      if (uEnvAO > 0.01) {
        float floorAO = smoothstep(0.0, 0.72, vWorldPos.y);
        float backDark = smoothstep(-4.8, -1.8, vWorldPos.z);
        float aoFactor = mix(1.0, (0.70 + 0.30 * floorAO) * (0.86 + 0.14 * backDark), uEnvAO);
        col *= aoFactor;
      }

      // Crisp comic specular highlight band
      if (uSpecStrength > 0.01) {
        vec3 H = normalize(L + V);
        float spec = pow(max(dot(N, H), 0.0), uSpecPower);
        float specBand = smoothstep(0.50, 0.57, spec);
        float softSpec = pow(max(dot(N, H), 0.0), max(3.0, uSpecPower * 0.32));
        col += vec3(1.0, 0.98, 0.92) * (specBand + softSpec * 0.16) * uSpecStrength;
      }

      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);
      if (uReflectionStrength > 0.01) {
        vec3 R = reflect(-V, N);
        float skyBlend = smoothstep(-0.18, 0.52, R.y);
        vec3 skyReflection = uSkyColor * (0.82 + 0.18 * max(R.y, 0.0));
        vec3 groundReflection = uGroundColor * (0.76 + 0.24 * max(dot(R, -L), 0.0));
        float sunReflection = pow(max(dot(R, L), 0.0), 18.0);
        skyReflection += vec3(1.0, 0.93, 0.76) * sunReflection * 0.16;
        vec3 environmentReflection = mix(groundReflection, skyReflection, skyBlend);
        float reflectionFactor = 0.28 + 0.72 * fresnel;
        col = mix(col, environmentReflection, reflectionFactor * uReflectionStrength);
      }

      // Crisp Fresnel rim light along lit silhouettes
      if (uRimStrength > 0.01) {
        float rimBand = smoothstep(0.46, 0.56, fresnel) * smoothstep(-0.15, 0.45, NdotL + 0.25);
        col += uRimColor * rimBand * uRimStrength;
      }

      // Emissive lift for glowing accents
      col += base * uEmissive;

      // Crisp comic hit-flash (preserves clothing contrast)
      col = mix(col, min(vec3(1.0), col * 1.45 + vec3(0.42, 0.14, 0.10)), uFlash * 0.72);

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), uAlpha);
    }
  `;

  // Crisp Ink Inverted-Hull Outline Shader
  const OUTLINE_VERT = `
    uniform float uThickness;
    void main() {
      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      float distScale = clamp(-mvPos.z * 0.064, 0.65, 1.45);
      vec3 extruded = position + normalize(normal) * (uThickness * distScale);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(extruded, 1.0);
    }
  `;
  const OUTLINE_FRAG = `
    uniform vec3 uInkColor;
    void main() {
      gl_FragColor = vec4(uInkColor, 1.0);
    }
  `;

  const charOutlineMat = new THREE.ShaderMaterial({
    vertexShader: OUTLINE_VERT,
    fragmentShader: OUTLINE_FRAG,
    uniforms: { uThickness: { value: 0.0165 }, uInkColor: { value: new THREE.Color(INK_HEX) } },
    side: THREE.BackSide
  });

  const thinOutlineMat = new THREE.ShaderMaterial({
    vertexShader: OUTLINE_VERT,
    fragmentShader: OUTLINE_FRAG,
    uniforms: { uThickness: { value: 0.0095 }, uInkColor: { value: new THREE.Color(INK_HEX) } },
    side: THREE.BackSide
  });

  function createStylizedMat(color, opts = {}) {
    return new THREE.ShaderMaterial({
      vertexShader: CEL_VERT,
      fragmentShader: CEL_FRAG,
      uniforms: {
        uColor:        { value: new THREE.Color(color) },
        uMap:          { value: opts.map || null },
        uHasMap:       { value: opts.map ? 1.0 : 0.0 },
        uLightDir:     { value: KEY_LIGHT_DIR },
        uShadowTint:   { value: new THREE.Color(opts.shadowTint || 0x556787) },
        uRimColor:     { value: new THREE.Color(opts.rimColor || 0xfff0cc) },
        uRimStrength:  { value: opts.rimStrength !== undefined ? opts.rimStrength : 0.28 },
        uSpecStrength: { value: opts.specStrength !== undefined ? opts.specStrength : 0.28 },
        uSpecPower:    { value: opts.specPower || 24.0 },
        uReflectionStrength: { value: opts.reflectionStrength !== undefined ? opts.reflectionStrength : 0.20 },
        uSkyColor:     { value: skyBgColor },
        uGroundColor:  { value: REFLECTION_GROUND_COLOR },
        uFlash:        { value: 0.0 },
        uEmissive:     { value: opts.emissive || 0.0 },
        uEnvAO:        { value: opts.envAO !== undefined ? opts.envAO : 0.0 },
        uAlpha:        { value: opts.alpha !== undefined ? opts.alpha : 1.0 }
      },
      transparent: Boolean(opts.transparent),
      depthWrite: opts.depthWrite !== undefined ? opts.depthWrite : true,
      side: opts.side || THREE.FrontSide
    });
  }

  function addHullOutline(mesh, thin = false) {
    const outline = new THREE.Mesh(mesh.geometry, thin ? thinOutlineMat : charOutlineMat);
    mesh.add(outline);
    return mesh;
  }

  function addComicEdges(mesh, threshold = 22, faint = false) {
    const edges = new THREE.EdgesGeometry(mesh.geometry, threshold);
    const line = new THREE.LineSegments(edges, faint ? faintInkMat : inkLineMat);
    mesh.add(line);
    return mesh;
  }

  function makeEnvBox(w, h, d, color, opts = {}) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = createStylizedMat(color, Object.assign({
      rimStrength: 0.10,
      specStrength: 0.10,
      shadowTint: 0x566982,
      envAO: 0.72
    }, opts));
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = opts.castShadow !== false;
    mesh.receiveShadow = true;
    if (opts.edges !== false) addComicEdges(mesh, opts.edgeThreshold || 20, opts.faintEdges);
    return mesh;
  }

  // Safe Lathe helper: ALWAYS sorts points bottom-to-top so normals point OUTWARD!
  function makeLathePart(points2D, segs, mat, thinOutline = false, scaleXYZ = null) {
    const sorted = points2D.slice();
    if (sorted.length >= 2 && sorted[0][1] > sorted[sorted.length - 1][1]) {
      sorted.reverse();
    }
    const pts = sorted.map((p) => new THREE.Vector2(Math.max(0.001, p[0]), p[1]));
    const geo = new THREE.LatheGeometry(pts, segs);
    if (scaleXYZ) geo.scale(scaleXYZ[0], scaleXYZ[1], scaleXYZ[2]);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    addHullOutline(mesh, thinOutline);
    return mesh;
  }

  // =========================================================================
  // 3. HIGH-CRAFT PROCEDURAL CANVAS2D TEXTURES (FACES, UNIFORMS, PORTRAITS)
  // =========================================================================
  const MAX_ANISO = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  function makeCanvasTex(w, h, drawFn, flipY = true) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.flipY = flipY;
    tex.anisotropy = MAX_ANISO;
    tex.needsUpdate = true;
    return tex;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
    const entitiesGroup = new THREE.Group();
    scene.add(entitiesGroup);

  const envGroup = new THREE.Group();
  scene.add(envGroup);
  const officeEnvGroup = new THREE.Group();
  officeEnvGroup.visible = false;
  envGroup.add(officeEnvGroup);
  const apartmentEnvGroup = new THREE.Group();
  envGroup.add(apartmentEnvGroup);
  const elevatorEnvGroup = new THREE.Group();
  elevatorEnvGroup.visible = false;
  envGroup.add(elevatorEnvGroup);
  const lobbyEnvGroup = new THREE.Group();
  lobbyEnvGroup.visible = false;
  envGroup.add(lobbyEnvGroup);
  const streetEnvGroup = new THREE.Group();
  streetEnvGroup.visible = false;
  envGroup.add(streetEnvGroup);
  const trainEnvGroup = new THREE.Group();
  trainEnvGroup.visible = false;
  envGroup.add(trainEnvGroup);
  const cityPlazaEnvGroup = new THREE.Group();
  cityPlazaEnvGroup.visible = false;
  envGroup.add(cityPlazaEnvGroup);
  const towerHallEnvGroup = new THREE.Group();
  towerHallEnvGroup.visible = false;
  envGroup.add(towerHallEnvGroup);
  const grandElevatorEnvGroup = new THREE.Group();
  grandElevatorEnvGroup.visible = false;
  envGroup.add(grandElevatorEnvGroup);
  const officeEntranceEnvGroup = new THREE.Group();
  officeEntranceEnvGroup.visible = false;
  envGroup.add(officeEntranceEnvGroup);
  const bossRoomEnvGroup = new THREE.Group();
  bossRoomEnvGroup.visible = false;
  envGroup.add(bossRoomEnvGroup);

  Object.assign(DB, {
    LANE_MIN_Z,
    LANE_MAX_Z,
    INK_HEX,
    gameContainer,
    canvas,
    renderer,
    scene,
    skyBgColor,
    comicTextScene,
    comicTextGroup,
    camera,
    dirLight,
    envGroup,
    officeEnvGroup,
    apartmentEnvGroup,
    elevatorEnvGroup,
    lobbyEnvGroup,
    streetEnvGroup,
    trainEnvGroup,
    cityPlazaEnvGroup,
    towerHallEnvGroup,
    grandElevatorEnvGroup,
    officeEntranceEnvGroup,
    bossRoomEnvGroup,
    entitiesGroup,
    tryLockNativeLandscape,
    createStylizedMat,
    addHullOutline,
    addComicEdges,
    makeEnvBox,
    makeLathePart,
    makeCanvasTex,
    roundRect,
  });
})();
