/**
 * LandStranding Main Bootstrap, HDR MSAA Post-Processing Pipeline,
 * Third-Person Camera, Input Controller, HUD Wiring & Verification API.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

import { clamp, mix } from './noise.js';
import {
  DEFAULT_SEED_STR,
  setWorldSeed,
  getWorldSeed,
  getCellFeatures,
  getCellCaves,
  getRiverCavesInZRange,
  getTerrainHeight,
  sampleCaveState,
  resolveCaveCollision,
  resolveCaveCameraPos,
  getRiverCaveState,
  sampleLake,
  getActiveLakesAround,
  getOriginLakes,
  findLakeOverlook,
  findVolcanoOverlook,
  findNearestCaveOverlook,
  findSpawnPosition
} from './world.js';
import { createTextureLibrary } from './textures.js';
import { ATMO_UNIFORMS, createSkyDome, createEnvironmentController, createSnowTracks } from './atmosphere.js';
import { createWeatherFX } from './weather_fx.js';
import { createTerrainSystem } from './terrain.js';
import { createWaterSystem } from './water.js';
import { createLandmarkSystem } from './landmarks.js';
import { createPorter } from './character.js';
import { createMotorcycleSystem } from './motorcycle.js';
import { createAudioSystem } from './audio.js';
import { createSurvivalSystem } from './survival.js';

// 1. Renderer & Scene Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.35, 16000);

const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
let dpr = Math.min(window.devicePixelRatio || 1, 1.0);
renderer.setPixelRatio(dpr);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
container.appendChild(renderer.domElement);

// 2. Optimized Single-Pass 2x MSAA HDR Composer + Selective Low-Res Planar Lake Reflection (ZERO SSR Ghosting, High FPS!)
const rtW = Math.max(1, Math.floor(window.innerWidth * dpr));
const rtH = Math.max(1, Math.floor(window.innerHeight * dpr));

const IS_MOBILE_PRIMARY = (
  (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches) ||
  (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '') && navigator.maxTouchPoints > 0)
);

function createComposerTarget(w, h, samples, withDepth) {
  const opts = {
    type: THREE.HalfFloatType,
    samples
  };
  if (withDepth) {
    const depthTex = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    depthTex.minFilter = THREE.NearestFilter;
    depthTex.magFilter = THREE.NearestFilter;
    opts.depthTexture = depthTex;
  }
  return new THREE.WebGLRenderTarget(w, h, opts);
}

let msaaTarget = createComposerTarget(rtW, rtH, IS_MOBILE_PRIMARY ? 0 : 2, !IS_MOBILE_PRIMARY);

let activeMobileMode = IS_MOBILE_PRIMARY;

// Lightweight planar mirror reflection RT (scales with active render resolution -> fast even at 240p!)
function calcReflSize(w, h, isMob = activeMobileMode) {
  const aspect = w / Math.max(h, 1);
  const maxW = isMob ? 360 : 640;
  const rw = Math.min(maxW, Math.max(200, Math.round(w * 0.42)));
  const rh = Math.max(112, Math.round(rw / Math.max(aspect, 0.5)));
  return [rw, rh];
}
const [initReflW, initReflH] = calcReflSize(window.innerWidth, window.innerHeight);
const reflRT = new THREE.WebGLRenderTarget(initReflW, initReflH, {
  type: THREE.HalfFloatType,
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
  depthBuffer: true,
  samples: 0
});

const reflCam = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.35, 16000);
const reflSkyScene = new THREE.Scene();
let reflSkyMesh = null;

const _BIAS_MAT = new THREE.Matrix4().set(
  0.5, 0.0, 0.0, 0.5,
  0.0, 0.5, 0.0, 0.5,
  0.0, 0.0, 0.5, 0.5,
  0.0, 0.0, 0.0, 1.0
);
const _reflMatrix = new THREE.Matrix4();
const _camWorldPos = new THREE.Vector3();
const _camFwd = new THREE.Vector3();
const _camTargetW = new THREE.Vector3();
const _reflTargetW = new THREE.Vector3();
const _reflPlane = new THREE.Plane();
const _reflPlaneNorm = new THREE.Vector3(0, 1, 0);
const _clipVec = new THREE.Vector4();
const _qVec = new THREE.Vector4();

let lastSceneCalls = 0;
let lastSceneTris = 0;
let lastReflRendered = false;
let hasValidReflTex = false;
let shadowMapWarmed = false;

const _reflProjPt = new THREE.Vector3();
const _reflViewPt = new THREE.Vector3();
let reflSuppressedByShelter = false;
let reflFrameSeq = 0;

const planarLakePass = {
  enabled: true,
  needsSwap: false,
  clear: true,
  renderToScreen: false,
  setSize(w, h) {
    const [rw, rh] = calcReflSize(w, h);
    reflRT.setSize(rw, rh);
  },
  render(r, writeBuffer, readBuffer) {
    // Update world matrices once per rendered frame instead of twice across reflection + main camera passes
    const prevAutoWorld = scene.matrixWorldAutoUpdate;
    scene.updateMatrixWorld();
    scene.matrixWorldAutoUpdate = false;
    camera.updateMatrixWorld();

    // Step 1: Frustum-check visible lakes — skip planar reflection pass completely when obstructed, disabled, or no lake is in view
    const visLake = !reflSuppressedByShelter && qualityState.reflections && waterSys
      ? waterSys.getBestVisibleLake(camera)
      : null;
    if (visLake && camera.position.y > visLake.waterY + 0.15) {
      const waterY = visLake.waterY;

      // Compute exact screen-space NDC bounds of the lake when all perimeter points are in front of the near plane
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      let allInFront = true;
      let anyInFront = false;
      const extRx = visLake.rx * 1.60;
      const extRz = visLake.rz * 1.60;
      for (let si = -1; si <= 1; si++) {
        for (let sj = -1; sj <= 1; sj++) {
          if (si === 0 && sj === 0) continue;
          const lx = si * extRx;
          const lz = sj * extRz;
          _reflProjPt.set(
            visLake.cx + lx * visLake.cosR - lz * visLake.sinR,
            waterY,
            visLake.cz + lx * visLake.sinR + lz * visLake.cosR
          );
          const viewZ = _reflViewPt.copy(_reflProjPt).applyMatrix4(camera.matrixWorldInverse).z;
          if (viewZ >= -camera.near) {
            allInFront = false;
          } else {
            anyInFront = true;
            _reflProjPt.project(camera);
            if (_reflProjPt.x < minX) minX = _reflProjPt.x;
            if (_reflProjPt.x > maxX) maxX = _reflProjPt.x;
            if (_reflProjPt.y < minY) minY = _reflProjPt.y;
            if (_reflProjPt.y > maxY) maxY = _reflProjPt.y;
          }
        }
      }

      if (!anyInFront || (allInFront && (maxX < -1.0 || minX > 1.0 || maxY < -1.0 || minY > 1.0))) {
        if (waterSys) waterSys.updateLakeUniforms(null, null, 16.5, false);
        lastReflRendered = false;
      } else {
        const lakeCamDist = Math.max(0.0, Math.hypot(visLake.cx - camera.position.x, visLake.cz - camera.position.z) - visLake.avgR);
        reflFrameSeq++;
        // Distant lakes (>85m) change sub-pixel per frame: refresh every 2nd frame while reusing last mirror RT cleanly
        if (hasValidReflTex && lakeCamDist > 85.0 && (reflFrameSeq & 1) === 1) {
          lastReflRendered = false;
          r.setRenderTarget(this.renderToScreen ? null : readBuffer);
          r.autoClear = true;
          r.clear(true, true, true);
          r.render(scene, camera);
          lastSceneCalls = r.info.render.calls;
          lastSceneTris = r.info.render.triangles;
          scene.matrixWorldAutoUpdate = prevAutoWorld;
          return;
        }
        const rw = reflRT.width;
        const rh = reflRT.height;
        let sx = 0, sy = 0, sw = rw, sh = rh;
        if (allInFront) {
          const padNdc = 0.18;
          const rMinX = clamp(minX - padNdc, -1.0, 1.0);
          const rMaxX = clamp(maxX + padNdc, -1.0, 1.0);
          const rMinY = clamp(-maxY - padNdc, -1.0, 1.0);
          const rMaxY = clamp(-minY + padNdc, -1.0, 1.0);
          sx = Math.max(0, Math.floor((rMinX * 0.5 + 0.5) * rw));
          sy = Math.max(0, Math.floor((rMinY * 0.5 + 0.5) * rh));
          const ex = Math.min(rw, Math.ceil((rMaxX * 0.5 + 0.5) * rw));
          const ey = Math.min(rh, Math.ceil((rMaxY * 0.5 + 0.5) * rh));
          sw = Math.max(1, ex - sx);
          sh = Math.max(1, ey - sy);
        }

        _camWorldPos.setFromMatrixPosition(camera.matrixWorld);
        _camFwd.set(0, 0, -1).applyQuaternion(camera.quaternion);
        _camTargetW.copy(_camWorldPos).add(_camFwd);

        // Exact mirrored reflection camera across horizontal plane y = waterY (right-handed, zero inverted culling!)
        reflCam.fov = camera.fov;
        reflCam.aspect = camera.aspect;
        reflCam.near = camera.near;
        reflCam.far = camera.far;
        reflCam.position.set(_camWorldPos.x, 2.0 * waterY - _camWorldPos.y, _camWorldPos.z);
        _reflTargetW.set(_camTargetW.x, 2.0 * waterY - _camTargetW.y, _camTargetW.z);
        reflCam.up.set(0, 1, 0);
        reflCam.lookAt(_reflTargetW);
        reflCam.updateMatrixWorld();
        reflCam.updateProjectionMatrix();

        // Store non-oblique projection-view-bias matrix for exact pixel alignment in lake shader
        _reflMatrix.copy(_BIAS_MAT).multiply(reflCam.projectionMatrix).multiply(reflCam.matrixWorldInverse);

        // Step 1a: Clear full reflRT first, then scissor to lake reflection footprint & render Sky Dome with full far plane
        const prevToneMapping = r.toneMapping;
        r.toneMapping = THREE.NoToneMapping;
        r.setRenderTarget(reflRT);
        r.setScissorTest(false);
        r.autoClear = true;
        r.clear(true, true, true);
        if (allInFront) {
          r.setScissorTest(true);
          r.setScissor(sx, sy, sw, sh);
        }
        if (reflSkyMesh) {
          reflSkyMesh.position.copy(reflCam.position);
          reflSkyMesh.updateMatrixWorld();
          r.render(reflSkyScene, reflCam);
        }

        // Preserve full camera far plane so distant snow peaks behind far lakes render cleanly into reflRT
        reflCam.far = camera.far;
        reflCam.updateProjectionMatrix();

        // Step 1b: Apply Lengyel's oblique near-plane clip (y >= waterY - 0.14) so underwater terrain never blocks the mirror camera!
        _reflPlane.set(_reflPlaneNorm, -waterY + 0.14);
        _reflPlane.applyMatrix4(reflCam.matrixWorldInverse);
        if (_reflPlane.constant < -0.02) {
          _clipVec.set(_reflPlane.normal.x, _reflPlane.normal.y, _reflPlane.normal.z, _reflPlane.constant);
          const pe = reflCam.projectionMatrix.elements;
          _qVec.set(
            (Math.sign(_clipVec.x) + pe[8]) / pe[0],
            (Math.sign(_clipVec.y) + pe[9]) / pe[5],
            -1.0,
            (1.0 + pe[10]) / pe[14]
          );
          const denom = _clipVec.dot(_qVec);
          if (Math.abs(denom) > 1e-5) {
            _clipVec.multiplyScalar(2.0 / denom);
            pe[2] = _clipVec.x;
            pe[6] = _clipVec.y;
            pe[10] = _clipVec.z + 1.0;
            pe[14] = _clipVec.w;
          }
        }

        // Step 1c: Selective low-LOD reflection render — skip lakes, clutter, distant boulders, rain VFX & shadow-map rebuild
        const prevShadowAuto = r.shadowMap.autoUpdate;
        if (shadowMapWarmed) r.shadowMap.autoUpdate = false;
        skyDome.mesh.visible = false;
        waterSys.setLakesVisible(false);
        terrainSys.setReflectionMode(true);
        weatherFX.setVisible(false);

        r.autoClear = false;
        r.render(scene, reflCam);

        r.setScissorTest(false);
        skyDome.mesh.visible = true;
        waterSys.setLakesVisible(true);
        terrainSys.setReflectionMode(false);
        weatherFX.setVisible(true);
        r.shadowMap.autoUpdate = prevShadowAuto;
        r.toneMapping = prevToneMapping;
        shadowMapWarmed = true;

        waterSys.updateLakeUniforms(reflRT.texture, _reflMatrix, waterY, true);
        lastReflRendered = true;
        hasValidReflTex = true;
      }
    } else {
      if (waterSys) waterSys.updateLakeUniforms(null, null, 16.5, false);
      lastReflRendered = false;
      hasValidReflTex = false;
    }

    // Step 2: Single-pass main scene render directly into 2x MSAA HDR composer buffer (zero depth-copy overhead!)
    r.setRenderTarget(this.renderToScreen ? null : readBuffer);
    r.autoClear = true;
    r.clear(true, true, true);
    r.render(scene, camera);
    lastSceneCalls = r.info.render.calls;
    lastSceneTris = r.info.render.triangles;
    scene.matrixWorldAutoUpdate = prevAutoWorld;
  }
};

function renderSceneFrame() {
  if (!qualityState.bloom && !qualityState.msaa && !qualityState.ssao) {
    // Direct-to-screen fast path: skips HalfFloatType offscreen FBO + resolvePass (huge Mali/mobile bandwidth win!)
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = mix(1.06, 1.38, ATMO_UNIFORMS.uNightFactor.value);
    planarLakePass.renderToScreen = true;
    planarLakePass.render(renderer, null, null);
    planarLakePass.renderToScreen = false;
    return;
  }
  renderer.toneMapping = THREE.NoToneMapping;
  composer.render();
}

const composer = new EffectComposer(renderer, msaaTarget);
composer.addPass(planarLakePass);

// Half-Resolution Depth-Based Screen-Space Ambient Occlusion (SSAO) + Cross-Bilateral Blur Pass
const ssaoPass = (() => {
  const aoOpts = {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: false
  };
  const initAoW = Math.max(16, Math.floor(rtW * 0.5));
  const initAoH = Math.max(16, Math.floor(rtH * 0.5));
  const aoRT = new THREE.WebGLRenderTarget(initAoW, initAoH, aoOpts);
  const aoBlurRT = new THREE.WebGLRenderTarget(initAoW, initAoH, aoOpts);
  const quadScene = new THREE.Scene();
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const vs = /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  const ssaoMat = new THREE.ShaderMaterial({
    uniforms: {
      tDepth: { value: null },
      uInvProj: { value: new THREE.Matrix4() },
      uProj: { value: new THREE.Matrix4() },
      uDepthTexel: { value: new THREE.Vector2(1 / rtW, 1 / rtH) },
      uRadius: { value: 1.25 },
      uStrength: { value: 1.0 }
    },
    vertexShader: vs,
    fragmentShader: /* glsl */`
      uniform sampler2D tDepth;
      uniform mat4 uInvProj;
      uniform mat4 uProj;
      uniform vec2 uDepthTexel;
      uniform float uRadius;
      uniform float uStrength;
      varying vec2 vUv;

      float ign(vec2 p) {
        return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
      }

      vec3 getViewPos(vec2 uv, float depth) {
        vec4 ndc = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        vec4 vp = uInvProj * ndc;
        return vp.xyz / vp.w;
      }

      vec3 reconstructViewNormal(vec2 uv, float d0, vec3 p0) {
        vec2 dxUv = vec2(uDepthTexel.x, 0.0);
        vec2 dyUv = vec2(0.0, uDepthTexel.y);
        float dL = texture2D(tDepth, uv - dxUv).x;
        float dR = texture2D(tDepth, uv + dxUv).x;
        float dD = texture2D(tDepth, uv - dyUv).x;
        float dU = texture2D(tDepth, uv + dyUv).x;
        vec3 dPdx = (abs(dR - d0) < abs(d0 - dL))
          ? (getViewPos(uv + dxUv, dR) - p0)
          : (p0 - getViewPos(uv - dxUv, dL));
        vec3 dPdy = (abs(dU - d0) < abs(d0 - dD))
          ? (getViewPos(uv + dyUv, dU) - p0)
          : (p0 - getViewPos(uv - dyUv, dD));
        vec3 n = cross(dPdx, dPdy);
        float len2 = dot(n, n);
        if (len2 < 1e-10) return vec3(0.0, 0.0, 1.0);
        n *= inversesqrt(len2);
        if (dot(n, -p0) < 0.0) n = -n;
        return n;
      }

      void main() {
        float d0 = texture2D(tDepth, vUv).x;
        if (d0 >= 0.99995) {
          gl_FragColor = vec4(1.0);
          return;
        }
        vec3 viewPos = getViewPos(vUv, d0);
        float distFade = 1.0 - smoothstep(45.0, 115.0, -viewPos.z);
        if (distFade <= 0.001) {
          gl_FragColor = vec4(1.0);
          return;
        }
        vec3 viewNormal = reconstructViewNormal(vUv, d0, viewPos);
        vec3 upVec = abs(viewNormal.z) < 0.99 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
        vec3 tangent = normalize(cross(upVec, viewNormal));
        vec3 bitangent = cross(viewNormal, tangent);

        float baseAngle = ign(gl_FragCoord.xy) * 6.2831853;
        float occlusion = 0.0;
        for (int i = 0; i < 8; i++) {
          float fi = float(i);
          float r = sqrt((fi + 0.5) / 8.0);
          float theta = fi * 2.39996323 + baseAngle;
          float zH = mix(0.18, 1.0, fract(fi * 0.61803399 + baseAngle * 0.15915494));
          float xyScale = sqrt(max(0.0, 1.0 - zH * zH));
          vec3 sampleDir = tangent * (cos(theta) * xyScale) + bitangent * (sin(theta) * xyScale) + viewNormal * zH;
          float sampleDist = uRadius * (0.10 + 0.90 * r * r);
          vec3 samplePos = viewPos + sampleDir * sampleDist;

          vec4 clip = uProj * vec4(samplePos, 1.0);
          vec2 sampleUv = (clip.xy / clip.w) * 0.5 + 0.5;
          if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) continue;

          float sd = texture2D(tDepth, sampleUv).x;
          if (sd >= 0.99995) continue;

          vec3 occluderPos = getViewPos(sampleUv, sd);
          vec3 v = occluderPos - viewPos;
          float dLen = length(v);
          if (dLen > 0.03 && dLen < uRadius) {
            float cosT = dot(v / dLen, viewNormal);
            float contrib = max(0.0, cosT - 0.15);
            float falloff = 1.0 - smoothstep(uRadius * 0.30, uRadius, dLen);
            occlusion += contrib * falloff;
          }
        }
        float ao = 1.0 - clamp((occlusion / 8.0) * 2.55, 0.0, 1.0);
        ao = pow(ao, 1.30);
        ao = mix(1.0, ao, distFade * uStrength);
        gl_FragColor = vec4(ao, ao, ao, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false
  });

  const aoBlurMat = new THREE.ShaderMaterial({
    uniforms: {
      tAO: { value: null },
      tDepth: { value: null },
      uInvProj: { value: new THREE.Matrix4() },
      uDir: { value: new THREE.Vector2() }
    },
    vertexShader: vs,
    fragmentShader: /* glsl */`
      uniform sampler2D tAO;
      uniform sampler2D tDepth;
      uniform mat4 uInvProj;
      uniform vec2 uDir;
      varying vec2 vUv;

      float getViewZ(float d) {
        vec4 vp = uInvProj * vec4(0.0, 0.0, d * 2.0 - 1.0, 1.0);
        return vp.z / vp.w;
      }

      void main() {
        float d0 = texture2D(tDepth, vUv).x;
        if (d0 >= 0.99995) {
          gl_FragColor = vec4(1.0);
          return;
        }
        float z0 = getViewZ(d0);
        float sum = 0.0;
        float wSum = 0.0;
        for (int i = -4; i <= 4; i++) {
          float fi = float(i);
          vec2 suv = clamp(vUv + uDir * fi, 0.0, 1.0);
          float di = texture2D(tDepth, suv).x;
          if (di >= 0.99995) continue;
          float zi = getViewZ(di);
          float w = exp(-(fi * fi) / 8.0) * exp(-abs(zi - z0) * 3.0);
          sum += texture2D(tAO, suv).r * w;
          wSum += w;
        }
        float res = (wSum > 1e-5) ? (sum / wSum) : texture2D(tAO, vUv).r;
        gl_FragColor = vec4(res, res, res, 1.0);
      }
    `,
    depthTest: false,
    depthWrite: false
  });

  const compositeMat = new THREE.ShaderMaterial({
    uniforms: {
      tDiffuse: { value: null },
      tAO: { value: null },
      tDepth: { value: null },
      uUseAO: { value: 1.0 }
    },
    vertexShader: vs,
    fragmentShader: /* glsl */`
      uniform sampler2D tDiffuse;
      uniform sampler2D tAO;
      uniform sampler2D tDepth;
      uniform float uUseAO;
      varying vec2 vUv;
      void main() {
        vec4 texel = texture2D(tDiffuse, vUv);
        if (uUseAO > 0.5) {
          float d0 = texture2D(tDepth, vUv).x;
          if (d0 < 0.99995) {
            float ao = texture2D(tAO, vUv).r;
            float luma = dot(texel.rgb, vec3(0.2126, 0.7152, 0.0722));
            float aoWeight = mix(1.0, 0.25, smoothstep(0.55, 2.2, luma));
            texel.rgb *= mix(1.0, ao, aoWeight);
          }
        }
        gl_FragColor = texel;
      }
    `,
    depthTest: false,
    depthWrite: false
  });

  const quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ssaoMat);
  quadScene.add(quadMesh);

  return {
    enabled: !IS_MOBILE_PRIMARY,
    needsSwap: true,
    clear: false,
    renderToScreen: false,
    setSize(w, h) {
      const aw = Math.max(16, Math.floor(w * 0.5));
      const ah = Math.max(16, Math.floor(h * 0.5));
      aoRT.setSize(aw, ah);
      aoBlurRT.setSize(aw, ah);
    },
    render(r, writeBuffer, readBuffer) {
      const depthTex = readBuffer && readBuffer.depthTexture;
      if (!depthTex) {
        compositeMat.uniforms.tDiffuse.value = readBuffer.texture;
        compositeMat.uniforms.uUseAO.value = 0.0;
        quadMesh.material = compositeMat;
        r.setRenderTarget(this.renderToScreen ? null : writeBuffer);
        r.render(quadScene, quadCam);
        return;
      }
      const prevAutoClear = r.autoClear;
      r.autoClear = false;

      ssaoMat.uniforms.tDepth.value = depthTex;
      ssaoMat.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);
      ssaoMat.uniforms.uProj.value.copy(camera.projectionMatrix);
      ssaoMat.uniforms.uDepthTexel.value.set(1.0 / Math.max(1, readBuffer.width), 1.0 / Math.max(1, readBuffer.height));
      quadMesh.material = ssaoMat;
      r.setRenderTarget(aoRT);
      r.clear(true, false, false);
      r.render(quadScene, quadCam);

      aoBlurMat.uniforms.tDepth.value = depthTex;
      aoBlurMat.uniforms.uInvProj.value.copy(camera.projectionMatrixInverse);

      aoBlurMat.uniforms.tAO.value = aoRT.texture;
      aoBlurMat.uniforms.uDir.value.set(1.0 / Math.max(1, aoRT.width), 0.0);
      quadMesh.material = aoBlurMat;
      r.setRenderTarget(aoBlurRT);
      r.clear(true, false, false);
      r.render(quadScene, quadCam);

      aoBlurMat.uniforms.tAO.value = aoBlurRT.texture;
      aoBlurMat.uniforms.uDir.value.set(0.0, 1.0 / Math.max(1, aoRT.height));
      r.setRenderTarget(aoRT);
      r.clear(true, false, false);
      r.render(quadScene, quadCam);

      compositeMat.uniforms.tDiffuse.value = readBuffer.texture;
      compositeMat.uniforms.tAO.value = aoRT.texture;
      compositeMat.uniforms.tDepth.value = depthTex;
      compositeMat.uniforms.uUseAO.value = 1.0;
      quadMesh.material = compositeMat;
      r.setRenderTarget(this.renderToScreen ? null : writeBuffer);
      r.clear(true, false, false);
      r.render(quadScene, quadCam);

      r.autoClear = prevAutoClear;
    }
  };
})();
composer.addPass(ssaoPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(Math.max(1, Math.floor(window.innerWidth * 0.25)), Math.max(1, Math.floor(window.innerHeight * 0.25))),
  0.24,
  0.36,
  1.12
);
bloomPass.enabled = !IS_MOBILE_PRIMARY;
composer.addPass(bloomPass);

// Stephen Hill ACES Filmic Resolve + Nordic Photographic Grading + Vignette + IGN Dither + sRGB (single texture tap!)
const resolvePass = new ShaderPass({
  uniforms: {
    tDiffuse: { value: null },
    uExposure: { value: 1.05 },
    uNightFactor: ATMO_UNIFORMS.uNightFactor,
    uAspect: { value: window.innerWidth / Math.max(window.innerHeight, 1) }
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uExposure;
    uniform float uNightFactor;
    uniform float uAspect;
    varying vec2 vUv;

    vec3 lsRRTAndODTFit(vec3 v) {
      vec3 a = v * (v + 0.0245786) - 0.000090537;
      vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
      return a / b;
    }

    vec3 tmACES(vec3 color) {
      const mat3 ACES_IN = mat3(
        vec3(0.59719, 0.07600, 0.02840),
        vec3(0.35458, 0.90834, 0.13383),
        vec3(0.04823, 0.01566, 0.83777)
      );
      const mat3 ACES_OUT = mat3(
        vec3(1.60475, -0.10208, -0.00327),
        vec3(-0.53108, 1.10813, -0.07276),
        vec3(-0.07367, -0.00605, 1.07602)
      );
      return clamp(ACES_OUT * lsRRTAndODTFit(ACES_IN * (color / 0.6)), 0.0, 1.0);
    }

    float ignDither(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb * uExposure;
      c = tmACES(c);

      // Photographic Icelandic filmic contrast (rich deep volcanic blacks + crisp earthy olive moss + luminous glacial blues)
      c = pow(max(c, vec3(0.0)), vec3(1.07));
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.16);
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(luma), c, mix(1.05, 1.09, uNightFactor));
      c = mix(c * vec3(0.95, 0.98, 1.03), c, smoothstep(0.0, 0.42, luma));

      vec2 uvC = (vUv - 0.5) * vec2(uAspect, 1.0);
      float vig = 1.0 - dot(uvC, uvC) * 0.28;
      c *= clamp(vig, 0.64, 1.0);

      c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
      c += (ignDither(gl_FragCoord.xy) - 0.5) / 255.0;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }
  `
});
composer.addPass(resolvePass);

