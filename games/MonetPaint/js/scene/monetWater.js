import * as THREE from "three";
import {
  WATER_LEVEL,
  baseTerrainInfoAt,
} from "../world/worldGen.js";
import { GROUND_MIST_GLSL, replaceFogChunk } from "./painterlyShaders.js";

/**
 * Monet Impressionist Water System:
 * - Real-time planar reflection RenderTarget mirroring sky, clouds, trees, bridges,
 *   villages, glowing night cottage windows, and Camille.
 * - Dual-phase flow-map advection for physically believable downstream river flow
 *   around bends without any UV stretching or temporal shearing.
 * - Authentic Monet horizontal impasto reflection shimmer, Golden Hour liquid-gold
 *   sun-glitter path, clear-night silver moonlight reflection path, concentric
 *   raindrop splash rings, and interactive Camille wading wakes.
 */
export function createMonetWaterSystem(shared, softwareGl = false) {
  const rtSize = softwareGl ? 256 : 512;
  const reflectionRT = new THREE.WebGLRenderTarget(rtSize, rtSize, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    depthBuffer: true,
    stencilBuffer: false,
  });

  const virtualCamera = new THREE.PerspectiveCamera();
  const textureMatrix = new THREE.Matrix4();
  const clipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -WATER_LEVEL + 0.04);

  const _camPos = new THREE.Vector3();
  const _camDir = new THREE.Vector3();
  const _lookTarget = new THREE.Vector3();
  const _camUp = new THREE.Vector3();
  const _reflPos = new THREE.Vector3();
  const _reflTarget = new THREE.Vector3();
  const _biasMatrix = new THREE.Matrix4().set(
    0.5, 0.0, 0.0, 0.5,
    0.0, 0.5, 0.0, 0.5,
    0.0, 0.0, 0.5, 0.5,
    0.0, 0.0, 0.0, 1.0
  );

  // Non-linearly concentrated water grid centered around the player (snapped every 12m,
  // updated incrementally via a staging buffer so moving never stalls a frame):
  // ~0.58m spacing near Camille for smooth curved shorelines, reaching ±780m into distant valleys!
  const GRID_SEGS = softwareGl ? 96 : 144;
  const waterGeo = new THREE.PlaneGeometry(2, 2, GRID_SEGS, GRID_SEGS);
  waterGeo.rotateX(-Math.PI / 2);

  const expandCoord = (t) => t * (42 + 738 * Math.pow(Math.abs(t), 2.7));
  const vCount = waterGeo.attributes.position.count;
  const baseXZ = new Float32Array(vCount * 2);
  const depthAttr = new THREE.BufferAttribute(new Float32Array(vCount), 1);
  const waterMaskAttr = new THREE.BufferAttribute(new Float32Array(vCount), 1);
  const flowAttr = new THREE.BufferAttribute(new Float32Array(vCount * 2), 2);
  const pondAttr = new THREE.BufferAttribute(new Float32Array(vCount), 1);

  const posArr = waterGeo.attributes.position.array;
  for (let i = 0; i < vCount; i++) {
    const wx = expandCoord(posArr[i * 3]);
    const wz = expandCoord(posArr[i * 3 + 2]);
    posArr[i * 3] = wx;
    posArr[i * 3 + 2] = wz;
    baseXZ[i * 2] = wx;
    baseXZ[i * 2 + 1] = wz;
  }
  waterGeo.setAttribute("aDepth", depthAttr);
  waterGeo.setAttribute("aWaterMask", waterMaskAttr);
  waterGeo.setAttribute("aFlow", flowAttr);
  waterGeo.setAttribute("aPond", pondAttr);

  const waterUniforms = {
    ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    tReflection: { value: reflectionRT.texture },
    uTextureMatrix: { value: textureMatrix },
    uTime: shared.uTime,
    uWindPhase: shared.uWindPhase,
    uWindDir: shared.uWindDir,
    uWindSpeed: shared.uWindSpeed,
    uWindTravel: shared.uWindTravel,
    uGustIntensity: shared.uGustIntensity,
    uSunDirection: shared.uSunDirection,
    uSunColor: shared.uSunColor,
    uSunWarmth: shared.uSunWarmth,
    uMoonDirection: shared.uMoonDirection,
    uMoonIntensity: shared.uMoonIntensity,
    uDaylight: shared.uDaylight,
    uGoldenFactor: shared.uGoldenFactor,
    uNightFactor: shared.uNightFactor,
    uBrushIntensity: shared.uBrushIntensity,
    uRainIntensity: shared.uRainIntensity,
    uCloudCover: shared.uCloudCover,
    uPlayerPos: shared.uPlayerPos,
    uPlayerVel: shared.uPlayerVel,
    uPlayerSpeed: shared.uPlayerSpeed,
    uSplashInfo: { value: new THREE.Vector4(0, 0, -99, 0) },
    uWakeTrail: {
      value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -99, 0)),
    },
  };

  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    transparent: true,
    depthWrite: false,
    fog: true,
    side: THREE.FrontSide,
    vertexShader: /* glsl */ `
      attribute float aDepth;
      attribute float aWaterMask;
      attribute vec2 aFlow;
      attribute float aPond;

      uniform mat4 uTextureMatrix;
      uniform float uTime;
      uniform float uWindPhase;
      uniform vec2 uWindDir;
      uniform float uWindSpeed;
      uniform float uGustIntensity;

      varying vec4 vReflCoord;
      varying vec3 vWorldPos;
      varying float vDepth;
      varying float vWaterMask;
      varying vec2 vFlow;
      varying float vPond;

      ${GROUND_MIST_GLSL}
      #include <fog_pars_vertex>

      void main() {
        vec3 pos = position;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);

        // Subtle physical surface swell in deeper river channels (serene & calm in Giverny ponds)
        float swellMask = smoothstep(0.15, 1.0, aDepth) * smoothstep(0.1, 0.4, aWaterMask) * (1.0 - aPond * 0.72);
        float along = dot(worldPos.xz, uWindDir);
        float swell = sin(along * 0.45 - (uTime * 1.35 + uWindPhase * 0.08)) * 0.018
                    + cos(worldPos.x * 0.24 - worldPos.z * 0.28 + uTime * 0.95) * 0.012;
        worldPos.y += swell * swellMask * (0.45 + uGustIntensity * 0.65);

        vWorldPos = worldPos.xyz;
        vDepth = aDepth;
        vWaterMask = aWaterMask;
        vFlow = aFlow;
        vPond = aPond;
        vReflCoord = uTextureMatrix * worldPos;

        vec4 mvPosition = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: replaceFogChunk(/* glsl */ `
      uniform sampler2D tReflection;
      uniform float uTime;
      uniform float uWindPhase;
      uniform vec2 uWindDir;
      uniform float uWindSpeed;
      uniform vec2 uWindTravel;
      uniform float uGustIntensity;
      uniform vec3 uSunDirection;
      uniform vec3 uSunColor;
      uniform float uSunWarmth;
      uniform vec3 uMoonDirection;
      uniform float uMoonIntensity;
      uniform float uDaylight;
      uniform float uGoldenFactor;
      uniform float uNightFactor;
      uniform float uBrushIntensity;
      uniform float uRainIntensity;
      uniform float uCloudCover;
      uniform vec3 uPlayerPos;
      uniform vec3 uPlayerVel;
      uniform float uPlayerSpeed;
      uniform vec4 uSplashInfo;
      uniform vec4 uWakeTrail[8];

      #include <fog_pars_fragment>

      varying vec4 vReflCoord;
      varying vec3 vWorldPos;
      varying float vDepth;
      varying float vWaterMask;
      varying vec2 vFlow;
      varying float vPond;

      ${GROUND_MIST_GLSL}

      float hash21(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      // C2-continuous quintic value noise (ZERO axis-aligned derivative/grid line artifacts!)
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // Irrationally rotated multi-octave C2 FBM so no octave aligns with world X/Z axes
      float fbm3(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.809, 0.588, -0.588, 0.809);
        p = mat2(0.927, 0.375, -0.375, 0.927) * p;
        for (int i = 0; i < 3; i++) {
          v += a * vnoise(p);
          p = rot * p * 2.03 + vec2(17.13, -11.47);
          a *= 0.5;
        }
        return v;
      }

      float fbm2(vec2 p) {
        float v = vnoise(p) * 0.62;
        p = mat2(0.809, 0.588, -0.588, 0.809) * p * 2.07 + vec2(17.13, -11.47);
        return v + vnoise(p) * 0.38;
      }

      // Organic Impressionist water heightfield. Deliberately built WITHOUT periodic wave trains:
      // every layer is aperiodic noise, so no stripe pattern ever repeats across the river.
      //   1. broad current swell, dual-phase advected along the river flow
      //   2. wind wavelets: ridged noise (sharp crests, round troughs) drifting downwind, their
      //      domain warped by the swell so crests curve and break up into separate dabs
      //   3. a finer crossing wavelet set + capillary shiver, filtered out with distance so far
      //      water settles into calm broad strokes instead of shimmering
      float sampleFlowHeight(vec2 worldXZ, vec2 flowDir, float t, float windFactor, float pondAmt, float distCam) {
        float cycleRate = mix(0.22, 0.09, pondAmt);
        float phase0 = fract(t * cycleRate);
        float phase1 = fract(t * cycleRate + 0.5);
        float blend = abs(2.0 * phase0 - 1.0);
        float driftScale = mix(2.0, 0.45, pondAmt);
        vec2 pS = worldXZ * 0.42;
        float swell = mix(
          fbm2(pS - flowDir * (phase0 * driftScale)),
          fbm2(pS - flowDir * (phase1 * driftScale) + vec2(7.31, -3.77)),
          blend
        );

        vec2 warp = vec2(swell - 0.5, 0.5 - swell) * 1.7;
        float chop = 0.0;

        float fadeA = 1.0 - smoothstep(140.0, 480.0, distCam);
        if (fadeA > 0.01) {
          float r = 1.0 - abs(2.0 * vnoise(worldXZ * 1.05 - uWindTravel * 0.045 + warp) - 1.0);
          chop += (r * r - 0.33) * 0.20 * fadeA;
        }
        float fadeB = 1.0 - smoothstep(45.0, 190.0, distCam);
        if (fadeB > 0.01) {
          vec2 pB = mat2(0.737, 0.676, -0.676, 0.737) * worldXZ * 2.27
            - uWindTravel * 0.071 - warp * 1.7 + vec2(t * 0.11, -t * 0.07);
          chop += (0.5 - abs(2.0 * vnoise(pB) - 1.0)) * 0.085 * fadeB;
        }
        float fadeC = 1.0 - smoothstep(14.0, 60.0, distCam);
        if (fadeC > 0.01) {
          vec2 pC = mat2(0.588, -0.809, 0.809, 0.588) * worldXZ * 5.3
            + vec2(-t * 0.42, t * 0.31) + warp * 2.5;
          chop += (vnoise(pC) - 0.5) * 0.036 * fadeC;
        }

        return swell * 0.55 + 0.225 + chop * (0.45 + windFactor * 0.62) * mix(1.0, 0.5, pondAmt);
      }

      // Procedural concentric expanding raindrop ripples on the water surface
      vec2 rainRipples(vec2 p, float t, float rainAmt) {
        if (rainAmt < 0.02) return vec2(0.0);
        vec2 total = vec2(0.0);
        for (int layer = 0; layer < 2; layer++) {
          float scale = layer == 0 ? 1.35 : 2.15;
          vec2 uv = p * scale + float(layer) * 19.3;
          vec2 cell = floor(uv);
          vec2 f = fract(uv) - 0.5;
          float rnd = hash21(cell + float(layer) * 41.7);
          float speed = 1.45 + rnd * 0.85;
          float phase = fract(t * speed + rnd * 13.7);
          vec2 dropCenter = vec2(hash21(cell + 3.1) - 0.5, hash21(cell + 7.9) - 0.5) * 0.55;
          vec2 d = f - dropCenter;
          float dist = length(d);
          float ringR = phase * 0.48;
          float ring = exp(-pow((dist - ringR) * 26.0, 2.0)) * sin((dist - ringR) * 48.0);
          float env = (1.0 - phase) * smoothstep(0.0, 0.08, phase);
          total += normalize(d + vec2(1e-4)) * ring * env;
        }
        return total * rainAmt;
      }

      // Physically inspired expanding dispersive capillary ripple packet (for footsteps & splashes!)
      // Returns vec3(gradX, gradZ, foamCrest)
      vec3 evalDispersiveRing(vec2 worldXZ, vec2 center, float age, float strength, float speed, float life) {
        if (age <= 0.0 || age >= life || strength < 0.01) return vec3(0.0);
        vec2 d = worldXZ - center;
        float dist = length(d);
        float frontR = age * speed;
        // Quick spatial cull outside wave packet band
        if (dist > frontR + 1.15 || dist < max(0.0, frontR - 2.35)) return vec3(0.0);

        vec2 dir = d / max(dist, 0.015);
        float delta = dist - frontR;
        // Asymmetric dispersive packet: sharp leading crest + softer trailing secondary rings
        float width = delta > 0.0 ? 0.24 : (0.58 + age * 0.26);
        float packet = exp(- (delta * delta) / max(0.02, width * width));
        float waveK = mix(14.5, 9.2, clamp(age / life, 0.0, 1.0));
        float osc = sin(delta * waveK);
        float oscSlope = cos(delta * waveK);
        float decay = pow(1.0 - age / life, 1.45) / (1.0 + dist * 0.65);
        float amp = strength * packet * decay;

        // Smooth center zeroing so ring never pinches at dist -> 0
        float centerSmooth = smoothstep(0.02, 0.14, dist);
        vec2 grad = dir * (oscSlope * 0.72 - osc * 0.28) * amp * centerSmooth;
        float crest = smoothstep(0.32, 0.92, osc) * amp * smoothstep(0.0, 0.18, 1.0 - age / life);
        return vec3(grad, crest);
      }

      void main() {
        if (vDepth < -0.04 || vWaterMask < 0.04) discard;
        float maskAlpha = smoothstep(0.04, 0.24, vWaterMask);
        float shoreAlpha = smoothstep(-0.02, 0.22, vDepth) * maskAlpha;

        vec3 viewVec = cameraPosition - vWorldPos;
        float distCam = length(viewVec);
        vec3 V = viewVec / max(distCam, 1e-4);

        vec2 flowDir = normalize(vFlow + vec2(1e-4, 0.0));
        float windFactor = clamp(uWindSpeed / 12.0, 0.12, 1.75);

        // Wind cat's-paws (gentle drifting gust patches ruffling the river)
        float catsPaw = smoothstep(0.34, 0.80, fbm3(vWorldPos.xz * 0.14 - uWindTravel * 0.032)) * (0.28 + uGustIntensity * 0.72);

        // Surface slope from finite differences of the C2-smooth heightfield. The step widens with
        // distance so far-away slopes are pre-filtered instead of aliasing into sparkle noise.
        float eps = 0.10 + distCam * 0.004;
        float hC = sampleFlowHeight(vWorldPos.xz, flowDir, uTime, windFactor, vPond, distCam);
        float hX = sampleFlowHeight(vWorldPos.xz + vec2(eps, 0.0), flowDir, uTime, windFactor, vPond, distCam);
        float hZ = sampleFlowHeight(vWorldPos.xz + vec2(0.0, eps), flowDir, uTime, windFactor, vPond, distCam);

        float waveAmp = (0.34 + windFactor * 0.34 + catsPaw * 0.26) * mix(1.0, 0.42, vPond);
        vec2 rippleN = vec2(hX - hC, hZ - hC) / eps * waveAmp;

        // Raindrop concentric ripples
        vec2 rainN = rainRipples(vWorldPos.xz, uTime, uRainIntensity);
        rippleN += rainN * 0.34;

        // -----------------------------------------------------------------
        // Realistic Walk-Over Water Ripples:
        // 1. 8-slot world-anchored trailing footstep ripple rings
        // 2. Directional bow wave & Kelvin V-wake behind Camille's sweeping skirt
        // 3. Jump splash & gentle standing hem micro-ripples
        // -----------------------------------------------------------------
        float wakeFoam = 0.0;
        float wakeHighlight = 0.0;

        // 1. Trailing expanding footstep rings (anchored in world space where she stepped!)
        float wakeNoise = (hC - 0.5) * 0.32;
        for (int i = 0; i < 8; i++) {
          vec4 wk = uWakeTrail[i];
          float wAge = uTime - wk.z;
          if (wAge > 0.0 && wAge < 3.4 && wk.w > 0.01) {
            vec3 rOut = evalDispersiveRing(vWorldPos.xz + vec2(wakeNoise, -wakeNoise * 0.8), wk.xy, wAge, wk.w, 1.48, 3.4);
            rippleN += rOut.xy * 0.92;
            wakeFoam += rOut.z * 0.38 * smoothstep(0.28, 0.78, hC);
            wakeHighlight += rOut.z * 0.52;
          }
        }

        // 2. Organic bow wave & gentle broken-color Kelvin ripple chevrons behind Camille
        vec2 toPlayer = vWorldPos.xz - uPlayerPos.xz;
        float pDist = length(toPlayer);
        if (pDist < 7.5 && uPlayerPos.y < ${WATER_LEVEL.toFixed(2)} + 0.95) {
          float inWater = smoothstep(${WATER_LEVEL.toFixed(2)} + 0.85, ${WATER_LEVEL.toFixed(2)} + 0.02, uPlayerPos.y);
          float speedNorm = clamp(uPlayerSpeed / 4.2, 0.0, 1.35);

          // Gentle skirt-hem micro-ripples around Camille's dress in the shallows
          float hemRing = exp(-pow((pDist - 0.58) * 3.4, 2.0)) * sin(pDist * 13.5 - uTime * 4.2 + wakeNoise * 4.0);
          rippleN += normalize(toPlayer + vec2(1e-4)) * hemRing * inWater * 0.28;

          if (speedNorm > 0.05) {
            vec2 moveDir = normalize(uPlayerVel.xz + vec2(1e-4, 0.0));
            vec2 moveRight = vec2(-moveDir.y, moveDir.x);
            float alongM = dot(toPlayer, moveDir);   // > 0 ahead of Camille, < 0 trailing behind
            float acrossM = dot(toPlayer, moveRight);

            // Soft curved bow wave ahead of her skirt
            float bowDist = length(vec2(alongM - 0.36, acrossM * 0.82));
            float bowEnv = exp(-bowDist * 2.4) * smoothstep(-0.25, 0.35, alongM);
            float bowOsc = sin(bowDist * 11.5 - uTime * 6.5 + wakeNoise * 3.5);
            rippleN += normalize(toPlayer + vec2(1e-4)) * bowOsc * bowEnv * inWater * speedNorm * 0.46;
            wakeFoam += smoothstep(0.35, 0.9, bowOsc) * bowEnv * inWater * speedNorm * 0.36;

            // Organic dispersive Kelvin feather ripples (curved wave-broken envelope, NO straight lines!)
            if (alongM < 0.15 && alongM > -4.6) {
              float trailDist = max(0.0, -alongM);
              float spreadW = 0.36 + trailDist * 0.36;
              float armW = 0.28 + trailDist * 0.28;
              float vArmOffset = abs(acrossM) - (0.34 + trailDist * 0.44) + wakeNoise * (0.45 + trailDist * 0.12);
              float vEnv = exp(-(vArmOffset * vArmOffset) / (armW * armW)) * exp(-trailDist * 0.68) * smoothstep(0.0, 0.42, trailDist);
              // Feathering chevron crests curving diagonally off the wake arms
              float featherPhase = trailDist * 7.2 - abs(acrossM) * 4.8 - uTime * 5.2 + wakeNoise * 4.0;
              float vCos = cos(featherPhase);
              float vCrest = smoothstep(0.42, 0.95, sin(featherPhase)) * smoothstep(0.30, 0.78, hC);
              vec2 vNormalDir = normalize(moveRight * sign(acrossM + 1e-4) * 0.78 - moveDir * 0.62);
              rippleN += vNormalDir * vCos * vEnv * inWater * speedNorm * 0.48;
              wakeFoam += vCrest * vEnv * inWater * speedNorm * 0.24;
              wakeHighlight += vCrest * vEnv * inWater * speedNorm * 0.32;
            }
          }
        }

        // 3. Strong jump / landing splash wave packet
        float splashAge = uTime - uSplashInfo.z;
        if (splashAge > 0.0 && splashAge < 3.2 && uSplashInfo.w > 0.01) {
          vec3 spOut = evalDispersiveRing(vWorldPos.xz, uSplashInfo.xy, splashAge, uSplashInfo.w, 2.35, 3.2);
          rippleN += spOut.xy * 0.95;
          wakeFoam += spOut.z * 0.82;
          wakeHighlight += spOut.z * 0.65;
        }

        vec3 N = normalize(vec3(-rippleN.x, 1.0, -rippleN.y));

        // -----------------------------------------------------------------
        // Fluid Monet Impressionist Planar Reflection Sampling
        // (Painterly horizontal brushstroke shimmer — ZERO grid lines!)
        // -----------------------------------------------------------------
        vec2 baseReflUv = vReflCoord.xy / max(vReflCoord.w, 0.0001);
        float brushMix = uBrushIntensity;

        // Organic Impressionist horizontal brushstroke undulation tied to water wavelets
        // (drifts by a bounded flow phase + a fixed heading: scaling a per-pixel flow direction by
        // ever-growing time would shear this noise into streaky garbage around river bends)
        float strokeNoise = fbm3(vec2(vWorldPos.x * 0.85, vWorldPos.z * 2.15)
          - flowDir * sin(uTime * 0.13) * 0.6 - vec2(uTime * 0.11, uTime * 0.07));
        float horizShimmer = (strokeNoise - 0.5) * 0.014 * brushMix * mix(1.0, 0.65, vPond);
        // Ripples smear a reflection mostly along its vertical axis (long wavering streaks under
        // trees, posts and sunlit clouds) and only slightly sideways.
        float slopeAmt = rippleN.x * 0.6 + rippleN.y * 0.8;
        vec2 distort = vec2(
          rippleN.x * (0.026 + 0.014 * brushMix) + horizShimmer,
          slopeAmt * (0.048 + 0.022 * brushMix)
        );

        vec2 reflUvA = clamp(baseReflUv + distort, vec2(0.004), vec2(0.996));
        vec2 reflUvB = clamp(baseReflUv + distort * vec2(1.42, 0.68) + vec2(horizShimmer * 1.15, 0.0), vec2(0.004), vec2(0.996));
        vec2 reflUvC = clamp(baseReflUv + distort * vec2(0.58, 1.28) - vec2(horizShimmer * 1.05, 0.0), vec2(0.004), vec2(0.996));

        vec3 reflA = texture2D(tReflection, reflUvA).rgb;
        vec3 reflB = texture2D(tReflection, reflUvB).rgb;
        vec3 reflC = texture2D(tReflection, reflUvC).rgb;

        float dabMix = smoothstep(0.24, 0.76, strokeNoise);
        vec3 reflCol = mix(mix(reflA, reflB, 0.38), reflC, dabMix * 0.34 * brushMix);
        // Gentle Impressionist color richness in reflections
        float rLuma = dot(reflCol, vec3(0.299, 0.587, 0.114));
        reflCol = mix(vec3(rLuma), reflCol, 1.15 + uGoldenFactor * 0.14);

        // -----------------------------------------------------------------
        // Water Body Palette (Day -> Golden Hour -> Clear Moonlit Night)
        // -----------------------------------------------------------------
        float depthNorm = clamp(vDepth / 1.9, 0.0, 1.0);
        vec3 dayShallow = mix(vec3(0.34, 0.43, 0.27), vec3(0.45, 0.47, 0.29), uSunWarmth);
        vec3 dayMid = vec3(0.11, 0.31, 0.34);
        vec3 dayDeep = vec3(0.07, 0.17, 0.29);
        vec3 dayBody = mix(dayShallow, dayMid, smoothstep(0.0, 0.42, depthNorm));
        dayBody = mix(dayBody, dayDeep, smoothstep(0.35, 1.0, depthNorm));
        // Giverny Lily Pond water: Monet's lush emerald-turquoise & reflected cerulean-violet depths
        vec3 pondShallow = vec3(0.24, 0.44, 0.36);
        vec3 pondDeep = vec3(0.11, 0.28, 0.40);
        vec3 pondBody = mix(pondShallow, pondDeep, smoothstep(0.08, 0.88, depthNorm));
        dayBody = mix(dayBody, pondBody, vPond * 0.85);

        // Golden Hour: warm amber-teal shallows melting into deep violet-cobalt depths
        vec3 goldBody = mix(vec3(0.32, 0.24, 0.20), vec3(0.11, 0.14, 0.28), smoothstep(0.15, 0.95, depthNorm));
        // Clear Moonlit Night: velvety Prussian indigo & silver-slate shallows
        vec3 nightBody = mix(vec3(0.05, 0.10, 0.18), vec3(0.02, 0.05, 0.13), smoothstep(0.1, 0.95, depthNorm));

        vec3 waterBody = mix(dayBody, goldBody, uGoldenFactor * 0.75);
        waterBody = mix(waterBody, nightBody, uNightFactor);
        vec3 stormTint = mix(vec3(0.14, 0.21, 0.27), vec3(0.03, 0.05, 0.09), uNightFactor);
        waterBody = mix(waterBody, stormTint, uCloudCover * 0.42);

        // Shallow sunlit caustics
        float caustic = smoothstep(0.55, 0.85, hC) * (1.0 - smoothstep(0.12, 0.82, depthNorm));
        waterBody += uSunColor * caustic * 0.16 * (1.0 - uCloudCover * 0.78) * uDaylight;

        // Moving cloud shadow dapple across the river
        float cloudShadow = smoothstep(0.38, 0.74, fbm3(vWorldPos.xz * 0.022 - uWindTravel * 0.008));
        float skyLit = mix(1.0, 0.76, cloudShadow * (0.35 + uCloudCover * 0.45));

        // Schlick Fresnel (extra mirror-like in tranquil Giverny lilypad ponds!)
        float NdotV = max(dot(N, V), 0.001);
        float fresnel = 0.14 + 0.84 * pow(1.0 - NdotV, 3.1);
        fresnel = clamp(fresnel * (0.84 + depthNorm * 0.28) + vPond * 0.14, 0.24, 0.96);

        vec3 col = mix(waterBody * skyLit, reflCol, fresnel);

        // Broken-colour Monet brushwork: instead of one blended tone, lay separate dabs of unmixed
        // pigment side by side. Sky-lit crests take cerulean (apricot at Golden Hour), troughs take
        // deep viridian/ultramarine, and a slow hue drift scatters lavender-rose notes between them.
        float dabFade = 1.0 - smoothstep(160.0, 520.0, distCam) * 0.6;
        float crestMask = smoothstep(0.58, 0.80, hC + (strokeNoise - 0.5) * 0.25);
        float troughMask = 1.0 - smoothstep(0.26, 0.46, hC - (strokeNoise - 0.5) * 0.20);
        float hueDrift = fbm3(vWorldPos.xz * vec2(0.31, 0.52) + vec2(41.7, 9.3) - uWindTravel * 0.004);
        vec3 crestDay = mix(vec3(0.56, 0.75, 0.86), vec3(0.98, 0.79, 0.52), uGoldenFactor * 0.85);
        crestDay = mix(crestDay, mix(vec3(0.74, 0.70, 0.88), vec3(0.97, 0.70, 0.66), uGoldenFactor), smoothstep(0.52, 0.74, hueDrift) * 0.6);
        vec3 crestNight = vec3(0.30, 0.48, 0.70) * (0.45 + uMoonIntensity * 0.75);
        vec3 crestPigment = mix(crestDay, crestNight, uNightFactor);
        crestPigment = mix(crestPigment, crestPigment * vec3(0.62, 0.68, 0.74), uCloudCover * 0.6);
        vec3 troughDay = mix(vec3(0.05, 0.22, 0.21), vec3(0.09, 0.14, 0.34), smoothstep(0.34, 0.66, hueDrift));
        troughDay = mix(troughDay, vec3(0.17, 0.10, 0.24), uGoldenFactor * 0.6);
        vec3 troughPigment = mix(troughDay, vec3(0.012, 0.03, 0.08), uNightFactor);
        float dabStrength = brushMix * dabFade * mix(1.0, 0.6, vPond);
        col = mix(col, troughPigment, troughMask * 0.20 * dabStrength);
        col = mix(col, crestPigment, crestMask * (0.16 + catsPaw * 0.14) * dabStrength);
        col += mix(uSunColor, vec3(0.72, 0.86, 1.0), uNightFactor) * clamp(wakeHighlight, 0.0, 1.2) * (0.28 + uDaylight * 0.32);

        // -----------------------------------------------------------------
        // 1. Sun Glitter Path (Blazing Impression, Sunrise liquid gold at Golden Hour!)
        // -----------------------------------------------------------------
        float sunElevVis = smoothstep(-0.04, 0.14, uSunDirection.y);
        float sunClear = (1.0 - uCloudCover * 0.84) * skyLit * sunElevVis;
        if (sunClear > 0.01) {
          vec3 L = normalize(uSunDirection);
          vec3 H = normalize(L + V);
          float NdotH = max(dot(N, H), 0.0);
          float specTight = pow(NdotH, 150.0);
          float specBroad = pow(NdotH, 22.0);
          float glitterDab = smoothstep(0.30, 0.75, hC);
          vec3 sunGlitterCol = mix(
            mix(vec3(1.0, 0.96, 0.84), vec3(1.0, 0.76, 0.44), uSunWarmth),
            vec3(1.0, 0.52, 0.18),
            uGoldenFactor
          );
          float goldBoost = 1.0 + uGoldenFactor * 1.45;
          col += sunGlitterCol * (specTight * 2.2 + specBroad * 0.48 * glitterDab) * sunClear * goldBoost;
        }

        // -----------------------------------------------------------------
        // 2. Clear-Night Astonishing Moonlight Silver Glitter Path on the River!
        // -----------------------------------------------------------------
        float moonClear = uMoonIntensity * (1.0 - uCloudCover * 0.85) * smoothstep(0.02, 0.18, uMoonDirection.y);
        if (moonClear > 0.01) {
          vec3 Lm = normalize(uMoonDirection);
          vec3 Hm = normalize(Lm + V);
          float NdotHm = max(dot(N, Hm), 0.0);
          float moonTight = pow(NdotHm, 140.0);
          float moonRibbon = pow(NdotHm, 18.0);
          float moonDab = smoothstep(0.32, 0.76, hC);
          vec3 moonSilver = vec3(0.76, 0.88, 1.0);
          col += moonSilver * (moonTight * 2.4 + moonRibbon * 0.58 * moonDab) * moonClear;
        }

        // Rain surface sparkle
        if (uRainIntensity > 0.02) {
          float rainSparkle = clamp(length(rainN) * 0.85, 0.0, 1.0);
          vec3 rainCol = mix(vec3(0.76, 0.84, 0.90), vec3(0.32, 0.42, 0.56), uNightFactor);
          col += rainCol * rainSparkle * 0.28;
        }

        // Shoreline & wake painterly foam dabs (flow-advected cleanly)
        float shoreEdge = (1.0 - smoothstep(0.02, 0.26, vDepth)) * smoothstep(-0.02, 0.06, vDepth);
        float foamNoise = smoothstep(0.42, 0.76, hC);
        float totalFoam = clamp(shoreEdge * foamNoise * 0.55 + wakeFoam, 0.0, 0.82);
        vec3 foamDay = mix(vec3(0.86, 0.91, 0.92), vec3(0.99, 0.84, 0.68), uGoldenFactor * 0.7);
        vec3 foamNight = vec3(0.42, 0.54, 0.68) * (0.4 + uMoonIntensity * 0.7);
        vec3 foamCol = mix(foamDay, foamNight, uNightFactor);
        col = mix(col, foamCol, totalFoam);

        float shallowClear = smoothstep(0.0, 0.16, depthNorm);
        float alpha = shoreAlpha * mix(0.24, 0.96, clamp(depthNorm * 1.15 + fresnel * 0.52 * shallowClear + totalFoam, 0.0, 1.0));

        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `, "vWorldPos"),
  });

  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.name = "MonetSeineWater";
  waterMesh.position.y = WATER_LEVEL;
  waterMesh.renderOrder = 2;
  waterMesh.frustumCulled = false;

  let activeCenterX = Number.NaN;
  let activeCenterZ = Number.NaN;
  let stagingCenterX = Number.NaN;
  let stagingCenterZ = Number.NaN;
  let stagingCursor = 0;
  let stagingActive = false;

  const sDepth = new Float32Array(vCount);
  const sMask = new Float32Array(vCount);
  const sFlow = new Float32Array(vCount * 2);
  const sPond = new Float32Array(vCount);
  const _infoTmp = { y: 0, riv: {}, pond: {} };
  const WATER_VERTICES_PER_FRAME = softwareGl ? 900 : 1600;

  function fillWaterRange(startIdx, endIdx, cx, cz) {
    for (let i = startIdx; i < endIdx; i++) {
      const gx = cx + baseXZ[i * 2];
      const gz = cz + baseXZ[i * 2 + 1];
      baseTerrainInfoAt(gx, gz, _infoTmp);
      const riv = _infoTmp.riv;
      const pond = _infoTmp.pond;
      const waterMask = Math.max(riv.channel, pond.basin);
      sDepth[i] = WATER_LEVEL - _infoTmp.y;
      sMask[i] = waterMask;
      const pondW = pond.basin > 0.01 ? Math.min(1, pond.basin * 1.4) : 0;
      sPond[i] = pondW;
      const flowScale = 1.0 - pondW * 0.88;
      sFlow[i * 2] = riv.flowX * flowScale + 0.08 * pondW;
      sFlow[i * 2 + 1] = riv.flowZ * flowScale;
    }
  }

  function commitWaterStaging() {
    depthAttr.array.set(sDepth);
    waterMaskAttr.array.set(sMask);
    flowAttr.array.set(sFlow);
    pondAttr.array.set(sPond);
    depthAttr.needsUpdate = true;
    waterMaskAttr.needsUpdate = true;
    flowAttr.needsUpdate = true;
    pondAttr.needsUpdate = true;
    activeCenterX = stagingCenterX;
    activeCenterZ = stagingCenterZ;
    waterMesh.position.set(activeCenterX, WATER_LEVEL, activeCenterZ);
    stagingActive = false;
  }

  function updateGridAround(wx, wz, immediate = false) {
    const snap = 12;
    const cx = Math.round(wx / snap) * snap;
    const cz = Math.round(wz / snap) * snap;

    if (immediate) {
      stagingCenterX = cx;
      stagingCenterZ = cz;
      fillWaterRange(0, vCount, cx, cz);
      stagingCursor = vCount;
      commitWaterStaging();
      return;
    }

    if (cx !== stagingCenterX || cz !== stagingCenterZ) {
      if (cx !== activeCenterX || cz !== activeCenterZ) {
        stagingCenterX = cx;
        stagingCenterZ = cz;
        stagingCursor = 0;
        stagingActive = true;
      } else {
        stagingActive = false;
      }
    }

    if (!stagingActive) return;

    const endIdx = Math.min(vCount, stagingCursor + WATER_VERTICES_PER_FRAME);
    fillWaterRange(stagingCursor, endIdx, stagingCenterX, stagingCenterZ);
    stagingCursor = endIdx;
    if (stagingCursor >= vCount) {
      commitWaterStaging();
    }
  }

  updateGridAround(0, 0, true);

  let frameCounter = 0;

  function renderReflection(renderer, scene, camera) {
    frameCounter++;
    if (softwareGl && frameCounter % 2 === 0) return;

    camera.updateMatrixWorld();
    _camPos.setFromMatrixPosition(camera.matrixWorld);
    if (_camPos.y <= WATER_LEVEL + 0.02) return;

    camera.getWorldDirection(_camDir);
    _lookTarget.copy(_camPos).add(_camDir);

    _reflPos.set(_camPos.x, 2 * WATER_LEVEL - _camPos.y, _camPos.z);
    _reflTarget.set(_lookTarget.x, 2 * WATER_LEVEL - _lookTarget.y, _lookTarget.z);
    _camUp.set(0, 1, 0);

    virtualCamera.fov = camera.fov;
    virtualCamera.aspect = camera.aspect;
    virtualCamera.near = camera.near;
    virtualCamera.far = camera.far;
    virtualCamera.zoom = camera.zoom;
    virtualCamera.position.copy(_reflPos);
    virtualCamera.up.copy(_camUp);
    virtualCamera.lookAt(_reflTarget);
    virtualCamera.updateMatrixWorld();
    virtualCamera.updateProjectionMatrix();

    textureMatrix.copy(_biasMatrix);
    textureMatrix.multiply(virtualCamera.projectionMatrix);
    textureMatrix.multiply(virtualCamera.matrixWorldInverse);

    const prevTarget = renderer.getRenderTarget();
    const prevClip = renderer.clippingPlanes;
    const prevShadowAuto = renderer.shadowMap.autoUpdate;

    waterMesh.visible = false;
    renderer.shadowMap.autoUpdate = false;
    renderer.clippingPlanes = [clipPlane];
    renderer.setRenderTarget(reflectionRT);
    renderer.clear();
    renderer.render(scene, virtualCamera);

    renderer.setRenderTarget(prevTarget);
    renderer.clippingPlanes = prevClip;
    renderer.shadowMap.autoUpdate = prevShadowAuto;
    waterMesh.visible = true;
  }

  let wakeCursor = 0;

  function emitWakeRipple(x, z, strength = 0.85) {
    const arr = waterUniforms.uWakeTrail.value;
    arr[wakeCursor].set(x, z, shared.uTime.value, strength);
    wakeCursor = (wakeCursor + 1) % arr.length;
  }

  function triggerSplash(x, z, strength = 1.0) {
    waterUniforms.uSplashInfo.value.set(x, z, shared.uTime.value, strength);
    emitWakeRipple(x, z, Math.min(1.2, strength * 0.9));
  }

  function dispose() {
    reflectionRT.dispose();
    waterGeo.dispose();
    waterMat.dispose();
  }

  return {
    mesh: waterMesh,
    clipPlane,
    updateGridAround,
    renderReflection,
    emitWakeRipple,
    triggerSplash,
    dispose,
  };
}
