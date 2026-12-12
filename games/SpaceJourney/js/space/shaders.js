import * as THREE from "three";
import { terrainHeightGLSL } from "./prng.js";
import { computeAtmosphereOpticalProfile, computeVolumetricCloudBand } from "./terrainLod.js";
const GLSL_NOISE_LIB = (
  /* glsl */
  `
  float hash31(vec3 p) {
    p = fract(p * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  vec3 hash33(vec3 p3) {
    p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yxz + 33.33);
    return fract((p3.xxy + p3.yxx) * p3.zyx);
  }

  float gradNoiseCorner(vec3 i, vec3 f) {
    vec3 g = hash33(i) * 2.0 - 1.0;
    return dot(g, f);
  }

  float vnoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    return mix(
      mix(
        mix(gradNoiseCorner(i + vec3(0.0, 0.0, 0.0), f - vec3(0.0, 0.0, 0.0)),
            gradNoiseCorner(i + vec3(1.0, 0.0, 0.0), f - vec3(1.0, 0.0, 0.0)), u.x),
        mix(gradNoiseCorner(i + vec3(0.0, 1.0, 0.0), f - vec3(0.0, 1.0, 0.0)),
            gradNoiseCorner(i + vec3(1.0, 1.0, 0.0), f - vec3(1.0, 1.0, 0.0)), u.x),
        u.y
      ),
      mix(
        mix(gradNoiseCorner(i + vec3(0.0, 0.0, 1.0), f - vec3(0.0, 0.0, 1.0)),
            gradNoiseCorner(i + vec3(1.0, 0.0, 1.0), f - vec3(1.0, 0.0, 1.0)), u.x),
        mix(gradNoiseCorner(i + vec3(0.0, 1.0, 1.0), f - vec3(0.0, 1.0, 1.0)),
            gradNoiseCorner(i + vec3(1.0, 1.0, 1.0), f - vec3(1.0, 1.0, 1.0)), u.x),
        u.y
      ),
      u.z
    ) * 1.15;
  }

  // Rotation matrix eliminates axis-aligned grid artifacts across octaves
  const mat3 OCT_ROT = mat3(
     0.00,  0.80,  0.60,
    -0.80,  0.36, -0.48,
    -0.60, -0.48,  0.64
  );

  float fbm5(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = OCT_ROT * p * 2.06 + vec3(13.7, -7.3, 5.1);
      a *= 0.5;
    }
    return v;
  }

  float fbm3(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = OCT_ROT * p * 2.09 + vec3(7.1, 11.3, -4.9);
      a *= 0.5;
    }
    return v;
  }

  #ifndef TERRAIN_VERTEX
  // Recover the tangent gradient from one height evaluation, including at the poles.
  vec3 surfaceGradient(vec3 dir, float height) {
    vec3 dx = dFdx(dir);
    vec3 dy = dFdy(dir);
    vec3 rx = cross(dy, dir);
    vec3 ry = cross(dir, dx);
    float det = dot(dx, rx);
    return (rx * dFdx(height) + ry * dFdy(height)) * sign(det) / max(abs(det), 1e-12);
  }
  #endif

  // Body-local weather shared by the cloud layer and its projected shadows.
  float sampleCloudDensity(vec3 dir, float timeS, float seedOffset, float coverage, float footprint) {
    float drift = timeS * 0.000018;
    float cd = cos(drift);
    float sd = sin(drift);
    vec3 p = vec3(dir.x * cd - dir.z * sd, dir.y, dir.x * sd + dir.z * cd);

    vec3 q = vec3(p.x * 2.5, p.y * 4.0, p.z * 2.5) + seedOffset;
    float w1 = fbm3(q * 1.15);
    float w2 = fbm3(q * 2.25 + vec3(w1 * 1.4, -w1 * 0.9, w1 * 1.1));
    vec3 warped = q + vec3(w2 * 1.05, w1 * 0.44, -w2 * 0.98);

    float front = fbm5(warped * 1.85);
    float scud = fbm3(warped * 14.0 + vec3(3.1, -2.4, 1.7));
    float wisps = fbm3(warped * vec3(38.0, 118.0, 52.0) + scud * 0.72);
    float cells = vnoise(p * 510.0 + scud * 1.8) * (1.0 - smoothstep(0.001, 0.004, footprint));
    float small = vnoise(p * 1450.0 + wisps) * (1.0 - smoothstep(0.0004, 0.0016, footprint));
    float field = front + scud * 0.51 + wisps * mix(0.31, 0.12, smoothstep(0.002, 0.01, footprint))
      + cells * 0.20 + small * 0.10;
    float threshold = mix(0.25, -0.12, clamp(coverage, 0.0, 1.0));
    return smoothstep(threshold - 0.052, threshold + 0.23, field) * (0.91 + 0.21 * cells + 0.18 * small);
  }

  float cloudTransmission(vec3 d, vec3 localSun, float layer, float time, float seed, float coverage, float footprint) {
    float sunHeight = max(0.0, dot(localSun, d));
    float offset = sqrt(sunHeight * sunHeight + layer * (2.0 + layer)) - sunHeight;
    vec3 shadowDir = normalize(d + localSun * offset);
    return 1.0 - min(1.0, sampleCloudDensity(shadowDir, time, seed * 0.25, coverage, footprint)) * 0.56;
  }

  // AAA Filmic ACES curve matching Three.js ACESFilmicToneMapping exposure pipeline
  vec3 acesFilmic(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }
`
);
function createPlanetSurfaceMaterial(planet, textures) {
  const cloudBand = computeVolumetricCloudBand(
    planet.atmosphere.cloudAltitude,
    planet.terrain.maxElevation,
    planet.terrain.hasOcean,
    planet.terrain.oceanLevel
  );
  const biomeCode = planet.biome === "terrestrial" ? 0 : planet.biome === "arid_canyon" ? 1 : planet.biome === "cryogenic" ? 2 : planet.biome === "volcanic" ? 3 : planet.biome === "gas_giant" ? 4 : planet.biome === "barren_crater" ? 5 : planet.biome === "ocean_archipelago" ? 6 : planet.biome === "emerald_jungle" ? 7 : planet.biome === "ringed_ice_giant" ? 8 : planet.biome === "dwarf_ice" ? 9 : planet.biome === "comet_nucleus" ? 10 : 11;
  const atmoProfile = computeAtmosphereOpticalProfile(
    planet.atmosphere.enabled,
    planet.atmosphere.surfacePressureAtm,
    planet.atmosphere.height,
    planet.radius,
    planet.atmosphere.rayleighColor,
    planet.atmosphere.mieColor
  );
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      uSunColor: { value: new THREE.Color(16774370) },
      uPlanetCenter: { value: new THREE.Vector3() },
      uPatchOrigin: { value: new THREE.Vector3() },
      uPatchWorldOrigin: { value: new THREE.Vector3() },
      uPlanetRadius: { value: planet.radius },
      uAtmoHeight: { value: planet.atmosphere.enabled ? planet.atmosphere.height : 0 },
      uScaleHeight: { value: planet.atmosphere.scaleHeight },
      uAtmoPressure: { value: planet.atmosphere.enabled ? planet.atmosphere.surfacePressureAtm : 0 },
      uOpticalDepth: { value: atmoProfile.opticalDepth },
      uAerialScale: { value: atmoProfile.aerialHazeScale },
      uSunsetStrength: { value: atmoProfile.sunsetStrength },
      uAtmoZenithCol: { value: new THREE.Vector3(...atmoProfile.zenithColor) },
      uAtmoHorizonCol: { value: new THREE.Vector3(...atmoProfile.horizonColor) },
      uRayleighColor: { value: new THREE.Vector3(...planet.atmosphere.rayleighColor) },
      uMieColor: { value: new THREE.Vector3(...planet.atmosphere.mieColor) },
      uCloudCoverage: { value: planet.atmosphere.enabled ? planet.atmosphere.cloudCoverage : 0 },
      uTime: { value: 0 },
      uSeed: { value: planet.terrain.seed % 1e3 * 0.137 },
      uTerrainSeed: { value: planet.terrain.seed >>> 0 },
      uRidgeSharpness: { value: planet.terrain.ridgeSharpness ?? 0.5 },
      uBiome: { value: biomeCode },
      uHasOcean: { value: planet.terrain.hasOcean ? 1 : 0 },
      uOceanLevel: { value: planet.terrain.oceanLevel },
      uMaxElev: { value: planet.terrain.maxElevation },
      uOceanColor: { value: new THREE.Vector3(...planet.terrain.oceanColor) },
      uLowColor: { value: new THREE.Vector3(...planet.terrain.lowColor) },
      uMidColor: { value: new THREE.Vector3(...planet.terrain.midColor) },
      uHighColor: { value: new THREE.Vector3(...planet.terrain.highColor) },
      uPeakColor: { value: new THREE.Vector3(...planet.terrain.peakColor) },
      uRoughnessBase: { value: planet.terrain.roughnessBase },
      uCoreColor: { value: new THREE.Vector3(...(planet.terrain.coreColor || [0.3, 0.3, 0.3])) },
      uCloudAltKm: { value: planet.atmosphere.cloudAltitude || 1 },
      uWeatherHeight: { value: (cloudBand.baseAlt + cloudBand.topAlt) * 0.5 },
      uCamAltitudeKm: { value: 200 },
      uDiscardNormal: { value: new THREE.Vector3(0, 1, 0) },
      uDiscardUAxis: { value: new THREE.Vector3(1, 0, 0) },
      uDiscardVAxis: { value: new THREE.Vector3(0, 0, 1) },
      uDiscardCenterUV: { value: new THREE.Vector2(0, 0) },
      uDiscardHalfSpan: { value: -1 },
      // AAA Triplanar PBR Textures + exact linear-space means for zero-shift far-to-close matching
      uGrassAlbedo: { value: textures.grassAlbedo },
      uGrassNormal: { value: textures.grassNormal },
      uRockAlbedo: { value: textures.rockAlbedo },
      uRockNormal: { value: textures.rockNormal },
      uSoilAlbedo: { value: textures.soilAlbedo },
      uSoilNormal: { value: textures.soilNormal },
      uSandAlbedo: { value: textures.sandAlbedo },
      uSandNormal: { value: textures.sandNormal },
      uGrassMean: { value: new THREE.Vector3(...textures.detailMeans.grass) },
      uRockMean: { value: new THREE.Vector3(...textures.detailMeans.rock) },
      uSoilMean: { value: new THREE.Vector3(...textures.detailMeans.soil) },
      uSandMean: { value: new THREE.Vector3(...textures.detailMeans.sand) },
      uBodyMat: { value: new THREE.Matrix3() },
      uInvBodyMat: { value: new THREE.Matrix3() }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aRawElev;
      attribute float aFeatures;
      varying float vFeatures;
      #ifdef NEAR_TERRAIN
        uniform mat3 uInvBodyMat;
        uniform vec3 uSunDir;
        uniform float uWeatherHeight;
        uniform float uCloudCoverage;
        uniform float uTime;
        uniform float uSeed;
        attribute vec2 aRegional;
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #define TERRAIN_VERTEX
        ${GLSL_NOISE_LIB}
      #endif
      #ifdef TERRAIN_PATCH
        attribute vec4 aParent;
        attribute vec2 aParentElev;
        uniform float uPatchWeight;
        uniform vec3 uPatchOrigin;
        uniform vec3 uPatchWorldOrigin;
      #endif
      varying vec3 vWorldPos;
      varying vec3 vLocalDir;
      varying vec3 vWorldNormal;
      varying float vRawElev;

      uniform float uPlanetRadius;

      void main() {
        float r = length(position);
        vLocalDir = position / max(0.0001, r);
        vRawElev = aRawElev;
        vFeatures = aFeatures;
        vec3 n = normal;
        #ifdef TERRAIN_PATCH
          float offset = aParent.w * (1.0 - uPatchWeight);
          r += offset;
          // Subtract in body space before rotation, while the operands are still exact.
          vec3 relative = (position - uPatchOrigin) + vLocalDir * offset;
          vec4 wp = vec4(mat3(modelMatrix) * relative + uPatchWorldOrigin, 1.0);
          n = mix(aParent.xyz, n, uPatchWeight);
          vRawElev = mix(aParentElev.x, aRawElev, uPatchWeight);
          vFeatures = mix(aParentElev.y, aFeatures, uPatchWeight);
        #else
          vec4 wp = modelMatrix * vec4(position, 1.0);
        #endif
        #ifdef NEAR_TERRAIN
          // Interpolate small local offsets, not planet-sized texture coordinates.
          vec3 anchor = floor(normalize(uPatchOrigin) * uPlanetRadius);
          vDetail = (vLocalDir * uPlanetRadius - anchor) * 54.0 + mod(anchor * 54.0, 100.0);
          vRegional = aRegional;
          float layer = max(0.0, uWeatherHeight - (r - uPlanetRadius)) / r;
          vCloudShadow = uCloudCoverage > 0.04 ? cloudTransmission(vLocalDir, uInvBodyMat * uSunDir,
            layer, uTime, uSeed, uCloudCoverage, 0.0) : 1.0;
        #endif
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uAtmoHeight;
      uniform float uScaleHeight;
      uniform float uAtmoPressure;
      uniform float uOpticalDepth;
      uniform float uAerialScale;
      uniform float uSunsetStrength;
      uniform vec3 uAtmoZenithCol;
      uniform vec3 uAtmoHorizonCol;
      uniform vec3 uRayleighColor;
      uniform vec3 uMieColor;
      uniform float uCloudCoverage;
      uniform float uTime;
      uniform float uSeed;
      uniform highp uint uTerrainSeed;
      uniform float uRidgeSharpness;
      uniform int uBiome;
      uniform float uHasOcean;
      uniform float uOceanLevel;
      uniform float uMaxElev;
      uniform vec3 uOceanColor;
      uniform vec3 uLowColor;
      uniform vec3 uMidColor;
      uniform vec3 uHighColor;
      uniform vec3 uPeakColor;
      uniform float uRoughnessBase;
      uniform vec3 uCoreColor;
      uniform float uCloudAltKm;
      uniform float uWeatherHeight;
      uniform float uCamAltitudeKm;
      uniform vec3 uDiscardNormal;
      uniform vec3 uDiscardUAxis;
      uniform vec3 uDiscardVAxis;
      uniform vec2 uDiscardCenterUV;
      uniform float uDiscardHalfSpan;

      uniform sampler2D uGrassAlbedo;
      uniform sampler2D uGrassNormal;
      uniform sampler2D uRockAlbedo;
      uniform sampler2D uRockNormal;
      uniform sampler2D uSoilAlbedo;
      uniform sampler2D uSoilNormal;
      uniform sampler2D uSandAlbedo;
      uniform sampler2D uSandNormal;
      uniform vec3 uGrassMean;
      uniform vec3 uRockMean;
      uniform vec3 uSoilMean;
      uniform vec3 uSandMean;
      uniform mat3 uBodyMat;
      uniform mat3 uInvBodyMat;

      varying vec3 vWorldPos;
      varying vec3 vLocalDir;
      varying vec3 vWorldNormal;
      varying float vRawElev;
      varying float vFeatures;
      #ifdef NEAR_TERRAIN
        varying vec2 vRegional;
        varying float vCloudShadow;
        varying vec3 vDetail;
        #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          uniform mat4 directionalShadowMatrix[NUM_DIR_LIGHT_SHADOWS];
          uniform highp sampler2DShadow directionalShadowMap[NUM_DIR_LIGHT_SHADOWS];
        #endif
      #endif

      ${GLSL_NOISE_LIB}
      ${terrainHeightGLSL}

      // sRGB texture samplers already return linear albedo.
      vec3 sampleTriplanarColor(sampler2D tex, vec3 p, vec3 blend) {
        vec3 cx = texture2D(tex, p.zy).rgb;
        vec3 cy = texture2D(tex, p.xz).rgb;
        vec3 cz = texture2D(tex, p.xy).rgb;
        return cx * blend.x + cy * blend.y + cz * blend.z;
      }

      vec3 safeNormalize(vec3 v, vec3 fallback) {
        float l2 = dot(v, v);
        return l2 > 1e-10 ? v * inversesqrt(l2) : fallback;
      }

      // Physically accurate signed-hemisphere Whiteout/UDN triplanar normal mapping!
      // Works identically on all 6 axes (+X, -X, +Y, -Y, +Z, -Z) with ZERO inverted lighting!
      vec3 sampleTriplanarNormal(sampler2D tex, vec3 p, vec3 n, vec3 blend, float amp) {
        vec3 tx = texture2D(tex, p.zy).xyz * 2.0 - 1.0;
        vec3 ty = texture2D(tex, p.xz).xyz * 2.0 - 1.0;
        vec3 tz = texture2D(tex, p.xy).xyz * 2.0 - 1.0;
        // Stronger detail relief: more visible grain on rock, soil, sand and grass
        tx.xy = clamp(tx.xy * amp * 1.35, -0.75, 0.75);
        ty.xy = clamp(ty.xy * amp * 1.35, -0.75, 0.75);
        tz.xy = clamp(tz.xy * amp * 1.35, -0.75, 0.75);

        // Swizzle tangent slopes into world axes while preserving hemisphere sign of surface normal n
        vec3 nx = vec3(n.x * max(0.55, abs(tx.z)), n.y + tx.y, n.z + tx.x);
        vec3 ny = vec3(n.x + ty.x, n.y * max(0.55, abs(ty.z)), n.z + ty.y);
        vec3 nz = vec3(n.x + tz.x, n.y + tz.y, n.z * max(0.55, abs(tz.z)));
        return safeNormalize(nx * blend.x + ny * blend.y + nz * blend.z, n);
      }

      // Multi-octave directional ocean wave normal perturbation (swell + chop + capillary ripples)
      vec3 evalOceanWaveNormal(vec3 sphereUp, vec3 T, vec3 B, vec3 kmPos, float distToCam, float timeS, float shelf) {
        float wMid = 1.0 - smoothstep(18.0, 140.0, distToCam);
        float wNear = 1.0 - smoothstep(1.2, 24.0, distToCam);
        float wMicro = 1.0 - smoothstep(0.06, 2.8, distToCam);

        // 4 anisotropic wave trains with distinct travel speeds & angles
        vec3 p1 = kmPos * 4.8 + vec3(timeS * 0.18, 0.0, -timeS * 0.14);
        vec3 p2 = kmPos * 15.5 + vec3(-timeS * 0.26, timeS * 0.12, timeS * 0.22);
        vec3 p3 = kmPos * 52.0 + vec3(timeS * 0.42, -timeS * 0.28, timeS * 0.36);
        vec3 p4 = kmPos * 165.0 + vec3(-timeS * 0.65, timeS * 0.52, -timeS * 0.48);

        float sx = 0.0;
        float sz = 0.0;
        sx += vnoise(p1) * 0.015;
        sz += vnoise(p1 + vec3(4.1, 1.7, -2.9)) * 0.015;
        if (wMid > 0.01) {
          sx += vnoise(p2) * 0.018 * wMid;
          sz += vnoise(p2 + vec3(-3.3, 5.2, 2.1)) * 0.018 * wMid;
        }
        if (wNear > 0.01) {
          sx += vnoise(p3) * 0.022 * wNear;
          sz += vnoise(p3 + vec3(2.7, -4.4, 6.1)) * 0.022 * wNear;
        }
        if (wMicro > 0.01) {
          sx += vnoise(p4) * 0.018 * wMicro;
          sz += vnoise(p4 + vec3(-5.1, 2.3, 3.7)) * 0.018 * wMicro;
        }
        // Calm slightly in ultra-shallow coves
        float amp = mix(1.0, 0.55, shelf * 0.65);
        return normalize(sphereUp + (T * sx + B * sz) * amp);
      }

      // Cook-Torrance GGX specular BRDF
      float ggxSpecular(vec3 N, vec3 V, vec3 L, float roughness) {
        vec3 halfSum = L + V;
        float halfLen = length(halfSum);
        vec3 H = halfLen > 1e-4 ? halfSum / halfLen : N;
        float ndh = max(0.0, dot(N, H));
        float ndl = max(0.0, dot(N, L));
        float ndv = max(0.001, dot(N, V));
        float a = roughness * roughness;
        float a2 = a * a;
        float denom = (ndh * ndh * (a2 - 1.0) + 1.0);
        float D = a2 / max(0.0001, 3.14159 * denom * denom);
        float k = (roughness + 1.0);
        k = (k * k) * 0.125;
        float G = (ndv / (ndv * (1.0 - k) + k)) * (ndl / (ndl * (1.0 - k) + k));
        return (D * G) / max(0.001, 4.0 * ndv * ndl);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 d = normalize(vLocalDir);
        if (uDiscardHalfSpan > 0.0) {
          float dDenom = dot(d, uDiscardNormal);
          if (dDenom > 0.05) {
            float pu = dot(d, uDiscardUAxis) / dDenom;
            float pv = dot(d, uDiscardVAxis) / dDenom;
            vec2 dOff = abs(vec2(pu, pv) - uDiscardCenterUV);
            if (max(dOff.x, dOff.y) < uDiscardHalfSpan) discard;
          }
        }

        vec3 sunDir = normalize(uSunDir);
        vec3 viewVec = cameraPosition - vWorldPos;
        float distToCam = length(viewVec);
        vec3 V = viewVec / max(0.0001, distToCam);

        // Both scales stay anchored. Mip filtering removes subpixel detail, not the material.
        vec3 kmPos = d * uPlanetRadius + vec3(uSeed * 3.7, -uSeed * 2.9, uSeed * 4.1);
        float detailFade = 1.0 - smoothstep(0.35, 3.0, distToCam);
        float normalFade = 1.0 - smoothstep(0.2, 2.0, distToCam);
        float octFrac = 0.36;
        vec3 pLo = kmPos * 54.0;
        #ifdef NEAR_TERRAIN
          pLo = vDetail + mod(vec3(uSeed * 3.7, -uSeed * 2.9, uSeed * 4.1) * 54.0, 100.0);
        #endif
        vec3 pHi = kmPos * 5.7 + vec3(0.17, 0.53, 0.29);
        float bandNear = 1.0 - smoothstep(0.15, 1.8, distToCam);

        // ========================
        // GAS GIANT (4) & RINGED ICE GIANT (8)
        // ========================
        // Gas & ice giants: banded cloud tops above the deck, solid core revealed below it
        bool isGiant = (uBiome == 4 || uBiome == 8);
        vec3 gasColor = vec3(0.0);
        if (isGiant) {
          vec3 N = normalize(vWorldNormal);
          float lat = d.y;
          float speedMult = (uBiome == 8) ? 0.0030 : 0.0018;
          float turb = fbm5(vec3(d.x * 4.5, d.y * 14.0, d.z * 4.5) + uSeed + vec3(uTime * speedMult, 0.0, 0.0));
          float fineJet = fbm3(vec3(d.x * 9.5, d.y * 28.0, d.z * 9.5) + uSeed * 1.7 + vec3(-uTime * speedMult * 1.4, 0.0, 0.0));
          float bandFreq = (uBiome == 8) ? 10.5 : 13.0;
          float bandCoord = lat * bandFreq + turb * 1.35 + fineJet * 0.35;
          float b1 = sin(bandCoord) * 0.5 + 0.5;
          float b2 = cos(bandCoord * 2.2 + turb * 2.1) * 0.5 + 0.5;

          vec3 col = mix(uLowColor, uMidColor, b1);
          col = mix(col, uHighColor, smoothstep(0.50, 0.90, b2) * 0.65);
          col = mix(col, uPeakColor, smoothstep(0.66, 0.94, fineJet * 0.5 + 0.5) * 0.45);

          if (uBiome == 4) {
            float storm = exp(-pow(length(d - normalize(vec3(0.75, -0.26, 0.6))) * 9.5, 2.0));
            col = mix(col, vec3(0.78, 0.36, 0.20), storm * 0.78);
          } else {
            float darkSpot = exp(-pow(length(d - normalize(vec3(-0.62, 0.30, 0.72))) * 10.5, 2.0));
            float methaneWisp = smoothstep(0.55, 0.88, fineJet * 0.5 + 0.5) * smoothstep(0.4, 0.9, abs(sin(lat * 18.0)));
            col = mix(col, vec3(0.04, 0.12, 0.36), darkSpot * 0.72);
            col = mix(col, vec3(0.84, 0.94, 1.0), methaneWisp * 0.32);
          }

          float ndl = dot(N, sunDir);
          float diff = smoothstep(-0.08, 0.96, ndl);
          float twilight = exp(-pow((ndl - 0.02) * 6.8, 2.0));
          float rim = pow(1.0 - max(0.0, dot(N, V)), 3.2) * smoothstep(-0.15, 0.45, ndl);

          vec3 lit = col * (uSunColor * diff * 1.45 + vec3(0.012, 0.016, 0.026));
          lit += uMieColor * twilight * 0.20 + uRayleighColor * rim * 0.56;
          gasColor = lit;
        }

        // ========================
        // SOLID LANDABLE WORLDS: ZERO-SHIFT MEAN-PRESERVING MACRO -> MICRO PBR
        // ========================
        vec3 climate = d + vec3(uSeed * 0.7, -uSeed * 0.4, uSeed * 0.5);
        float moisture = fbm3(climate * 3.8 + vec3(5.2, -3.1, 8.4)) * 0.5 + 0.5;
        float craterRim = smoothstep(0.002, 0.055, vFeatures);
        bool temperate = uBiome == 0 || uBiome == 6 || uBiome == 7;
        float footprint = length(fwidth(d));
        vec3 refAxis = abs(d.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 T = normalize(cross(refAxis, d));
        vec3 B = cross(d, T);
        float coastNoise = fbm3(d * 34.0 + uSeed);
        #ifdef NEAR_TERRAIN
          // At metre spacing all regional bands are resolved by the grid.
          float hMacro = vRegional.x;
          float relief = vRegional.y;
        #else
          float relief;
          float hMacro = regionalTerrain(d, uTerrainSeed, uRidgeSharpness,
            uHasOcean > 0.5 ? uOceanLevel : -0.25, vFeatures, relief);
        #endif
        float rawElev = mix(vRawElev, hMacro, smoothstep(0.03, 0.16, distToCam));
        float elevGeo = rawElev;
        float ridgeVal = clamp(0.58 + relief * 6.0, 0.0, 1.0);
        vec3 sphereUp = normalize(uBodyMat * d);
        vec3 baseNormal = safeNormalize(vWorldNormal, sphereUp);
        vec3 slopes = surfaceGradient(d, hMacro) * (uMaxElev / uPlanetRadius);
        vec3 regionalN = normalize(sphereUp - uBodyMat * slopes * 1.35);
        vec3 surfNormal = normalize(mix(baseNormal, regionalN, smoothstep(0.12, 1.5, distToCam)));
        vec3 localSurfN = safeNormalize(uInvBodyMat * surfNormal, d);

        // True terrain slope (0 = level meadow, 1 = vertical cliff)
        float slope = clamp(1.0 - dot(surfNormal, sphereUp), 0.0, 1.0);
        float cliffMask = smoothstep(0.050, 0.20, slope);
        float talusMask = smoothstep(0.020, 0.10, slope) * (1.0 - cliffMask);

        // Polar ice cap latitude
        float absLat = abs(d.y);
        float iceCap = smoothstep(0.76, 0.91, absLat + (elevGeo - 0.15) * 0.14);

        // Coastline & true bathymetry synced to unclamped CPU terrain height
        float oceanCut = uOceanLevel;
        bool isOcean = (uHasOcean > 0.5) && (rawElev < oceanCut);

        // Real-kilometer body-locked triplanar coordinates (zero swimming as camera moves or planet spins!)
        vec3 triBlend = pow(max(abs(localSurfN), vec3(1e-4)), vec3(4.5));
        triBlend /= max(0.0001, triBlend.x + triBlend.y + triBlend.z);

        vec3 albedo = uMidColor;
        float roughness = uRoughnessBase;
        vec3 emissive = vec3(0.0);
        vec3 N = surfNormal;
        float creviceAO = clamp(0.72 + 0.30 * ridgeVal, 0.54, 1.04);

        if (isOcean) {
          float depth = max(0.0, oceanCut - rawElev);
          if (uBiome == 3) {
            // Molten basaltic lava ocean with glowing convection cracks
            float crust = smoothstep(0.32, 0.68, fbm3(d * 52.0 + vec3(uTime * 0.015, 0.0, 0.0)) * 0.5 + 0.5);
            albedo = mix(vec3(0.06, 0.03, 0.02), vec3(0.015, 0.015, 0.018), crust);
            emissive = mix(vec3(2.8, 0.62, 0.06), vec3(0.18, 0.03, 0.01), crust) * (0.72 + 0.28 * sin(uTime * 1.2 + depth * 20.0));
            roughness = 0.54;
          } else {
            // Physical Beer-Lambert depth absorption over coastal sand/mineral seabed!
            vec3 absorbCoeff = uBiome == 6
              ? vec3(15.0, 4.6, 2.8)
              : uBiome == 7
              ? vec3(18.0, 5.4, 5.0)
              : uBiome == 1
              ? vec3(16.0, 5.8, 4.2)
              : uBiome == 2
              ? vec3(20.0, 7.2, 4.4)
              : vec3(21.0, 7.6, 3.8);
            vec3 transmittance = exp(-depth * absorbCoeff);
            float shelf = exp(-depth * (uBiome == 6 ? 7.5 : 11.0));

            vec3 seabedCol = uBiome == 6
              ? vec3(0.42, 0.38, 0.26)
              : uBiome == 1
              ? vec3(0.38, 0.24, 0.14)
              : uBiome == 2
              ? vec3(0.24, 0.34, 0.42)
              : vec3(0.26, 0.24, 0.18);
            vec3 deepWater = uOceanColor * 0.65;
            vec3 shallowScatter = uBiome == 6
              ? vec3(0.03, 0.38, 0.46)
              : uBiome == 7
              ? vec3(0.02, 0.30, 0.27)
              : uBiome == 1
              ? vec3(0.03, 0.28, 0.28)
              : uBiome == 2
              ? vec3(0.04, 0.24, 0.36)
              : vec3(0.02, 0.23, 0.32);

            albedo = mix(deepWater, shallowScatter, shelf * 0.85) + seabedCol * transmittance * 0.42;
            if (temperate) {
              float shallows = exp(-depth * (uBiome == 6 ? 22.0 : 32.0));
              vec3 ocean = uOceanColor * vec3(0.32, 0.195, 0.155) + vec3(0.004, 0.004, 0.003);
              vec3 reef = shallowScatter * vec3(0.58, 0.52, 0.42);
              albedo = mix(ocean, reef, shallows) * (1.0 + coastNoise * 0.42);
            }

            // Animated rolling coastal surf foam (attenuates cleanly at orbital altitudes so space view stays natural!)
            float foamDistFade = 1.0 - smoothstep(4.5, 42.0, distToCam);
            float surfWave = 0.5;
            float foamNoise = 0.5;
            if (foamDistFade > 0.0) {
              surfWave += 0.5 * sin(depth * 320.0 - uTime * 2.2 + fbm3(kmPos * 9.5) * 4.0);
              foamNoise += fbm3(kmPos * 32.0 + vec3(uTime * 0.12, 0.0, -uTime * 0.09)) * 0.5;
            }
            float shoreFoam = (1.0 - smoothstep(0.0, 0.009, depth)) * smoothstep(0.32, 0.78, foamNoise * 0.65 + surfWave * 0.55) * mix(0.22, 1.0, foamDistFade);
            float openCap = smoothstep(0.76, 0.94, foamNoise) * bandNear * 0.24 * (1.0 - shelf);
            float totalFoam = clamp(shoreFoam * 0.80 + openCap, 0.0, 0.88);
            // Surf foam fades out on the night side and blends toward the land tone, so the coastline never reads as a white line in the dark
            float foamDay = smoothstep(-0.12, 0.2, dot(sphereUp, sunDir));
            totalFoam *= mix(0.3, 1.0, foamDay);
            vec3 foamCol = mix(vec3(0.86, 0.92, 0.96), vec3(0.52, 0.47, 0.38), 0.5);
            albedo = mix(albedo, foamCol, totalFoam);

            N = evalOceanWaveNormal(sphereUp, normalize(uBodyMat * T), normalize(uBodyMat * B), kmPos, distToCam, uTime, shelf);
            roughness = mix(mix(0.055, 0.12, shelf), 0.58, totalFoam);
            if (temperate) roughness = mix(0.25 + coastNoise * 0.065, 0.58, totalFoam);
            creviceAO = 1.0;

            // Polar sea ice sheets on terrestrial/cryo worlds
            if (iceCap > 0.02 && uBiome != 6 && uBiome != 1) {
              float iceMask = clamp(iceCap * (uBiome == 2 ? 0.95 : 0.88), 0.0, 1.0);
              albedo = mix(albedo, vec3(0.80, 0.87, 0.93), iceMask);
              roughness = mix(roughness, 0.32, iceMask);
              N = normalize(mix(N, surfNormal, iceMask * 0.85));
            }
          }
        } else {
          float elevT = uHasOcean > 0.5
            ? clamp((elevGeo - oceanCut) / max(0.24, 0.88 - oceanCut), 0.0, 1.0)
            : clamp((elevGeo + 0.42) / 1.18, 0.0, 1.0);

          // The fine patch already resolves physical displacement. Add only sub-grid grain.
          vec3 microReliefN = localSurfN;
          float microClump = 1.0;
          if (normalFade > 0.01) {
            float clump = vnoise(kmPos * 7.5) + vnoise(kmPos * 22.0) * 0.46;
            microClump = 1.0 + 0.24 * clump * normalFade;
            vec3 grad = surfaceGradient(d, clump) / (uPlanetRadius * 12.0);
            microReliefN = safeNormalize(localSurfN - clamp(grad, -1.0, 1.0) * (0.1 * normalFade), localSurfN);
          }

          // Wet darkened coastal fringe right above the waterline (only on water worlds!)
          float wetShoreMask = (uHasOcean > 0.5 && uBiome != 3)
            ? smoothstep(0.022, 0.0, elevT) * (1.0 - cliffMask * 0.55)
            : 0.0;

          if (temperate) {
            float beachWidth = 0.012;
            float beach = (uHasOcean > 0.5) ? (1.0 - smoothstep(0.0, beachWidth, elevT)) * (1.0 - cliffMask) : 0.0;

            // World-locked biome colors evaluated identically at ALL altitudes (zero far-to-close drift!)
            vec3 deepForest = uBiome == 7
              ? vec3(0.015, 0.098, 0.046)
              : uBiome == 6
              ? vec3(0.028, 0.118, 0.038)
              : vec3(0.026, 0.086, 0.028);
            vec3 meadowGreen = uBiome == 7
              ? vec3(0.038, 0.178, 0.076)
              : uBiome == 6
              ? vec3(0.082, 0.188, 0.056)
              : vec3(0.078, 0.152, 0.045);
            vec3 sunlitGrass = uBiome == 7
              ? vec3(0.075, 0.242, 0.102)
              : vec3(0.182, 0.205, 0.068);

            float kmFootprint = footprint * uPlanetRadius;
            float cover = fbm3(kmPos * 0.85 + uSeed) * (1.0 - smoothstep(0.14, 1.3, kmFootprint));
            float meadowVar = smoothstep(-0.27, 0.23, cover);
            pHi += cover * 0.54;
            pLo += cover * 1.8;
            vec3 macroLush = mix(meadowGreen, deepForest, smoothstep(0.30, 0.76, moisture));
            macroLush = mix(macroLush, sunlitGrass, meadowVar * 0.56);

            if (uBiome == 0) {
              float aridMask = smoothstep(0.56, 0.74, (1.0 - moisture) + (1.0 - absLat) * 0.12 + coastNoise * 0.24);
              macroLush = mix(macroLush, vec3(0.235, 0.15, 0.085), aridMask * 0.85);
            }

            // World-locked earthy clearings & hillside outcrops (consistent from orbit to landing!)
            float dirtClearing = smoothstep(0.56, 0.82, fbm3(kmPos * 1.45 + vec3(4.1, -1.7, 2.9)) * 0.5 + 0.5) * (1.0 - cliffMask);
            float rockyOutcrop = smoothstep(0.58, 0.80, fbm3(kmPos * 2.6 + vec3(-2.7, 5.1, 1.4)) * 0.5 + 0.5) * smoothstep(0.012, 0.068, slope);
            float soilMask = clamp(dirtClearing * 0.75 + talusMask * 0.68, 0.0, 0.85);
            float rockElev = smoothstep(0.42, 0.74, elevT);
            float totalRockMask = clamp(rockElev * 0.82 + cliffMask * 0.96 + rockyOutcrop * 0.85, 0.0, 1.0);
            totalRockMask *= 0.68;
            soilMask *= 0.56;

            // Mask-gated 2-octave mean-preserving PBR detail + crisp signed-hemisphere normals!
            vec3 grassDetail = vec3(1.0);
            vec3 soilDetail = vec3(1.0);
            vec3 rockDetail = vec3(1.0);
            vec3 sandDetail = vec3(1.0);
            vec3 triGrassN = microReliefN;
            vec3 triSoilN = microReliefN;
            vec3 triRockN = microReliefN;
            vec3 triSandN = microReliefN;

            if (detailFade > 0.01) {
              float grassVis = (1.0 - totalRockMask) * (1.0 - soilMask) * (1.0 - beach);
              if (grassVis > 0.02) {
                vec3 gComb = mix(
                  sampleTriplanarColor(uGrassAlbedo, pLo, triBlend),
                  sampleTriplanarColor(uGrassAlbedo, pHi, triBlend),
                  octFrac
                );
                #ifdef NEAR_TERRAIN
                  float grain = 1.0 - smoothstep(0.008, 0.085, distToCam);
                  vec3 fine = sampleTriplanarColor(uGrassAlbedo, pLo * 7.0, triBlend);
                  gComb = mix(gComb, fine, 0.68 * grain);
                #endif
                vec3 gRatio = pow(clamp(gComb / uGrassMean, vec3(0.32), vec3(2.05)), vec3(1.36));
                grassDetail = mix(vec3(1.0), gRatio, detailFade);
                if (normalFade > 0.01) {
                  triGrassN = sampleTriplanarNormal(uGrassNormal, pLo, microReliefN, triBlend, 0.42 * normalFade);
                }
              }
              if (soilMask * (1.0 - totalRockMask) * (1.0 - beach) > 0.02) {
                vec3 sComb = mix(
                  sampleTriplanarColor(uSoilAlbedo, pLo * 0.92, triBlend),
                  sampleTriplanarColor(uSoilAlbedo, pHi * 0.92, triBlend),
                  octFrac
                );
                vec3 sRatio = pow(clamp(sComb / uSoilMean, vec3(0.32), vec3(2.00)), vec3(1.34));
                soilDetail = mix(vec3(1.0), sRatio, detailFade);
                if (normalFade > 0.01) {
                  triSoilN = sampleTriplanarNormal(uSoilNormal, pLo * 0.92, microReliefN, triBlend, 0.44 * normalFade);
                }
              }
              if (totalRockMask > 0.02) {
                vec3 rComb = mix(
                  sampleTriplanarColor(uRockAlbedo, pLo * 0.85, triBlend),
                  sampleTriplanarColor(uRockAlbedo, pHi * 0.85, triBlend),
                  octFrac
                );
                vec3 rRatio = pow(clamp(rComb / uRockMean, vec3(0.28), vec3(2.15)), vec3(1.38));
                rockDetail = mix(vec3(1.0), rRatio, detailFade);
                if (normalFade > 0.01) {
                  triRockN = sampleTriplanarNormal(uRockNormal, pLo * 0.85, microReliefN, triBlend, 0.48 * normalFade);
                }
              }
              if (beach > 0.02) {
                vec3 dComb = mix(
                  sampleTriplanarColor(uSandAlbedo, pLo * 0.88, triBlend),
                  sampleTriplanarColor(uSandAlbedo, pHi * 0.88, triBlend),
                  octFrac
                );
                vec3 dRatio = pow(clamp(dComb / uSandMean, vec3(0.40), vec3(1.85)), vec3(1.30));
                sandDetail = mix(vec3(1.0), dRatio, detailFade);
                if (normalFade > 0.01) {
                  triSandN = sampleTriplanarNormal(uSandNormal, pLo * 0.88, microReliefN, triBlend, 0.42 * normalFade);
                }
              }
            }

            vec3 soilBaseCol = uBiome == 7 ? vec3(0.13, 0.11, 0.075) : vec3(0.18, 0.135, 0.092);
            vec3 lushFinal = mix(macroLush * grassDetail, soilBaseCol * soilDetail, soilMask) * microClump;

            vec3 cliffBase = uBiome == 7 ? vec3(0.16, 0.18, 0.17) : vec3(0.20, 0.185, 0.168);
            float strataBands = 0.90 + 0.14 * fbm3(vec3(d.x * 22.0, (hMacro + d.y * 0.4) * 16.0, d.z * 22.0) + uSeed);
            vec3 cliffFinal = cliffBase * strataBands * rockDetail;

            albedo = mix(lushFinal, cliffFinal, totalRockMask);

            vec3 beachBase = uBiome == 6 ? vec3(0.52, 0.45, 0.30) : vec3(0.42, 0.36, 0.25);
            albedo = mix(albedo, beachBase * sandDetail, beach * 0.88);
            albedo *= mix(1.0, 0.54, wetShoreMask);
            creviceAO *= clamp(0.92 + relief * 5.4 + cover * 0.46, 0.50, 1.16);

            vec3 detailN = mix(triGrassN, triSoilN, soilMask);
            detailN = mix(detailN, triRockN, totalRockMask);
            detailN = mix(detailN, triSandN, beach * 0.90);
            N = normalize(mix(surfNormal, uBodyMat * detailN, normalFade * mix(0.92, 1.0, totalRockMask)));
            float grainScale = smoothstep(0.25, 1.8, distToCam) * (1.0 - smoothstep(0.04, 0.65, kmFootprint));
            if (grainScale > 0.0) {
              vec3 grain = sampleTriplanarColor(uGrassAlbedo, kmPos * 1.23 + cover * 0.4, triBlend);
              albedo *= mix(vec3(1.0), clamp(grain / uGrassMean, 0.6, 1.4), 0.38 * grainScale);
            }

            if (uBiome == 7) {
              float bioVein = smoothstep(0.75, 0.93, moisture) * smoothstep(0.26, 0.04, elevT) * (1.0 - cliffMask);
              emissive += vec3(0.015, 0.18, 0.16) * bioVein;
            }

            float snowThresh = uBiome == 6 ? 0.86 : 0.70;
            float snowLine = smoothstep(snowThresh - absLat * 0.20, snowThresh + 0.18 - absLat * 0.18, elevT) * (1.0 - cliffMask * 0.78);
            float polarSnow = uBiome == 6 ? 0.0 : iceCap * 0.88;
            float snowMask = clamp(snowLine + polarSnow, 0.0, 1.0);
            albedo = mix(albedo, vec3(0.78, 0.83, 0.89), snowMask);
            N = normalize(mix(N, surfNormal, snowMask * 0.55));
            roughness = mix(mix(0.88, 0.78, totalRockMask), 0.40, snowMask);
            roughness = mix(roughness, 0.22, wetShoreMask);
          } else {
            // Exotic Rocky / Arid Canyon / Cryogenic / Volcanic / Barren / Dwarf / Comet / Asteroid worlds!
            vec3 cLow = isGiant ? uCoreColor * 0.84 : mix(uLowColor, uMidColor, smoothstep(0.0, 0.44, elevT));
            vec3 cHigh = isGiant ? uCoreColor * 1.10 : mix(uHighColor, uPeakColor, smoothstep(0.46, 0.92, elevT));
            vec3 macroCol = isGiant
              ? mix(cLow, cHigh, fbm3(kmPos * 1.6 + uSeed) * 0.5 + 0.5)
              : mix(cLow, cHigh, smoothstep(0.28, 0.74, elevT));

            float strata = 0.90 + 0.14 * fbm3(vec3(d.x * 20.0, (hMacro + d.y * 0.4) * 14.0, d.z * 20.0) + uSeed);
            float rockMix = clamp(cliffMask + elevT * 0.42, 0.0, 1.0);

            vec3 plainDetail = vec3(1.0);
            vec3 rockDetail = vec3(1.0);
            vec3 plainN = microReliefN;
            vec3 triRockN = microReliefN;

            float isIcy = (uBiome == 2 || uBiome == 9) ? 1.0 : 0.0;
            float detPow = mix(1.34, 1.06, isIcy);
            float detMin = mix(0.32, 0.72, isIcy);
            float detMax = mix(2.05, 1.32, isIcy);
            float nBoost = mix(1.0, 0.58, isIcy);

            if (detailFade > 0.01) {
              if (rockMix < 0.98) {
                if (uBiome == 1) {
                  vec3 dComb = mix(
                    sampleTriplanarColor(uSandAlbedo, pLo * 0.88, triBlend),
                    sampleTriplanarColor(uSandAlbedo, pHi * 0.88, triBlend),
                    octFrac
                  );
                  vec3 dRatio = pow(clamp(dComb / uSandMean, vec3(0.40), vec3(1.85)), vec3(1.34));
                  plainDetail = mix(vec3(1.0), dRatio, detailFade);
                  if (normalFade > 0.01) {
                    vec3 n1 = sampleTriplanarNormal(uSandNormal, pLo * 0.88, microReliefN, triBlend, 0.44 * normalFade);
                    vec3 n2 = sampleTriplanarNormal(uSandNormal, pHi * 0.88, microReliefN, triBlend, 0.34 * normalFade);
                    plainN = normalize(mix(n1, n2, octFrac));
                  }
                } else {
                  vec3 sComb = mix(
                    sampleTriplanarColor(uSoilAlbedo, pLo * 0.92, triBlend),
                    sampleTriplanarColor(uSoilAlbedo, pHi * 0.92, triBlend),
                    octFrac
                  );
                  vec3 sRatio = pow(clamp(sComb / uSoilMean, vec3(detMin), vec3(detMax)), vec3(detPow));
                  plainDetail = mix(vec3(1.0), sRatio, detailFade * mix(1.0, 0.65, isIcy));
                  if (normalFade > 0.01) {
                    vec3 n1 = sampleTriplanarNormal(uSoilNormal, pLo * 0.92, microReliefN, triBlend, 0.42 * nBoost * normalFade);
                    vec3 n2 = sampleTriplanarNormal(uSoilNormal, pHi * 0.92, microReliefN, triBlend, 0.32 * nBoost * normalFade);
                    plainN = normalize(mix(n1, n2, octFrac));
                  }
                }
              }
              if (rockMix > 0.02 || craterRim > 0.05) {
                vec3 rComb = mix(
                  sampleTriplanarColor(uRockAlbedo, pLo * 0.84, triBlend),
                  sampleTriplanarColor(uRockAlbedo, pHi * 0.84, triBlend),
                  octFrac
                );
                vec3 rRatio = pow(clamp(rComb / uRockMean, vec3(detMin), vec3(detMax)), vec3(detPow));
                rockDetail = mix(vec3(1.0), rRatio, detailFade * mix(1.0, 0.72, isIcy));
                if (normalFade > 0.01) {
                  vec3 n1 = sampleTriplanarNormal(uRockNormal, pLo * 0.84, microReliefN, triBlend, 0.48 * nBoost * normalFade);
                  vec3 n2 = sampleTriplanarNormal(uRockNormal, pHi * 0.84, microReliefN, triBlend, 0.38 * nBoost * normalFade);
                  triRockN = normalize(mix(n1, n2, octFrac));
                }
              }
            }

            vec3 detailRatio = mix(plainDetail, rockDetail, rockMix);
            // Large-scale mineral mottling and iron-stained patches (world-locked, visible from orbit to landing)
            float mottle = fbm3(kmPos * 2.9 + vec3(2.0, -1.0, 4.0)) * 0.5 + 0.5;
            float stain = smoothstep(0.58, 0.82, fbm3(kmPos * 1.1 + vec3(-3.0, 2.0, 0.5)) * 0.5 + 0.5);
            vec3 mottleCol = mix(vec3(1.0), mix(vec3(0.86, 0.90, 0.96), vec3(1.10, 1.02, 0.94), mottle), 0.55);
            albedo = macroCol * detailRatio * microClump * mottleCol * mix(1.0, strata, cliffMask * 0.86);
            albedo = mix(albedo, albedo * vec3(1.18, 0.92, 0.78), stain * (1.0 - cliffMask) * 0.45);
            albedo = mix(albedo, uPeakColor * 0.95 * rockDetail, craterRim * 0.42);
            albedo *= mix(1.0, 0.56, wetShoreMask);

            vec3 detailN = safeNormalize(mix(plainN, triRockN, rockMix), localSurfN);
            N = safeNormalize(mix(surfNormal, uBodyMat * detailN, normalFade * mix(0.92, 1.0, cliffMask)), surfNormal);
            roughness = clamp(uRoughnessBase + cliffMask * 0.08 - (uBiome == 2 ? 0.26 : 0.0), 0.22, 0.96);
            roughness = mix(roughness, 0.22, wetShoreMask);
          }

          if (uBiome == 3) {
            float crack = smoothstep(0.80, 0.96, ridgeVal) * smoothstep(0.45, 0.08, elevT);
            emissive += vec3(2.4, 0.42, 0.04) * crack;
          }
        }

        // ========================
        // PHYSICALLY ACCURATE LIGHTING (Aligned with Three.js PBR Pipeline!)
        // ========================
        float ndlSphere = dot(sphereUp, sunDir);
        float ndl = dot(N, sunDir);

        // Crisp physical planetary horizon terminator
        float terminator = smoothstep(-0.06, 0.14, ndlSphere);
        float macroDiffuse = max(0.0, dot(surfNormal, sunDir));
        float directDiffuse = max(max(0.0, ndl), macroDiffuse * 0.14) * terminator;

        // Atmospheric Rayleigh reddening of sunlight at low sun angles (scales with optical depth!)
        vec3 lowSunCol = mix(vec3(1.0, 0.62, 0.34), vec3(1.0, 0.36, 0.11), clamp(uOpticalDepth * 0.55, 0.0, 1.0));
        vec3 sunAtmoTint = mix(lowSunCol, vec3(1.0, 0.97, 0.93), smoothstep(-0.03, 0.36 * clamp(uSunsetStrength, 0.4, 1.4), ndlSphere));
        vec3 sunIrradiance = uSunColor * sunAtmoTint * 2.55;

        // Richer albedo so the ground keeps its colour from orbit (ACES tone curve otherwise washes it out)
        float saturation = temperate ? (isOcean ? 0.93 : 0.88) : 1.12;
        albedo = max(vec3(0.0), mix(vec3(dot(albedo, vec3(0.2126, 0.7152, 0.0722))), albedo, saturation));

        // Real-time cloud shadows projected onto planet terrain & oceans
        #ifdef NEAR_TERRAIN
          float cloudShadow = vCloudShadow;
        #else
          float cloudShadow = 1.0;
          if (uCloudCoverage > 0.04 && terminator > 0.01) {
            float height = (isOcean ? oceanCut : rawElev) * uMaxElev;
            float layer = max(0.0, uWeatherHeight - height) / (uPlanetRadius + height);
            cloudShadow = cloudTransmission(d, uInvBodyMat * sunDir, layer, uTime, uSeed, uCloudCoverage, footprint);
          }
        #endif
        #if defined(NEAR_TERRAIN) && defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
          vec3 sc = (directionalShadowMatrix[0] * vec4(vWorldPos, 1.0)).xyz;
          float edge = max(abs(sc.x - 0.5), abs(sc.y - 0.5));
          if (edge < 0.5 && sc.z > 0.0 && sc.z < 1.0) {
            float lit = texture(directionalShadowMap[0], sc - vec3(0.0, 0.0, 0.00016));
            cloudShadow *= mix(0.14 + 0.86 * lit, 1.0, smoothstep(0.40, 0.50, edge));
          }
        #endif

        // Physically calibrated GGX specular (strong on water/wet sand/ice/metallic asteroids)
        float specStrength = isOcean
          ? 1.25
          : (uBiome == 2 || uBiome == 9)
          ? 0.36
          : uBiome == 11
          ? 0.58
          : uBiome == 10
          ? 0.32
          : (0.045 + (1.0 - roughness) * 0.24);
        float spec = ggxSpecular(N, V, sunDir, roughness) * specStrength * terminator * cloudShadow;
        if (temperate && isOcean) spec *= 0.031;
        float oneMinusNdotV = max(1e-4, 1.0 - max(0.0, dot(N, V)));
        float fresnel = pow(oneMinusNdotV, 4.6);

        // Physical Hemisphere Sky + Ground Bounce Ambient (driven by actual atmosphere thickness & gradient!)
        float hemiUp = clamp(dot(N, sphereUp) * 0.5 + 0.5, 0.0, 1.0);
        float daySkyFactor = smoothstep(-0.12, 0.28, ndlSphere);
        vec3 skyAmbCol = mix(uAtmoHorizonCol, uAtmoZenithCol * 1.4 + uRayleighColor * 0.35, 0.5);
        vec3 skyZenithAmb = skyAmbCol * (0.28 * daySkyFactor) * clamp(uOpticalDepth * 0.85, 0.06, 1.45);
        vec3 groundBounceAmb = albedo * 0.20 * daySkyFactor * clamp(uOpticalDepth * 0.8, 0.05, 1.25);
        vec3 hemiAmbient = mix(groundBounceAmb, skyZenithAmb, hemiUp);
        vec3 starlightAmb = vec3(0.005, 0.007, 0.012);

        vec3 color =
          albedo * creviceAO * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb) +
          sunIrradiance * spec * 0.68 +
          emissive;

        if (isOcean && uBiome != 3) {
          vec3 skyReflCol = mix(uAtmoZenithCol * 1.35 + uRayleighColor * 0.22, uAtmoHorizonCol * 0.92, pow(oneMinusNdotV, 1.6));
          vec3 skyRefl = mix(vec3(0.010, 0.022, 0.052), skyReflCol, daySkyFactor);
          color = mix(color, skyRefl, fresnel * 0.78);
        }
        if (temperate) {
          color *= isOcean ? 0.42 : 0.51;
          color += uRayleighColor * daySkyFactor * smoothstep(0.2, 40.0, distToCam) * (0.009 + 0.034 * oneMinusNdotV);
        }

        // ========================
        // THICKNESS-DEPENDENT AERIAL PERSPECTIVE (Thin = Crystal Clear; Thick = Rich Tinted Horizon Haze!)
        // ========================
        if (uAtmoHeight > 0.5 && uOpticalDepth > 0.03) {
          float viewGrazing = max(1e-4, 1.0 - max(0.0, dot(sphereUp, V)));
          float dayFactor = smoothstep(-0.16, 0.30, ndlSphere);
          float twilight = exp(-pow((ndlSphere - 0.01) * (7.2 / max(0.55, uSunsetStrength)), 2.0));

          float radialAlt = max(0.0, length(cameraPosition - uPlanetCenter) - uPlanetRadius);
          float insideAtmo = (1.0 - smoothstep(0.0, uAtmoHeight * 0.94, radialAlt))
            * exp(-radialAlt / max(1.0, uScaleHeight * 1.45));
          float aerialDist = 1.0 - exp(-distToCam * 0.024 * uAerialScale);
          float orbitLimbHaze = pow(viewGrazing, mix(4.2, 2.5, clamp(uOpticalDepth * 0.4, 0.0, 1.0))) * clamp(0.32 + uOpticalDepth * 0.22, 0.14, 0.72) * (1.0 - insideAtmo);
          float hazeAmount = clamp(mix(orbitLimbHaze, aerialDist * clamp(0.42 + uOpticalDepth * 0.16, 0.18, 0.78), insideAtmo), 0.0, 0.80);

          vec3 hazeColor =
            mix(uAtmoHorizonCol * 0.82, uAtmoHorizonCol * 1.05, pow(viewGrazing, 1.3)) * dayFactor +
            uMieColor * twilight * (0.48 * uSunsetStrength);

          float sunAlign = pow(max(1e-4, dot(-V, sunDir)), 6.0);
          hazeColor += uMieColor * sunAlign * 0.34 * dayFactor * clamp(uOpticalDepth, 0.3, 1.5);

          color = mix(color, hazeColor, hazeAmount * clamp(0.28 + uOpticalDepth * 0.58, 0.16, 0.94));
        }

        // Subtle shoreline wet-sand AA feathering so coastlines never stair-step across coarse global triangles
        if (uHasOcean > 0.5 && uBiome != 3) {
          float shoreFeather = 1.0 - smoothstep(0.0, temperate ? 0.002 : 0.008, abs(rawElev - oceanCut));
          if (shoreFeather > 0.01) {
            // Wet-sand shoreline lit with the same terms as the surrounding surface, so it fades with the land at night
            vec3 wetSandAlb = uBiome == 6 ? vec3(0.44, 0.38, 0.26) : vec3(0.28, 0.25, 0.18);
            vec3 wetSandLit = wetSandAlb * (sunIrradiance * directDiffuse * cloudShadow + hemiAmbient + starlightAmb);
            color = mix(color, wetSandLit, shoreFeather * (temperate ? 0.18 : 0.36));
          }
        }

        if (isGiant) {
          // Below the cloud deck the solid core shows; above it the banded cloud tops remain
          float solidMix = 1.0 - smoothstep(max(uCloudAltKm, 1.0) * 0.55, max(uCloudAltKm, 1.0) * 1.05, uCamAltitudeKm);
          color = mix(gasColor, color, solidMix);
        }
        color = acesFilmic(color * 1.05);
        color = pow(max(vec3(1e-5), color), vec3(1.0 / 2.2));
        float dither8 = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        gl_FragColor = vec4(clamp(color + dither8, 0.0, 1.0), 1.0);
      }
    `
    ),
    toneMapped: false
  });
}
function createAtmosphereMaterial(planet) {
  const outerRadius = planet.radius + planet.atmosphere.height;
  const minTerrainOffset = planet.terrain.hasOcean
    ? planet.terrain.oceanLevel * planet.terrain.maxElevation
    : -planet.terrain.maxElevation * 0.65;
  const groundRadius = Math.max(
    planet.radius * 0.92,
    planet.radius + minTerrainOffset - planet.radius * 0.003
  );
  const profile = computeAtmosphereOpticalProfile(
    planet.atmosphere.enabled,
    planet.atmosphere.surfacePressureAtm,
    planet.atmosphere.height,
    planet.radius,
    planet.atmosphere.rayleighColor,
    planet.atmosphere.mieColor
  );
  return new THREE.ShaderMaterial({
    uniforms: {
      uPlanetCenter: { value: new THREE.Vector3() },
      uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      uPlanetRadius: { value: planet.radius },
      uGroundRadius: { value: groundRadius },
      uAtmoRadius: { value: outerRadius },
      uScaleHeight: { value: planet.atmosphere.scaleHeight },
      uRayleighColor: { value: new THREE.Vector3(...planet.atmosphere.rayleighColor) },
      uMieColor: { value: new THREE.Vector3(...planet.atmosphere.mieColor) },
      uOpticalDepth: { value: profile.opticalDepth },
      uDensityScale: { value: profile.limbDensity },
      uZenithColor: { value: new THREE.Vector3(...profile.zenithColor) },
      uMidSkyColor: { value: new THREE.Vector3(...profile.midSkyColor) },
      uHorizonColor: { value: new THREE.Vector3(...profile.horizonColor) },
      uHorizonPower: { value: profile.horizonPower },
      uZenithSkyOpacity: { value: profile.zenithSkyOpacity },
      uSunsetStrength: { value: profile.sunsetStrength }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uPlanetCenter;
      uniform vec3 uSunDir;
      uniform float uPlanetRadius;
      uniform float uGroundRadius;
      uniform float uAtmoRadius;
      uniform float uScaleHeight;
      uniform vec3 uRayleighColor;
      uniform vec3 uMieColor;
      uniform float uOpticalDepth;
      uniform float uDensityScale;
      uniform vec3 uZenithColor;
      uniform vec3 uMidSkyColor;
      uniform vec3 uHorizonColor;
      uniform float uHorizonPower;
      uniform float uZenithSkyOpacity;
      uniform float uSunsetStrength;

      varying vec3 vWorldPos;

      ${GLSL_NOISE_LIB}

      vec2 raySphere(vec3 ro, vec3 rd, vec3 center, float radius) {
        vec3 oc = ro - center;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - radius * radius;
        float h = b * b - c;
        if (h < 0.0) return vec2(1e9, -1e9);
        h = sqrt(h);
        return vec2(-b - h, -b + h);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 ro = cameraPosition;
        vec3 rd = normalize(vWorldPos - cameraPosition);

        vec2 atmoHit = raySphere(ro, rd, uPlanetCenter, uAtmoRadius);
        if (atmoHit.y < 0.0 || atmoHit.x > atmoHit.y) discard;

        vec2 groundHit = raySphere(ro, rd, uPlanetCenter, uGroundRadius);
        float tStart = max(0.0, atmoHit.x);
        float tEnd = atmoHit.y;
        bool hitsGround = (groundHit.x > 0.0 && groundHit.x < tEnd);

        if (hitsGround) {
          tEnd = groundHit.x;
        }
        float rayLen = max(0.0, tEnd - tStart);
        if (rayLen <= 0.0001) discard;

        // Smooth grazing factor around uGroundRadius prevents dark dotted limb artifacts at mesh facets
        vec3 camRel = ro - uPlanetCenter;
        float bDot = dot(camRel, rd);
        vec3 closestPt = camRel - rd * min(0.0, bDot);
        float rayMinR = length(closestPt);
        float groundFactor = hitsGround
          ? smoothstep(uGroundRadius, uGroundRadius - uPlanetRadius * 0.0035, rayMinR)
          : 0.0;

        float atmoThickness = max(1.0, uAtmoRadius - uPlanetRadius);
        float camR = length(camRel);
        float camAlt = max(0.0, camR - uPlanetRadius);
        float insideAtmo = (1.0 - smoothstep(0.0, atmoThickness * 0.94, camAlt))
          * exp(-camAlt / max(1.0, uScaleHeight * 1.45));

        const int STEPS = 12;
        float stepSize = rayLen / float(STEPS);

        vec3 sunDir = normalize(uSunDir);
        float cosTheta = dot(rd, sunDir);

        float phaseR = 0.75 * (1.0 + cosTheta * cosTheta);
        float g = mix(0.76, 0.84, clamp(uOpticalDepth * 0.35, 0.0, 1.0));
        float g2 = g * g;
        float phaseM = 0.18 * ((1.0 - g2) / pow(max(0.04, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));

        // Extinction coefficient increases with physical optical depth (deeper multi-scattering on thick worlds!)
        vec3 betaR = (vec3(1.08) - uRayleighColor * 0.56) * (1.45 + uOpticalDepth * 0.78);
        float scaleFalloffR = mix(7.2, 3.6, clamp(uOpticalDepth * 0.35, 0.0, 1.0));
        float scaleFalloffM = mix(12.5, 6.2, clamp(uOpticalDepth * 0.35, 0.0, 1.0));

        vec3 sumR = vec3(0.0);
        vec3 sumM = vec3(0.0);
        float viewOptR = 0.0;

        for (int i = 0; i < STEPS; i++) {
          float t = tStart + (float(i) + 0.5) * stepSize;
          vec3 samplePos = ro + rd * t;
          vec3 rel = samplePos - uPlanetCenter;
          float r = length(rel);
          float h = max(0.0, r - uPlanetRadius);
          float hNorm = clamp(h / atmoThickness, 0.0, 1.0);

          float densR = exp(-hNorm * scaleFalloffR) * (1.0 - hNorm);
          float densM = exp(-hNorm * scaleFalloffM) * (1.0 - hNorm);
          float ds = stepSize / atmoThickness;

          viewOptR += densR * ds;

          vec3 up = rel / max(0.0001, r);
          float sunZenith = dot(up, sunDir);

          float sunAirMass = exp(-hNorm * 4.2) / max(0.08, sunZenith + 0.16);
          float dayMask = smoothstep(-0.24, 0.06, sunZenith);
          vec3 sunTrans = exp(-betaR * sunAirMass * (0.28 + uOpticalDepth * 0.16)) * dayMask;
          vec3 viewTrans = exp(-betaR * viewOptR * (0.48 + uOpticalDepth * 0.22));

          sumR += viewTrans * sunTrans * densR * ds;
          sumM += viewTrans * sunTrans * densM * ds;
        }

        // Physical orbital limb scattering color (thick worlds get richer Mie & multi-scatter tint!)
        float multiScatter = clamp((uOpticalDepth - 0.85) * 0.32, 0.0, 0.65);
        vec3 limbRayleigh = mix(uRayleighColor, uMidSkyColor * 1.15, multiScatter);
        vec3 col = (sumR * limbRayleigh * phaseR * 2.25 + sumM * uMieColor * phaseM * (1.15 + uOpticalDepth * 0.35)) * uDensityScale;
        float alpha = clamp(max(col.r, max(col.g, col.b)) * mix(1.12, 0.68, groundFactor), 0.0, 0.96);

        // Inside-atmosphere thickness-dependent sky gradient dome!
        float glareLift = 0.0;
        float orbitalAir = (1.0 - insideAtmo) * smoothstep(0.1, 0.7, uOpticalDepth);
        float outerFade = exp(-max(0.0, rayMinR - uPlanetRadius) / (atmoThickness * 0.095));
        alpha *= mix(1.0, 0.35 + 0.65 * outerFade, orbitalAir);
        col *= mix(vec3(1.0), vec3(0.55, 0.65, 0.84) * (0.36 + 0.64 * outerFade), orbitalAir);
        col += vec3(0.52, 0.61, 0.66) * orbitalAir * outerFade * outerFade * alpha;
        if (insideAtmo > 0.01) {
          vec3 camUp = camRel / max(0.0001, camR);
          float viewElev = clamp(dot(rd, camUp), 0.0, 1.0);
          float sunElev = dot(camUp, sunDir);
          float dayMask = smoothstep(-0.14, 0.20, sunElev);
          float sunsetBand = exp(-pow((sunElev - 0.02) * (5.6 / max(0.55, uSunsetStrength)), 2.0));

          // Multi-band sky gradient driven directly by physical optical thickness!
          vec3 horizonFinal = mix(uHorizonColor, uMieColor * 1.18, sunsetBand * clamp(0.52 * uSunsetStrength, 0.25, 0.82));
          float midPow = mix(1.85, 0.92, clamp(uOpticalDepth * 0.35, 0.0, 1.0));
          vec3 skyGrad = mix(uZenithColor, uMidSkyColor, pow(1.0 - viewElev, midPow));
          skyGrad = mix(skyGrad, horizonFinal, pow(1.0 - viewElev, uHorizonPower));

          // Mie forward solar aureole & white-hot sun glare (broader glow on thick hazy worlds, sharper on thin worlds!)
          float aureoleExp = mix(14.0, 5.5, clamp(uOpticalDepth * 0.36, 0.0, 1.0));
          float sunCore = pow(max(0.0, cosTheta), 140.0);
          float glareScale = clamp(0.28 + uOpticalDepth * 0.72, 0.25, 1.15);
          float sunGlareAmt = (pow(max(0.0, cosTheta), 64.0) * 1.45 + sunCore * 4.0) * glareScale;
          vec3 sunAureole = uMieColor * pow(max(0.0, cosTheta), aureoleExp) * (0.28 + uOpticalDepth * 0.14);
          vec3 sunGlare = mix(uMieColor, vec3(1.0, 0.99, 0.96), 0.78) * sunGlareAmt;
          vec3 skyDome = (skyGrad + sunAureole + sunGlare) * dayMask;

          float groundAirglow = clamp(0.06 + uOpticalDepth * 0.07, 0.03, 0.20);
          float elevOpacity = mix(0.98, uZenithSkyOpacity, pow(viewElev, 0.72));
          vec3 skyColTarget = mix(skyDome, skyDome * groundAirglow, groundFactor);
          float skyAlphaTarget = mix(clamp(elevOpacity * dayMask + 0.04, 0.0, 0.99), groundAirglow * dayMask, groundFactor);
          float skyBlend = insideAtmo * mix(0.94, 0.85, groundFactor);
          col = mix(col, skyColTarget, skyBlend);
          alpha = mix(alpha, skyAlphaTarget, skyBlend);
          // Forward solar glare is scattered light added in front of space, not darkened by low sky opacity
          glareLift = insideAtmo * (1.0 - groundFactor) * sqrt(dayMask) * clamp(sunGlareAmt * 0.45, 0.0, 1.0);
        }

        vec3 mapped = acesFilmic(col * 1.05);
        mapped = pow(mapped, vec3(1.0 / 2.2));
        if (alpha < 0.004) discard;

        gl_FragColor = vec4(mapped * mix(alpha, 1.0, glareLift), alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    toneMapped: false
  });
}
function createCloudLayerMaterial(planet) {
  const volBand = computeVolumetricCloudBand(
    planet.atmosphere.cloudAltitude,
    planet.terrain.maxElevation,
    planet.terrain.hasOcean,
    planet.terrain.oceanLevel
  );
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      uPlanetCenter: { value: new THREE.Vector3() },
      uPlanetRadius: { value: planet.radius },
      uTime: { value: 0 },
      uCoverage: { value: planet.atmosphere.cloudCoverage },
      uCloudTint: { value: new THREE.Vector3(...planet.atmosphere.cloudTint) },
      uRayleighColor: { value: new THREE.Vector3(...planet.atmosphere.rayleighColor) },
      uMieColor: { value: new THREE.Vector3(...planet.atmosphere.mieColor) },
      uSeed: { value: planet.terrain.seed % 1e3 * 0.137 * 0.25 },
      uOpacityMult: { value: 1 },
      uCamAltitudeKm: { value: 200 },
      uCloudAltitudeKm: { value: planet.atmosphere.cloudAltitude },
      uCloudBaseAlt: { value: volBand.baseAlt },
      uCloudTopAlt: { value: volBand.topAlt },
      uAtmoHeight: { value: planet.atmosphere.height },
      uInvBodyMat: { value: new THREE.Matrix3() }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uSunDir;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uTime;
      uniform float uCoverage;
      uniform vec3 uCloudTint;
      uniform vec3 uRayleighColor;
      uniform vec3 uMieColor;
      uniform float uSeed;
      uniform float uOpacityMult;
      uniform float uCamAltitudeKm;
      uniform float uCloudAltitudeKm;
      uniform float uCloudBaseAlt;
      uniform float uCloudTopAlt;
      uniform float uAtmoHeight;
      uniform mat3 uInvBodyMat;

      varying vec3 vWorldPos;

      ${GLSL_NOISE_LIB}

      vec2 raySphereCloud(vec3 ro, vec3 rd, vec3 center, float radius) {
        vec3 oc = ro - center;
        float b = dot(oc, rd);
        float c = dot(oc, oc) - radius * radius;
        float h = b * b - c;
        if (h < 0.0) return vec2(1e9, -1e9);
        h = sqrt(h);
        return vec2(-b - h, -b + h);
      }

      // Dual-lobe Henyey-Greenstein phase function (bright forward silver lining + soft backscatter)
      float cloudPhase(float cosTheta) {
        float g1 = 0.72;
        float g2 = -0.22;
        float p1 = (1.0 - g1 * g1) / pow(max(0.05, 1.0 + g1 * g1 - 2.0 * g1 * cosTheta), 1.5);
        float p2 = (1.0 - g2 * g2) / pow(max(0.05, 1.0 + g2 * g2 - 2.0 * g2 * cosTheta), 1.5);
        return mix(p2, p1, 0.72) * 0.26;
      }

      // Sun colour & sky ambient evaluated at a point's own local up, so each cloud is lit by the side of the planet it sits over
      void cloudSunLight(vec3 up, vec3 sunD, vec3 rayleigh, vec3 mie, out vec3 sunC, out vec3 amb, out float dayM, out float sunsetB) {
        float sunElev = dot(up, sunD);
        dayM = smoothstep(-0.14, 0.22, sunElev);
        sunsetB = exp(-pow((sunElev - 0.02) * 5.8, 2.0));
        sunC = mix(vec3(1.0, 0.54, 0.24), vec3(1.0, 0.97, 0.91), smoothstep(-0.02, 0.30, sunElev)) * 2.65 * dayM;
        // Sky light carries well past the terminator (twilight), with a small floor so cloud undersides match the atmosphere
        float skyM = 0.18 + 0.82 * smoothstep(-0.55, 0.25, sunElev);
        amb = mix(rayleigh * 0.30 + vec3(0.08, 0.14, 0.24), mie * 0.45, sunsetB * 0.5) * skyM;
      }

      // Fast macro volumetric cumulus shape modulated by planetary & regional weather systems
      float sampleCumulusMacro(vec3 worldPos, float cloudBaseR, float cloudTopR, float localCov, out vec3 pKm, out float hNorm) {
        vec3 rel = worldPos - uPlanetCenter;
        float r = length(rel);
        hNorm = clamp((r - cloudBaseR) / max(0.5, cloudTopR - cloudBaseR), 0.0, 1.0);
        pKm = vec3(0.0);
        if (localCov <= 0.02 || hNorm <= 0.001 || hNorm >= 0.999) return 0.0;

        vec3 dir = normalize(uInvBodyMat * (rel / max(0.001, r)));
        pKm = dir * uPlanetRadius + vec3(uTime * 0.014, uSeed * 4.7, -uTime * 0.009);

        // Flat condensation cloud base + rounded towering cauliflower dome top scaled by local weather intensity
        float topCutoff = clamp(0.48 + localCov * 0.52, 0.48, 1.0);
        float heightProfile = smoothstep(0.0, 0.12, hNorm) * (1.0 - smoothstep(0.18, topCutoff, hNorm));
        if (heightProfile <= 0.001) return 0.0;

        vec3 cell = pKm * 0.24 + dir * (hNorm * 1.8);
        float billow = 0.78 - 0.38 * abs(vnoise(cell)) + 0.18 * vnoise(cell * 2.6);
        return smoothstep(0.025, 0.62, billow * heightProfile * localCov);
      }

      // Full-detail volumetric cumulus density with crisp cauliflower edge carving
      float sampleVolumetricCumulus(vec3 worldPos, float cloudBaseR, float cloudTopR, float macroWeather) {
        vec3 pKm;
        float hNorm;
        float cloud = sampleCumulusMacro(worldPos, cloudBaseR, cloudTopR, macroWeather, pKm, hNorm);
        if (cloud <= 0.002) return 0.0;

        float wFine = vnoise(pKm * 1.15 + vec3(4.1, hNorm * 2.6, 1.7)) * 0.5 + 0.5;
        float erosion = (1.0 - wFine) * 0.26 * (1.0 - cloud * 0.55);
        return clamp((cloud - erosion) * 1.75, 0.0, 1.0);
      }

      void main() {
        #include <logdepthbuf_fragment>

        vec3 sunDir = normalize(uSunDir);
        vec3 camRel = cameraPosition - uPlanetCenter;
        float camRadialAlt = max(0.0, length(camRel) - uPlanetRadius);

        // Resolve distant weather as a single layer, retaining the volume for fly-throughs.
        float orbital = smoothstep(15.0, 95.0, camRadialAlt - uCloudTopAlt);
        vec3 ro = cameraPosition;
        vec3 rd = normalize(vWorldPos - cameraPosition);
        vec4 deck = vec4(0.0);
        if (orbital > 0.0) {
          float radius = uPlanetRadius + 0.5 * (uCloudBaseAlt + uCloudTopAlt);
          vec2 hit = raySphereCloud(ro, rd, uPlanetCenter, radius);
          vec3 up = normalize(camRel + rd * min(hit.x, -dot(camRel, rd)));
          vec3 local = uInvBodyMat * up;
          float density = sampleCloudDensity(local, uTime, uSeed, uCoverage, length(fwidth(local)));
          vec3 gradient = surfaceGradient(local, density);
          vec3 normal = normalize(local - gradient * 0.0011);
          float facing = max(0.0, dot(normal, uInvBodyMat * sunDir));
          float day = smoothstep(-0.10, 0.32, dot(up, sunDir));
          float view = max(0.0, dot(up, -rd));
          vec3 light = vec3(0.12, 0.14, 0.18) + vec3(1.0, 0.98, 0.93) * facing * (0.29 + 0.42 * density);
          light += uRayleighColor * 0.095 * (1.0 - view);
          deck.rgb = pow(acesFilmic(light * uCloudTint * day), vec3(1.0 / 2.2));
          deck.a = min(density, 1.0) * smoothstep(0.12, 0.38, view) * uOpacityMult * (0.12 + 0.84 * day);
          if (orbital >= 1.0) {
            if (deck.a < 0.008) discard;
            gl_FragColor = deck;
            return;
          }
        }

        vec4 volCol = vec4(0.0);
        {
          vec3 camUp = normalize(camRel);
          float elevAngle = dot(rd, camUp);

          float cloudBaseR = uPlanetRadius + uCloudBaseAlt;
          float cloudTopR = uPlanetRadius + uCloudTopAlt;
          float maxMarch = max(24.0, (uCloudTopAlt - uCloudBaseAlt) * 4.5);
          vec2 hitBase = raySphereCloud(ro, rd, uPlanetCenter, cloudBaseR);
          vec2 hitTop = raySphereCloud(ro, rd, uPlanetCenter, cloudTopR);

          float tStart = 0.0;
          float tEnd = 0.0;
          bool validRay = true;
          if (camRadialAlt < uCloudBaseAlt) {
            if (elevAngle < 0.008) validRay = false;
            tStart = max(0.0, hitBase.y);
            tEnd = min(hitTop.y, tStart + maxMarch);
          } else if (camRadialAlt <= uCloudTopAlt) {
            tStart = 0.0;
            tEnd = min(hitTop.y, maxMarch);
            if (hitBase.x <= hitBase.y && hitBase.x > 0.0) tEnd = min(tEnd, hitBase.x);
          } else {
            if (hitTop.x < 0.0 || hitTop.x > hitTop.y) validRay = false;
            tStart = max(0.0, hitTop.x);
            tEnd = (hitBase.x <= hitBase.y && hitBase.x > tStart) ? min(hitBase.x, tStart + maxMarch) : min(hitTop.y, tStart + maxMarch);
          }

          if (validRay && tEnd > tStart + 0.05) {
            const int MARCH_STEPS = 16;
            float marchLen = tEnd - tStart;
            float stepLen = marchLen / float(MARCH_STEPS);
            // Oblique rays cross several weather cells. Anchor each sample to the
            // same rotating field as the orbital layer, including inside the deck.
            vec3 weatherDir = normalize(camRel + rd * (0.5 * (tStart + tEnd)));
            float mid = sampleCloudDensity(uInvBodyMat * weatherDir, uTime, uSeed, uCoverage, 0.0);
            float edgeWeight = smoothstep(1.0, 6.0, marchLen * length(cross(rd, weatherDir)));
            vec2 edges = vec2(mid);
            if (edgeWeight > 0.0) {
              vec3 a = normalize(camRel + rd * (tStart + marchLen * 0.12));
              vec3 b = normalize(camRel + rd * (tEnd - marchLen * 0.12));
              edges = mix(edges, vec2(sampleCloudDensity(uInvBodyMat * a, uTime, uSeed, uCoverage, 0.0),
                sampleCloudDensity(uInvBodyMat * b, uTime, uSeed, uCoverage, 0.0)), edgeWeight);
            }

            // Full-cell sub-step jitter eliminates horizontal contour slicing across thick cumulus towers
            float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            float jitter = 0.08 + 0.84 * ign;

            float transmittance = 1.0;
            vec3 lightEnergy = vec3(0.0);
            float cosTheta = dot(rd, sunDir);
            float phase = cloudPhase(cosTheta);

            // Horizon/mist tint uses the sun state at the middle of the view ray
            vec3 upMid = normalize(ro + rd * (0.5 * (tStart + tEnd)) - uPlanetCenter);
            vec3 midSunCol;
            vec3 midAmb;
            float midDayMask;
            float midSunsetBand;
            cloudSunLight(upMid, sunDir, uRayleighColor, uMieColor, midSunCol, midAmb, midDayMask, midSunsetBand);

            float avgDist = 0.0;
            float weightSum = 0.0;

            for (int i = 0; i < MARCH_STEPS; i++) {
              if (max(mid, max(edges.x, edges.y)) <= 0.02) break;
              float f = (float(i) + jitter) / float(MARCH_STEPS);
              float macroWeather = mix(mid, f < 0.5 ? edges.x : edges.y, smoothstep(0.0, 0.38, abs(f - 0.5)));
              float t = tStart + f * marchLen;
              vec3 pos = ro + rd * t;
              float dens = sampleVolumetricCumulus(pos, cloudBaseR, cloudTopR, macroWeather);
              if (dens > 0.008) {
                vec3 dummyP;
                float dummyH;
                float sunOD = sampleCumulusMacro(pos + sunDir * 1.45, cloudBaseR, cloudTopR, macroWeather, dummyP, dummyH);

                float hFrac = clamp((length(pos - uPlanetCenter) - cloudBaseR) / (cloudTopR - cloudBaseR), 0.0, 1.0);
                float beer = max(exp(-sunOD * 2.35), 0.16 * exp(-sunOD * 0.42));
                float topSunBoost = 0.32 + 0.85 * smoothstep(0.08, 0.72, hFrac);
                float powder = 1.0 - 0.52 * exp(-dens * 4.5);

                vec3 directScatter = midSunCol * beer * topSunBoost * powder * (0.68 + phase * 1.45);
                vec3 ambScatter = midAmb * (0.85 + 0.55 * hFrac);
                vec3 sampleCol = uCloudTint * (directScatter + ambScatter);

                float stepAlpha = 1.0 - exp(-dens * min(stepLen, 1.45) * 0.64);
                lightEnergy += transmittance * sampleCol * stepAlpha;
                transmittance *= (1.0 - stepAlpha);
                avgDist += t * stepAlpha;
                weightSum += stepAlpha;
                if (transmittance < 0.03) break;
              }
            }

            float vAlpha = 1.0 - transmittance;
            if (vAlpha > 0.005) {
              vec3 vCol = lightEnergy / max(0.001, vAlpha);
              float distKm = weightSum > 0.001 ? (avgDist / weightSum) : tStart;
              float horizonMist = 1.0 - exp(-distKm * 0.009);
              vec3 horizonSky = mix(uRayleighColor * vec3(0.56, 0.78, 1.05) + vec3(0.14, 0.22, 0.32), uMieColor * 1.10, midSunsetBand * 0.65) * midDayMask;
              vCol = mix(vCol, horizonSky, clamp(horizonMist * 0.52, 0.0, 0.70));

              float horizEdgeFade = mix(smoothstep(0.008, 0.14, elevAngle), 1.0,
                smoothstep(uCloudBaseAlt - 2.0, uCloudBaseAlt, camRadialAlt));
              vAlpha *= horizEdgeFade * uOpacityMult * 0.96;
              vCol = acesFilmic(vCol * 0.72);
              vCol = pow(vCol, vec3(1.0 / 2.2));
              volCol = vec4(vCol, clamp(vAlpha, 0.0, 0.96));
            }
          }
        }

        float totalAlpha = mix(volCol.a, deck.a, orbital);
        if (totalAlpha < 0.008) discard;
        vec3 finalRgb = mix(volCol.rgb * volCol.a, deck.rgb * deck.a, orbital) / totalAlpha;
        gl_FragColor = vec4(finalRgb, totalAlpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
}
function createRingMaterial(planet) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: { value: new THREE.Vector3(1, 0, 0) },
      uPlanetCenter: { value: new THREE.Vector3() },
      uPlanetRadius: { value: planet.radius },
      uInnerRadius: { value: planet.radius * planet.rings.innerRadius },
      uOuterRadius: { value: planet.radius * planet.rings.outerRadius },
      uColorInner: { value: new THREE.Color(planet.rings.colorInner) },
      uColorOuter: { value: new THREE.Color(planet.rings.colorOuter) },
      uOpacity: { value: planet.rings.opacity }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vWorldPos;
      varying float vRadialDist;
      void main() {
        vRadialDist = length(position.xy);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform vec3 uSunDir;
      uniform vec3 uPlanetCenter;
      uniform float uPlanetRadius;
      uniform float uInnerRadius;
      uniform float uOuterRadius;
      uniform vec3 uColorInner;
      uniform vec3 uColorOuter;
      uniform float uOpacity;

      varying vec3 vWorldPos;
      varying float vRadialDist;

      ${GLSL_NOISE_LIB}

      void main() {
        #include <logdepthbuf_fragment>

        float t = clamp((vRadialDist - uInnerRadius) / max(1.0, uOuterRadius - uInnerRadius), 0.0, 1.0);
        float bands =
          0.52 +
          0.22 * sin(t * 95.0) +
          0.16 * sin(t * 260.0 + 1.2) +
          0.10 * cos(t * 540.0);
        float cassini = 1.0 - 0.90 * (smoothstep(0.57, 0.59, t) * (1.0 - smoothstep(0.64, 0.66, t)));
        float encke = 1.0 - 0.72 * (smoothstep(0.83, 0.84, t) * (1.0 - smoothstep(0.855, 0.865, t)));
        float edgeFade = smoothstep(0.0, 0.06, t) * (1.0 - smoothstep(0.93, 1.0, t));

        vec3 rel = vWorldPos - uPlanetCenter;
        vec3 sunDir = normalize(uSunDir);
        float proj = dot(rel, sunDir);
        float shadow = 1.0;
        if (proj < 0.0) {
          float perpDist = length(rel - sunDir * proj);
          shadow = smoothstep(uPlanetRadius * 0.985, uPlanetRadius * 1.025, perpDist);
        }

        vec3 viewDir = normalize(vWorldPos - cameraPosition);
        float forwardScatter = pow(max(0.0, dot(viewDir, sunDir)), 4.0) * 0.55;

        vec3 baseCol = mix(uColorInner, uColorOuter, t) * (0.72 + 0.36 * bands);
        vec3 col = baseCol * (0.04 + 0.96 * shadow + forwardScatter * shadow);
        col = acesFilmic(col * 1.05);
        col = pow(col, vec3(1.0 / 2.2));
        float alpha = clamp(bands * cassini * encke * edgeFade * uOpacity, 0.0, 0.94);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false
  });
}
function createStarSurfaceMaterial(star) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCoreColor: { value: new THREE.Color(star.colorHex) },
      uCoronaColor: { value: new THREE.Color(star.coronaColorHex) }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormal;
      varying vec3 vLocalDir;
      varying vec3 vViewDir;
      void main() {
        vLocalDir = normalize(position);
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uCoronaColor;
      varying vec3 vNormal;
      varying vec3 vLocalDir;
      varying vec3 vViewDir;

      ${GLSL_NOISE_LIB}

      void main() {
        #include <logdepthbuf_fragment>
        vec3 p = vLocalDir * 8.5 + vec3(uTime * 0.06, -uTime * 0.04, uTime * 0.05);
        float gran = fbm3(p) * 0.5 + 0.5;
        float limb = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
        float limbDark = pow(limb, 0.50);
        vec3 coreHDR = mix(uCoreColor, vec3(1.0), 0.55) * 9.0;
        vec3 limbHDR = mix(uCoronaColor * 1.75, uCoreColor * 3.2, 0.35);
        vec3 col = mix(limbHDR, coreHDR, limbDark * (0.82 + 0.22 * gran));
        col = acesFilmic(col);
        col = pow(col, vec3(1.0 / 2.2));
        gl_FragColor = vec4(col, 1.0);
      }
    `
    ),
    toneMapped: false
  });
}
function createSolarCoronaMaterial(star) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCoreColor: { value: new THREE.Color(star.colorHex) },
      uCoronaColor: { value: new THREE.Color(star.coronaColorHex) }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uCoreColor;
      uniform vec3 uCoronaColor;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);
        float rays =
          0.52 +
          0.22 * sin(angle * 7.0 + uTime * 0.14) +
          0.16 * sin(angle * 15.0 - uTime * 0.21) +
          0.12 * cos(angle * 23.0 + uTime * 0.09);

        float anamorphic = exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 3.0) * 0.34;

        float coreGlow = exp(-r * 6.5) * 1.5;
        // Halo kept soft and low: the bloom pass supplies the wide glow around the bright core
        float midHalo = exp(-r * 3.6) * (0.30 + 0.20 * rays);
        float outerScatter = pow(max(0.0, 1.0 - r), 3.6) * (0.12 + 0.10 * rays);

        vec3 col = uCoreColor * (coreGlow + anamorphic) + uCoronaColor * (midHalo + outerScatter);
        float alpha = clamp(coreGlow + midHalo * 0.62 + outerScatter * 0.45 + anamorphic, 0.0, 0.95);
        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createEnginePlumeMaterial(coreHex, outerHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uThrottle: { value: 0 },
      uPressure: { value: 0 },
      uCoreColor: { value: new THREE.Color(coreHex) },
      uOuterColor: { value: new THREE.Color(outerHex) }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      uniform float uPressure;
      uniform float uThrottle;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float vacExpand = mix(1.45, 0.72, clamp(uPressure, 0.0, 1.0));
        float axial = 1.0 - uv.y;
        pos.x *= mix(1.0, vacExpand, axial);
        pos.z *= mix(1.0, vacExpand, axial);
        pos.y *= (0.25 + 1.15 * uThrottle);
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uThrottle;
      uniform float uPressure;
      uniform vec3 uCoreColor;
      uniform vec3 uOuterColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        if (uThrottle < 0.01) discard;
        float axial = 1.0 - vUv.y;
        float fresnel = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);

        float diamondWave = pow(max(0.0, sin(axial * 24.0 - uTime * 36.0)), 4.0);
        float diamonds = diamondWave * (0.35 + 0.85 * clamp(uPressure, 0.0, 1.0)) * (1.0 - axial);

        float flicker = 0.92 + 0.08 * sin(uTime * 68.0 + axial * 12.0);
        float fadeTail = smoothstep(1.0, 0.05, axial) * smoothstep(0.0, 0.08, axial);

        vec3 col = mix(uOuterColor, uCoreColor * 1.8, clamp((1.0 - axial * 0.8) * fresnel + diamonds, 0.0, 1.0));
        float alpha = fadeTail * fresnel * uThrottle * flicker * (0.85 + diamonds * 0.5);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createEntryPlasmaMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        if (uIntensity < 0.02) discard;
        float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.9);
        float noseGlow = smoothstep(0.35, 1.0, vUv.y);
        float aftFade = smoothstep(0.0, 0.52, vUv.y);
        float streak = 0.65 + 0.35 * sin(vUv.x * 28.0 + uTime * 22.0) * sin(vUv.y * 14.0 - uTime * 34.0);
        vec3 hot = mix(vec3(1.0, 0.30, 0.05), vec3(1.0, 0.90, 0.56), clamp(rim * streak + noseGlow * 0.35, 0.0, 1.0));
        float alpha = clamp((0.18 + rim * 0.78 + noseGlow * 0.22) * aftFade * uIntensity * streak, 0.0, 0.85);
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(hot * 1.45, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createHyperWarpMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uBurst: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      ${GLSL_NOISE_LIB}

      float samplePlasmaStream(float angle, float zFlow, float seedShift) {
        vec3 p = vec3(cos(angle) * 1.45, sin(angle) * 1.45, zFlow * 0.85 + seedShift);
        float n = fbm3(p) * 0.5 + 0.5;
        // Sleek silky longitudinal plasma ribbons (smooth laminar relativistic flow, zero noisy squiggles!)
        float ribbons = pow(0.5 + 0.5 * sin(angle * 10.0 + n * 2.4 - zFlow * 0.7), 3.6);
        float fineStreaks = pow(0.5 + 0.5 * sin(angle * 22.0 - zFlow * 1.4 + n * 3.1), 3.5);
        return ribbons * 0.52 + fineStreaks * 0.6;
      }

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.65, 0.0, 1.35);
        if (power < 0.01) discard;

        // Cylindrical coords: vUv.y = 0 (far forward nose) -> 1 (aft behind camera)
        float angle = vUv.x * 6.2831853 + vUv.y * 0.95 - uTime * 0.28;
        float flow = vUv.y * 6.2 - uTime * (6.8 + uIntensity * 5.8 + uBurst * 4.5);

        // Relativistic RGB chromatic prism dispersion along laminar flow lines
        float eR = samplePlasmaStream(angle + 0.045, flow + 0.14, 1.1);
        float eG = samplePlasmaStream(angle, flow, 0.0);
        float eB = samplePlasmaStream(angle - 0.045, flow - 0.14, -1.1);

        // Subtle travelling spacetime compression ripples
        float shockRing = pow(0.5 + 0.5 * sin(vUv.y * 22.0 - uTime * 19.0), 4.0) * 0.22;

        // Smooth edge taper so forward aperture & aft behind camera blend invisibly
        float edgeFade = smoothstep(0.0, 0.26, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        float grazing = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);

        vec3 colR = vec3(0.56, 0.14, 0.98) * eR * 0.76;
        vec3 colG = vec3(0.04, 0.78, 1.0) * eG * 0.98;
        vec3 colB = vec3(0.18, 0.44, 1.0) * eB * 1.12;
        vec3 coreWhite = vec3(0.86, 0.97, 1.0) * (pow(eG, 3.0) * 0.52 + shockRing * (0.55 + uBurst * 0.85));

        vec3 col = (colR + colG + colB + coreWhite) * (0.86 + uBurst * 0.55);
        col = acesFilmic(col);

        float energy = max(eG, max(eR, eB)) + shockRing;
        float alpha = clamp((0.06 + energy * 0.44) * (0.28 + 0.72 * grazing) * edgeFade * min(1.0, power), 0.0, 0.76);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createHyperWarpOuterMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uBurst: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;

      ${GLSL_NOISE_LIB}

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.45, 0.0, 1.25);
        if (power < 0.01) discard;

        float angle = vUv.x * 6.2831853 - vUv.y * 0.85 + uTime * 0.14;
        float zFlow = vUv.y * 4.4 - uTime * (3.8 + uIntensity * 4.2);

        vec3 p1 = vec3(cos(angle) * 1.45, sin(angle) * 1.45, zFlow);
        float warp = fbm3(p1);
        vec3 p2 = vec3(cos(angle + warp * 0.85) * 2.1, sin(angle + warp * 0.85) * 2.1, zFlow * 1.35 - uTime * 1.4);
        float clouds = fbm3(p2) * 0.5 + 0.5;

        float streaks = pow(0.5 + 0.5 * sin(angle * 7.0 + warp * 3.2), 2.4);
        float fineCaustics = pow(clouds, 2.3) * (0.42 + 0.78 * streaks);

        // Rich cinematic hyperspace palette: midnight cobalt -> royal violet -> sapphire cyan -> subtle gold
        vec3 deepIndigo = vec3(0.03, 0.07, 0.30);
        vec3 cosmicViolet = vec3(0.36, 0.10, 0.78);
        vec3 hyperCyan = vec3(0.04, 0.64, 0.96);
        vec3 warmGold = vec3(0.95, 0.66, 0.28);

        vec3 col = mix(deepIndigo, cosmicViolet, smoothstep(0.20, 0.68, clouds));
        col = mix(col, hyperCyan, smoothstep(0.45, 0.86, fineCaustics));
        col += warmGold * pow(max(0.0, fineCaustics - 0.66), 2.4) * 1.1;

        float edgeFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.66, vUv.y);
        float alpha = clamp((0.09 + fineCaustics * 0.48) * edgeFade * min(1.0, power) * 0.72, 0.0, 0.68);
        if (alpha < 0.004) discard;

        col = acesFilmic(col * (1.15 + uBurst * 0.45));
        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createWarpBowShockMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uBurst: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.8, 0.0, 1.5);
        if (power < 0.01) discard;

        // vUv.y = 0 at nose stagnation tip -> 1 at trailing aft skirt
        float axial = vUv.y;
        float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
        float fresnel = pow(1.0 - ndv, 1.85);

        // Crisp electric Cherenkov leading bow-shock rim + slipstream pulses racing aft over the wings!
        float noseHotspot = exp(-axial * 4.4) * 1.55;
        float wave = 0.68 + 0.32 * sin(axial * 28.0 - uTime * 24.0 + sin(vUv.x * 12.566) * 1.4);
        float slipstream = pow(0.5 + 0.5 * sin(vUv.x * 25.132 + axial * 8.0 - uTime * 9.0), 5.0) * 0.42;
        float aftFade = smoothstep(1.0, 0.22, axial);

        vec3 colCyan = vec3(0.08, 0.86, 1.0);
        vec3 colViolet = vec3(0.38, 0.28, 1.0);
        vec3 colWhite = vec3(0.92, 0.99, 1.0);

        vec3 col = mix(colViolet, colCyan, clamp(fresnel * 0.85 + (1.0 - axial) * 0.5, 0.0, 1.0));
        col = mix(col, colWhite, clamp(noseHotspot * 0.65 + pow(fresnel, 2.2) * 0.6 + uBurst * 0.3, 0.0, 1.0));

        float alpha = clamp((fresnel * 0.84 + noseHotspot * 0.42 + slipstream) * wave * aftFade * min(1.0, power) * 0.88, 0.0, 0.88);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col * (1.35 + uBurst * 0.55), alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createWarpApertureMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0 },
      uBurst: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uIntensity;
      uniform float uBurst;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        float power = clamp(uIntensity + uBurst * 0.8, 0.0, 1.5);
        if (power < 0.01) discard;

        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);

        // Delicate radial starlight rays fanning from the blueshift vanishing point
        float rays1 = 0.55 + 0.45 * sin(angle * 12.0 + r * 5.0 - uTime * 3.4);
        float rays2 = 0.55 + 0.45 * cos(angle * 21.0 - r * 8.0 + uTime * 5.2);
        float rays = rays1 * 0.55 + rays2 * 0.45;

        // Sharp pinpoint optical core + wide atmospheric sapphire bloom + sleek anamorphic sci-fi flare
        float pinpoint = exp(-r * 15.0) * (1.25 + uBurst * 1.1);
        float softBloom = exp(-r * 4.2) * (0.48 + uBurst * 0.35);
        float einsteinRing = exp(-pow((r - 0.32 - 0.02 * sin(uTime * 4.5)) * 22.0, 2.0)) * 0.58;
        float outerRing = exp(-pow((r - 0.52) * 14.0, 2.0)) * 0.24 * rays;
        float anamorphicFlare = exp(-abs(p.y) * 34.0) * exp(-abs(p.x) * 2.2) * (0.58 + uBurst * 0.9);
        float outerGlow = pow(max(0.0, 1.0 - r), 3.2) * (0.22 + 0.38 * rays);

        vec3 col =
          vec3(0.95, 0.99, 1.0) * (pinpoint + anamorphicFlare * 0.9) +
          vec3(0.08, 0.78, 1.0) * (softBloom + einsteinRing + anamorphicFlare * 0.65 + outerGlow * 0.85) +
          vec3(0.48, 0.18, 0.98) * (outerRing + outerGlow * 0.45);

        float alpha = clamp((pinpoint + softBloom * 0.82 + einsteinRing * 0.8 + outerRing + anamorphicFlare * 0.85 + outerGlow * 0.55) * min(1.0, power), 0.0, 0.92);
        if (alpha < 0.005) discard;

        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createWarpShockwaveMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uProgress: { value: 0 },
      uOpacity: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uProgress;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.005) discard;

        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;

        float angle = atan(p.y, p.x);
        float ringCenter = mix(0.12, 0.88, uProgress);
        float ripple = 0.82 + 0.18 * sin(angle * 16.0 + uProgress * 10.0);

        // Crisp chromatic RGB prism split across the expanding relativistic shockwave crest!
        float ringR = exp(-pow((r - (ringCenter + 0.028)) * 20.0, 2.0));
        float ringG = exp(-pow((r - ringCenter) * 22.0, 2.0));
        float ringB = exp(-pow((r - (ringCenter - 0.028)) * 20.0, 2.0));

        vec3 col = vec3(
          ringR * 1.05 + ringG * 0.32,
          ringG * 1.18 + ringB * 0.45,
          ringB * 1.45 + ringR * 0.55
        ) * ripple;

        float alpha = clamp(max(ringG, max(ringR, ringB)) * uOpacity, 0.0, 0.88);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createWarpSpearMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uOpacity: { value: 0 },
      uBurst: { value: 0 }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vColor;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING_COLOR
          vColor = instanceColor;
        #else
          vColor = vec3(0.55, 0.90, 1.0);
        #endif
        vec4 mvPosition = vec4(position, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uOpacity;
      uniform float uBurst;
      varying vec2 vUv;
      varying vec3 vColor;

      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.01) discard;

        // vUv.x = across spear width (0.5 center core), vUv.y = 0 leading bright head -> 1 fading tail
        float radial = 1.0 - abs(vUv.x * 2.0 - 1.0);
        float coreBeam = pow(max(0.0, radial), 1.6);
        float headGlow = exp(-vUv.y * 7.5);
        float tailFade = smoothstep(0.0, 0.05, vUv.y) * pow(max(0.0, 1.0 - vUv.y), 1.65);

        vec3 hotWhite = vec3(0.96, 0.99, 1.0);
        vec3 col = mix(vColor, hotWhite, clamp(headGlow * 0.72 + coreBeam * 0.28, 0.0, 1.0));
        float alpha = clamp(coreBeam * (tailFade + headGlow * 0.65) * uOpacity, 0.0, 0.94);
        if (alpha < 0.008) discard;

        gl_FragColor = vec4(col * (1.28 + uBurst * 0.65), alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createBlackHoleAccretionMaterial(star) {
  const innerR = star.radius * 1.48;
  const outerR = star.radius * 5.8;
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uInnerRadius: { value: innerR },
      uOuterRadius: { value: outerR },
      uInnerColor: { value: new THREE.Color(star.accretionInnerHex || "#fff5dc") },
      uOuterColor: { value: new THREE.Color(star.accretionOuterHex || "#ff5b14") }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldTangent;
      void main() {
        vLocalPos = position;
        vec2 rl = normalize(position.xy + vec2(1e-5, 0.0));
        vec3 tangentLocal = vec3(-rl.y, rl.x, 0.0);
        vWorldTangent = normalize(mat3(modelMatrix) * tangentLocal);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform float uInnerRadius;
      uniform float uOuterRadius;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;

      varying vec3 vLocalPos;
      varying vec3 vWorldPos;
      varying vec3 vWorldTangent;

      ${GLSL_NOISE_LIB}

      void main() {
        #include <logdepthbuf_fragment>

        float r = length(vLocalPos.xy);
        float t = clamp((r - uInnerRadius) / max(1.0, uOuterRadius - uInnerRadius), 0.0, 1.0);
        if (t <= 0.001 || t >= 0.999) discard;

        float angle = atan(vLocalPos.y, vLocalPos.x);
        // Differential Keplerian orbital shear: inner plasma orbits much faster than outer disk!
        float omega = mix(1.45, 0.28, pow(t, 0.65));
        float spiralAngle = angle - uTime * omega + log(max(0.05, t + 0.08)) * 5.4;

        vec3 sampleCoord = vec3(cos(spiralAngle) * (2.6 + t * 4.5), sin(spiralAngle) * (2.6 + t * 4.5), t * 9.0 - uTime * 0.22);
        float turb = fbm3(sampleCoord) * 0.5 + 0.5;
        float filaments = 0.55 + 0.45 * sin(t * 48.0 - spiralAngle * 2.0 + turb * 5.2);
        float fineStreams = 0.62 + 0.38 * cos(t * 115.0 + turb * 7.4);

        // Relativistic Doppler beaming based on plasma orbital velocity projected toward camera
        vec3 worldTangent = normalize(vWorldTangent);
        vec3 toCam = normalize(cameraPosition - vWorldPos);
        float doppler = dot(worldTangent, toCam);
        float beaming = pow(clamp(1.0 + doppler * 0.55, 0.42, 1.88), 1.65);

        // Blackbody temperature ramp from incandescent blue-white ISCO rim to deep fiery orange outer disk
        float temp = pow(1.0 - t, 1.38);
        vec3 hotBlueWhite = vec3(0.88, 0.95, 1.0);
        vec3 baseCol = mix(uOuterColor, uInnerColor, clamp(temp * 1.18, 0.0, 1.0));
        baseCol = mix(baseCol, hotBlueWhite, smoothstep(0.15, 0.85, doppler) * temp * 0.55);
        baseCol *= mix(vec3(1.0, 0.62, 0.35), vec3(1.05, 1.08, 1.15), clamp(doppler * 0.5 + 0.5, 0.0, 1.0));

        float innerEdge = smoothstep(0.0, 0.06, t);
        float outerFade = pow(1.0 - smoothstep(0.32, 1.0, t), 1.5);
        float iscoPeak = exp(-t * 14.0) * 1.85;

        float intensity = (0.50 + 0.98 * filaments * fineStreams) * (0.40 + 1.55 * temp + iscoPeak) * beaming;
        vec3 col = baseCol * intensity * 1.55;
        float alpha = clamp(innerEdge * outerFade * (0.48 + 0.52 * filaments) * clamp(beaming * 0.84, 0.48, 1.0), 0.0, 0.96);
        if (alpha < 0.01) discard;

        col = acesFilmic(col * 0.94);
        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createBlackHoleLensMaterial(star) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uInnerColor: { value: new THREE.Color(star.accretionInnerHex || "#fff5dc") },
      uOuterColor: { value: new THREE.Color(star.accretionOuterHex || "#ff5b14") }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uInnerColor;
      uniform vec3 uOuterColor;
      varying vec2 vUv;

      ${GLSL_NOISE_LIB}

      void main() {
        #include <logdepthbuf_fragment>
        // Billboard quad spans [-4.2R, +4.2R] -> event horizon sits at r = 1.0 / 4.2 = 0.238
        vec2 p = (vUv * 2.0 - 1.0) * 4.2;
        float r = length(p);
        if (r > 4.15) discard;

        float angle = atan(p.y, p.x);

        // 1. Razor-sharp incandescent Einstein Photon Ring hugging the Schwarzschild shadow (r ~ 1.05..1.18)
        float photonRing = exp(-pow((r - 1.06) * 16.5, 2.0)) * 2.45;
        float innerGlow = exp(-pow((r - 1.16) * 5.8, 2.0)) * 0.72;

        // 2. Gravitationally lensed far-side accretion arch bending over top & bottom poles (strongest above/below)
        float polarWeight = pow(abs(p.y) / max(0.001, r), 1.25);
        float archDist = abs(r - (1.46 + 0.14 * sin(angle * 3.0 + uTime * 0.45)));
        float lensedArch = exp(-pow(archDist * 2.25, 2.0)) * (0.38 + 0.92 * polarWeight);

        // Swirling shear striations inside the lensed halo
        float shear = 0.72 + 0.28 * sin(r * 18.0 - uTime * 1.4 + angle * 4.0);
        // Subtle left-right Doppler asymmetry on the lensed arch
        float dopplerAsym = clamp(1.0 - p.x * 0.22, 0.55, 1.48);

        // Outer subtle gravitational distortion aureole
        float outerHalo = exp(-max(0.0, r - 1.0) * 1.32) * 0.28;

        // Cut cleanly outside event horizon shadow core (r < 0.99)
        float outsideHorizon = smoothstep(0.96, 1.04, r);

        vec3 ringCol = mix(uOuterColor, uInnerColor, 0.80) * (photonRing + innerGlow);
        vec3 archCol = mix(uOuterColor * 1.15, uInnerColor, exp(-archDist * 1.8) * 0.68) * lensedArch * shear * dopplerAsym * 1.45;
        vec3 haloCol = uOuterColor * outerHalo * 0.88;

        vec3 col = (ringCol + archCol + haloCol) * outsideHorizon;
        float alpha = clamp((photonRing * 0.95 + innerGlow * 0.65 + lensedArch * 0.85 + outerHalo) * outsideHorizon, 0.0, 0.98);
        if (alpha < 0.008) discard;

        col = acesFilmic(col);
        gl_FragColor = vec4(col, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createRelativisticJetMaterial(colorHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        // vUv.y = 0 at polar launch base -> 1 at distant tip
        float axial = vUv.y;
        float coreBeam = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.5);
        float pulse = 0.72 + 0.28 * sin(axial * 24.0 - uTime * 7.5 + sin(vUv.x * 12.566) * 1.4);
        float fade = smoothstep(0.0, 0.08, axial) * pow(1.0 - axial, 1.65);

        vec3 col = mix(uColor, vec3(0.94, 0.98, 1.0), coreBeam * (1.0 - axial * 0.65));
        float alpha = clamp(coreBeam * fade * pulse * 0.72, 0.0, 0.85);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col * 1.55, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createCometComaMaterial(ionHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(ionHex) }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uColor;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
        float glow = pow(ndv, 2.2) * (0.88 + 0.12 * sin(uTime * 2.4));
        vec3 col = mix(uColor, vec3(0.92, 0.99, 1.0), pow(ndv, 3.0) * 0.75);
        float alpha = clamp(glow * 0.56, 0.0, 0.72);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col * 1.35, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
function createCometTailMaterial(colorHex, opacityScale = 0.78) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
      uOpacityScale: { value: opacityScale }
    },
    vertexShader: (
      /* glsl */
      `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `
    ),
    fragmentShader: (
      /* glsl */
      `
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>

      uniform float uTime;
      uniform vec3 uColor;
      uniform float uOpacityScale;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        #include <logdepthbuf_fragment>
        // vUv.y = 0 near comet coma -> 1 far anti-solar tip
        float axial = vUv.y;
        float core = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);
        float ribbons = 0.68 + 0.32 * sin(vUv.x * 18.849 + axial * 8.0 - uTime * 2.6);
        float fade = smoothstep(0.0, 0.06, axial) * pow(1.0 - axial, 1.55);

        vec3 col = mix(uColor, vec3(0.95, 0.99, 1.0), (1.0 - axial) * 0.45 * core);
        float alpha = clamp(core * fade * ribbons * uOpacityScale, 0.0, 0.85);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col * 1.4, alpha);
      }
    `
    ),
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    toneMapped: false
  });
}
export {
  createAtmosphereMaterial,
  createBlackHoleAccretionMaterial,
  createBlackHoleLensMaterial,
  createCloudLayerMaterial,
  createCometComaMaterial,
  createCometTailMaterial,
  createEnginePlumeMaterial,
  createEntryPlasmaMaterial,
  createHyperWarpMaterial,
  createHyperWarpOuterMaterial,
  createPlanetSurfaceMaterial,
  createRelativisticJetMaterial,
  createRingMaterial,
  createSolarCoronaMaterial,
  createStarSurfaceMaterial,
  createWarpApertureMaterial,
  createWarpBowShockMaterial,
  createWarpShockwaveMaterial,
  createWarpSpearMaterial
};