// 3. World Systems Initialization (100% Pure Procedural — Every Seed Uses Same Generator)
function generateRandomSeed() {
  const prefixes = ['FJORD', 'VIK', 'REYKJA', 'SKOGA', 'KATLA', 'HEKLA', 'SNÆFELL', 'EYJA'];
  const pref = prefixes[Math.floor(Math.random() * prefixes.length)];
  return `${pref}-${Math.floor(100 + Math.random() * 899)}`;
}

setWorldSeed(generateRandomSeed());
const texLib = createTextureLibrary();
const skyDome = createSkyDome();
scene.add(skyDome.mesh);
reflSkyMesh = new THREE.Mesh(skyDome.mesh.geometry, skyDome.material);
reflSkyMesh.frustumCulled = false;
reflSkyScene.add(reflSkyMesh);

const envCtrl = createEnvironmentController(scene, renderer, skyDome);
const weatherFX = createWeatherFX(scene);
const snowTracks = createSnowTracks();
const terrainSys = createTerrainSystem(texLib, scene);
const waterSys = createWaterSystem(texLib, scene);
const landmarkSys = createLandmarkSystem(texLib, scene);
const audioSys = createAudioSystem();

const porter = createPorter(scene, (surface, sprint) => {
  audioSys.playFootstep(surface, sprint);
});
const bikeSys = createMotorcycleSystem(scene, audioSys);
const survivalSys = createSurvivalSystem(scene, porter, envCtrl, bikeSys, terrainSys, landmarkSys, audioSys, waterSys);

let lastCamManualTime = 0;

function triggerPrintMotorcycle() {
  ensureAudioStarted();
  if (bikeSys.state.riding || bikeSys.state.printing) return false;
  let c = landmarkSys.getNearestOutpostConsole(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z);
  if (!c) {
    survivalSys.showStatus('Bike 3D printing is only available at Base Center Console', 2.6);
    return false;
  }
  if (!c.holoCast && landmarkSys.castNearestConsoleHologram) {
    c = landmarkSys.castNearestConsoleHologram(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z) || c;
  }
  const bikeCost = survivalSys.bikeChiralCost || 10;
  const have = survivalSys.getChiralEssence ? survivalSys.getChiralEssence() : 0;
  if (have < bikeCost) {
    survivalSys.showStatus(`Need ${bikeCost} Chiral Essence to print Bike (Have: ${have})`, 2.8);
    return false;
  }
  const ok = bikeSys.startPrint(porter, landmarkSys, { x: c.bayX, y: c.bayY, z: c.bayZ, yaw: c.bayYaw });
  if (ok && survivalSys.spendChiralEssence) {
    survivalSys.spendChiralEssence(bikeCost);
    survivalSys.showStatus(`3D Printing Reverse-Trike Bike (-${bikeCost} Chiral Essence)...`, 2.8);
  }
  refreshBikeHud();
  return ok;
}

function triggerFabricateConsoleTent() {
  ensureAudioStarted();
  if (bikeSys.state.riding || bikeSys.state.printing) return false;
  let c = landmarkSys.getNearestOutpostConsole(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z);
  if (!c) {
    survivalSys.showStatus('Tent fabrication is only available at Base Center Console', 2.6);
    return false;
  }
  if (!c.holoCast && landmarkSys.castNearestConsoleHologram) {
    c = landmarkSys.castNearestConsoleHologram(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z) || c;
  }
  const ok = survivalSys.fabricateConsoleTent ? survivalSys.fabricateConsoleTent(c) : false;
  refreshSurvivalHud();
  return ok;
}

const _candDoors = [];
const _candTables = [];
const _candTentTables = [];
const _candGather = [];
const _candPickups = [];
const _candProj = new THREE.Vector3();
const _candCamDir = new THREE.Vector3();
const _candToTarget = new THREE.Vector3();

function scoreCrosshairCandidate(tx, ty, tz, px, pz) {
  _candProj.set(tx, ty, tz).project(camera);
  _candToTarget.set(tx - camera.position.x, ty - camera.position.y, tz - camera.position.z);
  const cd = _candToTarget.length() || 1.0;
  _candToTarget.multiplyScalar(1.0 / cd);
  const fwdDot = _candCamDir.dot(_candToTarget);
  const inFront = fwdDot > 0.05 && _candProj.z > -1.0 && _candProj.z < 1.0;
  const chDist = inFront ? Math.hypot(_candProj.x, _candProj.y) : (1.8 + (1.0 - fwdDot));
  const pDist = Math.hypot(tx - px, tz - pz);
  return {
    score: chDist + pDist * 0.05,
    chDist
  };
}

function getContextAction() {
  if (survivalSys.state.isDead) return null;
  if (bikeSys.state.riding) {
    return { type: 'dismount', label: 'Dismount Bike', targetCount: 1, aimSelected: false, crosshairDist: 0 };
  }
  const px = porter.state.pos.x;
  const py = porter.state.pos.y;
  const pz = porter.state.pos.z;

  camera.updateMatrixWorld();
  camera.getWorldDirection(_candCamDir);

  const candidates = [];
  const consider = (tx, ty, tz, cand) => {
    const sc = scoreCrosshairCandidate(tx, ty, tz, px, pz);
    cand.score = sc.score;
    cand.crosshairDist = sc.chDist;
    cand.worldPos = [Number(tx.toFixed(2)), Number(ty.toFixed(2)), Number(tz.toFixed(2))];
    candidates.push(cand);
  };

  landmarkSys.getNearbyDoors(px, py, pz, _candDoors);
  for (let i = 0; i < _candDoors.length; i++) {
    const d = _candDoors[i];
    consider(d.worldX, d.worldY + 1.05, d.worldZ, {
      type: 'door',
      door: d,
      label: `${d.isOpen ? 'Close' : 'Open'} ${d.label} Door`
    });
  }

  const nearTentDoor = survivalSys.getNearestTentDoor(px, py, pz);
  if (nearTentDoor) {
    consider(nearTentDoor.worldX, nearTentDoor.worldY + 0.9, nearTentDoor.worldZ, {
      type: 'tent_door',
      door: nearTentDoor,
      label: `${nearTentDoor.isOpen ? 'Close' : 'Open'} ${nearTentDoor.label} Door`
    });
  }

  if (bikeSys.canMount(porter.state.pos)) {
    consider(bikeSys.state.pos.x, bikeSys.state.pos.y + 0.72, bikeSys.state.pos.z, {
      type: 'mount',
      label: 'Ride Bike'
    });
  }

  if (!bikeSys.state.printing) {
    const nearConsole = landmarkSys.getNearestOutpostConsole(px, py, pz);
    if (nearConsole) {
      if (!nearConsole.holoCast) {
        consider(nearConsole.worldX, nearConsole.worldY + 1.25, nearConsole.worldZ, {
          type: 'console_cast',
          console: nearConsole,
          label: 'Cast Console Hologram'
        });
      } else {
        consider(nearConsole.tentHoloX, nearConsole.tentHoloY, nearConsole.tentHoloZ, {
          type: 'console_tent',
          console: nearConsole,
          label: `Print Tent (${survivalSys.tentChiralCost || 5} Chiral)`
        });
        consider(nearConsole.bikeHoloX, nearConsole.bikeHoloY, nearConsole.bikeHoloZ, {
          type: 'console_bike',
          console: nearConsole,
          label: `${bikeSys.state.exists ? 'Reprint' : 'Print'} Bike (${survivalSys.bikeChiralCost || 10} Chiral)`
        });
      }
    }
  }

  if (!porter.state.isEating) {
    landmarkSys.getNearbyTableActions(px, py, pz, _candTables);
    if (survivalSys.getNearbyTentTableActions) {
      survivalSys.getNearbyTentTableActions(px, py, pz, _candTentTables);
    } else {
      _candTentTables.length = 0;
    }
    const addTableCand = (t) => {
      if (t.availableDishes > 0) {
        const sv = survivalSys.state;
        const rawMax = survivalSys.maxRawMeat || 2;
        const rawFull = (sv.inventory.rawMeat || 0) >= rawMax;
        const canTake = !rawFull && survivalSys.getInventoryTotal() < survivalSys.maxInventoryCapacity;
        consider(t.worldX, t.worldY + 0.12, t.worldZ, {
          type: canTake ? 'table_take' : 'table',
          table: t,
          label: canTake
            ? `Take Raw Meat (${sv.inventory.rawMeat || 0}/${rawMax})`
            : (rawFull ? `Raw Meat Full (${rawMax}/${rawMax})` : 'Inventory Full (Raw Meat)')
        });
      } else if (t.noRegen) {
        consider(t.worldX, t.worldY + 0.85, t.worldZ, {
          type: 'table_empty',
          table: t,
          label: 'Raw Meat Empty (No Regen)'
        });
      } else {
        const rem = Math.max(0.02, t.regenRemainingHours || 0);
        const rh = Math.floor(rem);
        const rm = Math.max(1, Math.round((rem - rh) * 60));
        const remTxt = rh > 0 ? `${rh}h ${rm}m` : `${rm}m`;
        consider(t.worldX, t.worldY + 0.85, t.worldZ, {
          type: 'table_empty',
          table: t,
          label: `Raw Meat Empty (${remTxt})`
        });
      }
    };
    for (let i = 0; i < _candTables.length; i++) addTableCand(_candTables[i]);
    for (let i = 0; i < _candTentTables.length; i++) addTableCand(_candTentTables[i]);
  }

  if (!porter.state.isEating) {
    survivalSys.getNearbyGatherNodes(px, py, pz, _candGather);
    for (let i = 0; i < _candGather.length; i++) {
      const n = _candGather[i];
      consider(n.x, n.y + 0.25, n.z, {
        type: 'gather',
        node: n,
        label: n.kind === 'chiral' ? 'Collect Chiral Essence' : `Gather ${n.kind === 'wood' ? 'Wood' : 'Grass'}`
      });
    }
    if (survivalSys.getNearbyPickupTargets) {
      survivalSys.getNearbyPickupTargets(px, py, pz, _candPickups);
      for (let i = 0; i < _candPickups.length; i++) {
        const pt = _candPickups[i];
        consider(pt.x, pt.y + 0.22, pt.z, {
          type: 'pickup_ground',
          pickupTarget: pt,
          label: pt.label
        });
      }
    }
  }

  if (candidates.length === 0) return null;

  let best = candidates[0];
  for (let i = 1; i < candidates.length; i++) {
    if (candidates[i].score < best.score) best = candidates[i];
  }
  best.targetCount = candidates.length;
  best.aimSelected = candidates.length > 1;
  return best;
}

function performContextAction() {
  ensureAudioStarted();
  const act = getContextAction();
  if (!act) return false;
  switch (act.type) {
    case 'dismount':
    case 'mount':
      return toggleMountMotorcycle();
    case 'door':
      if (act.door) {
        act.door.isOpen = !act.door.isOpen;
        return true;
      }
      return false;
    case 'tent_door':
      return survivalSys.toggleTentDoor();
    case 'console_cast':
      if (landmarkSys.castNearestConsoleHologram) {
        landmarkSys.castNearestConsoleHologram(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z);
        survivalSys.showStatus('Console Hologram projected: Tent (5 Chiral) · Bike (10 Chiral)', 3.0);
        return true;
      }
      return false;
    case 'console_tent':
      return triggerFabricateConsoleTent();
    case 'console':
    case 'console_bike':
      return triggerPrintMotorcycle();
    case 'table_take':
      return survivalSys.takeDishFromTable(act.table);
    case 'table':
    case 'table_empty':
      return survivalSys.eatAtTable(act.table);
    case 'gather':
      return survivalSys.gatherNearby(act.node);
    case 'pickup_ground':
      return survivalSys.pickupGroundItem(act.pickupTarget);
    default:
      return false;
  }
}

function toggleMountMotorcycle() {
  ensureAudioStarted();
  if (bikeSys.state.riding) {
    bikeSys.dismount(porter, terrainSys, landmarkSys);
    refreshBikeHud();
    return true;
  }
  if (bikeSys.canMount(porter.state.pos)) {
    bikeSys.mount(porter);
    camState.yaw = bikeSys.state.yaw + Math.PI;
    refreshBikeHud();
    return true;
  }
  return false;
}

// 4. Camera State & Gimbal-Stabilized Third-Person Over-Shoulder Framing
const CAM_PITCH_MIN = -0.92;
const CAM_PITCH_MAX = 1.42;

const camState = {
  viewMode: 'first',
  yaw: 0.0,
  pitch: 0.04,
  distance: 7.4,
  smoothYaw: 0.0,
  smoothPitch: 0.04,
  smoothDist: 7.4,
  smoothFloorLift: 0.0,
  target: new THREE.Vector3(),
  pos: new THREE.Vector3(),
  customOverride: false
};

function isFirstPersonActive() {
  return camState.viewMode === 'first' && !survivalSys.state.isDead;
}

function refreshViewButton() {
  const btn = document.getElementById('btn-view');
  if (!btn) return;
  const isFirst = camState.viewMode === 'first';
  btn.textContent = isFirst ? 'View: 1st' : 'View: 3rd';
  btn.setAttribute('aria-pressed', String(!isFirst));
}

function setCameraViewMode(mode) {
  const next = mode === 'third' ? 'third' : 'first';
  camState.viewMode = next;
  refreshViewButton();
  const fpNow = gameState === 'playing' && isFirstPersonActive();
  porter.setFirstPersonMode(fpNow);
  if (gameState === 'playing') {
    syncCameraImmediate();
  }
  return next;
}

function toggleCameraViewMode() {
  return setCameraViewMode(camState.viewMode === 'first' ? 'third' : 'first');
}

function wrapAngleDiff(target, current) {
  let d = target - current;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function applyFirstPersonCamera(dt, porterCave, immediate) {
  const p = porter.state.pos;
  const isAim = !bikeSys.state.riding && !survivalSys.state.isDead && survivalSys.state.aimMode;

  if (immediate) {
    camState.smoothYaw = camState.yaw;
    camState.smoothPitch = camState.pitch;
    if (!bikeSys.state.riding && !survivalSys.state.isDead) {
      porter.state.yaw = camState.yaw + Math.PI;
      porter.root.rotation.y = porter.state.yaw;
    }
  } else {
    const rotAlpha = 1.0 - Math.exp(-24.0 * dt);
    camState.smoothYaw += wrapAngleDiff(camState.yaw, camState.smoothYaw) * rotAlpha;
    camState.smoothPitch = mix(camState.smoothPitch, camState.pitch, rotAlpha);
  }

  const targetFov = bikeSys.state.riding
    ? mix(62.0, 72.0, clamp(Math.abs(bikeSys.state.speed) / 26.0, 0, 1))
    : (isAim ? 42.0 : 62.0);
  if (Math.abs(camera.fov - targetFov) > 0.02) {
    camera.fov = immediate ? targetFov : mix(camera.fov, targetFov, 1.0 - Math.exp(-8.0 * dt));
    camera.updateProjectionMatrix();
  }

  const bodyY = (porter.state.smoothBodyY !== undefined && !immediate) ? porter.state.smoothBodyY : p.y;
  const sitDrop = (porter.state.sitBlend || 0) * 0.52;
  const eyeHeight = bikeSys.state.riding ? 1.48 : (1.64 - sitDrop);
  const cp = Math.cos(camState.smoothPitch);
  const sp = Math.sin(camState.smoothPitch);
  const horizFwdX = -Math.sin(camState.smoothYaw);
  const horizFwdZ = -Math.cos(camState.smoothYaw);
  const fwdX = horizFwdX * cp;
  const fwdY = -sp;
  const fwdZ = horizFwdZ * cp;
  const fwdShift = bikeSys.state.riding ? 0.12 : 0.14;

  const eyeX = p.x + horizFwdX * fwdShift;
  const eyeZ = p.z + horizFwdZ * fwdShift;
  let eyeY = bodyY + eyeHeight;

  const cave = porterCave || sampleCaveState(eyeX, p.y, eyeZ);
  if (cave && cave.inCave) {
    const minY = Math.max(cave.floorY + 0.48, cave.waterY + 0.35);
    const maxY = Math.max(minY + 0.15, cave.ceilingY - 0.35);
    eyeY = clamp(eyeY, minY, maxY);
  } else {
    let minGroundY = getTerrainHeight(eyeX, eyeZ) + 0.42;
    const eyeLk = sampleLake(eyeX, eyeZ, _camLakeTmp);
    if (eyeLk.lake && eyeLk.shoreMeters > -3.0) {
      minGroundY = Math.max(minGroundY, eyeLk.waterY + 0.32);
    }
    if (eyeY < minGroundY) eyeY = minGroundY;
  }

  camState.pos.set(eyeX, eyeY, eyeZ);
  camState.target.set(eyeX + fwdX * 6.0, eyeY + fwdY * 6.0, eyeZ + fwdZ * 6.0);
  camera.position.copy(camState.pos);
  camera.lookAt(camState.target);
  if (immediate) camera.updateMatrixWorld(true);
}

function placeAtSpawn() {
  if (bikeSys.state.riding) {
    bikeSys.dismount(porter, terrainSys, landmarkSys);
  }
  camState.customOverride = false;
  const sp = findSpawnPosition();
  porter.placeAt(sp.x, sp.z, sp.yaw);
  camState.yaw = sp.yaw + Math.PI;
  camState.pitch = camState.viewMode === 'first' ? 0.04 : 0.08;
  camState.distance = 7.4;
  porter.setFirstPersonMode(gameState === 'playing' && isFirstPersonActive());
  syncCameraImmediate();
}

const TITLE_CAM_RADIUS = 100.0;
const TITLE_CAM_HEIGHT = 50.0;

function updateTitleCamera(yaw) {
  if (porter.state.firstPersonMode) porter.setFirstPersonMode(false);
  const px = porter.state.pos.x;
  const py = porter.state.pos.y;
  const pz = porter.state.pos.z;
  const camX = px + Math.sin(yaw) * TITLE_CAM_RADIUS;
  const camZ = pz + Math.cos(yaw) * TITLE_CAM_RADIUS;
  const camY = Math.max(py + TITLE_CAM_HEIGHT, getTerrainHeight(camX, camZ) + 2.0);
  camState.pos.set(camX, camY, camZ);
  camState.target.set(px, camY, pz);
  camera.position.copy(camState.pos);
  camera.lookAt(camState.target);
}

function syncCameraImmediate() {
  if (gameState === 'playing' && isFirstPersonActive()) {
    porter.setFirstPersonMode(true);
    applyFirstPersonCamera(0, null, true);
    return;
  }
  porter.setFirstPersonMode(false);
  const p = porter.state.pos;
  const isAim = !bikeSys.state.riding && !survivalSys.state.isDead && survivalSys.state.aimMode;
  camState.smoothYaw = camState.yaw;
  camState.smoothPitch = camState.pitch;
  camState.smoothDist = isAim ? Math.min(camState.distance, 3.85) : camState.distance;
  camState.smoothFloorLift = 0.0;
  if (Math.abs(camera.fov - 44.0) > 0.05) {
    camera.fov = 44.0;
    camera.updateProjectionMatrix();
  }

  // Tight, aligned third-person shoulder pivot directly centered on the porter's upper back/shoulders
  const rightX = Math.cos(camState.smoothYaw);
  const rightZ = -Math.sin(camState.smoothYaw);
  const lookX = p.x + rightX * (isAim ? 0.54 : 0.42);
  const lookY = p.y + (isAim ? 1.54 : 1.56);
  const lookZ = p.z + rightZ * (isAim ? 0.54 : 0.42);
  camState.target.set(lookX, lookY, lookZ);

  const cp = Math.cos(camState.smoothPitch);
  const sp = Math.sin(camState.smoothPitch);
  const offsetX = Math.sin(camState.smoothYaw) * cp * camState.smoothDist;
  const offsetY = sp * camState.smoothDist + 0.24;
  const offsetZ = Math.cos(camState.smoothYaw) * cp * camState.smoothDist;

  camState.pos.set(lookX + offsetX, lookY + offsetY, lookZ + offsetZ);
  resolveCaveCameraPos(camState.target, camState.pos, p.y, 0.44);
  landmarkSys.clampCameraPos(camState.target, camState.pos);
  const clampedDelta = camState.pos.y - (lookY + offsetY);
  if (Math.abs(clampedDelta) > 0.01) camState.smoothFloorLift = clampedDelta;

  camera.position.copy(camState.pos);
  const aimDrop = isAim ? 1.0 : clamp((camState.smoothPitch - 0.15) / 0.55, 0, 1);
  const lookLift = mix(0.56, -0.35, aimDrop);
  camera.lookAt(lookX, lookY + lookLift + camState.smoothFloorLift * 0.45, lookZ);
  camera.updateMatrixWorld(true);
}

// Title Screen & Staged Async World Boot
let gameState = 'loading'; // 'loading' | 'title' | 'playing'
const elTitleScreen = document.getElementById('title-screen');
const elLoadingWrap = document.getElementById('loading-wrap');
const elLoadingStatus = document.getElementById('loading-status');
const elLoadingFill = document.getElementById('loading-fill');
const elBtnStart = document.getElementById('btn-start-game');
const elTitleHint = document.getElementById('title-hint');
const IDLE_INPUT = { forward: false, backward: false, left: false, right: false, sprint: false, jump: false, analogX: 0, analogY: 0 };

function setLoadProgress(pct, label) {
  if (elLoadingFill) elLoadingFill.style.width = `${pct}%`;
  if (elLoadingStatus) elLoadingStatus.textContent = label;
}

function nextFrameTick() {
  return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
}

// Strict mobile touch detection: desktop/laptop PCs with touchscreens (pointer: fine & hover: hover) NEVER show mobile UI!
function isMobileTouchPrimary() {
  const coarseNoHover = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const fineDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fineDesktop) return false;
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  return coarseNoHover || (uaMobile && navigator.maxTouchPoints > 0);
}

function startGame() {
  if (gameState !== 'title') return;
  gameState = 'playing';
  ensureAudioStarted();
  camState.yaw = porter.state.yaw + Math.PI;
  camState.distance = 7.4;
  camState.pitch = camState.viewMode === 'first' ? 0.04 : 0.08;
  camState.customOverride = false;
  refreshViewButton();
  syncCameraImmediate();
  if (elTitleScreen) {
    elTitleScreen.classList.add('fade-out');
    setTimeout(() => { elTitleScreen.style.display = 'none'; }, 700);
  }
  const hudEl = document.getElementById('hud');
  if (hudEl) setHudVisible(true);
  const hideHudButton = document.getElementById('btn-hide-hud');
  if (hideHudButton) hideHudButton.classList.remove('hidden');

  if (isMobileTouchPrimary()) {
    document.body.classList.add('touch-active');
    tryLockLandscape(true);
  } else {
    document.body.classList.remove('touch-active');
    requestCanvasPointerLock();
  }
}

if (elBtnStart) {
  elBtnStart.addEventListener('click', startGame);
}

async function bootWorld() {
  setLoadProgress(15, 'Generating Icelandic Sector...');
  await nextFrameTick();
  placeAtSpawn();

  setLoadProgress(40, 'Sculpting Volcanic Terrain...');
  await nextFrameTick();
  terrainSys.rebuildAll(porter.state.pos.x, porter.state.pos.z);

  setLoadProgress(65, 'Carving Glacial Rivers & Waterfalls...');
  await nextFrameTick();
  waterSys.rebuildAll(porter.state.pos.x, porter.state.pos.z);

  setLoadProgress(85, 'Placing Bridges & Outposts...');
  await nextFrameTick();
  landmarkSys.rebuildAll(porter.state.pos.x, porter.state.pos.z);

  setLoadProgress(98, 'Warming Shaders & Atmosphere...');
  await nextFrameTick();
  porter.placeAt(porter.state.pos.x, porter.state.pos.z, porter.state.yaw);
  // Populate PMREM scene.environment IBL BEFORE shader warmup so bike PBR shaders compile with USE_ENVMAP active!
  envCtrl.update(0.016, porter.state.pos);
  updateTitleCamera(camState.yaw);
  camera.updateMatrixWorld(true);
  bikeSys.prewarmShaders(composer, camera);
  if (survivalSys.prewarmShaders) survivalSys.prewarmShaders(renderer, camera);
  landmarkSys.finishPrewarm();
  composer.render();

  setLoadProgress(100, 'Ready');
  gameState = 'title';
  if (elTitleScreen) elTitleScreen.classList.add('ready');
  if (elLoadingWrap) elLoadingWrap.classList.add('hidden');
  if (elBtnStart) elBtnStart.classList.remove('hidden');
  if (elTitleHint) elTitleHint.classList.remove('hidden');
  lastTimeMs = performance.now();
  requestAnimationFrame(animate);
}

// 5. Input Handling (Keyboard, Mouse & Multi-Touch Mobile Controls)
const input = { forward: false, backward: false, left: false, right: false, sprint: false, jump: false, analogX: 0, analogY: 0 };
const activePointers = new Map();
let camPointerId = null;
let lastCamX = 0;
let lastCamY = 0;
let lastPinchDist = 0;
let landscapeAttempted = false;

// Spike-resistant mouse look filter: prevents Chromium pointer-lock warp jumps and post-hitch delta dumps when FPS fluctuates
const LOOK_SENS_LOCK_YAW = 0.0028;
const LOOK_SENS_LOCK_PITCH = 0.0024;
const LOOK_SPIKE_WARP_PX = 140.0;
const LOOK_MAX_EVENT_PX = 115.0;
const LOOK_MAX_FRAME_PX = 135.0;
const lookGuard = {
  ignoreUntil: 0,
  lastEventMs: 0,
  recentPx: 0,
  framePx: 0
};

function resetPointerLookState(graceMs = 90) {
  lookGuard.ignoreUntil = Math.max(lookGuard.ignoreUntil, performance.now() + graceMs);
  lookGuard.lastEventMs = 0;
  lookGuard.recentPx = 0;
  lookGuard.framePx = 0;
  activePointers.clear();
  camPointerId = null;
  lastPinchDist = 0;
}

function requestCanvasPointerLock() {
  const el = renderer.domElement;
  if (!el || !el.requestPointerLock) return;
  try {
    const p = el.requestPointerLock({ unadjustedMovement: true });
    if (p && p.catch) {
      p.catch(() => {
        try {
          const p2 = el.requestPointerLock();
          if (p2 && p2.catch) p2.catch(() => {});
        } catch (_) {}
      });
    }
  } catch (_) {
    try {
      const p2 = el.requestPointerLock();
      if (p2 && p2.catch) p2.catch(() => {});
    } catch (_2) {}
  }
}

function applyFilteredLookDelta(rawDx, rawDy, sensX, sensY) {
  if (!Number.isFinite(rawDx) || !Number.isFinite(rawDy)) return false;
  const mag = Math.hypot(rawDx, rawDy);
  if (mag < 0.0001) return false;

  const now = performance.now();
  // Discard synthetic cursor-center warps immediately following pointer lock acquisition or window focus
  if (now < lookGuard.ignoreUntil && mag > 26.0) return false;

  // Decay recent motion baseline across idle/hitch gaps so an unprovoked large delta stands out immediately
  const gapMs = lookGuard.lastEventMs > 0 ? Math.max(0.0, now - lookGuard.lastEventMs) : 1000.0;
  const baseline = lookGuard.recentPx * Math.exp(-gapMs / 95.0);

  // Drop lone OS/pointer-lock warp spikes (>140px when recent movement was small or idle)
  if (mag > LOOK_SPIKE_WARP_PX && baseline < 24.0) return false;

  // Adaptive per-event clamp + per-frame angular step budget to avoid sudden jumps during frame hitches
  const adaptiveCap = Math.min(LOOK_MAX_EVENT_PX, Math.max(40.0, baseline * 3.4 + 32.0));
  const eventCappedMag = Math.min(mag, adaptiveCap);

  if (gapMs > 120.0) lookGuard.framePx = 0.0;
  const budgetLeft = Math.max(0.0, LOOK_MAX_FRAME_PX - lookGuard.framePx);
  const finalMag = Math.min(eventCappedMag, budgetLeft);
  if (finalMag <= 0.001) return false;

  const scale = finalMag / mag;
  camState.yaw -= rawDx * scale * sensX;
  camState.pitch = clamp(camState.pitch + rawDy * scale * sensY, CAM_PITCH_MIN, CAM_PITCH_MAX);
  camState.customOverride = false;
  lastCamManualTime = now;

  lookGuard.framePx += finalMag;
  lookGuard.lastEventMs = now;
  lookGuard.recentPx = mix(baseline, finalMag, 0.38);
  return true;
}

document.addEventListener('pointerlockchange', () => resetPointerLookState(90));
window.addEventListener('blur', () => resetPointerLookState(90));

function lockOrientationLandscape() {
  if (screen.orientation && screen.orientation.lock) {
    return screen.orientation.lock('landscape').catch(() => false);
  }
  return Promise.resolve(false);
}

function tryLockLandscape(withFullscreen = true) {
  if (!isMobileTouchPrimary()) return Promise.resolve(false);
  const docEl = document.documentElement;
  const reqFs = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
  if (withFullscreen && !document.fullscreenElement && !document.webkitFullscreenElement && reqFs) {
    try {
      const res = reqFs.call(docEl, { navigationUI: 'hide' });
      if (res && typeof res.then === 'function') {
        return res.then(lockOrientationLandscape).catch(lockOrientationLandscape);
      }
    } catch (_) {
      try {
        const res2 = reqFs.call(docEl);
        if (res2 && typeof res2.then === 'function') {
          return res2.then(lockOrientationLandscape).catch(lockOrientationLandscape);
        }
      } catch (_2) {}
    }
  }
  return lockOrientationLandscape();
}

function ensureAudioStarted() {
  audioSys.init();
}

function activateInventorySlot(kind) {
  if (kind === 'cookedMeat') {
    if (survivalSys.state.heldItem === 'cookedMeat') {
      survivalSys.consumeCookedMeat();
    } else {
      survivalSys.selectHeldItem('cookedMeat');
    }
    return;
  }
  survivalSys.selectHeldItem(survivalSys.state.heldItem === kind ? 'none' : kind);
}

window.addEventListener('keydown', (e) => {
  if (gameState === 'title') {
    if (e.key === 'Enter' || e.code === 'Space') {
      e.preventDefault();
      startGame();
    }
    return;
  }
  if (gameState !== 'playing') return;
  document.body.classList.remove('touch-active');
  ensureAudioStarted();
  const k = e.key.toLowerCase();
  if (survivalSys.state.isDead) {
    if ((k === 'r' || e.key === 'Enter') && !e.repeat) {
      survivalSys.respawn();
      syncCameraImmediate();
    }
    return;
  }
  if (k === 'w' || e.key === 'ArrowUp') input.forward = true;
  if (k === 's' || e.key === 'ArrowDown') input.backward = true;
  if (k === 'a' || e.key === 'ArrowLeft') input.left = true;
  if (k === 'd' || e.key === 'ArrowRight') input.right = true;
  if (e.key === 'Shift') input.sprint = true;
  if (e.code === 'Space') input.jump = true;
  if (k === 'q') {
    porter.triggerScan();
    audioSys.playOdradekChime();
  }
  if (k === 'f' && !e.repeat) {
    survivalSys.placeHeldItem();
  }
  if (k === '1' && !e.repeat) {
    activateInventorySlot('wood');
  }
  if (k === '2' && !e.repeat) {
    activateInventorySlot('grass');
  }
  if (k === '3' && !e.repeat) {
    activateInventorySlot('rawMeat');
  }
  if (k === '4' && !e.repeat) {
    activateInventorySlot('cookedMeat');
  }
  if (e.key === 'Tab' && !e.repeat) {
    e.preventDefault();
    survivalSys.selectHeldItem('none');
  }
  if (k === 'c' && !e.repeat) {
    survivalSys.state.aimMode = !survivalSys.state.aimMode;
  }
  if (k === 'v' && !e.repeat) {
    survivalSys.shootPlasma(camera);
  }
  if (k === 't' && !e.repeat) {
    survivalSys.printTent();
  }
  if (k === 'x' && !e.repeat) {
    survivalSys.toggleSit();
  }
  if (k === 'e' && !e.repeat) {
    performContextAction();
  }
  if (k === 'p' && !e.repeat) {
    toggleCameraViewMode();
  }
  if (k === 'h') {
    setHudVisible(elHud.classList.contains('hidden'));
  }
  if (k === 'm') {
    const muted = audioSys.toggleMute();
    document.getElementById('btn-audio').textContent = muted ? 'Audio: Muted' : 'Audio: On';
  }
});

window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'w' || e.key === 'ArrowUp') input.forward = false;
  if (k === 's' || e.key === 'ArrowDown') input.backward = false;
  if (k === 'a' || e.key === 'ArrowLeft') input.left = false;
  if (k === 'd' || e.key === 'ArrowRight') input.right = false;
  if (e.key === 'Shift') input.sprint = false;
  if (e.code === 'Space') input.jump = false;
});

container.addEventListener('contextmenu', (e) => e.preventDefault());

container.addEventListener('pointerdown', (e) => {
  ensureAudioStarted();
  if (e.pointerType === 'touch' && isMobileTouchPrimary()) {
    document.body.classList.add('touch-active');
    if (!landscapeAttempted) {
      landscapeAttempted = true;
      tryLockLandscape(true);
    }
  } else {
    document.body.classList.remove('touch-active');
    if (e.button === 2 && gameState === 'playing' && !bikeSys.state.riding && !survivalSys.state.isDead) {
      survivalSys.state.aimMode = true;
      return;
    }
    if (e.button === 0) {
      if (document.pointerLockElement === renderer.domElement) {
        if (gameState === 'playing' && !bikeSys.state.riding && !survivalSys.state.isDead) {
          survivalSys.shootPlasma(camera);
        }
        return;
      }
      requestCanvasPointerLock();
    }
  }
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (activePointers.size === 1) {
    camPointerId = e.pointerId;
    lastCamX = e.clientX;
    lastCamY = e.clientY;
  } else if (activePointers.size === 2) {
    const pts = Array.from(activePointers.values());
    lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    camPointerId = null;
  }
  camState.customOverride = false;
});

window.addEventListener('pointermove', (e) => {
  if (document.pointerLockElement === renderer.domElement) {
    const coalesced = (typeof e.getCoalescedEvents === 'function') ? e.getCoalescedEvents() : null;
    let usedCoalesced = false;
    if (coalesced && coalesced.length > 1) {
      for (let i = 0; i < coalesced.length; i++) {
        const ce = coalesced[i];
        const cdx = ce.movementX || 0;
        const cdy = ce.movementY || 0;
        if (cdx !== 0 || cdy !== 0) {
          usedCoalesced = true;
          applyFilteredLookDelta(cdx, cdy, LOOK_SENS_LOCK_YAW, LOOK_SENS_LOCK_PITCH);
        }
      }
    }
    if (!usedCoalesced) {
      applyFilteredLookDelta(e.movementX || 0, e.movementY || 0, LOOK_SENS_LOCK_YAW, LOOK_SENS_LOCK_PITCH);
    }
    return;
  }
  if (!activePointers.has(e.pointerId)) return;
  activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (activePointers.size === 2) {
    const pts = Array.from(activePointers.values());
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (lastPinchDist > 0) {
      camState.distance = clamp(camState.distance - (dist - lastPinchDist) * 0.025, 2.4, 24.0);
    }
    lastPinchDist = dist;
  } else if (e.pointerId === camPointerId) {
    const dx = e.clientX - lastCamX;
    const dy = e.clientY - lastCamY;
    lastCamX = e.clientX;
    lastCamY = e.clientY;
    const sens = e.pointerType === 'touch' ? 0.0068 : 0.0055;
    applyFilteredLookDelta(dx, dy, sens, sens * 0.82);
  }
});

function releaseCamPointer(e) {
  if (e.button === 2) {
    survivalSys.state.aimMode = false;
  }
  if (!activePointers.has(e.pointerId)) return;
  activePointers.delete(e.pointerId);
  if (e.pointerId === camPointerId) camPointerId = null;
  if (activePointers.size === 1) {
    const [remId, pt] = activePointers.entries().next().value;
    camPointerId = remId;
    lastCamX = pt.x;
    lastCamY = pt.y;
    lastPinchDist = 0;
  } else if (activePointers.size === 0) {
    lastPinchDist = 0;
  }
}
window.addEventListener('pointerup', releaseCamPointer);
window.addEventListener('pointercancel', releaseCamPointer);

// Mobile Virtual Joystick & Action Buttons
const joyBase = document.getElementById('joy-base');
const joyKnob = document.getElementById('joy-knob');
if (joyBase && joyKnob) {
  let joyPointerId = null;
  const maxJoyR = 32;

  const updateJoy = (clientX, clientY) => {
    const rect = joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxJoyR) {
      dx = (dx / dist) * maxJoyR;
      dy = (dy / dist) * maxJoyR;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    input.analogX = dx / maxJoyR;
    input.analogY = dy / maxJoyR;
  };

  const resetJoy = () => {
    joyPointerId = null;
    joyKnob.style.transform = 'translate(0px, 0px)';
    input.analogX = 0;
    input.analogY = 0;
  };

  joyBase.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    document.body.classList.add('touch-active');
    joyPointerId = e.pointerId;
    joyBase.setPointerCapture(e.pointerId);
    updateJoy(e.clientX, e.clientY);
  });
  joyBase.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPointerId) return;
    e.stopPropagation();
    updateJoy(e.clientX, e.clientY);
  });
  joyBase.addEventListener('pointerup', (e) => {
    if (e.pointerId !== joyPointerId) return;
    resetJoy();
  });
  joyBase.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== joyPointerId) return;
    resetJoy();
  });
}

const btnMJudge = document.getElementById('btn-m-jump');
if (btnMJudge) {
  btnMJudge.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    input.jump = true;
  });
  const releaseJump = () => { input.jump = false; };
  btnMJudge.addEventListener('pointerup', releaseJump);
  btnMJudge.addEventListener('pointercancel', releaseJump);
}

const btnMSprint = document.getElementById('btn-m-sprint');
if (btnMSprint) {
  let sprintLocked = false;
  btnMSprint.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    sprintLocked = !sprintLocked;
    input.sprint = sprintLocked;
    btnMSprint.classList.toggle('active', sprintLocked);
  });
}

const btnMScan = document.getElementById('btn-m-scan');
if (btnMScan) {
  btnMScan.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    porter.triggerScan();
    audioSys.playOdradekChime();
  });
}

const btnMTent = document.getElementById('btn-m-tent');
if (btnMTent) {
  btnMTent.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    survivalSys.printTent();
  });
}

const btnMShoot = document.getElementById('btn-m-shoot');
if (btnMShoot) {
  btnMShoot.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    survivalSys.shootPlasma(camera);
  });
}

const landscapePrompt = document.getElementById('landscape-prompt');
const btnLockLandscape = document.getElementById('btn-lock-landscape');
const btnDismissLandscape = document.getElementById('btn-dismiss-landscape');
if (btnLockLandscape && landscapePrompt) {
  btnLockLandscape.addEventListener('click', () => {
    tryLockLandscape(true).then((locked) => {
      if (locked !== false || window.innerWidth > window.innerHeight) {
        landscapePrompt.classList.add('dismissed');
      } else {
        const subEl = landscapePrompt.querySelector('.landscape-sub');
        if (subEl) {
          subEl.textContent = 'This browser blocks automatic rotation — please rotate your phone horizontally (or tap Continue).';
        }
      }
    });
  });
}
if (btnDismissLandscape && landscapePrompt) {
  btnDismissLandscape.addEventListener('click', () => {
    landscapePrompt.classList.add('dismissed');
  });
}
tryLockLandscape(false);
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement && isMobileTouchPrimary()) {
    lockOrientationLandscape();
  }
});
window.addEventListener('orientationchange', () => {
  if (isMobileTouchPrimary()) {
    lockOrientationLandscape();
    if (landscapePrompt && window.innerHeight > window.innerWidth) {
      landscapePrompt.classList.remove('dismissed');
    }
  }
});

container.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    camState.distance = clamp(camState.distance + e.deltaY * 0.01, 2.4, 24.0);
  },
  { passive: false }
);

// 6. HUD Bindings
const elHud = document.getElementById('hud');
const elHideHudButton = document.getElementById('btn-hide-hud');
function setHudVisible(visible) {
  elHud.classList.toggle('hidden', !visible);
  elHideHudButton.textContent = visible ? 'Hide HUD (H)' : 'Show HUD (H)';
  elHideHudButton.setAttribute('aria-pressed', String(!visible));
}

const elTelemetry = document.getElementById('telemetry');
const elPanel = document.getElementById('env-panel');
const elQualityPanel = document.getElementById('quality-panel');
const elSlTime = document.getElementById('sl-time');
const elLblTime = document.getElementById('lbl-time');
const elBtnCycle = document.getElementById('btn-cycle');
const elBtnAurora = document.getElementById('btn-aurora');
const elBtnQuality = document.getElementById('btn-quality');
const elBtnQMobile = document.getElementById('btn-q-mobile');
const elBtnQBloom = document.getElementById('btn-q-bloom');
const elBtnQMsaa = document.getElementById('btn-q-msaa');
const elBtnQSsao = document.getElementById('btn-q-ssao');
const elBtnQRefl = document.getElementById('btn-q-refl');
const elBtnQShadow = document.getElementById('btn-q-shadow');
const elBtnQTerrain = document.getElementById('btn-q-terrain');
const elBtnQClouds = document.getElementById('btn-q-clouds');
const elBtnQDetail = document.getElementById('btn-q-detail');
const elBtnQBench = document.getElementById('btn-q-bench');
const elBtnQBenchCopy = document.getElementById('btn-q-bench-copy');
const elBenchOutput = document.getElementById('bench-output');
const elBtnAudio = document.getElementById('btn-audio');
const elBtnView = document.getElementById('btn-view');
const elBikeBanner = document.getElementById('bike-banner');
const elBikeBannerTitle = document.getElementById('bike-banner-title');
const elBikeBannerSub = document.getElementById('bike-banner-sub');
const elBikeProgTrack = document.getElementById('bike-progress-track');
const elBikeProgFill = document.getElementById('bike-progress-fill');
const elHudKeyHints = document.getElementById('hud-key-hints');
const elNeedle = document.getElementById('compass-needle');

let lastBikeHudMode = '';

function refreshBikeHud() {
  const bs = bikeSys.state;

  if (elBikeBanner) {
    elBikeBanner.classList.add('hidden');
  }

  const mode = bs.riding ? 'riding' : 'foot';
  if (elHudKeyHints && mode !== lastBikeHudMode) {
    lastBikeHudMode = mode;
    if (mode === 'riding') {
      elHudKeyHints.innerHTML =
        '<div class="key-chip"><b>W/S</b> Throttle / Brake</div>' +
        '<div class="key-chip"><b>A/D</b> Steer</div>' +
        '<div class="key-chip"><b>Shift</b> Chiral Boost</div>' +
        '<div class="key-chip"><b>Space</b> Hop / Handbrake</div>' +
        '<div class="key-chip"><b>E</b> Dismount</div>' +
        '<div class="key-chip"><b>P</b> 1st/3rd View</div>' +
        '<div class="key-chip"><b>Q</b> Odradek Scan</div>';
    } else {
      elHudKeyHints.innerHTML =
        '<div class="key-chip"><b>WASD</b> Move</div>' +
        '<div class="key-chip"><b>Shift</b> Sprint</div>' +
        '<div class="key-chip"><b>E</b> Action</div>' +
        '<div class="key-chip"><b>T/X/F</b> Tent · Sit · Place</div>' +
        '<div class="key-chip"><b>Q/P</b> Scan · View</div>' +
        '<div class="key-chip"><b>LMB/V</b> Plasma</div>';
    }
  }
}

if (elBikeBanner) {
  elBikeBanner.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!bikeSys.state.printing && !bikeSys.state.riding && bikeSys.canMount(porter.state.pos)) {
      toggleMountMotorcycle();
    }
  });
}

const elDoorPrompt = document.getElementById('door-prompt');
if (elDoorPrompt) {
  elDoorPrompt.addEventListener('pointerdown', (e) => e.stopPropagation());
  elDoorPrompt.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  elDoorPrompt.addEventListener('click', (e) => {
    e.stopPropagation();
    performContextAction();
  });
}

const elStaminaFill = document.getElementById('stamina-fill');
const elStaminaVal = document.getElementById('stamina-val');
const elPlasmaFill = document.getElementById('plasma-fill');
const elPlasmaVal = document.getElementById('plasma-val');
const elBikeVitalsRow = document.getElementById('bike-vitals-row');
const elBikeEnergyFill = document.getElementById('bike-energy-fill');
const elBikeEnergyVal = document.getElementById('bike-energy-val');
const elBikeEnergyTag = document.getElementById('bike-energy-tag');
const _bikeProjVec = new THREE.Vector3();
const elEnvTempPill = document.getElementById('env-temp-pill');
const elWetnessPill = document.getElementById('wetness-pill');
const elShelterPill = document.getElementById('shelter-pill');
const elFirePill = document.getElementById('fire-pill');
const elCrosshair = document.getElementById('crosshair');
const elChLabel = document.getElementById('ch-label');
const elColdVignette = document.getElementById('cold-vignette');
const elSurvivalToast = document.getElementById('survival-toast');
const elSlotWood = document.getElementById('slot-wood');
const elSlotGrass = document.getElementById('slot-grass');
const elSlotRawMeat = document.getElementById('slot-raw-meat');
const elSlotCookedMeat = document.getElementById('slot-cooked-meat');
const elCountWood = document.getElementById('count-wood');
const elCountGrass = document.getElementById('count-grass');
const elCountRawMeat = document.getElementById('count-raw-meat');
const elCountCookedMeat = document.getElementById('count-cooked-meat');
const elCountChiral = document.getElementById('count-chiral');
const elConsoleHoloBar = document.getElementById('console-holo-bar');
const elBtnHoloTent = document.getElementById('btn-holo-tent');
const elBtnHoloBike = document.getElementById('btn-holo-bike');
const elInvCapacity = document.getElementById('inv-capacity');
const elBtnPlace = document.getElementById('btn-place');
const elBtnTent = document.getElementById('btn-tent');
const elCountTent = document.getElementById('count-tent');
const elBtnSit = document.getElementById('btn-sit');
const elBtnShoot = document.getElementById('btn-shoot');
const elDeathOverlay = document.getElementById('death-overlay');
const elDeathReason = document.getElementById('death-reason');
const elBtnRespawn = document.getElementById('btn-respawn');

function stopButtonBubble(el, fn) {
  if (!el) return;
  el.addEventListener('pointerdown', (e) => e.stopPropagation());
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    ensureAudioStarted();
    fn();
  });
}

stopButtonBubble(elSlotWood, () => activateInventorySlot('wood'));
stopButtonBubble(elSlotGrass, () => activateInventorySlot('grass'));
stopButtonBubble(elSlotRawMeat, () => activateInventorySlot('rawMeat'));
stopButtonBubble(elSlotCookedMeat, () => activateInventorySlot('cookedMeat'));
stopButtonBubble(elBtnPlace, () => survivalSys.placeHeldItem());
stopButtonBubble(elBtnTent, () => survivalSys.printTent());
let hoveredHoloBtn = null;
stopButtonBubble(elBtnHoloTent, () => {
  hoveredHoloBtn = 'tent';
  triggerFabricateConsoleTent();
  refreshSurvivalHud();
});
stopButtonBubble(elBtnHoloBike, () => {
  hoveredHoloBtn = 'bike';
  triggerPrintMotorcycle();
  refreshSurvivalHud();
});
if (elBtnHoloTent) {
  elBtnHoloTent.addEventListener('pointerenter', () => { hoveredHoloBtn = 'tent'; });
  elBtnHoloTent.addEventListener('pointerleave', () => { if (hoveredHoloBtn === 'tent') hoveredHoloBtn = null; });
}
if (elBtnHoloBike) {
  elBtnHoloBike.addEventListener('pointerenter', () => { hoveredHoloBtn = 'bike'; });
  elBtnHoloBike.addEventListener('pointerleave', () => { if (hoveredHoloBtn === 'bike') hoveredHoloBtn = null; });
}
stopButtonBubble(elBtnSit, () => survivalSys.toggleSit());
stopButtonBubble(elBtnShoot, () => survivalSys.shootPlasma(camera));
stopButtonBubble(elBtnRespawn, () => {
  survivalSys.respawn();
  syncCameraImmediate();
});

function hudText(el, val) {
  if (el && el._lsTxt !== val) {
    el._lsTxt = val;
    el.textContent = val;
  }
}

function hudWidth(el, val) {
  if (el && el._lsW !== val) {
    el._lsW = val;
    el.style.width = val;
  }
}

function hudClass(el, cls, on) {
  if (!el) return;
  const key = `_lsC_${cls}`;
  const b = !!on;
  if (el[key] !== b) {
    el[key] = b;
    el.classList.toggle(cls, b);
  }
}

function hudDisabled(el, on) {
  if (el && el._lsDis !== !!on) {
    el._lsDis = !!on;
    el.disabled = !!on;
  }
}

function refreshSurvivalHud() {
  const sv = survivalSys.state;
  const pct = Math.round(clamp(sv.stamina, 0, 100));
  if (elStaminaFill) {
    hudWidth(elStaminaFill, `${pct}%`);
    const danger = pct <= 28 || (sv.isCold && sv.isWet);
    hudClass(elStaminaFill, 'danger', danger);
    hudClass(elStaminaFill, 'warn', pct > 28 && pct <= 55 && !danger);
  }
  hudText(elStaminaVal, `${pct}%`);
  const pPct = Math.round(clamp(sv.plasmaEnergy, 0, 100));
  if (elPlasmaFill) {
    hudWidth(elPlasmaFill, `${pPct}%`);
    hudClass(elPlasmaFill, 'charging', sv.plasmaRecharging);
    hudClass(elPlasmaFill, 'low', sv.plasmaEnergy < survivalSys.plasmaShotCost && !sv.plasmaRecharging);
  }
  hudText(elPlasmaVal, sv.plasmaRecharging ? `☀ ${pPct}%` : `${pPct}%`);
  const bs = bikeSys.state;
  const nearBikeDist = bs.exists ? bs.pos.distanceTo(porter.state.pos) : 9999;
  const showBikeVitals = bs.exists && !bs.printing && (bs.riding || nearBikeDist <= 9.0);
  if (elBikeVitalsRow) {
    hudClass(elBikeVitalsRow, 'hidden', !showBikeVitals);
    if (showBikeVitals) {
      const bPct = Math.round(clamp(bs.energy, 0, 100));
      if (elBikeEnergyFill) {
        hudWidth(elBikeEnergyFill, `${bPct}%`);
        hudClass(elBikeEnergyFill, 'charging', bs.recharging);
        hudClass(elBikeEnergyFill, 'low', bs.energy < 15 && !bs.recharging);
      }
      if (elBikeEnergyVal) {
        const icon = bs.baseRecharging ? '⚡ ' : (bs.recharging ? '☀ ' : '');
        hudText(elBikeEnergyVal, `${icon}${bPct}%`);
      }
    }
  }
  if (elEnvTempPill) {
    hudText(elEnvTempPill, `${Math.round(sv.feltTempC)}°C`);
    hudClass(elEnvTempPill, 'cold', sv.isCold);
    hudClass(elEnvTempPill, 'fire', sv.nearAnyFire && !sv.isCold);
  }
  if (elWetnessPill) {
    const wPct = Math.round(sv.wetness * 100);
    hudText(elWetnessPill, wPct > 8 ? `WET ${wPct}%` : 'DRY');
    hudClass(elWetnessPill, 'wet', sv.isWet);
  }
  if (elShelterPill) {
    if (sv.inShelter) {
      hudText(
        elShelterPill,
        sv.shelterKind === 'cave'
          ? 'CAVE SHELTER'
          : (sv.shelterKind === 'tent' ? 'TENT SHELTER' : 'INDOOR SHELTER')
      );
      hudClass(elShelterPill, 'shelter', true);
    } else {
      hudText(elShelterPill, 'EXPOSED');
      hudClass(elShelterPill, 'shelter', false);
    }
  }
  if (elFirePill) {
    const fp = sv.nearestFirePile;
    if (sv.nearAnyFire && fp && fp.lit) {
      hudClass(elFirePill, 'hidden', false);
      hudClass(elFirePill, 'fire', true);
      const sitTag = sv.isSitting ? ' · SIT+' : '';
      hudText(
        elFirePill,
        sv.nearShelterFire
          ? `DRYING${sitTag} · ${Math.ceil(fp.fuel)}s`
          : `WARM 50%${sitTag} · ${Math.ceil(fp.fuel)}s`
      );
    } else {
      hudClass(elFirePill, 'hidden', true);
    }
  }
  if (elColdVignette) {
    const coldStress = sv.isCold
      ? clamp((3.5 - sv.feltTempC) / 10.0 * (sv.isWet ? 1.0 : 0.45), 0.0, 0.85)
      : 0.0;
    const opStr = coldStress.toFixed(2);
    if (elColdVignette._lsOp !== opStr) {
      elColdVignette._lsOp = opStr;
      elColdVignette.style.opacity = opStr;
    }
  }
  const rawCount = sv.inventory.rawMeat || 0;
  const cookedCount = sv.inventory.cookedMeat || 0;
  const rawMax = survivalSys.maxRawMeat || 2;
  const cookedMax = survivalSys.maxCookedMeat || 2;
  const invTotal = (sv.inventory.wood || 0) + (sv.inventory.grass || 0) + rawCount + cookedCount;
  const invCap = survivalSys.maxInventoryCapacity || 64;
  hudText(elCountWood, String(sv.inventory.wood));
  hudText(elCountGrass, String(sv.inventory.grass));
  hudText(elCountRawMeat, `${rawCount}/${rawMax}`);
  hudText(elCountCookedMeat, `${cookedCount}/${cookedMax}`);
  hudText(elCountChiral, String(sv.chiralEssence || 0));
  if (elInvCapacity) {
    hudText(elInvCapacity, `${invTotal}/${invCap}`);
    hudClass(elInvCapacity, 'full', invTotal >= invCap);
    hudClass(elInvCapacity, 'near-full', invTotal >= invCap - 8 && invTotal < invCap);
  }
  if (elSlotWood) {
    hudClass(elSlotWood, 'active', sv.heldItem === 'wood');
    hudDisabled(elSlotWood, sv.inventory.wood <= 0);
  }
  if (elSlotGrass) {
    hudClass(elSlotGrass, 'active', sv.heldItem === 'grass');
    hudDisabled(elSlotGrass, sv.inventory.grass <= 0);
  }
  if (elSlotRawMeat) {
    hudClass(elSlotRawMeat, 'active', sv.heldItem === 'rawMeat');
    hudDisabled(elSlotRawMeat, rawCount <= 0);
  }
  if (elSlotCookedMeat) {
    hudClass(elSlotCookedMeat, 'active', sv.heldItem === 'cookedMeat' || (sv.isEating && cookedCount > 0));
    hudDisabled(elSlotCookedMeat, cookedCount <= 0);
  }
  if (elBtnPlace) {
    const hasPlaceable = invTotal > 0;
    hudClass(elBtnPlace, 'hidden', !hasPlaceable);
    hudDisabled(elBtnPlace, !hasPlaceable || bikeSys.state.riding || sv.isDead || sv.isEating);
  }
  if (elBtnTent) {
    if (sv.tentRefilling) {
      hudText(elBtnTent, `Refill ${Math.round(sv.tentRefillProgress * 100)}%`);
      hudClass(elBtnTent, 'active', true);
      hudDisabled(elBtnTent, true);
    } else if (sv.tentPrinting) {
      hudText(elBtnTent, `Tent ${Math.round(sv.tentPrintProgress * 100)}%`);
      hudClass(elBtnTent, 'active', true);
      hudDisabled(elBtnTent, true);
    } else {
      hudText(elBtnTent, `[T] Tent ${sv.tentCharges}`);
      hudClass(elBtnTent, 'available', sv.tentCharges > 0 && !sv.inShelter);
      hudClass(elBtnTent, 'active', false);
      hudDisabled(elBtnTent, sv.tentCharges <= 0 || bikeSys.state.riding || sv.isDead || sv.isEating);
    }
  }
  hudText(elCountTent, String(sv.tentCharges));
  if (elBtnSit) {
    hudClass(elBtnSit, 'active', sv.isSitting);
    hudText(elBtnSit, sv.isSitting ? '[X] Stand' : '[X] Sit');
    hudDisabled(elBtnSit, bikeSys.state.riding || sv.isDead || sv.isEating);
  }
  if (btnMTent) {
    hudText(btnMTent, sv.tentRefilling ? `${Math.round(sv.tentRefillProgress * 100)}%` : `T${sv.tentCharges}`);
    hudClass(btnMTent, 'active', sv.tentRefilling || sv.tentPrinting);
    hudDisabled(btnMTent, sv.tentCharges <= 0 && !sv.tentRefilling);
  }
  const ctxAct = getContextAction();
  if (survivalSys.setSelectedGatherNode) {
    const ringTarget = ctxAct && ctxAct.type === 'gather'
      ? ctxAct.node
      : (ctxAct && ctxAct.type === 'pickup_ground' ? ctxAct.pickupTarget : null);
    survivalSys.setSelectedGatherNode(ringTarget);
  }
  const nearHoloCon = (!sv.isDead && !bikeSys.state.riding && !bikeSys.state.printing && landmarkSys.getNearestOutpostConsole)
    ? landmarkSys.getNearestOutpostConsole(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z)
    : null;
  const ctxHolo = ctxAct && ctxAct.type === 'console_tent'
    ? 'tent'
    : (ctxAct && ctxAct.type === 'console_bike' ? 'bike' : null);
  const activeHoloSel = nearHoloCon ? (hoveredHoloBtn || ctxHolo) : null;
  if (!nearHoloCon) hoveredHoloBtn = null;
  if (landmarkSys.setConsoleHoloHighlight) {
    landmarkSys.setConsoleHoloHighlight(activeHoloSel);
  }
  if (elConsoleHoloBar) {
    const showHoloBar = !!(nearHoloCon && nearHoloCon.holoCast && !elHud.classList.contains('hidden'));
    hudClass(elConsoleHoloBar, 'hidden', !showHoloBar);
    if (showHoloBar) {
      const ce = sv.chiralEssence || 0;
      const tentCost = survivalSys.tentChiralCost || 5;
      const bikeCost = survivalSys.bikeChiralCost || 10;
      if (elBtnHoloTent) {
        hudClass(elBtnHoloTent, 'selected', activeHoloSel === 'tent');
        hudClass(elBtnHoloTent, 'unaffordable', ce < tentCost);
      }
      if (elBtnHoloBike) {
        hudClass(elBtnHoloBike, 'selected', activeHoloSel === 'bike');
        hudClass(elBtnHoloBike, 'unaffordable', ce < bikeCost);
      }
    }
  }
  if (elDoorPrompt) {
    if (ctxAct && !sv.isDead) {
      const prefix = IS_MOBILE_PRIMARY ? 'Tap: ' : '[E] ';
      hudText(
        elDoorPrompt,
        ctxAct.aimSelected
          ? `${prefix}${ctxAct.label} · Crosshair (${ctxAct.targetCount} nearby)`
          : `${prefix}${ctxAct.label}`
      );
      hudClass(elDoorPrompt, 'aim-multi', ctxAct.aimSelected);
      hudClass(elDoorPrompt, 'hidden', false);
    } else {
      hudClass(elDoorPrompt, 'aim-multi', false);
      hudClass(elDoorPrompt, 'hidden', true);
    }
  }
  if (elBtnShoot) {
    const lowEnergy = sv.plasmaEnergy < survivalSys.plasmaShotCost;
    hudDisabled(elBtnShoot, bikeSys.state.riding || sv.isDead || sv.isEating || lowEnergy);
    hudText(elBtnShoot, `[V] Plasma ${Math.round(sv.plasmaEnergy)}%`);
  }
  if (btnMShoot) {
    const lowEnergy = sv.plasmaEnergy < survivalSys.plasmaShotCost;
    hudDisabled(btnMShoot, bikeSys.state.riding || sv.isDead || sv.isEating || lowEnergy);
  }
  if (elCrosshair) {
    const showCh = gameState === 'playing' && !bikeSys.state.riding && !sv.isDead && !sv.isEating;
    hudClass(elCrosshair, 'hidden', !showCh);
    hudClass(elCrosshair, 'aiming', sv.aimMode);
    const lockedGhost = !!(sv.aimTargetGhost && !sv.aimTargetGhost.dead && sv.aimTargetGhost.hp > 0);
    const locked = !!(sv.aimTargetPile && !sv.aimTargetPile.lit && sv.aimTargetPile.fuel > 0);
    hudClass(elCrosshair, 'hostile', lockedGhost);
    hudClass(elCrosshair, 'locked', !lockedGhost && locked);
    if (elChLabel) {
      if (lockedGhost) {
        hudClass(elChLabel, 'action-aim', false);
        hudClass(elChLabel, 'hostile-aim', true);
        hudClass(elChLabel, 'hidden', false);
        hudText(elChLabel, `GHOST (${sv.aimTargetGhost.hp}/${sv.aimTargetGhost.maxHp})`);
      } else if (locked) {
        hudClass(elChLabel, 'action-aim', false);
        hudClass(elChLabel, 'hostile-aim', false);
        hudClass(elChLabel, 'hidden', false);
        hudText(elChLabel, 'IGNITE');
      } else if (showCh && ctxAct && (ctxAct.aimSelected || ctxAct.crosshairDist < 0.72)) {
        hudClass(elChLabel, 'action-aim', true);
        hudClass(elChLabel, 'hostile-aim', false);
        hudClass(elChLabel, 'hidden', false);
        hudText(elChLabel, `[E] ${ctxAct.label}`);
      } else {
        hudClass(elChLabel, 'action-aim', false);
        hudClass(elChLabel, 'hostile-aim', false);
        hudClass(elChLabel, 'hidden', true);
      }
    }
  }
  if (elSurvivalToast) {
    if (sv.statusMsg) {
      hudText(elSurvivalToast, sv.statusMsg);
      hudClass(elSurvivalToast, 'hidden', false);
    } else {
      hudClass(elSurvivalToast, 'hidden', true);
    }
  }
  if (elDeathOverlay) {
    hudClass(elDeathOverlay, 'hidden', !sv.isDead);
    if (elDeathReason && sv.isDead) {
      hudText(elDeathReason, sv.deathReason || 'Stamina Depleted');
    }
  }
}

const RES_PRESETS = [
  { label: 'Auto', height: 0 },
  { label: '240p', height: 240 },
  { label: '360p', height: 360 },
  { label: '480p', height: 480 },
  { label: '720p', height: 720 },
  { label: '1080p', height: 1080 },
  { label: '2K', height: 1440 }
];
let resPresetIdx = 0;

const qualityState = {
  mobile: IS_MOBILE_PRIMARY,
  preset: IS_MOBILE_PRIMARY ? 'balanced' : 'high',
  bloom: !IS_MOBILE_PRIMARY,
  msaa: !IS_MOBILE_PRIMARY,
  ssao: !IS_MOBILE_PRIMARY,
  reflections: !IS_MOBILE_PRIMARY,
  shadow: IS_MOBILE_PRIMARY ? 'off' : 'high', // 'high' (1024) | 'med' (512) | 'off'
  terrainFast: IS_MOBILE_PRIMARY,
  cloudSteps: IS_MOBILE_PRIMARY ? 2 : 4,
  detailTier: IS_MOBILE_PRIMARY ? 'med' : 'high' // 'high' | 'med' | 'low'
};

function applyQualitySettings(rebuildDetail = true) {
  activeMobileMode = qualityState.mobile;
  bloomPass.enabled = qualityState.bloom;
  ssaoPass.enabled = qualityState.ssao;

  const targetSamples = qualityState.msaa ? 2 : 0;
  const needDepth = qualityState.ssao;
  const curHasDepth = Boolean(msaaTarget.depthTexture);
  if (msaaTarget.samples !== targetSamples || curHasDepth !== needDepth) {
    const old1 = composer.renderTarget1;
    const old2 = composer.renderTarget2;
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    msaaTarget = createComposerTarget(w, h, targetSamples, needDepth);
    composer.reset(msaaTarget);
    if (old1) {
      if (old1.depthTexture) old1.depthTexture.dispose();
      old1.dispose();
    }
    if (old2 && old2 !== old1) {
      if (old2.depthTexture) old2.depthTexture.dispose();
      old2.dispose();
    }
  }

  ATMO_UNIFORMS.uCloudSteps.value = qualityState.cloudSteps;
  if (envCtrl && envCtrl.setMobileMode) {
    envCtrl.setMobileMode(qualityState.mobile);
  }
  if (weatherFX && weatherFX.setMobileMode) {
    weatherFX.setMobileMode(qualityState.mobile);
  }
  if (survivalSys && survivalSys.setMobileMode) {
    survivalSys.setMobileMode(qualityState.mobile);
  }
  if (terrainSys) {
    terrainSys.setTerrainShaderFast(qualityState.terrainFast);
    terrainSys.setDetailTier(
      qualityState.detailTier,
      rebuildDetail ? porter.state.pos.x : undefined,
      rebuildDetail ? porter.state.pos.z : undefined
    );
  }
  if (waterSys) {
    waterSys.setReflMaxDist(qualityState.mobile ? 4200.0 : (qualityState.preset === 'high' ? 10500.0 : 5200.0));
  }

  if (envCtrl.sunLight) {
    const shOff = qualityState.shadow === 'off';
    envCtrl.sunLight.castShadow = !shOff;
    renderer.shadowMap.enabled = !shOff;
    if (!shOff && envCtrl.sunLight.shadow) {
      const sz = qualityState.shadow === 'high' ? 1024 : 512;
      if (envCtrl.sunLight.shadow.mapSize.x !== sz) {
        envCtrl.sunLight.shadow.mapSize.set(sz, sz);
        if (envCtrl.sunLight.shadow.map) {
          envCtrl.sunLight.shadow.map.dispose();
          envCtrl.sunLight.shadow.map = null;
        }
      }
    }
    shadowMapWarmed = false;
  }

  applyRenderResolution();
  refreshQualityControls();
}

function applyQualityPreset(name) {
  qualityState.preset = name;
  if (name === 'high') {
    resPresetIdx = 0; // Auto
    qualityState.bloom = true;
    qualityState.msaa = !qualityState.mobile;
    qualityState.ssao = !qualityState.mobile;
    qualityState.reflections = true;
    qualityState.shadow = 'high';
    qualityState.terrainFast = false;
    qualityState.cloudSteps = 4;
    qualityState.detailTier = 'high';
  } else if (name === 'balanced') {
    resPresetIdx = 0; // Auto (540p cap in mobile mode)
    qualityState.bloom = false;
    qualityState.msaa = false;
    qualityState.ssao = false;
    qualityState.reflections = !qualityState.mobile;
    qualityState.shadow = qualityState.mobile ? 'off' : 'med';
    qualityState.terrainFast = true;
    qualityState.cloudSteps = 2;
    qualityState.detailTier = 'med';
  } else if (name === 'performance') {
    resPresetIdx = qualityState.mobile ? 2 : 3; // 360p mobile / 480p desktop
    qualityState.bloom = false;
    qualityState.msaa = false;
    qualityState.ssao = false;
    qualityState.reflections = false;
    qualityState.shadow = 'off';
    qualityState.terrainFast = true;
    qualityState.cloudSteps = 2;
    qualityState.detailTier = 'low';
  }
  applyQualitySettings(true);
}

function setMobileMode(enabled, applyPreset = true) {
  qualityState.mobile = Boolean(enabled);
  if (applyPreset) {
    applyQualityPreset(qualityState.mobile ? 'balanced' : 'high');
  } else {
    applyQualitySettings(true);
  }
}

function refreshQualityControls() {
  const presetLabelMap = { high: 'High', balanced: 'Balanced', performance: 'Perf', custom: 'Custom' };
  if (elBtnQuality) {
    elBtnQuality.textContent = `Quality: ${presetLabelMap[qualityState.preset] || 'Custom'}`;
  }
  document.querySelectorAll('#quality-preset-btns button').forEach((b) => {
    b.classList.toggle('active', b.dataset.qpreset === qualityState.preset);
  });
  document.querySelectorAll('#res-btns button').forEach((b) => {
    b.classList.toggle('active', Number(b.dataset.res) === resPresetIdx);
  });
  if (elBtnQMobile) {
    elBtnQMobile.textContent = `Mobile: ${qualityState.mobile ? 'On' : 'Off'}`;
    elBtnQMobile.classList.toggle('active', qualityState.mobile);
  }
  if (elBtnQBloom) {
    elBtnQBloom.textContent = `Bloom: ${qualityState.bloom ? 'On' : 'Off'}`;
    elBtnQBloom.classList.toggle('active', qualityState.bloom);
  }
  if (elBtnQMsaa) {
    elBtnQMsaa.textContent = `MSAA: ${qualityState.msaa ? '2x' : 'Off'}`;
    elBtnQMsaa.classList.toggle('active', qualityState.msaa);
  }
  if (elBtnQSsao) {
    elBtnQSsao.textContent = `SSAO: ${qualityState.ssao ? 'On' : 'Off'}`;
    elBtnQSsao.classList.toggle('active', qualityState.ssao);
  }
  if (elBtnQRefl) {
    elBtnQRefl.textContent = `Refl: ${qualityState.reflections ? 'On' : 'Off'}`;
    elBtnQRefl.classList.toggle('active', qualityState.reflections);
  }
  if (elBtnQShadow) {
    const shMap = { high: 'High', med: 'Med', off: 'Off' };
    elBtnQShadow.textContent = `Shadow: ${shMap[qualityState.shadow] || 'High'}`;
    elBtnQShadow.classList.toggle('active', qualityState.shadow !== 'off');
  }
  if (elBtnQTerrain) {
    elBtnQTerrain.textContent = `Terrain: ${qualityState.terrainFast ? 'Fast' : 'High'}`;
    elBtnQTerrain.classList.toggle('active', !qualityState.terrainFast);
  }
  if (elBtnQClouds) {
    elBtnQClouds.textContent = `Clouds: ${qualityState.cloudSteps}-Step`;
    elBtnQClouds.classList.toggle('active', qualityState.cloudSteps === 4);
  }
  if (elBtnQDetail) {
    const dMap = { high: 'High', med: 'Med', low: 'Low' };
    elBtnQDetail.textContent = `Detail: ${dMap[qualityState.detailTier] || 'High'}`;
    elBtnQDetail.classList.toggle('active', qualityState.detailTier !== 'low');
  }
}

let _isIntegratedGpuCached = null;
function isIntegratedGpu() {
  if (_isIntegratedGpuCached !== null) return _isIntegratedGpuCached;
  const g = getGpuRendererName();
  _isIntegratedGpuCached = /intel|uhd|iris|vega|radeon\(tm\)\s*graphics|mali|adreno|apple|swiftshader/i.test(g);
  return _isIntegratedGpuCached;
}

function applyRenderResolution() {
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  const minDim = Math.max(1, Math.min(w, h));
  const preset = RES_PRESETS[resPresetIdx];
  if (preset && preset.height > 0) {
    dpr = preset.height / minDim;
  } else if (qualityState.mobile) {
    dpr = Math.min(window.devicePixelRatio || 1, 1.0, 540 / minDim);
  } else if (isIntegratedGpu()) {
    // Cap Auto resolution on integrated GPUs so 1080p/1440p monitors stay fluid under MSAA+SSAO
    dpr = Math.min(window.devicePixelRatio || 1, 1.0, 800 / minDim);
  } else {
    dpr = Math.min(window.devicePixelRatio || 1, 1.0);
  }
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h);
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
  bloomPass.setSize(
    Math.max(1, Math.floor(w * dpr * 0.25)),
    Math.max(1, Math.floor(h * dpr * 0.25))
  );
  const [rw, rh] = calcReflSize(w, h);
  if (reflRT.width !== rw || reflRT.height !== rh) {
    reflRT.setSize(rw, rh);
  }
  resolvePass.uniforms.uAspect.value = w / h;
}

function formatClock(hours) {
  const h = Math.floor(hours) % 24;
  const m = Math.floor((hours % 1) * 60);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function refreshHudControls() {
  elSlTime.value = envCtrl.state.timeOfDay;
  elLblTime.textContent = formatClock(envCtrl.state.timeOfDay);
  elBtnCycle.textContent = envCtrl.state.timeSpeed > 0 ? 'Cycling' : 'Paused';
  elBtnCycle.classList.toggle('active', envCtrl.state.timeSpeed > 0);
  const aurLabelMap = {
    auto: 'AUTO',
    on: 'DYNAMIC',
    drapery: 'DRAPERY',
    corona: 'CORONA',
    crimson: 'CRIMSON',
    glacial: 'CYAN-VIOLET',
    off: 'OFF'
  };
  const am = envCtrl.state.auroraMode;
  elBtnAurora.textContent = `Aurora: ${aurLabelMap[am] || am.toUpperCase()}`;
  elBtnAurora.classList.toggle('active', am !== 'auto' && am !== 'off');

  document.querySelectorAll('#wx-btns button').forEach((b) => {
    b.classList.toggle('active', b.dataset.wxSet === envCtrl.state.weather);
  });
}

document.getElementById('btn-env').addEventListener('click', () => {
  elPanel.classList.toggle('collapsed');
  if (elQualityPanel && !elPanel.classList.contains('collapsed')) {
    elQualityPanel.classList.add('collapsed');
  }
});
if (elBtnQuality && elQualityPanel) {
  elBtnQuality.addEventListener('click', () => {
    elQualityPanel.classList.toggle('collapsed');
    if (!elQualityPanel.classList.contains('collapsed')) {
      elPanel.classList.add('collapsed');
    }
  });
}
document.querySelectorAll('#quality-preset-btns button').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyQualityPreset(btn.dataset.qpreset);
  });
});
document.querySelectorAll('#res-btns button').forEach((btn) => {
  btn.addEventListener('click', () => {
    resPresetIdx = Number(btn.dataset.res) || 0;
    qualityState.preset = 'custom';
    applyRenderResolution();
    refreshQualityControls();
  });
});
if (elBtnQBloom) {
  elBtnQBloom.addEventListener('click', () => {
    qualityState.bloom = !qualityState.bloom;
    qualityState.preset = 'custom';
    applyQualitySettings();
  });
}
if (elBtnQMsaa) {
  elBtnQMsaa.addEventListener('click', () => {
    qualityState.msaa = !qualityState.msaa;
    qualityState.preset = 'custom';
    applyQualitySettings();
  });
}
if (elBtnQSsao) {
  elBtnQSsao.addEventListener('click', () => {
    qualityState.ssao = !qualityState.ssao;
    qualityState.preset = 'custom';
    applyQualitySettings(false);
  });
}
if (elBtnQRefl) {
  elBtnQRefl.addEventListener('click', () => {
    qualityState.reflections = !qualityState.reflections;
    qualityState.preset = 'custom';
    applyQualitySettings();
  });
}
if (elBtnQShadow) {
  elBtnQShadow.addEventListener('click', () => {
    const order = ['high', 'med', 'off'];
    qualityState.shadow = order[(order.indexOf(qualityState.shadow) + 1) % order.length];
    qualityState.preset = 'custom';
    applyQualitySettings(false);
  });
}
if (elBtnQTerrain) {
  elBtnQTerrain.addEventListener('click', () => {
    qualityState.terrainFast = !qualityState.terrainFast;
    qualityState.preset = 'custom';
    applyQualitySettings(false);
  });
}
if (elBtnQClouds) {
  elBtnQClouds.addEventListener('click', () => {
    qualityState.cloudSteps = qualityState.cloudSteps === 4 ? 2 : 4;
    qualityState.preset = 'custom';
    applyQualitySettings(false);
  });
}
if (elBtnQMobile) {
  elBtnQMobile.addEventListener('click', () => {
    setMobileMode(!qualityState.mobile, true);
  });
}
if (elBtnQDetail) {
  elBtnQDetail.addEventListener('click', () => {
    const order = ['high', 'med', 'low'];
    qualityState.detailTier = order[(order.indexOf(qualityState.detailTier) + 1) % order.length];
    qualityState.preset = 'custom';
    applyQualitySettings(true);
  });
}
applyQualitySettings(false);

const benchState = {
  active: false,
  startMs: 0,
  durationMs: 3500,
  frameDts: [],
  simMs: [],
  streamMs: [],
  envMs: [],
  renderCpuMs: [],
  totalCpuMs: [],
  callsSum: 0,
  trisSum: 0,
  reflFrames: 0
};

function getGpuRendererName() {
  try {
    const gl = renderer.getContext();
    const dbg = gl && gl.getExtension('WEBGL_debug_renderer_info');
    return dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : 'unknown';
  } catch {
    return 'unknown';
  }
}

function finishInGameBenchmark() {
  benchState.active = false;
  const n = benchState.frameDts.length;
  if (elBtnQBench) {
    elBtnQBench.textContent = 'Run Benchmark';
    elBtnQBench.classList.remove('active');
  }
  if (!n || !elBenchOutput) return;

  const sorted = [...benchState.frameDts].sort((a, b) => a - b);
  const avg = (arr) => arr.reduce((a, b) => a + b, 0) / Math.max(1, arr.length);
  const avgDt = avg(benchState.frameDts);
  const p50 = sorted[Math.floor(n * 0.50)];
  const p95 = sorted[Math.floor(n * 0.95)];
  const maxDt = sorted[n - 1];
  const stut33 = benchState.frameDts.filter((x) => x > 33.4).length;
  const stut50 = benchState.frameDts.filter((x) => x > 50.0).length;
  const c = renderer.domElement;
  const mem = renderer.info.memory || {};
  const avgCalls = Math.round(benchState.callsSum / n);
  const avgTris = Math.round(benchState.trisSum / n);

  const report = [
    `FPS: ${(1000 / avgDt).toFixed(1)} avg | ${(1000 / p95).toFixed(1)} p95 (${n} frames)`,
    `Frame ms: ${avgDt.toFixed(1)} avg | ${p50.toFixed(1)} p50 | ${p95.toFixed(1)} p95 | ${maxDt.toFixed(1)} max`,
    `Stutters: ${stut33} (>33ms) | ${stut50} (>50ms)`,
    `CPU ms/f: sim=${avg(benchState.simMs).toFixed(2)} stream=${avg(benchState.streamMs).toFixed(2)} env=${avg(benchState.envMs).toFixed(2)} render=${avg(benchState.renderCpuMs).toFixed(2)} total=${avg(benchState.totalCpuMs).toFixed(2)}`,
    `Scene: calls=${avgCalls} tris=${avgTris.toLocaleString()} refl=${benchState.reflFrames}/${n}`,
    `Mem: geo=${mem.geometries || 0} tex=${mem.textures || 0} prog=${renderer.info.programs ? renderer.info.programs.length : 0}`,
    `Quality: ${qualityState.preset} mobile=${qualityState.mobile} res=${RES_PRESETS[resPresetIdx].label} bloom=${qualityState.bloom} msaa=${qualityState.msaa} ssao=${qualityState.ssao} refl=${qualityState.reflections} shadow=${qualityState.shadow}`,
    `Viewport: ${window.innerWidth}x${window.innerHeight} canvas=${c.width}x${c.height} dpr=${dpr.toFixed(2)} touch=${IS_MOBILE_PRIMARY}`,
    `Env: wx=${envCtrl.state.weather} time=${formatClock(envCtrl.state.timeOfDay)} pos=${Math.round(porter.state.pos.x)},${Math.round(porter.state.pos.z)}`,
    `GPU: ${getGpuRendererName()}`,
    `UA: ${navigator.userAgent}`
  ].join('\n');

  elBenchOutput.textContent = report;
  elBenchOutput.classList.remove('hidden');
  if (elBtnQBenchCopy) elBtnQBenchCopy.classList.remove('hidden');
}

if (elBtnQBench) {
  elBtnQBench.addEventListener('click', () => {
    if (benchState.active) return;
    benchState.active = true;
    benchState.startMs = performance.now();
    benchState.frameDts.length = 0;
    benchState.simMs.length = 0;
    benchState.streamMs.length = 0;
    benchState.envMs.length = 0;
    benchState.renderCpuMs.length = 0;
    benchState.totalCpuMs.length = 0;
    benchState.callsSum = 0;
    benchState.trisSum = 0;
    benchState.reflFrames = 0;
    elBtnQBench.textContent = 'Running...';
    elBtnQBench.classList.add('active');
    if (elBenchOutput) {
      elBenchOutput.textContent = 'Sampling 3.5s...';
      elBenchOutput.classList.remove('hidden');
    }
    if (elBtnQBenchCopy) elBtnQBenchCopy.classList.add('hidden');
  });
}

if (elBtnQBenchCopy) {
  elBtnQBenchCopy.addEventListener('click', async () => {
    if (!elBenchOutput || !elBenchOutput.textContent) return;
    try {
      await navigator.clipboard.writeText(elBenchOutput.textContent);
      elBtnQBenchCopy.textContent = 'Copied!';
      setTimeout(() => {
        elBtnQBenchCopy.textContent = 'Copy';
      }, 1500);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(elBenchOutput);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  });
}
refreshQualityControls();
elHideHudButton.addEventListener('click', () => setHudVisible(elHud.classList.contains('hidden')));
elBtnAudio.addEventListener('click', () => {
  ensureAudioStarted();
  const muted = audioSys.toggleMute();
  elBtnAudio.textContent = muted ? 'Audio: Muted' : 'Audio: On';
});
if (elBtnView) {
  refreshViewButton();
  elBtnView.addEventListener('pointerdown', (e) => e.stopPropagation());
  elBtnView.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleCameraViewMode();
  });
}

elSlTime.addEventListener('input', (e) => {
  envCtrl.setTimeOfDay(parseFloat(e.target.value));
  refreshHudControls();
});

document.querySelectorAll('[data-time]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const wasAuroraOn = envCtrl.state.auroraMode !== 'auto' && envCtrl.state.auroraMode !== 'off';
    envCtrl.setTimeOfDay(parseFloat(btn.dataset.time));
    if (btn.dataset.wx) envCtrl.setWeather(btn.dataset.wx);
    if (btn.dataset.aurora) {
      if (wasAuroraOn) envCtrl.stepAuroraPhase();
      envCtrl.setAuroraMode(btn.dataset.aurora);
    } else {
      envCtrl.setAuroraMode('auto');
    }
    refreshHudControls();
  });
});

elBtnCycle.addEventListener('click', () => {
  envCtrl.state.timeSpeed = envCtrl.state.timeSpeed > 0 ? 0 : 60;
  refreshHudControls();
});

elBtnAurora.addEventListener('click', () => {
  const order = ['auto', 'on', 'drapery', 'corona', 'crimson', 'glacial', 'off'];
  const idx = order.indexOf(envCtrl.state.auroraMode);
  const next = order[(idx + 1) % order.length];
  envCtrl.setAuroraMode(next);
  refreshHudControls();
});

document.querySelectorAll('#wx-btns button').forEach((btn) => {
  btn.addEventListener('click', () => {
    envCtrl.setWeather(btn.dataset.wxSet);
    refreshHudControls();
  });
});

function switchWorldSeed(seedStr) {
  if (bikeSys.state.riding) {
    bikeSys.dismount(porter, terrainSys, landmarkSys);
  }
  bikeSys.clear();
  survivalSys.clear();
  setWorldSeed(seedStr);
  placeAtSpawn();
  terrainSys.rebuildAll(porter.state.pos.x, porter.state.pos.z);
  waterSys.rebuildAll(porter.state.pos.x, porter.state.pos.z);
  landmarkSys.rebuildAll(porter.state.pos.x, porter.state.pos.z);
  porter.placeAt(porter.state.pos.x, porter.state.pos.z, porter.state.yaw);
  syncCameraImmediate();
  refreshBikeHud();
}

function placePlayerOrBikeAt(x, z, yaw) {
  if (bikeSys.state.riding) {
    bikeSys.teleportWithRider(x, z, yaw);
    bikeSys.update(0.016, IDLE_INPUT, porter, terrainSys, landmarkSys);
  } else {
    porter.placeAt(x, z, yaw);
  }
}

function teleportToFeature(kind) {
  const f = getCellFeatures(0, 0);
  if (kind === 'village' && f.village) {
    const vx = f.village.x - Math.sin(f.village.yaw) * 44;
    const vz = f.village.z - Math.cos(f.village.yaw) * 44;
    const lookYaw = Math.atan2(f.village.x - vx, f.village.z - vz);
    camState.customOverride = false;
    placePlayerOrBikeAt(vx, vz, lookYaw);
    camState.yaw = lookYaw + Math.PI;
    camState.pitch = 0.14;
    terrainSys.update(vx, vz, true);
    waterSys.update(vx, vz);
    landmarkSys.update(vx, vz);
    placePlayerOrBikeAt(vx, vz, lookYaw);
    syncCameraImmediate();
  } else if (kind === 'castle') {
    // Scan cells outward in rings around player position to locate the nearest rare castle
    const pcx = Math.round(porter.state.pos.x / 800);
    const pcz = Math.round(porter.state.pos.z / 800);
    let cs = null;
    for (let ring = 0; ring <= 6 && !cs; ring++) {
      for (let dz = -ring; dz <= ring && !cs; dz++) {
        for (let dx = -ring; dx <= ring && !cs; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dz)) !== ring) continue;
          const cf = getCellFeatures(pcx + dx, pcz + dz);
          if (cf.castles && cf.castles.length > 0) cs = cf.castles[0];
        }
      }
    }
    if (!cs) return;
    const dist = 42.0;
    const cx = cs.x + Math.sin(cs.yaw) * dist;
    const cz = cs.z + Math.cos(cs.yaw) * dist;
    const lookYaw = Math.atan2(cs.x - cx, cs.z - cz);
    camState.customOverride = false;
    placePlayerOrBikeAt(cx, cz, lookYaw);
    camState.yaw = lookYaw + Math.PI;
    camState.pitch = 0.14;
    terrainSys.update(cx, cz, true);
    waterSys.update(cx, cz);
    landmarkSys.update(cx, cz);
    placePlayerOrBikeAt(cx, cz, lookYaw);
    syncCameraImmediate();
  } else if (kind === 'waterfall' && f.waterfall) {
    const wf = f.waterfall;
    const wx = wf.plungeX + wf.nx * 78;
    const wz = wf.plungeZ + wf.nz * 78;
    const lookYaw = Math.atan2(wf.x - wx, wf.z - wz);
    camState.customOverride = false;
    placePlayerOrBikeAt(wx, wz, lookYaw);
    camState.yaw = lookYaw + Math.PI;
    camState.pitch = 0.08;
    terrainSys.update(wx, wz, true);
    waterSys.update(wx, wz);
    landmarkSys.update(wx, wz);
    placePlayerOrBikeAt(wx, wz, lookYaw);
    syncCameraImmediate();
  } else if (kind === 'lake' || kind === 'grand_lake') {
    const originLakes = getOriginLakes();
    let targetLake = kind === 'grand_lake' ? originLakes.grand : originLakes.medium;
    if (!targetLake) {
      const nearby = getActiveLakesAround(porter.state.pos.x, porter.state.pos.z, 14000);
      targetLake = nearby.find((l) => (kind === 'grand_lake' ? l.tier === 'macro' : l.tier === 'medium')) || nearby[0];
    }
    if (targetLake) {
      const ov = findLakeOverlook(targetLake);
      camState.customOverride = false;
      placePlayerOrBikeAt(ov.x, ov.z, ov.yaw);
      camState.yaw = ov.yaw + Math.PI;
      camState.pitch = targetLake.tier === 'macro' ? 0.14 : 0.12;
      terrainSys.update(ov.x, ov.z, true);
      waterSys.update(ov.x, ov.z);
      landmarkSys.update(ov.x, ov.z);
      placePlayerOrBikeAt(ov.x, ov.z, ov.yaw);
      syncCameraImmediate();
    }
  } else if (kind === 'volcano') {
    const ov = findVolcanoOverlook();
    camState.customOverride = false;
    placePlayerOrBikeAt(ov.x, ov.z, ov.yaw);
    camState.yaw = ov.yaw + Math.PI;
    camState.pitch = 0.14;
    terrainSys.update(ov.x, ov.z, true);
    waterSys.update(ov.x, ov.z);
    landmarkSys.update(ov.x, ov.z);
    placePlayerOrBikeAt(ov.x, ov.z, ov.yaw);
    syncCameraImmediate();
  } else if (kind === 'cave' || kind === 'river_cave') {
    const ov = findNearestCaveOverlook(
      porter.state.pos.x,
      porter.state.pos.z,
      kind === 'river_cave' ? 'river' : 'land'
    );
    camState.customOverride = false;
    placePlayerOrBikeAt(ov.x, ov.z, ov.yaw);
    camState.yaw = ov.yaw + Math.PI;
    camState.pitch = typeof ov.aimPitch === 'number' ? ov.aimPitch : 0.04;
    terrainSys.update(ov.x, ov.z, true);
    waterSys.update(ov.x, ov.z);
    landmarkSys.update(ov.x, ov.z);
    placePlayerOrBikeAt(ov.x, ov.z, ov.yaw);
    syncCameraImmediate();
  }
}

const btnSeedRand = document.getElementById('btn-seed-rand');
if (btnSeedRand) {
  btnSeedRand.addEventListener('click', () => {
    switchWorldSeed(generateRandomSeed());
  });
}
const btnVisitVillage = document.getElementById('btn-visit-village');
if (btnVisitVillage) btnVisitVillage.addEventListener('click', () => teleportToFeature('village'));
const btnVisitWaterfall = document.getElementById('btn-visit-waterfall');
if (btnVisitWaterfall) btnVisitWaterfall.addEventListener('click', () => teleportToFeature('waterfall'));
const btnVisitLake = document.getElementById('btn-visit-lake');
if (btnVisitLake) btnVisitLake.addEventListener('click', () => teleportToFeature('lake'));
const btnVisitGrandLake = document.getElementById('btn-visit-grand-lake');
if (btnVisitGrandLake) btnVisitGrandLake.addEventListener('click', () => teleportToFeature('grand_lake'));
const btnVisitVolcano = document.getElementById('btn-visit-volcano');
if (btnVisitVolcano) btnVisitVolcano.addEventListener('click', () => teleportToFeature('volcano'));
const btnVisitCave = document.getElementById('btn-visit-cave');
if (btnVisitCave) btnVisitCave.addEventListener('click', () => teleportToFeature('cave'));
const btnVisitRiverCave = document.getElementById('btn-visit-river-cave');
if (btnVisitRiverCave) btnVisitRiverCave.addEventListener('click', () => teleportToFeature('river_cave'));

// 7. Resize Handler
window.addEventListener('resize', applyRenderResolution);

// 8. Main Animation Loop
let lastTimeMs = performance.now();
let telemetryTick = 0;
let lastHudWeather = '';
let titleShadowTick = 0;
let lastShadowX = 1e9;
let lastShadowZ = 1e9;
let lastShadowSunY = 1e9;
refreshHudControls();

function refreshBikeEnergyTag() {
  if (!elBikeEnergyTag) return;
  const bs = bikeSys.state;
  const showTag = gameState === 'playing' && bs.exists && !bs.printing && !elHud.classList.contains('hidden');
  const distToBike = showTag ? bs.pos.distanceTo(porter.state.pos) : 9999;
  if (!showTag || distToBike > 9.0) {
    elBikeEnergyTag.classList.add('hidden');
    return;
  }
  camera.updateMatrixWorld();
  _bikeProjVec.set(bs.pos.x, bs.pos.y + 1.42, bs.pos.z).project(camera);
  if (_bikeProjVec.z <= -1.0 || _bikeProjVec.z >= 1.0) {
    elBikeEnergyTag.classList.add('hidden');
    return;
  }
  const sx = (_bikeProjVec.x * 0.5 + 0.5) * window.innerWidth;
  const sy = (-_bikeProjVec.y * 0.5 + 0.5) * window.innerHeight;
  const bPct = Math.round(clamp(bs.energy, 0, 100));
  elBikeEnergyTag.style.left = `${sx.toFixed(1)}px`;
  elBikeEnergyTag.style.top = `${sy.toFixed(1)}px`;
  const icon = bs.baseRecharging ? '⚡ ' : (bs.recharging ? '☀ ' : '');
  elBikeEnergyTag.textContent = `${icon}${bPct}%`;
  elBikeEnergyTag.classList.toggle('charging', !!bs.recharging);
  elBikeEnergyTag.classList.toggle('low', bs.energy < 15 && !bs.recharging);
  elBikeEnergyTag.classList.remove('hidden');
}

function animate() {
  requestAnimationFrame(animate);
  lookGuard.framePx = 0.0;
  const nowMs = performance.now();
  const rawDtMs = nowMs - lastTimeMs;
  const dt = Math.min(rawDtMs / 1000, 0.05);
  lastTimeMs = nowMs;
  const bOn = benchState.active;
  const t0 = bOn ? performance.now() : 0;

  if (gameState === 'title') {
    // Slowly pan around the porter on the live title/loading screen (~100m away, 50m high, looking horizontally)
    camState.yaw += dt * 0.14;
    porter.update(dt, IDLE_INPUT, camState.yaw, terrainSys, landmarkSys);
    titleShadowTick = (titleShadowTick + 1) & 3;
    renderer.shadowMap.autoUpdate = !shadowMapWarmed || titleShadowTick === 0;
  } else {
    titleShadowTick = (titleShadowTick + 1) & 3;
    const sunY = ATMO_UNIFORMS.uSunDir.value.y;
    const movedForShadow =
      Math.abs(porter.state.pos.x - lastShadowX) > 0.25 ||
      Math.abs(porter.state.pos.z - lastShadowZ) > 0.25 ||
      Math.abs(sunY - lastShadowSunY) > 0.002 ||
      bikeSys.state.printing;
    const shouldShadow = !shadowMapWarmed || (titleShadowTick === 0 && (movedForShadow || porter.state.speed > 0.08 || bikeSys.state.riding));
    renderer.shadowMap.autoUpdate = shouldShadow;
    if (shouldShadow) {
      lastShadowX = porter.state.pos.x;
      lastShadowZ = porter.state.pos.z;
      lastShadowSunY = sunY;
    }
    const bikeEnvInfo = {
      cloudCoverage: envCtrl.curWx.cloudCoverage,
      isPointInsideTent: (x, y, z) => survivalSys.isPointInsideTent(x, y, z)
    };
    if (bikeSys.state.riding) {
      bikeSys.update(dt, input, porter, terrainSys, landmarkSys, bikeEnvInfo);
    } else {
      porter.update(dt, input, camState.yaw, terrainSys, landmarkSys, waterSys);
      bikeSys.update(dt, IDLE_INPUT, porter, terrainSys, landmarkSys, bikeEnvInfo);
    }
    if (survivalSys.updateBikeChargeLaser && bikeSys.getConsoleChargeLink) {
      survivalSys.updateBikeChargeLaser(bikeSys.getConsoleChargeLink(), dt);
    }
    refreshBikeHud();
  }

  const px = porter.state.pos.x;
  const pz = porter.state.pos.z;
  const t1 = performance.now();

  terrainSys.update(px, pz, false);
  waterSys.update(px, pz, (performance.now() - t1) < 4.5);
  landmarkSys.update(px, pz, dt, porter.state.pos.y, envCtrl.state.totalGameHours, (performance.now() - t1) < 4.5);
  const t2 = bOn ? performance.now() : 0;

  const buildingShelter = landmarkSys.getNearestShelterBox(px, porter.state.pos.y, pz);
  const tentShelter = survivalSys.getTentShelterBox(px, porter.state.pos.y, pz);
  const porterCave = sampleCaveState(px, porter.state.pos.y, pz);
  const shelter = (tentShelter && tentShelter.inside)
    ? tentShelter
    : ((buildingShelter && buildingShelter.inside)
      ? buildingShelter
      : (porterCave.inCave
        ? {
          cx: px,
          cz: pz,
          roofY: porterCave.ceilingY,
          wallTopY: porterCave.ceilingY,
          cosY: 1.0,
          sinY: 0.0,
          halfW: 22.0,
          halfL: 22.0,
          doorOpen: 1.0,
          inside: true,
          isCave: true,
          caveBounds: porterCave.caveRef
        }
        : buildingShelter));
  envCtrl.update(dt, porter.state.pos, shelter);
  reflSuppressedByShelter = Boolean(
    (tentShelter && tentShelter.inside)
    || porterCave.inCave
    || (buildingShelter && buildingShelter.inside && (buildingShelter.doorOpen || 0) < 0.25 && buildingShelter.isElliptical !== true)
  );
  survivalSys.update(dt, camera, shelter, gameState === 'playing');
  snowTracks.update(dt, porter.state.pos, bikeSys.state, envCtrl.state.snowCover, envCtrl.curWx.snowIntensity, porter.state.grounded);
  const strike = envCtrl.consumeLightningStrike();
  if (strike) {
    const distM = weatherFX.triggerLightning(camera, porter.state.pos, strike.strength);
    audioSys.playThunder(distM, strike.strength);
  }
  weatherFX.update(camera, envCtrl.curWx.rainIntensity, porter.state.pos, dt, shelter, envCtrl.curWx.snowIntensity);
  audioSys.update(
    porter.state.pos,
    waterSys.getWaterfallPositions(),
    envCtrl.curWx.windStrength,
    envCtrl.curWx.rainIntensity,
    ATMO_UNIFORMS.uAuroraStrength.value
  );
  const t3 = bOn ? performance.now() : 0;

  if (gameState === 'title') {
    updateTitleCamera(camState.yaw);
  } else if (!camState.customOverride) {
    // Gentle behind-bike auto-alignment while driving when user isn't actively orbiting camera
    if (bikeSys.state.riding && Math.abs(bikeSys.state.speed) > 1.8 && (nowMs - lastCamManualTime) > 1100) {
      const desiredYaw = bikeSys.state.yaw + Math.PI;
      let diff = desiredYaw - camState.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      camState.yaw += diff * (1.0 - Math.exp(-3.2 * dt));
    }

    const isFirstPerson = isFirstPersonActive();
    if (porter.state.firstPersonMode !== isFirstPerson) {
      porter.setFirstPersonMode(isFirstPerson);
      if (isFirstPerson) applyFirstPersonCamera(dt, porterCave, true);
    }

    if (isFirstPerson) {
      applyFirstPersonCamera(dt, porterCave, false);
    } else {
      const isIndoor = !!(shelter && shelter.inside && !shelter.isCave);
      if (camState.indoorBlend === undefined) camState.indoorBlend = 0.0;
      camState.indoorBlend = mix(camState.indoorBlend, isIndoor ? 1.0 : 0.0, 1.0 - Math.exp(-7.0 * dt));
      const inB = camState.indoorBlend;

      // Dynamic speed FOV while riding the RT-04 motorcycle (44° -> 52° during chiral boost!) or wider indoor view (54°) or tighter aim (38°)
      const isAimingFoot = !bikeSys.state.riding && !survivalSys.state.isDead && survivalSys.state.aimMode;
      const baseFootFov = isAimingFoot ? 38.0 : 44.0;
      const targetFov = bikeSys.state.riding
        ? mix(45.5, 52.5, clamp(Math.abs(bikeSys.state.speed) / 26.0, 0, 1))
        : mix(baseFootFov, 54.0, inB);
      if (Math.abs(camera.fov - targetFov) > 0.02) {
        camera.fov = mix(camera.fov, targetFov, 1.0 - Math.exp(-6.0 * dt));
        camera.updateProjectionMatrix();
      }

      // Exponential frame-rate-independent gimbal smoothing (prevents horizon bobbing over moss hummocks & uneven slopes!)
      const rotAlpha = 1.0 - Math.exp(-16.0 * dt);
      camState.smoothYaw += wrapAngleDiff(camState.yaw, camState.smoothYaw) * rotAlpha;
      camState.smoothPitch = mix(camState.smoothPitch, camState.pitch, rotAlpha);

      const rightX = Math.cos(camState.smoothYaw);
      const rightZ = -Math.sin(camState.smoothYaw);
      const shoulderOff = bikeSys.state.riding ? 0.14 : (isAimingFoot ? 0.54 : mix(0.42, 0.34, inB));
      const targetLookX = px + rightX * shoulderOff;
      const baseEyeH = bikeSys.state.riding
        ? 1.48
        : (survivalSys.state.isDead ? 0.48 : (isAimingFoot ? 1.54 : mix(1.56, 1.24, inB)));
      const targetLookY = (porter.state.smoothBodyY !== undefined ? porter.state.smoothBodyY : porter.state.pos.y) + baseEyeH;
      const targetLookZ = pz + rightZ * shoulderOff;

      // Responsive XZ follow + heavily damped gimbal vertical Y follow (filters out high-frequency moss pillow bumps!)
      const fXZ = 1.0 - Math.exp(-(bikeSys.state.riding ? 16.0 : 11.0) * dt);
      const yDelta = Math.abs(targetLookY - camState.target.y);
      // Stay silky slow on small ±0.6m moss bumps, accelerate smoothly only on large climbs/jumps (>1.4m)
      const yRate = porter.state.grounded ? mix(2.4, 6.0, clamp((yDelta - 0.35) / 1.4, 0, 1)) : 5.2;
      const fY = 1.0 - Math.exp(-yRate * dt);

      camState.target.x = mix(camState.target.x, targetLookX, fXZ);
      camState.target.y = mix(camState.target.y, targetLookY, fY);
      camState.target.z = mix(camState.target.z, targetLookZ, fXZ);

      const cp = Math.cos(camState.smoothPitch);
      const sp = Math.sin(camState.smoothPitch);
      const rayX = Math.sin(camState.smoothYaw) * cp;
      const rayZ = Math.cos(camState.smoothYaw) * cp;

      // Spring-arm terrain & 3D cave wall clearance: smoothly pulls camera inside caves or uphill slopes without clipping!
      const rideDistBoost = bikeSys.state.riding
        ? mix(0.85, 1.85, clamp(Math.abs(bikeSys.state.speed) / 26.0, 0, 1))
        : 0.0;
      const footGoalDist = isAimingFoot ? Math.min(camState.distance, 3.85) : camState.distance;
      let targetDist = mix(footGoalDist + rideDistBoost, Math.min(camState.distance, 2.75), inB);

      if (porterCave.inCave) {
        const caveHeadroom = porterCave.ceilingY - porterCave.floorY;
        if (caveHeadroom < 5.5) {
          targetDist = Math.min(targetDist, clamp(caveHeadroom * 0.85, 2.2, 4.6));
        }
        const probe = { x: 0, y: porter.state.pos.y, z: 0 };
        for (let s = 1; s <= 8; s++) {
          const dTest = (s / 8) * targetDist;
          const tx = camState.target.x + rayX * dTest;
          const ty = camState.target.y + sp * dTest + 0.24;
          const tz = camState.target.z + rayZ * dTest;
          probe.x = tx;
          probe.z = tz;
          const tCave = sampleCaveState(tx, porter.state.pos.y, tz);
          const clearH = Math.max(0.75, ty - (tCave.inCave ? tCave.floorY : porterCave.floorY) + 0.35);
          if (resolveCaveCollision(probe, null, 0.46, clearH, porter.state.pos.y)) {
            const moved = Math.hypot(probe.x - tx, probe.z - tz);
            if (moved > 0.025) {
              targetDist = Math.min(targetDist, Math.max(1.45, dTest - moved - 0.18));
              break;
            }
          }
        }
      } else {
        for (let s = 1; s <= 8; s++) {
          const dTest = (s / 8) * camState.distance;
          const tx = camState.target.x + rayX * dTest;
          const ty = camState.target.y + sp * dTest + 0.24;
          const tz = camState.target.z + rayZ * dTest;
          const tCave = sampleCaveState(tx, ty, tz);
          if (tCave.inCave && ty < tCave.ceilingY - 0.44 && ty >= tCave.floorY + 0.44) continue;
          const gH = getTerrainHeight(tx, tz) + 0.58;
          if (ty < gH && dTest > 1.45) {
            const pull = clamp((gH - ty) * 0.72, 0, camState.distance - 1.45);
            targetDist = Math.min(targetDist, Math.max(1.45, camState.distance - pull));
          }
        }
      }

      const distAlpha = 1.0 - Math.exp(-(targetDist < camState.smoothDist ? 10.5 : 3.5) * dt);
      camState.smoothDist = mix(camState.smoothDist, targetDist, distAlpha);

      const desiredX = camState.target.x + rayX * camState.smoothDist;
      const desiredY = camState.target.y + sp * camState.smoothDist + mix(0.24, 0.02, inB);
      const desiredZ = camState.target.z + rayZ * camState.smoothDist;

      let neededLift = 0.0;
      const caveCam = sampleCaveState(desiredX, porter.state.pos.y, desiredZ);
      if (caveCam.inCave) {
        const minCamY = Math.max(caveCam.floorY + 0.65, caveCam.waterY + 0.52);
        const maxCamY = Math.max(minCamY + 0.15, caveCam.ceilingY - 0.50);
        const clampedY = clamp(desiredY, minCamY, maxCamY);
        neededLift = clampedY - desiredY;
      } else {
        let floorY = getTerrainHeight(desiredX, desiredZ) + 0.72;
        // Keep camera smoothly above glacial lake water surface so it never dips underwater!
        const camLk = sampleLake(desiredX, desiredZ, _camLakeTmp);
        if (camLk.lake && camLk.shoreMeters > -3.0) {
          floorY = Math.max(floorY, camLk.waterY + 0.65);
        }
        if (floorY > desiredY) neededLift = floorY - desiredY;
      }

      // Smoothly damp any remaining floor-clearance lift AND carry partial lift into lookAt so pitch angle stays rock-steady!
      const liftRate = neededLift > camState.smoothFloorLift ? 8.5 : 2.6;
      camState.smoothFloorLift = mix(camState.smoothFloorLift, neededLift, 1.0 - Math.exp(-liftRate * dt));

      // Lock camera directly to the already-smoothed gimbal pivot, then hard-constrain against 3D cave shells, terrain & buildings
      camState.pos.set(desiredX, desiredY + camState.smoothFloorLift, desiredZ);
      resolveCaveCameraPos(camState.target, camState.pos, porter.state.pos.y, 0.44);
      landmarkSys.clampCameraPos(camState.target, camState.pos);
      survivalSys.clampTentCameraPos(camState.target, camState.pos);
      camera.position.copy(camState.pos);
      const aimDrop = isAimingFoot ? 1.0 : clamp((camState.smoothPitch - 0.15) / 0.55, 0, 1);
      const sitDrop = porter.state.sitBlend * 0.48;
      const lookLift = survivalSys.state.isDead ? 0.0 : (mix(mix(0.56, 0.16, inB), -0.35, aimDrop) - sitDrop);
      camera.lookAt(camState.target.x, camState.target.y + lookLift + camState.smoothFloorLift * 0.65, camState.target.z);
    }
  }

  refreshBikeEnergyTag();
  resolvePass.uniforms.uExposure.value = mix(1.06, 1.38, ATMO_UNIFORMS.uNightFactor.value);

  telemetryTick += dt;
  if (telemetryTick > 0.2) {
    telemetryTick = 0;
    const wxLabel = envCtrl.state.weather.toUpperCase();
    const aur = ATMO_UNIFORMS.uAuroraStrength.value > 0.15 ? ' · AURORA ACTIVE' : '';
    elTelemetry.textContent = `SEED: ${getWorldSeed()} · ${formatClock(envCtrl.state.timeOfDay)} · ${wxLabel}${aur} · ${Math.round(px)}m, ${Math.round(pz)}m`;
    elNeedle.style.transform = `rotate(${(-camState.yaw * 180) / Math.PI}deg)`;
    if (envCtrl.state.timeSpeed > 0) {
      elSlTime.value = envCtrl.state.timeOfDay;
      elLblTime.textContent = formatClock(envCtrl.state.timeOfDay);
    }
    if (envCtrl.state.weather !== lastHudWeather) {
      lastHudWeather = envCtrl.state.weather;
      refreshHudControls();
    }
  }
  refreshSurvivalHud();

  // Capture main scene render stats inside lakeScenePass
  const t4 = bOn ? performance.now() : 0;
  renderSceneFrame();
  if (bOn) {
    const t5 = performance.now();
    benchState.frameDts.push(rawDtMs);
    benchState.simMs.push(t1 - t0);
    benchState.streamMs.push(t2 - t1);
    benchState.envMs.push(t3 - t2);
    benchState.renderCpuMs.push(t5 - t4);
    benchState.totalCpuMs.push(t5 - t0);
    benchState.callsSum += lastSceneCalls || renderer.info.render.calls;
    benchState.trisSum += lastSceneTris || renderer.info.render.triangles;
    if (lastReflRendered) benchState.reflFrames++;
    if (t5 - benchState.startMs >= benchState.durationMs) {
      finishInGameBenchmark();
    }
  }
}
const _camLakeTmp = { lake: null, shoreMeters: -9999, bedDepth: 0, waterY: 16, shoreGrade: 60, isletBoost: 0 };
bootWorld();

// 9. Verification & Debug Hook
window.__LANDSTRANDING__ = {
  setTime(hours) {
    envCtrl.setTimeOfDay(hours);
    envCtrl.update(0.016, porter.state.pos);
    refreshHudControls();
    composer.render();
  },
  setWeather(wx) {
    envCtrl.setWeather(wx);
    for (let i = 0; i < 6; i++) envCtrl.update(0.5, porter.state.pos);
    weatherFX.update(camera, envCtrl.curWx.rainIntensity, porter.state.pos, 0.016, null, envCtrl.curWx.snowIntensity);
    refreshHudControls();
    composer.render();
  },
  setAurora(mode, timeOffsetSec = null) {
    envCtrl.setAuroraMode(mode);
    if (typeof timeOffsetSec === 'number') {
      ATMO_UNIFORMS.uAuroraTime.value = timeOffsetSec;
    }
    for (let i = 0; i < 6; i++) envCtrl.update(0.35, porter.state.pos);
    refreshHudControls();
    composer.render();
  },
  setHudVisible(v) {
    setHudVisible(v);
  },
  setCamera(pos, lookAt) {
    camState.customOverride = true;
    camera.position.set(pos[0], pos[1], pos[2]);
    camera.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    composer.render();
  },
  teleportToVillage() {
    teleportToFeature('village');
    composer.render();
  },
  teleportToCastle() {
    teleportToFeature('castle');
    composer.render();
  },
  teleportToWaterfall() {
    teleportToFeature('waterfall');
    composer.render();
  },
  teleportToLake(kind = 'medium') {
    teleportToFeature(kind === 'grand' ? 'grand_lake' : 'lake');
    composer.render();
  },
  teleportToVolcano() {
    teleportToFeature('volcano');
    composer.render();
  },
  getLakes() {
    const px = porter.state.pos.x;
    const pz = porter.state.pos.z;
    return getActiveLakesAround(px, pz, 12000).map((l) => ({
      id: l.id,
      tier: l.tier,
      cx: Math.round(l.cx),
      cz: Math.round(l.cz),
      diameterM: Math.round(l.rx * 2),
      widthM: Math.round(l.rz * 2),
      waterY: Number(l.waterY.toFixed(2)),
      maxDepthM: Math.round(l.maxDepth),
      distM: Math.round(Math.hypot(l.cx - px, l.cz - pz))
    }));
  },
  teleport(x, z) {
    camState.customOverride = false;
    porter.placeAt(x, z, Math.PI);
    terrainSys.update(x, z, true);
    waterSys.update(x, z);
    landmarkSys.update(x, z);
    porter.placeAt(x, z, Math.PI);
    const bFloor = landmarkSys.getFloorHeightAt(x, z, porter.state.pos.y + 2.5);
    if (bFloor !== null && bFloor > porter.state.pos.y) {
      porter.state.pos.y = bFloor;
      porter.state.smoothBodyY = bFloor;
      landmarkSys.update(x, z, 0.016, bFloor);
    }
    syncCameraImmediate();
    composer.render();
  },
  setSeed(seedStr) {
    switchWorldSeed(seedStr);
    composer.render();
  },
  triggerScan() {
    porter.triggerScan();
  },
  printMotorcycle() {
    const ok = triggerPrintMotorcycle();
    composer.render();
    return ok;
  },
  performAction() {
    const ok = performContextAction();
    refreshSurvivalHud();
    refreshBikeHud();
    composer.render();
    return ok;
  },
  getContextAction() {
    const act = getContextAction();
    return act ? {
      type: act.type,
      label: act.label,
      targetCount: act.targetCount || 1,
      aimSelected: !!act.aimSelected,
      crosshairDist: Number((act.crosshairDist || 0).toFixed(3)),
      worldPos: act.worldPos || null
    } : null;
  },
  getFootBounds() {
    return porter.getFootBounds ? porter.getFootBounds() : null;
  },
  getOutpostLocations() {
    const c = landmarkSys.getNearestOutpostConsole(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z, 200.0);
    const t = landmarkSys.getNearestTable(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z, 200.0);
    return {
      console: c ? { x: c.worldX, y: c.worldY, z: c.worldZ, bayX: c.bayX, bayY: c.bayY, bayZ: c.bayZ, bayYaw: c.bayYaw, holoCast: c.holoCast, holoAnim: c.holoAnim } : null,
      table: t ? {
        kind: t.kind,
        label: t.label,
        x: t.worldX,
        y: t.worldY,
        z: t.worldZ,
        availableDishes: t.availableDishes,
        totalDishes: t.totalDishes,
        regenRemainingHours: t.regenRemainingHours
      } : null
    };
  },
  setBikePrintProgress(p) {
    bikeSys.setPrintProgressForDebug(p, porter);
    porter.update(0.016, IDLE_INPUT, camState.yaw, terrainSys, landmarkSys);
    bikeSys.setPrintProgressForDebug(p, porter);
    refreshBikeHud();
    composer.render();
  },
  mountMotorcycle() {
    if (!bikeSys.state.exists || bikeSys.state.printing) {
      bikeSys.setPrintProgressForDebug(1.0, porter);
    }
    bikeSys.mount(porter);
    bikeSys.update(0.016, IDLE_INPUT, porter, terrainSys, landmarkSys);
    camState.yaw = bikeSys.state.yaw + Math.PI;
    syncCameraImmediate();
    refreshBikeHud();
    composer.render();
  },
  dismountMotorcycle() {
    bikeSys.dismount(porter, terrainSys, landmarkSys);
    refreshBikeHud();
    composer.render();
  },
  getBikeState() {
    return {
      exists: bikeSys.state.exists,
      printing: bikeSys.state.printing,
      printProgress: Number(bikeSys.state.printProgress.toFixed(3)),
      riding: bikeSys.state.riding,
      pos: bikeSys.state.pos.toArray(),
      groundY: Number(bikeSys.state.lastGroundY.toFixed(3)),
      speed: Number(bikeSys.state.speed.toFixed(2)),
      steerAngle: Number(bikeSys.state.steerAngle.toFixed(3)),
      frontTravel: Number(bikeSys.state.frontWheelTravel.toFixed(3)),
      rearTravel: Number(bikeSys.state.rearWheelTravel.toFixed(3)),
      terrainPitch: Number(bikeSys.state.terrainPitch.toFixed(3)),
      onRock: bikeSys.state.onRock,
      grounded: bikeSys.state.grounded,
      energy: Number(bikeSys.state.energy.toFixed(2)),
      recharging: bikeSys.state.recharging,
      baseRecharging: !!bikeSys.state.baseRecharging,
      bikeTagVisible: elBikeEnergyTag ? !elBikeEnergyTag.classList.contains('hidden') : false,
      bikeTagText: elBikeEnergyTag ? elBikeEnergyTag.textContent : '',
      canMount: bikeSys.canMount(porter.state.pos)
    };
  },
  getCellSummary() {
    const f = getCellFeatures(0, 0);
    return {
      seed: getWorldSeed(),
      hasEscarpment: f.hasEscarpment,
      hasRiver: f.hasRiver,
      hasWaterfall: !!f.waterfall,
      village: f.village ? { x: f.village.x, z: f.village.z, buildings: f.village.buildings.length } : null,
      hotSprings: f.hotSprings.length,
      basaltColumns: f.basaltColumns.length,
      bridges: f.bridges.length,
      cairns: f.cairns.length,
      outposts: f.outposts.length,
      castles: f.castles ? f.castles.length : 0,
      relays: f.relays.length
    };
  },
  sampleHeight(x, z) {
    return getTerrainHeight(x, z);
  },
  getState() {
    return {
      seed: getWorldSeed(),
      pos: porter.state.pos.toArray(),
      speed: porter.state.speed,
      timeOfDay: envCtrl.state.timeOfDay,
      weather: envCtrl.state.weather,
      auroraMode: envCtrl.state.auroraMode,
      auroraStrength: ATMO_UNIFORMS.uAuroraStrength.value,
      auroraProfile: ATMO_UNIFORMS.uAuroraProfile.value.toArray().map((v) => Number(v.toFixed(3))),
      nightFactor: ATMO_UNIFORMS.uNightFactor.value,
      calls: lastSceneCalls || renderer.info.render.calls,
      triangles: lastSceneTris || renderer.info.render.triangles,
      planarReflActive: lastReflRendered,
      viewMode: camState.viewMode,
      fov: Number(camera.fov.toFixed(2)),
      porterFirstPerson: porter.state.firstPersonMode,
      camPos: camera.position.toArray(),
      camPitch: Number(camState.pitch.toFixed(4))
    };
  },
  getViewMode() {
    return camState.viewMode;
  },
  setViewMode(mode) {
    const res = setCameraViewMode(mode);
    composer.render();
    return res;
  },
  getNearestDoor() {
    const d = landmarkSys.getNearestDoor(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z, 6.0);
    return d ? { id: d.id, label: d.label, isOpen: d.isOpen, openProgress: d.openProgress, worldX: d.worldX, worldY: d.worldY, worldZ: d.worldZ } : null;
  },
  setNearestDoorOpen(open) {
    const d = landmarkSys.getNearestDoor(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z, 10.0);
    if (!d) return false;
    d.isOpen = !!open;
    return true;
  },
  getVillageBuildings() {
    const f = getCellFeatures(Math.round(porter.state.pos.x / 800), Math.round(porter.state.pos.z / 800));
    return f.village ? f.village.buildings.map((b) => ({ kind: b.kind, x: b.x, z: b.z, yaw: b.yaw, scale: b.scale || 1 })) : [];
  },
  getCavesSummary() {
    const pcx = Math.round(porter.state.pos.x / 800);
    const pcz = Math.round(porter.state.pos.z / 800);
    const land = [];
    for (let dz = -1; dz <= 1; dz++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (const c of getCellCaves(pcx + dx, pcz + dz)) {
          land.push({
            id: c.id,
            sizeClass: c.sizeClass,
            x: Number(c.px.toFixed(2)),
            z: Number(c.pz.toFixed(2)),
            floorY: Number(c.floorY0.toFixed(2)),
            inX: Number(c.inX.toFixed(3)),
            inZ: Number(c.inZ.toFixed(3)),
            rx: Number(c.rx0.toFixed(2)),
            ry: Number(c.ry0.toFixed(2)),
            length: Number(c.length.toFixed(1)),
            hasPool: c.hasPool
          });
        }
      }
    }
    const pBand = Math.round(porter.state.pos.x / 1600);
    const river = [];
    for (let db = -1; db <= 1; db++) {
      for (const rc of getRiverCavesInZRange(pBand + db, porter.state.pos.z - 4000, porter.state.pos.z + 4000)) {
        river.push({
          id: rc.id,
          bandIdx: rc.bandIdx,
          z0: rc.z0,
          z1: rc.z1,
          length: rc.length,
          portals: rc.portals
        });
      }
    }
    return {
      land,
      river,
      playerCave: sampleCaveState(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z)
    };
  },
  teleportAtElevation(x, y, z, yaw = 0) {
    camState.customOverride = false;
    terrainSys.update(x, z, true);
    waterSys.update(x, z);
    landmarkSys.update(x, z);
    porter.placeAt(x, z, yaw, y);
    camState.yaw = yaw + Math.PI;
    camState.pitch = 0.08;
    syncCameraImmediate();
    composer.render();
  },
  teleportToCave(kind = 'cave') {
    teleportToFeature(kind === 'river' ? 'river_cave' : 'cave');
    composer.render();
  },
  getSurvivalState() {
    const sv = survivalSys.state;
    return {
      stamina: Number(sv.stamina.toFixed(2)),
      plasmaEnergy: Number(sv.plasmaEnergy.toFixed(2)),
      plasmaRecharging: sv.plasmaRecharging,
      plasmaSpeed: survivalSys.plasmaSpeed,
      wetness: Number(sv.wetness.toFixed(3)),
      envTempC: Number(sv.envTempC.toFixed(2)),
      feltTempC: Number(sv.feltTempC.toFixed(2)),
      isCold: sv.isCold,
      isFreezing: sv.isFreezing,
      isWet: sv.isWet,
      inShelter: sv.inShelter,
      shelterKind: sv.shelterKind,
      nearAnyFire: sv.nearAnyFire,
      nearShelterFire: sv.nearShelterFire,
      nearFireEfficiency: sv.nearFireEfficiency,
      isEating: sv.isEating,
      isSitting: sv.isSitting,
      tentCharges: sv.tentCharges,
      tentPrinting: sv.tentPrinting,
      tentPrintProgress: Number(sv.tentPrintProgress.toFixed(3)),
      tentRefilling: sv.tentRefilling,
      tentRefillProgress: Number(sv.tentRefillProgress.toFixed(3)),
      hasActiveTent: sv.hasActiveTent,
      tentDoorOpen: sv.tentDoorOpen,
      tent: survivalSys.getTentState(),
      staminaDeltaPerSec: Number(sv.staminaDeltaPerSec.toFixed(2)),
      isDead: sv.isDead,
      deathReason: sv.deathReason,
      chiralEssence: sv.chiralEssence || 0,
      tentChiralCost: survivalSys.tentChiralCost || 5,
      bikeChiralCost: survivalSys.bikeChiralCost || 10,
      consoleChargeLink: bikeSys.getConsoleChargeLink ? bikeSys.getConsoleChargeLink() : null,
      inventory: { ...sv.inventory },
      inventoryTotal: survivalSys.getInventoryTotal(),
      inventoryCapacity: survivalSys.maxInventoryCapacity,
      heldItem: sv.heldItem,
      groundFood: (survivalSys.getGroundFoodItems ? survivalSys.getGroundFoodItems() : []).map((f) => ({
        id: f.id,
        x: Number(f.x.toFixed(2)),
        y: Number(f.y.toFixed(2)),
        z: Number(f.z.toFixed(2)),
        cooked: !!f.cooked,
        cookTime: Number(f.cookTime.toFixed(2)),
        cookProgress: Number((f.cookTime / (survivalSys.cookDurationSec || 20.0)).toFixed(3)),
        isNearFire: !!f.isNearFire,
        gaugeVisible: !!(f.gaugeSprite && f.gaugeSprite.visible)
      })),
      aimMode: sv.aimMode,
      armAimActive: porter.state.armAimActive,
      armAimInfo: porter.getArmAimInfo ? porter.getArmAimInfo() : null,
      aimWorldPos: sv.aimWorldPos.toArray(),
      aimLockedOnPile: !!(sv.aimTargetPile && !sv.aimTargetPile.lit),
      aimLockedOnGhost: !!(sv.aimTargetGhost && !sv.aimTargetGhost.dead),
      enemiesNeutralized: sv.enemiesNeutralized || 0,
      enemies: survivalSys.getEnemies(),
      projectiles: survivalSys.getActiveProjectiles(),
      enemySprayProjectiles: survivalSys.getEnemySprayProjectiles(),
      nearestGatherNode: sv.nearestGatherNode
        ? { kind: sv.nearestGatherNode.kind, x: sv.nearestGatherNode.x, y: sv.nearestGatherNode.y, z: sv.nearestGatherNode.z }
        : null,
      fires: survivalSys.getFirePiles().map((p) => ({
        id: p.id,
        x: Number(p.x.toFixed(2)),
        y: Number(p.y.toFixed(2)),
        z: Number(p.z.toFixed(2)),
        fuel: Number(p.fuel.toFixed(2)),
        addCount: p.addCount || 1,
        sizeScale: Number((p.sizeScale || 1.0).toFixed(3)),
        efficiency: p.efficiency || (p.isSheltered ? 1.0 : 0.5),
        lit: p.lit,
        isSheltered: p.isSheltered,
        shelterKind: p.shelterKind
      })),
      porterRotX: Number(porter.root.rotation.x.toFixed(3)),
      statusMsg: sv.statusMsg
    };
  },
  gatherNearby() {
    return survivalSys.gatherNearby();
  },
  consumeCookedMeat() {
    const ok = survivalSys.consumeCookedMeat();
    refreshSurvivalHud();
    return ok;
  },
  consumeInventoryDish() {
    const ok = survivalSys.consumeInventoryDish();
    refreshSurvivalHud();
    return ok;
  },
  selectHeldItem(kind) {
    return survivalSys.selectHeldItem(kind);
  },
  placeHeldItem() {
    return survivalSys.placeHeldItem();
  },
  shootPlasma() {
    return survivalSys.shootPlasma(camera);
  },
  getSceneBreakdown() {
    const out = {};
    scene.children.forEach((ch, idx) => {
      const label = `${idx}:${ch.name || ch.type}`;
      let meshes = 0, instanced = 0, batched = 0, visMeshes = 0;
      ch.traverseVisible((o) => {
        if (o.isBatchedMesh) batched++;
        else if (o.isInstancedMesh) instanced++;
        else if (o.isMesh || o.isSprite) visMeshes++;
      });
      ch.traverse((o) => {
        if (o.isMesh) meshes++;
      });
      if (visMeshes || instanced || batched) {
        out[label] = { totalMeshes: meshes, visMeshes, instanced, batched };
      }
    });
    return {
      render: { ...renderer.info.render },
      memory: { ...renderer.info.memory },
      programs: renderer.info.programs ? renderer.info.programs.length : 0,
      trees: out
    };
  },
  getEnemies() {
    return survivalSys.getEnemies();
  },
  spawnGhostAt(x, z, variant = null) {
    const g = survivalSys.spawnGhostAt(x, z, variant);
    composer.render();
    return g ? { id: g.id, variant: g.variant, isGolden: !!g.isGolden, x: g.x, y: g.y, z: g.z, hp: g.hp, maxHp: g.maxHp, chiralDrop: g.chiralDrop } : null;
  },
  printTent() {
    const ok = survivalSys.printTent();
    refreshSurvivalHud();
    composer.render();
    return ok;
  },
  toggleSit() {
    const ok = survivalSys.toggleSit();
    refreshSurvivalHud();
    composer.render();
    return ok;
  },
  setAimMode(v) {
    survivalSys.state.aimMode = !!v;
  },
  setCameraAngles(yaw, pitch) {
    camState.yaw = yaw;
    camState.pitch = clamp(pitch, CAM_PITCH_MIN, CAM_PITCH_MAX);
    syncCameraImmediate();
    const tSh = survivalSys.getTentShelterBox(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z);
    const bSh = landmarkSys.getNearestShelterBox(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z);
    const activeSh = (tSh && tSh.inside) ? tSh : ((bSh && bSh.inside) ? bSh : null);
    survivalSys.update(0.016, camera, activeSh, gameState === 'playing');
    composer.render();
  },
  applyLookDelta(dx, dy, resetFrameBudget = true) {
    if (resetFrameBudget) lookGuard.framePx = 0.0;
    const beforeYaw = camState.yaw;
    const beforePitch = camState.pitch;
    const accepted = applyFilteredLookDelta(dx, dy, LOOK_SENS_LOCK_YAW, LOOK_SENS_LOCK_PITCH);
    return {
      accepted,
      deltaYaw: Number((camState.yaw - beforeYaw).toFixed(5)),
      deltaPitch: Number((camState.pitch - beforePitch).toFixed(5)),
      recentPx: Number(lookGuard.recentPx.toFixed(2)),
      framePx: Number(lookGuard.framePx.toFixed(2))
    };
  },
  resetLookGuard(graceMs = 90) {
    resetPointerLookState(graceMs);
  },
  setWetness(w) {
    survivalSys.state.wetness = clamp(w, 0, 1);
  },
  setStamina(s) {
    survivalSys.state.stamina = clamp(s, 0, 100);
  },
  setPlasmaEnergy(e) {
    survivalSys.state.plasmaEnergy = clamp(e, 0, 100);
  },
  setBikeEnergy(e) {
    bikeSys.state.energy = clamp(e, 0, 100);
  },
  addChiralEssence(amount) {
    const val = survivalSys.addChiralEssence ? survivalSys.addChiralEssence(amount) : 0;
    refreshSurvivalHud();
    return val;
  },
  castConsoleHologram() {
    const res = landmarkSys.castNearestConsoleHologram
      ? landmarkSys.castNearestConsoleHologram(porter.state.pos.x, porter.state.pos.y, porter.state.pos.z)
      : null;
    refreshSurvivalHud();
    composer.render();
    return res ? { holoCast: res.holoCast, tentHolo: [res.tentHoloX, res.tentHoloY, res.tentHoloZ], bikeHolo: [res.bikeHoloX, res.bikeHoloY, res.bikeHoloZ] } : null;
  },
  fabricateConsoleTent() {
    const ok = triggerFabricateConsoleTent();
    composer.render();
    return ok;
  },
  setMobileMode(enabled, applyPreset = true) {
    setMobileMode(enabled, applyPreset);
    composer.render();
    return this.getQualityState();
  },
  getQualityState() {
    return {
      ...qualityState,
      resLabel: RES_PRESETS[resPresetIdx].label,
      dpr: Number(dpr.toFixed(3)),
      reflWidth: reflRT.width,
      reflHeight: reflRT.height
    };
  },
  respawn() {
    survivalSys.respawn();
    syncCameraImmediate();
    composer.render();
  }
};
