import * as THREE from "three";

const GROUND_MIST_GLSL = /* glsl */ `
float monetMistHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float monetMistNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(monetMistHash(i), monetMistHash(i + vec2(1.0, 0.0)), u.x),
    mix(monetMistHash(i + vec2(0.0, 1.0)), monetMistHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Two rotated octaves: broad drifting banks broken up by smaller wisps.
float monetMistBank(vec2 p) {
  float n = monetMistNoise(p) * 0.64;
  p = mat2(0.809, 0.588, -0.588, 0.809) * p * 2.17 + vec2(13.7, -9.2);
  return n + monetMistNoise(p) * 0.36;
}

// Local mist density at a point INSIDE the air volume (not on a surface): a ground-hugging layer
// thinning exponentially with altitude, modulated by wind-drifted banks.
float monetMistDensity(vec3 p, vec2 flow, float falloff, float layerBase, float patchAmt) {
  float bank = monetMistBank(p.xz * 0.030 - flow + p.y * 0.035);
  float patchy = mix(1.0, mix(0.30, 1.75, smoothstep(0.30, 0.72, bank)), patchAmt);
  return exp(-falloff * max(p.y - layerBase, -2.0)) * patchy;
}

// Volumetric mist: optical depth is integrated ALONG THE VIEW RAY from the eye to the surface,
// through a world-anchored density field. Fog therefore depends only on the air in front of a
// surface, never on the surface itself, so an object can no longer be tinted as a fog-coloured
// cutout while its neighbours stay clear. The three slabs have fixed distance bounds: two
// surfaces on the same ray share the near slabs, so the farther one is always at least as veiled.
float evalGroundMistFactor(vec3 worldPos, float fogDist, float fogDens, vec2 windTravel, float time) {
  float mistIntensity = clamp((fogDens - 0.014) / 0.022, 0.0, 1.0);
  float sigma = 0.002 + 0.022 * mistIntensity * sqrt(mistIntensity);
  float falloff = mix(0.22, 0.10, mistIntensity);
  float layerBase = -1.0 + 3.5 * mistIntensity;
  vec2 flow = windTravel * 0.026 + vec2(time * 0.016, -time * 0.011);

  vec3 ray = worldPos - cameraPosition;
  float rayLen = max(length(ray), 1e-3);
  vec3 dir = ray / rayLen;

  float len0 = min(rayLen, 18.0);
  float len1 = clamp(rayLen - 18.0, 0.0, 42.0);
  float len2 = max(rayLen - 60.0, 0.0);
  float od = len0 * monetMistDensity(cameraPosition + dir * (len0 * 0.5), flow, falloff, layerBase, 1.0);
  if (len1 > 0.0) {
    od += len1 * monetMistDensity(cameraPosition + dir * (18.0 + len1 * 0.5), flow, falloff, layerBase, 1.0);
  }
  if (len2 > 0.0) {
    // Far slab: banks blur into an even veil with distance; altitude is taken at the true midpoint.
    vec3 pFar = cameraPosition + dir * (60.0 + min(len2, 150.0) * 0.5);
    pFar.y = cameraPosition.y + dir.y * (60.0 + len2 * 0.5);
    od += len2 * monetMistDensity(pFar, flow, falloff, layerBase, 1.0 - smoothstep(90.0, 420.0, len2));
  }
  // Ground layer + a thin altitude-independent aerial haze
  od = sigma * (0.84 * od + 0.16 * rayLen);
  return clamp(1.0 - exp(-od), 0.0, 0.94);
}
`;

function replaceFogChunk(fragmentShader, worldPosExpr) {
  return fragmentShader.replace(
    "#include <fog_fragment>",
    /* glsl */ `
      #ifdef USE_FOG
        #ifdef FOG_EXP2
          float fogFactor = evalGroundMistFactor(${worldPosExpr}, vFogDepth, fogDensity, uWindTravel, uTime);
        #else
          float fogFactor = smoothstep(fogNear, fogFar, vFogDepth) * (1.0 - smoothstep(0.35, 1.85, (${worldPosExpr}).y));
        #endif
        // Sun in-scattering through the mist: Henyey-Greenstein forward lobe (luminous halo
        // when looking toward the sun) + a soft wide lobe, tinted apricot at Golden Hour.
        vec3 mistView = normalize((${worldPosExpr}) - cameraPosition);
        float mistMu = dot(mistView, normalize(uSunDirection));
        float hgG = 0.72;
        float hgPhase = (1.0 - hgG * hgG) / pow(max(1.0 + hgG * hgG - 2.0 * hgG * mistMu, 1e-3), 1.5);
        float mistSun = max(uDaylight, uGoldenFactor * 0.85) * (1.0 - uCloudCover * 0.6) * clamp(normalize(uSunDirection).y * 4.0 + 0.68, 0.0, 1.0);
        vec3 mistGlowCol = mix(vec3(1.0, 0.93, 0.74), vec3(1.0, 0.62, 0.30), uGoldenFactor);
        vec3 litFog = fogColor * (1.0 + (0.10 + uGoldenFactor * 0.18) * mistSun)
          + mistGlowCol * mistSun * (hgPhase * (0.055 + uGoldenFactor * 0.065) + (0.05 + uGoldenFactor * 0.06) * max(mistMu, 0.0));
        // Thicker mist scatters more light before it reaches the eye.
        float mistDepth = smoothstep(0.15, 0.9, fogFactor);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(fogColor, litFog, 0.45 + 0.55 * mistDepth), fogFactor);
      #endif
    `
  );
}

function createSharedPainterlyUniforms() {
  return {
    uSunDirection: { value: new THREE.Vector3(0.29, 0.303, -1).normalize() },
    uSunColor: { value: new THREE.Color("#fff4d6") },
    uMoonDirection: { value: new THREE.Vector3(-0.34, 0.56, -0.75).normalize() },
    uMoonIntensity: { value: 0.0 },
    uDaylight: { value: 1.0 },
    uGoldenFactor: { value: 0.0 },
    uTwilightFactor: { value: 0.0 },
    uNightFactor: { value: 0.0 },
    uLightningFlash: { value: 0.0 },
    uTime: { value: 0 },
    uWindDir: { value: new THREE.Vector2(Math.cos(0.24), Math.sin(0.24)) },
    uWindSpeed: { value: 7.4 },
    uWindTravel: { value: new THREE.Vector2() },
    uWindPhase: { value: 0 },
    uGustIntensity: { value: 0.35 },
    uSunWarmth: { value: 0.56 },
    uBrushIntensity: { value: 0.78 },
    uPulsePos: { value: new THREE.Vector4(0, 0, 5, 0) },
    uRainIntensity: { value: 0.0 },
    uCloudCover: { value: 0.0 },
    uWetness: { value: 0.0 },
    uPlayerPos: { value: new THREE.Vector3(0.62, 0.5, 0.14) },
    uPlayerVel: { value: new THREE.Vector3(0, 0, 0) },
    uPlayerSpeed: { value: 0.0 },
    uStridePhase: { value: 0.0 },
    uStrideAmp: { value: 0.0 },
    uAirborne: { value: 0.0 },
    uClothLagVel: { value: new THREE.Vector3(0, 0, 0) },
    uClothTurnSpin: { value: 0.0 },
    uLandingBloom: { value: 0.0 },
    uWalkBlend: { value: 0.0 },
    uClothWavePhase: { value: 0.0 },
  };
}

function createImpressionistSkyMaterial(shared, skyOilTexture, cloudBrushTexture) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: true,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uSkyMap: { value: skyOilTexture },
      uCloudBrush: { value: cloudBrushTexture },
      uSunDirection: shared.uSunDirection,
      uSunColor: shared.uSunColor,
      uMoonDirection: shared.uMoonDirection,
      uMoonIntensity: shared.uMoonIntensity,
      uDaylight: shared.uDaylight,
      uGoldenFactor: shared.uGoldenFactor,
      uTwilightFactor: shared.uTwilightFactor,
      uNightFactor: shared.uNightFactor,
      uLightningFlash: shared.uLightningFlash,
      uTime: shared.uTime,
      uWindDir: shared.uWindDir,
      uWindTravel: shared.uWindTravel,
      uGustIntensity: shared.uGustIntensity,
      uSunWarmth: shared.uSunWarmth,
      uBrushIntensity: shared.uBrushIntensity,
      uCloudCover: shared.uCloudCover,
      uRainIntensity: shared.uRainIntensity,
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = worldPos.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uSkyMap;
      uniform sampler2D uCloudBrush;
      uniform vec3 uSunDirection;
      uniform vec3 uSunColor;
      uniform vec3 uMoonDirection;
      uniform float uMoonIntensity;
      uniform float uDaylight;
      uniform float uGoldenFactor;
      uniform float uTwilightFactor;
      uniform float uNightFactor;
      uniform float uLightningFlash;
      uniform float uTime;
      #include <fog_pars_fragment>
      uniform vec2 uWindDir;
      uniform vec2 uWindTravel;
      uniform float uGustIntensity;
      uniform float uSunWarmth;
      uniform float uBrushIntensity;
      uniform float uCloudCover;
      uniform float uRainIntensity;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float cloudFbm(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
        for (int i = 0; i < 3; i++) {
          v += a * vnoise(p);
          p = rot * p * 2.04 + vec2(11.3, -7.9);
          a *= 0.48;
        }
        return v;
      }

      // Great-circle shooting star across the celestial sphere with blazing coma,
      // diamond star flare, chromatic ionized tail, and drifting impasto ember wake.
      vec3 evalShootingStar(vec3 d, float t, float period, float duty, float seed, float speedScale, float minElev, float maxElev) {
        float idx = floor(t / period);
        float phase = fract(t / period);
        if (phase >= duty) return vec3(0.0);

        float sT = phase / duty;
        float env = smoothstep(0.0, 0.14, sT) * (1.0 - smoothstep(0.62, 1.0, sT));
        float az0 = hash(vec2(idx, seed + 1.3)) * 6.2831853;
        float elev0 = mix(minElev, maxElev, hash(vec2(idx, seed + 7.1)));
        float ce = cos(elev0);
        vec3 p0 = normalize(vec3(cos(az0) * ce, sin(elev0), sin(az0) * ce));

        // Orthonormal sky tangent basis around p0, sweeping gracefully diagonally across the vault
        vec3 upRef = vec3(0.0, 1.0, 0.0);
        vec3 east = normalize(cross(upRef, p0));
        vec3 north = normalize(cross(p0, east));
        float sideSign = hash(vec2(idx, seed + 5.7)) < 0.5 ? -1.0 : 1.0;
        float diagAng = mix(0.62, 1.28, hash(vec2(idx, seed + 3.9))) * sideSign; // graceful 35deg..73deg diagonal glide
        vec3 sweepDir = normalize(-north * cos(diagAng) + east * sin(diagAng));

        float arcSpan = (0.48 + hash(vec2(idx, seed + 11.7)) * 0.36) * speedScale;
        float travel = arcSpan * (sT * (1.18 - 0.18 * sT));
        float ct = cos(travel);
        float st = sin(travel);
        vec3 headDir = normalize(p0 * ct + sweepDir * st);
        vec3 tailFwd = normalize(-p0 * st + sweepDir * ct);
        vec3 sideVec = normalize(cross(headDir, tailFwd));

        float fwd = dot(d, headDir);
        if (fwd < 0.68) return vec3(0.0);

        float alongTail = -dot(d, tailFwd);
        float perp = abs(dot(d, sideVec));
        float headDist = length(d - headDir);

        float tailLen = mix(0.24, 0.42, hash(vec2(idx, seed + 17.5))) * (0.45 + 0.55 * sin(sT * 3.14159));
        float tailMask = smoothstep(0.0, 0.012, alongTail) * (1.0 - smoothstep(0.012, tailLen, alongTail));
        float u = clamp(alongTail / max(tailLen, 0.001), 0.0, 1.0);

        // Sharp core streak + luminous wide atmospheric wake bloom + ember speckles
        float coreStreak = exp(-perp * mix(330.0, 90.0, u)) * tailMask;
        float auraWake = exp(-perp * mix(72.0, 26.0, u)) * tailMask * (1.0 - u) * 0.48;
        float flicker = 0.86 + 0.14 * sin(sT * 42.0 + hash(vec2(idx, seed + 23.1)) * 25.0);
        float emberNoise = vnoise(vec2(alongTail * 115.0 - t * 2.5, seed * 19.0 + perp * 260.0));
        float embers = smoothstep(0.62, 0.94, emberNoise) * exp(-perp * 120.0) * smoothstep(0.04, 0.25, u) * (1.0 - u);

        // Blazing coma + four-point diffraction glint
        float headCore = exp(-headDist * 170.0) * 3.8 + exp(-headDist * 40.0) * 1.25;
        float glint = (exp(-perp * 410.0) * exp(-abs(alongTail) * 90.0) + exp(-abs(alongTail) * 410.0) * exp(-perp * 90.0)) * 0.92;

        // Chromatic meteor spectrum: white-gold/cyan coma -> chartreuse/turquoise wake -> rose-violet tail
        float tintPick = hash(vec2(idx, seed + 31.4));
        vec3 comaCol = mix(vec3(1.0, 0.96, 0.82), vec3(0.84, 0.98, 1.0), tintPick);
        vec3 midTailCol = mix(vec3(0.45, 0.96, 0.88), vec3(1.0, 0.78, 0.42), tintPick);
        vec3 endTailCol = mix(vec3(0.78, 0.44, 0.98), vec3(0.38, 0.66, 1.0), tintPick);
        vec3 trailCol = mix(comaCol, midTailCol, smoothstep(0.0, 0.34, u));
        trailCol = mix(trailCol, endTailCol, smoothstep(0.30, 0.92, u));

        vec3 rad = comaCol * (headCore + glint) * flicker
                 + trailCol * (coreStreak * 2.65 + auraWake * 1.15 + embers * 1.85) * flicker;
        return rad * env * smoothstep(0.04, 0.20, d.y);
      }

      void main() {
        vec3 d = normalize(vWorldDir);
        float elev = asin(clamp(d.y, -1.0, 1.0));
        float azimuth = atan(d.x, -d.z) / 3.14159265 + 0.5;
        vec2 domeIso = d.xz / (1.0 + max(d.y, 0.0) * 0.72);
        vec2 flow = uWindTravel * vec2(0.00038, 0.00022);
        vec2 uv = vec2(azimuth - flow.x, clamp(elev * 1.27 + 0.035, 0.01, 0.99));
        uv.y = clamp(uv.y + sin(flow.y * 6.28 + d.x * 3.0) * 0.038, 0.01, 0.99);
        float bristle = vnoise(vec2(d.x * 245.0 + d.z * 140.0, d.y * 480.0 - d.x * 140.0));
        uv.y = clamp(uv.y + (bristle - 0.5) * 0.006 * uBrushIntensity, 0.01, 0.99);

        vec2 dx = dFdx(uv), dy = dFdy(uv);
        dx.x -= round(dx.x);
        dy.x -= round(dy.x);
        vec3 texDay = textureGrad(uSkyMap, uv, dx, dy).rgb;
        vec3 highCloud = textureGrad(
          uSkyMap,
          vec2(azimuth - 0.46 * flow.x + 0.41, clamp(uv.y * 1.22, 0.01, 0.99)),
          dx * vec2(1.0, 1.22),
          dy * vec2(1.0, 1.22)
        ).rgb;
        vec3 col = mix(texDay, highCloud, (0.22 + uCloudCover * 0.34) * smoothstep(0.36, 0.86, highCloud.r));
        float cloudAmt = smoothstep(0.38, 0.84, max(col.r, highCloud.r));

        // 1. Morning / Daytime Monet Cerulean Sky
        col = mix(col, vec3(0.09, 0.24, 0.47), smoothstep(0.58, 0.85, elev));
        col *= mix(vec3(0.91, 0.98, 1.1), vec3(1.14, 1.01, 0.88), uSunWarmth);

        // 2. BREATHTAKING MONET GOLDEN HOUR (Sunset in Venice / Haystacks palette!)
        vec3 sunDir = normalize(uSunDirection);
        float sunAlign = clamp(dot(d, sunDir) * 0.5 + 0.5, 0.0, 1.0);
        if (uGoldenFactor > 0.005) {
          float hT = clamp(elev / 0.82, 0.0, 1.0);
          vec3 goldHoriz = mix(vec3(1.06, 0.44, 0.24), vec3(1.24, 0.68, 0.22), pow(sunAlign, 2.0));
          vec3 goldMid = mix(vec3(0.68, 0.26, 0.52), vec3(1.04, 0.48, 0.42), pow(sunAlign, 1.5));
          vec3 goldZenith = vec3(0.11, 0.13, 0.36);
          vec3 sunsetGrad = mix(goldHoriz, goldMid, smoothstep(0.0, 0.32, hT));
          sunsetGrad = mix(sunsetGrad, goldZenith, smoothstep(0.24, 0.80, hT));

          vec3 cloudLit = mix(vec3(1.05, 0.52, 0.36), vec3(1.28, 0.80, 0.32), pow(sunAlign, 2.2));
          vec3 cloudShade = vec3(0.29, 0.17, 0.42);
          vec3 sunsetCloud = mix(cloudShade, cloudLit, smoothstep(0.16, 0.84, col.r));
          vec3 goldenSky = mix(sunsetGrad, sunsetCloud, cloudAmt * 0.86);

          col = mix(col, goldenSky, uGoldenFactor * 0.96);
        }

        // 3. Velvety Blue Hour / Twilight
        if (uTwilightFactor > 0.005) {
          float hT = clamp(elev / 0.85, 0.0, 1.0);
          vec3 twiGrad = mix(vec3(0.38, 0.31, 0.48), vec3(0.07, 0.11, 0.27), smoothstep(0.0, 0.72, hT));
          twiGrad += vec3(0.42, 0.22, 0.28) * exp(-max(elev, 0.0) * 6.0) * pow(sunAlign, 3.0);
          col = mix(col, twiGrad, uTwilightFactor * 0.72);
        }

        // 4. ASTONISHING STARRY IMPRESSIONIST NIGHT SKY (Van Gogh Starry Night x Monet Nocturne!)
        vec3 moonDir = normalize(uMoonDirection);
        if (uNightFactor > 0.005) {
          float hT = clamp(elev / 0.88, 0.0, 1.0);
          float moonAlign = clamp(dot(d, moonDir), 0.0, 1.0);
          vec3 nightHoriz = mix(vec3(0.038, 0.082, 0.21), vec3(0.025, 0.045, 0.095), uCloudCover);
          vec3 nightMid = vec3(0.013, 0.034, 0.135);
          vec3 nightZenith = vec3(0.004, 0.011, 0.062);
          vec3 nightSky = mix(nightHoriz, nightMid, smoothstep(0.0, 0.30, hT));
          nightSky = mix(nightSky, nightZenith, smoothstep(0.24, 0.86, hT));

          // Swirling Van Gogh / Monet nocturnal Impressionist brushstroke currents
          float swirlA = cloudFbm(domeIso * 2.1 + vec2(uTime * 0.009, -uTime * 0.006));
          float swirlB = cloudFbm(domeIso * 3.9 + vec2(swirlA * 2.1, -swirlA * 1.6));
          float swirlAngle = swirlA * 6.283 + swirlB * 2.4;
          vec2 swirlDir = vec2(cos(swirlAngle), sin(swirlAngle));
          vec3 nightBrush = texture2D(uCloudBrush, domeIso * 2.6 + swirlDir * 0.22 + vec2(swirlB * 0.24)).rgb;
          vec3 nightBrush2 = texture2D(uCloudBrush, domeIso * 4.8 - swirlDir * 0.16 + vec2(0.41, 0.19)).rgb;
          float swirlStream = smoothstep(0.32, 0.80, swirlB) * (0.42 + nightBrush.g * 0.58) * (1.0 - uCloudCover * 0.72);
          vec3 swirlTint = mix(vec3(0.035, 0.11, 0.30), vec3(0.11, 0.27, 0.54), smoothstep(0.28, 0.78, nightBrush.r));
          swirlTint = mix(swirlTint, vec3(0.16, 0.36, 0.58), smoothstep(0.58, 0.90, nightBrush2.g) * 0.55);
          nightSky += swirlTint * swirlStream * smoothstep(0.01, 0.28, d.y) * (0.62 + 0.45 * uBrushIntensity);

          // Luminous Painted Milky Way Celestial River & 3-Tier Painterly Starfield
          float starClear = uNightFactor * (1.0 - uCloudCover * 0.85) * smoothstep(0.01, 0.18, elev);
          if (starClear > 0.015) {
            vec3 mwAxis = normalize(vec3(0.48, 0.30, 0.82));
            float mwPlane = abs(dot(d, mwAxis));
            float mwBand = exp(-mwPlane * mwPlane * 11.5);
            float mwCloud = cloudFbm(domeIso * 3.5 + vec2(swirlA * 0.95, 2.4));
            float mwRift = smoothstep(0.22, 0.72, cloudFbm(domeIso * 7.4 - vec2(1.7, swirlB * 0.95)));
            float mwGlow = mwBand * (0.45 + mwCloud * 0.95) * (0.52 + 0.48 * mwRift) * (0.50 + 0.50 * nightBrush.r);
            vec3 mwColor = mix(vec3(0.09, 0.18, 0.44), vec3(0.26, 0.28, 0.58), mwCloud);
            mwColor = mix(mwColor, vec3(0.56, 0.64, 0.86), smoothstep(0.52, 0.88, mwCloud * nightBrush.g));
            nightSky += mwColor * mwGlow * starClear * 0.72;

            float notNearMoon = 1.0 - smoothstep(0.955, 0.994, moonAlign);
            // Tier 1: Refined Van Gogh Hero Stars with Painted Concentric Impasto Halos
            vec2 hUv = domeIso * 16.5;
            vec2 hCell = floor(hUv);
            vec2 hF = fract(hUv) - 0.5;
            float hRnd = hash(hCell + 13.7);
            if (hRnd > 0.82) {
              vec2 hOff = vec2(hash(hCell + 3.1) - 0.5, hash(hCell + 9.4) - 0.5) * 0.34;
              vec2 hRel = hF - hOff;
              float hDist = length(hRel);
              float hAng = atan(hRel.y, hRel.x);
              float cellSafe = smoothstep(0.30, 0.19, hDist);
              float hTwinkle = 0.80 + 0.20 * sin(uTime * (1.8 + hRnd * 3.4) + hRnd * 62.8);
              float hCore = exp(-hDist * 28.0) * 1.9 + smoothstep(0.048, 0.0, hDist) * 1.5;
              float ring1 = exp(-pow((hDist - 0.098) * 34.0, 2.0)) * (0.68 + 0.32 * sin(hAng * 6.0 + hRnd * 20.0 + uTime * 0.35));
              float ring2 = exp(-pow((hDist - 0.168) * 28.0, 2.0)) * (0.62 + 0.38 * cos(hAng * 9.0 - hRnd * 14.0 - uTime * 0.25));
              float softAura = exp(-hDist * 11.5) * 0.44 * cellSafe;
              float gleam = (exp(-abs(hRel.x) * 48.0) * exp(-abs(hRel.y) * 14.0)
                           + exp(-abs(hRel.y) * 48.0) * exp(-abs(hRel.x) * 14.0)) * cellSafe;
              float hHue = hash(hCell + 29.3);
              vec3 hCol = hHue < 0.52 ? vec3(1.0, 0.90, 0.52)
                        : hHue < 0.82 ? vec3(0.86, 0.94, 1.0)
                        : vec3(1.0, 0.84, 0.72);
              vec3 haloCol = hHue < 0.56 ? vec3(1.0, 0.83, 0.36) : vec3(0.46, 0.74, 1.0);
              nightSky += (hCol * (hCore + gleam * 0.48) + haloCol * ((ring1 * 0.52 + ring2 * 0.24) * cellSafe + softAura)) * hTwinkle * starClear * notNearMoon * 1.38;
            }

            // Tier 2: Rich Shimmering Constellations
            vec2 mUv = domeIso * 38.0;
            vec2 mCell = floor(mUv);
            vec2 mF = fract(mUv) - 0.5;
            float mRnd = hash(mCell + 41.2);
            if (mRnd > 0.78) {
              vec2 mOff = vec2(hash(mCell + 7.3) - 0.5, hash(mCell + 19.8) - 0.5) * 0.60;
              float mDist = length(mF - mOff);
              float mRad = mix(0.07, 0.17, (mRnd - 0.78) / 0.22);
              float mPt = smoothstep(mRad, 0.0, mDist) + exp(-mDist * 11.0) * 0.42;
              float mTwk = 0.62 + 0.38 * sin(uTime * (2.4 + mRnd * 5.2) + mRnd * 91.4);
              float mTint = hash(mCell + 5.7);
              vec3 mCol = mix(vec3(0.76, 0.89, 1.0), vec3(1.0, 0.89, 0.56), mTint);
              nightSky += mCol * mPt * mTwk * starClear * notNearMoon * 1.65;
            }

            // Tier 3: Dense Sparkling Milky Way & Midnight Vault Stardust
            vec2 fUv = domeIso * 92.0;
            vec2 fCell = floor(fUv);
            vec2 fF = fract(fUv) - 0.5;
            float fRnd = hash(fCell + 73.1);
            float dustThresh = mix(0.86, 0.62, mwBand);
            if (fRnd > dustThresh) {
              vec2 fOff = vec2(hash(fCell + 11.1) - 0.5, hash(fCell + 23.7) - 0.5) * 0.6;
              float fPt = smoothstep(0.16, 0.0, length(fF - fOff));
              float fTwk = 0.55 + 0.45 * sin(uTime * (3.2 + fRnd * 6.0) + fRnd * 120.0);
              vec3 fCol = mix(vec3(0.74, 0.88, 1.0), vec3(1.0, 0.93, 0.72), hash(fCell + 2.3));
              nightSky += fCol * fPt * fTwk * (0.65 + mwBand * 1.15) * starClear * notNearMoon;
            }

            // Astonishing Concurrent Shooting Stars & Periodic Bolide Shower Across the Celestial Vault
            vec3 meteorGlow = vec3(0.0);
            meteorGlow += evalShootingStar(d, uTime + 1.2, 4.4, 0.32, 1.0, 1.0, 0.18, 0.58);
            meteorGlow += evalShootingStar(d, uTime + 3.5, 6.3, 0.24, 17.0, 1.12, 0.22, 0.68);
            meteorGlow += evalShootingStar(d, uTime + 6.8, 8.7, 0.20, 43.0, 1.20, 0.40, 0.86);
            // Periodic grand bolide + paired sister meteor shower every 13s across the mid-sky
            meteorGlow += evalShootingStar(d, uTime + 2.4, 13.0, 0.16, 79.0, 1.34, 0.20, 0.54) * 1.48;
            meteorGlow += evalShootingStar(d, uTime + 2.02, 13.0, 0.15, 113.0, 1.26, 0.24, 0.62) * 1.20;
            float meteorVis = uNightFactor * (1.0 - smoothstep(0.35, 0.94, uCloudCover));
            nightSky += meteorGlow * meteorVis;
          }

          // Tight luminous lunar corona + subtle silver-rimmed nocturnal clouds
          float moonGlowBroad = pow(moonAlign, 6.5) * 0.22 + pow(moonAlign, 22.0) * 0.44;
          nightSky += vec3(0.26, 0.44, 0.72) * moonGlowBroad * uMoonIntensity;
          vec3 nightCloudRim = mix(vec3(0.025, 0.05, 0.12), vec3(0.32, 0.48, 0.72), pow(moonAlign, 2.2) * uMoonIntensity + 0.12);
          nightSky = mix(nightSky, nightCloudRim, cloudAmt * (0.24 + uCloudCover * 0.52));

          col = mix(col, nightSky, uNightFactor);
        }

        // 5. Overcast / Rain / Summer Storm Clouds (original design, adapts seamlessly to Day, Golden Hour & Night!)
        float stormCloud = vnoise(vec2(azimuth * 14.0 - flow.x * 9.0, elev * 7.0 + flow.y * 2.5));
        float stormCloud2 = vnoise(vec2(azimuth * 28.0 - flow.x * 16.0, elev * 13.0));
        float cloudTex = stormCloud * 0.65 + stormCloud2 * 0.35;
        vec3 overcastDay = mix(vec3(0.36, 0.44, 0.54), vec3(0.68, 0.74, 0.79), cloudTex);
        vec3 rainDay = mix(vec3(0.24, 0.31, 0.40), vec3(0.50, 0.57, 0.65), cloudTex);
        vec3 moodyDay = mix(overcastDay, rainDay, uRainIntensity);
        vec3 moodyNight = mix(vec3(0.03, 0.05, 0.09), vec3(0.09, 0.13, 0.21), cloudTex);
        vec3 moodySky = mix(moodyDay, moodyNight, uNightFactor);
        moodySky += vec3(0.55, 0.66, 0.85) * uLightningFlash * (0.35 + cloudTex * 0.65);
        col = mix(col, moodySky, smoothstep(0.22, 0.92, uCloudCover) * 0.88);

        col += (bristle - 0.5) * 0.055 * uBrushIntensity * (0.35 + 0.65 * uDaylight);

        // 3. Sun Disc & Radiant Impressionist Aureole
        float sunVisElev = smoothstep(-0.095, 0.045, sunDir.y);
        float sunHorizonPunch = 0.0;
        if (sunVisElev > 0.01) {
          vec3 delta = d - sunDir;
          float radius = length(delta);
          float theta = atan(delta.y, delta.x);
          float ray = 0.5 + 0.3 * cos(theta * 14.0) + 0.2 * cos(theta * 29.0);
          float haze = exp(-radius * (5.8 - uGoldenFactor * 3.4));
          float aureole = exp(-radius * (22.0 - uGoldenFactor * 8.5)) * (1.1 + ray * (0.55 + uGoldenFactor * 0.25));
          float discR = mix(0.017, 0.036, uGoldenFactor);
          float disc = 1.0 - smoothstep(discR * 0.78, discR * 1.15, radius + (bristle - 0.5) * 0.003);
          float sunClear = clamp(1.0 - uCloudCover * 0.88, 0.08, 1.0) * sunVisElev;
          vec3 goldGlow = mix(
            mix(vec3(1.0, 0.79, 0.46), vec3(1.0, 0.50, 0.14), uSunWarmth),
            vec3(1.0, 0.52, 0.16),
            uGoldenFactor
          );
          col += goldGlow * ((0.44 + uGoldenFactor * 1.38) * haze + aureole * (1.0 + uGoldenFactor * 1.25)) * sunClear;
          col += (uSunColor * (4.9 + uGoldenFactor * 4.5)) * disc * sunClear;
          sunHorizonPunch = clamp((disc * 0.96 + exp(-radius * 9.5) * 0.58) * sunClear * (0.45 + 0.55 * uGoldenFactor), 0.0, 0.95);
        }

        // 4. ASTONISHING FULL MOON DISC & PEARLESCENT LUNAR HALO!
        float moonVisElev = smoothstep(-0.04, 0.08, moonDir.y);
        if (uNightFactor > 0.02 && moonVisElev > 0.01) {
          vec3 mDelta = d - moonDir;
          float mRadius = length(mDelta);
          float mClear = clamp(1.0 - uCloudCover * 0.88, 0.08, 1.0) * moonVisElev * uNightFactor;

          float corona = exp(-mRadius * 7.5) * 0.72 + exp(-mRadius * 24.0) * 1.15;
          float moonRing = exp(-pow((mRadius - 0.115) * 24.0, 2.0)) * 0.18;
          col += vec3(0.68, 0.85, 1.0) * (corona + moonRing) * mClear;

          float mDisc = 1.0 - smoothstep(0.026, 0.032, mRadius + (bristle - 0.5) * 0.002);
          float mare = vnoise(vec2(mDelta.x * 65.0 + 3.1, mDelta.y * 65.0 - 1.7));
          vec3 moonSurface = mix(vec3(2.6, 2.85, 3.2), vec3(3.9, 4.15, 4.45), smoothstep(0.28, 0.72, mare));
          col += moonSurface * mDisc * mClear;
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #ifdef USE_FOG
          float horizVis = smoothstep(-0.01, 0.095 + uCloudCover * 0.05, elev);
          vec3 horizonFog = mix(fogColor, fogColor + vec3(0.45, 0.22, 0.04), pow(sunAlign, 4.0) * uGoldenFactor * (1.0 - uCloudCover * 0.7));
          gl_FragColor.rgb = mix(horizonFog, gl_FragColor.rgb, mix(horizVis, 1.0, sunHorizonPunch));
        #endif
      }
    `,
  });
}

function applyImpressionistShading(material, shared, options = {}) {
  const windCloth = options.windCloth ?? false;
  const isPlayerCloth = options.isPlayerCloth ?? false;
  const clothPinY = options.clothPinY ?? 1.4;
  const clothAmplitude = options.clothAmplitude ?? 0.16;
  const clothPhaseOffset = options.clothPhaseOffset ?? 0.0;
  const treeSway = options.treeSway ?? false;
  const swayAmplitude = options.swayAmplitude ?? 0.18;
  const leafFlutter = options.leafFlutter ?? 0.0;
  const wingFlap = options.wingFlap ?? false;
  const flapSpeed = options.flapSpeed ?? 12.0;
  const flapAmp = options.flapAmp ?? 0.75;
  const translucency = options.translucency ?? 0;
  const translucencyColor = options.translucencyColor ?? new THREE.Color("#8ac44b");
  const shadowChroma = options.shadowChroma ?? 0.55;
  const rimLight = options.rimLight ?? 0.22;
  const cloudDapple = options.cloudDapple ?? 1.0;
  const meadowTerrain = options.meadowTerrain ?? false;
  const lodFade = options.lodFade ?? null;
  const billboard = options.billboard ?? false;
  const billboardAtlas = options.billboardAtlas ?? false;
  const aerialPerspective = options.aerialPerspective ?? true;

  // Only encode structural GLSL code variants in the program cache key so materials that
  // differ only in uniform parameters share compiled WebGL shaders.
  const animKind = billboard
    ? `bb${billboardAtlas ? "a" : ""}`
    : windCloth
      ? "wc"
      : treeSway
        ? "ts"
        : wingFlap
          ? "wf"
          : "st";
  material.customProgramCacheKey = () => `impressionist_v6_${animKind}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uWindPhase = shared.uWindPhase;
    shader.uniforms.uWindDir = shared.uWindDir;
    shader.uniforms.uWindSpeed = shared.uWindSpeed;
    shader.uniforms.uWindTravel = shared.uWindTravel;
    shader.uniforms.uGustIntensity = shared.uGustIntensity;
    shader.uniforms.uBrushIntensity = shared.uBrushIntensity;
    shader.uniforms.uSunWarmth = shared.uSunWarmth;
    shader.uniforms.uSunDirection = shared.uSunDirection;
    shader.uniforms.uMoonDirection = shared.uMoonDirection;
    shader.uniforms.uMoonIntensity = shared.uMoonIntensity;
    shader.uniforms.uDaylight = shared.uDaylight;
    shader.uniforms.uGoldenFactor = shared.uGoldenFactor;
    shader.uniforms.uNightFactor = shared.uNightFactor;
    shader.uniforms.uCloudCover = shared.uCloudCover;
    shader.uniforms.uWetness = shared.uWetness;
    shader.uniforms.uPlayerPos = shared.uPlayerPos;
    shader.uniforms.uPlayerVel = shared.uPlayerVel;
    shader.uniforms.uStridePhase = shared.uStridePhase;
    shader.uniforms.uStrideAmp = shared.uStrideAmp;
    shader.uniforms.uAirborne = shared.uAirborne;
    shader.uniforms.uClothLagVel = shared.uClothLagVel;
    shader.uniforms.uClothTurnSpin = shared.uClothTurnSpin;
    shader.uniforms.uLandingBloom = shared.uLandingBloom;
    shader.uniforms.uWalkBlend = shared.uWalkBlend;
    shader.uniforms.uClothWavePhase = shared.uClothWavePhase;
    shader.uniforms.uLodFade =
      lodFade && lodFade.isVector4
        ? { value: lodFade }
        : { value: lodFade ? new THREE.Vector4(...lodFade) : new THREE.Vector4(0, 0, 0, 0) };

    shader.uniforms.uClothPinY = { value: clothPinY };
    shader.uniforms.uClothAmp = { value: clothAmplitude };
    shader.uniforms.uClothPhaseOff = { value: clothPhaseOffset };
    shader.uniforms.uIsPlayerCloth = { value: isPlayerCloth ? 1.0 : 0.0 };
    shader.uniforms.uSwayAmp = { value: swayAmplitude };
    shader.uniforms.uLeafFlutter = { value: leafFlutter };
    shader.uniforms.uFlapSpeed = { value: flapSpeed };
    shader.uniforms.uFlapAmp = { value: flapAmp };
    shader.uniforms.uTranslucency = { value: translucency };
    shader.uniforms.uTransColor = { value: translucencyColor };
    shader.uniforms.uShadowChroma = { value: shadowChroma };
    shader.uniforms.uRimLight = { value: rimLight };
    shader.uniforms.uCloudDapple = { value: cloudDapple };
    shader.uniforms.uMeadowTerrain = { value: meadowTerrain ? 1.0 : 0.0 };
    shader.uniforms.uAerialPerspective = { value: aerialPerspective ? 1.0 : 0.0 };

    shader.vertexShader =
      /* glsl */ `
      uniform float uTime;
      uniform float uWindPhase;
      uniform vec2 uWindDir;
      uniform float uWindSpeed;
      uniform float uGustIntensity;
      uniform float uClothPinY;
      uniform float uClothAmp;
      uniform float uClothPhaseOff;
      uniform float uIsPlayerCloth;
      uniform float uSwayAmp;
      uniform float uLeafFlutter;
      uniform float uFlapSpeed;
      uniform float uFlapAmp;
      uniform vec3 uPlayerVel;
      uniform float uStridePhase;
      uniform float uStrideAmp;
      uniform float uAirborne;
      uniform vec3 uClothLagVel;
      uniform float uClothTurnSpin;
      uniform float uLandingBloom;
      uniform float uWalkBlend;
      uniform float uClothWavePhase;
      varying vec3 vImpWorldPos;
      varying vec3 vImpWorldNormal;
    ` +
      (wingFlap ? `attribute float aFlapPhase;\n` : ``) +
      (billboardAtlas ? `attribute vec4 aTileUv;\n` : ``) +
      shader.vertexShader;

    if (billboardAtlas) {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <uv_vertex>",
        /* glsl */ `
          #include <uv_vertex>
          #ifdef USE_MAP
            vMapUv = aTileUv.xy + vMapUv * aTileUv.zw;
          #endif
          #ifdef USE_EMISSIVEMAP
            vEmissiveMapUv = aTileUv.xy + vEmissiveMapUv * aTileUv.zw;
          #endif
        `
      );
    }

    if (billboard) {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <beginnormal_vertex>",
        /* glsl */ `
          #include <beginnormal_vertex>
          #ifdef USE_INSTANCING
            vec3 bbOrigin = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
            float bbScaleX = max(length(instanceMatrix[0].xyz), 0.001);
            float bbScaleY = max(length(instanceMatrix[1].xyz), 0.001);
          #else
            vec3 bbOrigin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
            float bbScaleX = 1.0;
            float bbScaleY = 1.0;
          #endif
          vec2 bbToCam = cameraPosition.xz - bbOrigin.xz;
          float bbLen = length(bbToCam);
          vec2 bbFwd = bbLen > 0.001 ? bbToCam / bbLen : vec2(0.0, 1.0);
          vec2 bbRight = vec2(bbFwd.y, -bbFwd.x);
          objectNormal = normalize(vec3(bbFwd.x / bbScaleX, 0.45 / bbScaleY, bbFwd.y / bbScaleX));
        `
      );
    }

    let vertexBegin = `#include <begin_vertex>`;
    if (billboard) {
      vertexBegin = /* glsl */ `
        #include <begin_vertex>
        {
          vec2 bbSw = vec2(0.0);
          if (uSwayAmp > 0.001) {
            float hNorm = clamp(position.y, 0.0, 1.0);
            float flex = hNorm * hNorm;
            float along = dot(bbOrigin.xz, uWindDir);
            float speedNorm = clamp(uWindSpeed / 10.0, 0.08, 2.0);
            float swayWave = sin(along * 0.28 - uTime * 1.35 - uWindPhase * 0.14) * 0.65
                           + sin(along * 0.68 - uTime * 2.6 + bbOrigin.x * 0.4) * 0.35;
            float bend = (0.26 + swayWave * 0.44 + uGustIntensity * 0.54) * speedNorm * uSwayAmp * flex;
            bbSw = uWindDir * (bend / bbScaleX);
          }
          transformed = vec3(bbRight.x * position.x + bbSw.x, position.y, bbRight.y * position.x + bbSw.y);
        }
      `;
    } else if (windCloth) {
      vertexBegin = /* glsl */ `
        #include <begin_vertex>
        {
          float distFromPin = clamp((uClothPinY - position.y) / max(uClothPinY, 0.25), 0.0, 1.2);
          float flex = pow(distFromPin, 1.42);
          float hemFlex = pow(distFromPin, 2.25);

          // Use Camille's spring-damped lagging velocity for player cloth; ambient wind only for Jean!
          vec3 clothVel = uClothLagVel * uIsPlayerCloth;
          float strideAmp = uStrideAmp * uIsPlayerCloth;
          float airborne = uAirborne * uIsPlayerCloth;
          float turnSpin = uClothTurnSpin * uIsPlayerCloth;
          float landBloom = uLandingBloom * uIsPlayerCloth;
          float walkBlend = uWalkBlend * uIsPlayerCloth;

          // Relative airflow (ambient breeze minus cloth's lagging world motion!)
          vec2 relWindXZ = uWindDir * uWindSpeed - clothVel.xz * 1.45;
          float relSpeed = length(relWindXZ);
          vec2 relDir = relSpeed > 0.05 ? relWindXZ / relSpeed : uWindDir;
          // Smooth saturation prevents stiff Victorian linen from over-stretching or vibrating in gales
          float speedNorm = 1.45 * (1.0 - exp(-relSpeed / 10.5));

          // Orthonormal basis extraction so bodyRig squash/stretch scale never skews wind direction!
          vec3 colX = normalize(modelMatrix[0].xyz + vec3(1e-5, 0.0, 0.0));
          vec3 colZ = normalize(modelMatrix[2].xyz + vec3(0.0, 0.0, 1e-5));
          vec3 relWind3 = vec3(relDir.x, 0.0, relDir.y);
          vec2 windLocalDir = normalize(vec2(dot(relWind3, colX), dot(relWind3, colZ)) + vec2(1e-5));
          vec2 crossLocalDir = vec2(-windLocalDir.y, windLocalDir.x);

          float along = dot(position.xz, windLocalDir);
          float across = dot(position.xz, crossLocalDir);
          float moveSpeedXZ = length(clothVel.xz);
          // Frame-integrated wave phase prevents sudden phase-spinning when walking speed changes!
          float wTime = mix(uTime * 2.1 + uWindPhase * 0.20, uClothWavePhase, uIsPlayerCloth) + uClothPhaseOff;

          // Graceful traveling cloth waves propagating from waist down to hem
          float wave1 = sin(along * 3.6 - distFromPin * 4.0 - wTime);
          float wave2 = sin(along * 5.8 + across * 3.6 - distFromPin * 5.6 - wTime * 1.28) * 0.36;
          float flutter = cos(along * 8.0 - across * 5.8 - distFromPin * 6.8 - wTime * 1.58) * 0.11;
          float waveSum = wave1 + wave2 + flutter * hemFlex;

          vec2 radialDir = normalize(position.xz + vec2(1e-4));
          vec2 tangDir = vec2(-radialDir.y, radialDir.x);
          float leeward = dot(radialDir, windLocalDir);

          // 1. Wind & running aerodynamic trailing sweep (prevents front hem clipping legs!)
          float gustBoost = 0.48 + min(uGustIntensity, 1.0) * 0.42 + min(moveSpeedXZ * 0.075, 0.38);
          float sweep = gustBoost * speedNorm * uClothAmp * flex;
          // Front windward side yields softly without collapsing into knees; leeward side billows freely!
          float leeFactor = mix(0.42, 1.15, smoothstep(-0.65, 0.55, leeward));
          vec3 disp = vec3(0.0);
          disp.xz += windLocalDir * sweep * leeFactor * (0.86 + waveSum * 0.18);
          disp.xz += radialDir * (max(0.0, leeward) * 0.36 * gustBoost + waveSum * 0.13) * uClothAmp * flex * speedNorm;
          disp.xz += crossLocalDir * (sin(distFromPin * 4.2 - wTime * 0.88) * 0.09 + wave2 * 0.11) * uClothAmp * flex * speedNorm;
          disp.y += (0.10 * max(0.0, leeward) * gustBoost + (waveSum * 0.5 + 0.5) * 0.055) * uClothAmp * hemFlex * speedNorm;

          // 2. Smooth, SEAM-FREE Alternating Leg/Knee Stride Simulation (Walking & Running!)
          //    Front knee lobes push the forward hem out & up smoothly; back hem trails gracefully!
          if (strideAmp > 0.005) {
            float frontMask = smoothstep(-0.18, 0.58, radialDir.y);
            float backMask = smoothstep(0.18, -0.58, radialDir.y);
            float leftLobe = exp(-pow((radialDir.x + 0.44) * 1.85, 2.0)) * frontMask;
            float rightLobe = exp(-pow((radialDir.x - 0.44) * 1.85, 2.0)) * frontMask;

            float sSin = sin(uStridePhase);
            float leftKick = smoothstep(0.0, 0.95, max(0.0, sSin)) * strideAmp;
            float rightKick = smoothstep(0.0, 0.95, max(0.0, -sSin)) * strideAmp;
            float kneePush = (leftLobe * leftKick + rightLobe * rightKick);

            // Smooth forward + outward drive from alternating knees/shins
            disp.z += kneePush * (0.155 * flex + 0.055 * hemFlex);
            disp.xz += radialDir * (kneePush * 0.065 * flex);
            disp.y += kneePush * 0.042 * hemFlex;

            // Graceful contrapposto hip-to-hem pendulum sway, hip twist & trailing hem sweep
            float hipScale = clamp(strideAmp / 0.55, 0.0, 1.35);
            float hipPendulum = cos(uStridePhase - distFromPin * 2.0) * hipScale;
            float hipTwist = sin(uStridePhase - distFromPin * 1.7) * hipScale;
            disp.x += hipPendulum * 0.072 * flex;
            disp.xz += tangDir * (hipTwist * 0.038 * flex);
            float trailRipple = sin(uStridePhase * 2.0 - distFromPin * 3.6) * strideAmp;
            disp.z -= backMask * (0.062 * strideAmp + 0.020 * trailRipple) * flex;
            disp.y += backMask * max(0.0, trailRipple) * 0.018 * hemFlex;
          }

          // 3. Physically-Inspired Jumping, Apex, Falling & Parasol Gliding!
          //    - Rising (vy > 0): upward inertia & downward air drag pull skirt sleekly inward & down
          //    - Falling/Gliding (vy < 0): upward air billows skirt wide outward & up like a parachute!
          //    - Landing (landBloom): dynamic hem flare impulse settling back down!
          if (airborne > 0.005 || abs(clothVel.y) > 0.05 || abs(landBloom) > 0.005) {
            float upDrag = clamp(clothVel.y / 7.2, 0.0, 1.0) * airborne;
            float fallBillow = clamp(-clothVel.y / 3.8, 0.0, 1.25) * airborne;
            float apexFloat = airborne * (1.0 - upDrag) * (1.0 - clamp(fallBillow, 0.0, 1.0));

            // Rising: tuck inward slightly & stream downward
            disp.xz -= radialDir * (0.11 * upDrag * flex);
            disp.y -= 0.14 * upDrag * flex;

            // Falling / Parasol Gliding: dramatic billowing bell skirt + lively rim flutter!
            float fallFlutter = sin(atan(radialDir.y, radialDir.x) * 5.0 - uTime * 9.5 + distFromPin * 6.0) * 0.045 * fallBillow;
            disp.xz += radialDir * ((0.25 * fallBillow + 0.05 * apexFloat) * flex + fallFlutter * hemFlex);
            disp.y += (0.21 * fallBillow + 0.03 * apexFloat) * hemFlex + abs(fallFlutter) * 0.6 * hemFlex;

            // Landing impact flare & damped rebound
            disp.xz += radialDir * (landBloom * 0.21 * hemFlex);
            disp.y += max(0.0, landBloom) * 0.055 * hemFlex;
          }

          // 4. Centrifugal Turn Swirl when curving or spinning!
          if (abs(turnSpin) > 0.005) {
            disp.xz += tangDir * (turnSpin * 0.17 * flex);
            disp.xz += radialDir * (abs(turnSpin) * 0.095 * hemFlex);
            disp.y += abs(turnSpin) * 0.04 * hemFlex;
          }

          // Subtle upward lift during fast running so skirt hem clears ground & boots cleanly
          disp.y += clamp(moveSpeedXZ / 6.0, 0.0, 1.0) * walkBlend * 0.045 * hemFlex;

          transformed += disp;
          clothNormalTilt = vec3(disp.x * 0.65, disp.y * 0.25, disp.z * 0.65) * (0.45 + hemFlex * 0.40);
        }
      `;
    } else if (treeSway) {
      vertexBegin = /* glsl */ `
        #include <begin_vertex>
        {
          #ifdef USE_INSTANCING
            vec3 treeBase = instanceMatrix[3].xyz;
          #else
            vec3 treeBase = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #endif
          float hNorm = clamp(position.y / 6.2, 0.0, 1.6);
          float flex = hNorm * hNorm;
          float radialOut = length(position.xz);
          float along = dot(treeBase.xz, uWindDir);
          float speedNorm = clamp(uWindSpeed / 10.0, 0.08, 2.0);
          float swayWave = sin(along * 0.28 - uTime * 1.35 - uWindPhase * 0.14) * 0.65
                         + sin(along * 0.68 - uTime * 2.6 + treeBase.x * 0.4) * 0.35;
          float bend = (0.26 + swayWave * 0.44 + uGustIntensity * 0.54) * speedNorm * uSwayAmp * flex;

          // Organic bough-tip & leaf-cluster rustle (stronger on outer foliage cards & willow fronds, zero on rigid trunk!)
          float clusterPhase = position.x * 3.8 + position.z * 3.4 + position.y * 1.9 + treeBase.x * 0.7;
          float boughRustle = sin(clusterPhase - uTime * 3.8 - uWindPhase * 0.22) * 0.65
                            + cos(clusterPhase * 1.9 + position.y * 4.2 - uTime * 6.4) * 0.35;
          float flutterMask = uLeafFlutter * (0.28 + radialOut * 0.48) * smoothstep(0.15, 0.85, hNorm);
          float flutterAmt = boughRustle * (0.068 + uGustIntensity * 0.075) * speedNorm * flutterMask;

          vec2 crossW = vec2(-uWindDir.y, uWindDir.x);
          vec2 disp = uWindDir * (bend + flutterAmt * 0.72) + crossW * (flutterAmt * 0.88);
          #ifdef USE_INSTANCING
            vec3 axX = instanceMatrix[0].xyz;
            vec3 axZ = instanceMatrix[2].xyz;
            transformed.x += dot(disp, axX.xz) / max(dot(axX, axX), 0.001);
            transformed.z += dot(disp, axZ.xz) / max(dot(axZ, axZ), 0.001);
          #else
            vec3 localW = vec3(disp.x, 0.0, disp.y) * mat3(modelMatrix);
            transformed.xz += localW.xz;
          #endif
          transformed.y += sin(clusterPhase * 1.3 - uTime * 5.2) * 0.032 * speedNorm * flutterMask;
        }
      `;
    } else if (wingFlap) {
      vertexBegin = /* glsl */ `
        #include <begin_vertex>
        {
          float spanX = abs(position.x);
          if (spanX > 0.008) {
            float side = sign(position.x);
            float ang = sin(uTime * uFlapSpeed + aFlapPhase) * uFlapAmp * smoothstep(0.008, 0.04, spanX);
            float cA = cos(ang);
            float sA = sin(ang);
            float rx = transformed.x;
            float ry = transformed.y;
            transformed.x = rx * cA - ry * sA * side;
            transformed.y = ry * cA + abs(rx) * sA;
          }
        }
      `;
    }

    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `vec3 clothNormalTilt = vec3(0.0);\n` + vertexBegin);
    shader.vertexShader = shader.vertexShader.replace(
      "#include <worldpos_vertex>",
      /* glsl */ `
        #include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vImpWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
          vImpWorldNormal = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normalize(objectNormal + clothNormalTilt));
        #else
          vImpWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vImpWorldNormal = normalize(mat3(modelMatrix) * normalize(objectNormal + clothNormalTilt));
        #endif
      `
    );

    shader.fragmentShader =
      /* glsl */ `
      uniform float uTime;
      uniform float uBrushIntensity;
      uniform float uSunWarmth;
      uniform vec3 uSunDirection;
      uniform vec3 uMoonDirection;
      uniform float uMoonIntensity;
      uniform float uDaylight;
      uniform float uGoldenFactor;
      uniform float uNightFactor;
      uniform vec2 uWindTravel;
      uniform float uCloudCover;
      uniform float uWetness;
      uniform float uTranslucency;
      uniform vec3 uTransColor;
      uniform float uShadowChroma;
      uniform float uRimLight;
      uniform float uCloudDapple;
      uniform float uMeadowTerrain;
      uniform float uAerialPerspective;
      uniform vec3 uPlayerPos;
      uniform vec4 uLodFade;
      uniform vec2 uWindDir;
      uniform float uWindPhase;
      varying vec3 vImpWorldPos;
      varying vec3 vImpWorldNormal;

      float impHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float impNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(impHash(i), impHash(i + vec2(1.0, 0.0)), u.x),
          mix(impHash(i + vec2(0.0, 1.0)), impHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
    ` + GROUND_MIST_GLSL + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <clipping_planes_fragment>",
      /* glsl */ `
        #include <clipping_planes_fragment>
        if (uLodFade.y > 0.0 || uLodFade.w > 0.0) {
          float dLod = length(vImpWorldPos.xz - uPlayerPos.xz);
          float fadeIn = uLodFade.y > 0.0 ? smoothstep(uLodFade.x, uLodFade.y, dLod) : 1.0;
          float fadeOut = uLodFade.w > 0.0 ? 1.0 - smoothstep(uLodFade.z, uLodFade.w, dLod) : 1.0;
          float vis = fadeIn * fadeOut;
          if (vis < 0.002) discard;
          if (vis < 0.998) {
            float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            bool inFadeInZone = (uLodFade.y > 0.0) && (uLodFade.w <= 0.0 || dLod < 0.5 * (uLodFade.y + uLodFade.z));
            if (inFadeInZone) {
              if (vis < 1.0 - ign) discard;
            } else {
              if (vis <= ign) discard;
            }
          }
        }
      `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <tonemapping_fragment>",
      /* glsl */ `
        {
          vec2 brushCoord = vec2(vImpWorldPos.x * 6.5 + vImpWorldPos.z * 3.8, vImpWorldPos.y * 9.5 - vImpWorldPos.x * 2.6);
          float dabA = impNoise(brushCoord);
          float dabB = impNoise(brushCoord * 2.4 + vec2(dabA * 1.5, -dabA * 0.9));
          float strokeMod = (dabA * 0.6 + dabB * 0.4) - 0.5;

          // Moving Impressionist cloud shadows sweeping across the countryside with the wind
          vec2 cloudUv = vImpWorldPos.xz * 0.024 - uWindTravel * 0.0085;
          float cPatch = impNoise(cloudUv) * 0.65 + impNoise(cloudUv * 2.3 + vec2(4.1, -2.7)) * 0.35;
          float cloudMask = smoothstep(0.45 - uCloudCover * 0.25, 0.80 - uCloudCover * 0.15, cPatch);
          float cloudDim = mix(1.0, 0.78, cloudMask * (0.12 + uCloudCover * 0.56) * uCloudDapple);
          gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.84, 0.91, 1.04) * cloudDim, 1.0 - cloudDim);

          float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));

          // Monet chromatic shadow shift: cerulean-violet by day, rich royal violet at Golden Hour, deep indigo at Night
          vec3 shadowTint = mix(vec3(0.30, 0.46, 0.67), vec3(0.38, 0.22, 0.58), uGoldenFactor * 0.85);
          shadowTint = mix(shadowTint, vec3(0.07, 0.14, 0.32), uNightFactor);
          vec3 warmHighlight = mix(vec3(1.02, 0.99, 0.93), vec3(1.16, 0.96, 0.70), clamp(uSunWarmth + uGoldenFactor * 0.45, 0.0, 1.0));
          float shadowMask = 1.0 - smoothstep(0.08, 0.56, lum);
          float highMask = smoothstep(0.46, 0.88, lum);

          gl_FragColor.rgb = mix(
            gl_FragColor.rgb,
            gl_FragColor.rgb * mix(vec3(0.62, 0.82, 1.08), vec3(0.68, 0.58, 1.08), uGoldenFactor) + shadowTint * (0.07 * (1.0 - uNightFactor * 0.55)),
            shadowMask * uShadowChroma
          );
          gl_FragColor.rgb *= mix(vec3(1.0), warmHighlight, highMask * (0.44 + uGoldenFactor * 0.35) * uDaylight * (1.0 - uCloudCover * 0.65));

          // Wetness from rain: deeper oil pigments + cool grazing sky sheen
          vec3 viewDirW = normalize(cameraPosition - vImpWorldPos);
          vec3 N = normalize(vImpWorldNormal);
          float fresnel = pow(1.0 - abs(dot(viewDirW, N)), 2.5);
          if (uWetness > 0.01) {
            float wetLuma = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
            gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(vec3(wetLuma), gl_FragColor.rgb, 1.18) * 0.86, uWetness * 0.52);
            float skySheen = fresnel * smoothstep(0.2, 0.9, N.y) * uWetness;
            gl_FragColor.rgb += mix(vec3(0.56, 0.68, 0.80), vec3(0.32, 0.46, 0.68), uNightFactor) * skySheen * 0.24;
          }

          // Sunlit Impressionist Fresnel rim light (blazes molten apricot-gold at Golden Hour!)
          vec3 sunDirW = normalize(uSunDirection);
          float sunSide = clamp(dot(N, sunDirW) * 0.5 + 0.55, 0.0, 1.0);
          float sunVis = (1.0 - uCloudCover * 0.68) * max(uDaylight, uGoldenFactor * 0.88);
          vec3 sunRimCol = mix(vec3(0.98, 0.92, 0.76), vec3(1.0, 0.58, 0.24), uGoldenFactor);
          gl_FragColor.rgb += sunRimCol * fresnel * sunSide * uRimLight * (0.72 + uSunWarmth * 0.45 + uGoldenFactor * 1.65) * sunVis;

          // Ethereal Clear-Night Silver-Cerulean Moonlight Rim Glow!
          if (uMoonIntensity > 0.01) {
            vec3 moonDirW = normalize(uMoonDirection);
            float moonSide = clamp(dot(N, moonDirW) * 0.5 + 0.52, 0.0, 1.0);
            gl_FragColor.rgb += vec3(0.62, 0.82, 1.0) * fresnel * moonSide * (uRimLight + 0.14) * uMoonIntensity * 0.85;
          }

          // Backlit translucent scatter (luminous emerald parasol & sunlit/dusk/moonlit tree foliage & water plants!)
          if (uTranslucency > 0.01) {
            // Thin-surface subsurface scattering (leaves, petals, parasol silk):
            //  - distorted-normal transmission lobe (light bleeding through the blade/crown toward the eye)
            //  - tight sun/moon-halo lobe that makes backlit silhouettes glow
            //  - thin card edges (low alpha) & outer crown (bright vertex AO) transmit most,
            //    deep interior cavities transmit little
            //  - transmitted light picks up the leaf's own pigment
            vec3 Nf = gl_FrontFacing ? N : -N;
            float thinEdge = 1.0 - smoothstep(0.35, 0.95, diffuseColor.a);
            float transOccl = 1.0;
            #ifdef USE_COLOR
              transOccl = smoothstep(0.30, 1.05, dot(vColor.rgb, vec3(0.333)));
            #endif
            vec3 pigment = diffuseColor.rgb / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), 0.08);
            float occlMod = (0.45 + 0.55 * transOccl) * (0.85 + dabB * 0.30);

            float solarStrength = max(uDaylight, uGoldenFactor * 0.92);
            if (solarStrength > 0.005) {
              vec3 transH = normalize(sunDirW + Nf * 0.38);
              float transLobe = pow(clamp(dot(viewDirW, -transH), 0.0, 1.0), 3.2);
              float sunHalo = pow(clamp(dot(viewDirW, -sunDirW), 0.0, 1.0), 14.0);
              float backScatter = pow(clamp(dot(viewDirW, -sunDirW) * 0.5 + 0.5, 0.0, 1.0), 2.0);
              vec3 transDay = mix(uTransColor, uTransColor * vec3(1.28, 0.86, 0.48), uGoldenFactor * 0.72);
              vec3 transGlow = mix(transDay, transDay * pigment * 1.15, 0.55);
              float transAmt = 0.22 + backScatter * 0.42 + (transLobe * 1.35 + sunHalo * 1.6) * (0.55 + 0.75 * thinEdge);
              gl_FragColor.rgb += transGlow * uTranslucency * transAmt * occlMod * (0.3 + 0.7 * sunVis) * solarStrength * (1.0 + uGoldenFactor * 0.55);
            }

            if (uMoonIntensity > 0.01) {
              vec3 moonDirW = normalize(uMoonDirection);
              vec3 moonTransH = normalize(moonDirW + Nf * 0.38);
              float moonTransLobe = pow(clamp(dot(viewDirW, -moonTransH), 0.0, 1.0), 3.0);
              float moonHalo = pow(clamp(dot(viewDirW, -moonDirW), 0.0, 1.0), 12.0);
              float moonBack = pow(clamp(dot(viewDirW, -moonDirW) * 0.5 + 0.5, 0.0, 1.0), 2.0);
              vec3 moonTransCol = mix(vec3(0.32, 0.64, 0.82), vec3(0.38, 0.72, 0.88) * pigment * 1.20, 0.60);
              float moonTransAmt = 0.14 + moonBack * 0.36 + (moonTransLobe * 1.35 + moonHalo * 1.55) * (0.55 + 0.75 * thinEdge);
              gl_FragColor.rgb += moonTransCol * uTranslucency * moonTransAmt * occlMod * uMoonIntensity * 0.95;
            }
          }

          // Broken-color oil paint impasto contrast
          float impastoScale = 0.42 + 0.58 * uDaylight + 0.35 * uMoonIntensity;
          gl_FragColor.rgb += vec3(strokeMod * 0.085, strokeMod * 0.080, strokeMod * 0.068) * uBrushIntensity * impastoScale;

          // Seamless Close-Grass to Distant-Mountain Painterly Meadow Continuity!
          // Matches foreground 3D grass blades' sunlit golden-viridian contrast, rolling wind waves,
          // wildflower Impressionist flecks, wooded mountain dabs & Monet aerial perspective out to 540m!
          if (uMeadowTerrain > 0.5) {
            float camDist = length(vImpWorldPos - cameraPosition);
            vec2 wp = vImpWorldPos.xz;
            // Only apply lush grass/wildflower impasto on dry green/meadow ground above water level
            float dryMask = smoothstep(-2.05, -1.35, vImpWorldPos.y);
            float grassGreenness = smoothstep(0.02, 0.20, gl_FragColor.g - gl_FragColor.b * 0.85);
            float meadowMask = dryMask * grassGreenness;

            // 1. Rolling wind-wave sheen synchronized with foreground 3D grass carpet!
            float alongW = dot(wp, uWindDir);
            float acrossW = wp.x * (-uWindDir.y) + wp.y * uWindDir.x;
            float wPhase = uTime * 1.2 + uWindPhase * 0.31;
            // Noise-warped phase: straight, evenly spaced wave fronts read as ruled stripes on far hills
            float waveWarp = impNoise(wp * 0.038 + vec2(5.3, 1.9)) * 8.0;
            float mWave = sin(alongW * 0.55 - wPhase + sin(acrossW * 0.38) * 1.15 + waveWarp) * 0.65
                        + sin(alongW * 1.25 - wPhase * 1.32 + acrossW * 0.72 - waveWarp * 1.7) * 0.35;
            float waveCrest = clamp(mWave * 0.5 + 0.5, 0.0, 1.0);

            // 2. Multi-scale wind-swept Impressionist grass-blade tuft texture (strengthens as 3D grass fades out!)
            float farGrassBlend = smoothstep(22.0, 66.0, camDist) * meadowMask;
            vec2 bladeUv = vec2(alongW * 0.85, acrossW * 2.15);
            float tuftFine = impNoise(bladeUv * 1.15 + vec2(mWave * 0.25, 0.0));
            float tuftMid = impNoise(wp * 0.34 + vec2(tuftFine * 0.9, -tuftFine * 0.7));
            float tuftMacro = impNoise(wp * 0.095 + vec2(2.7, -4.1));
            float bladeGrain = tuftFine * 0.52 + tuftMid * 0.34 + tuftMacro * 0.14;

            // Match foreground grass shadow-crevice viridian depth & sunlit chartreuse-gold blade tips!
            vec3 creviceCol = gl_FragColor.rgb * mix(vec3(0.54, 0.72, 0.76), vec3(0.52, 0.62, 0.80), uNightFactor);
            vec3 sunTipCol = gl_FragColor.rgb * mix(vec3(1.18, 1.16, 0.80), vec3(0.88, 1.02, 1.24), uNightFactor) + vec3(0.08, 0.09, 0.015) * uDaylight * (1.0 - uCloudCover * 0.6);
            vec3 paintedGrass = mix(creviceCol, sunTipCol, smoothstep(0.24, 0.80, bladeGrain + (waveCrest - 0.5) * 0.26));
            // Rolling sunlit & moonlit wind-wave crests sweeping smoothly up distant hillsides!
            paintedGrass += mix(vec3(0.11, 0.12, 0.025), vec3(0.20, 0.11, 0.04), uGoldenFactor) * waveCrest * (0.45 + tuftMid * 0.55) * sunVis * 0.65;
            if (uMoonIntensity > 0.01) {
              paintedGrass += vec3(0.065, 0.125, 0.215) * waveCrest * uMoonIntensity * 0.62;
            }
            gl_FragColor.rgb = mix(gl_FragColor.rgb, paintedGrass, farGrassBlend * 0.82);

            // Unify nocturnal hue & brightness across near ground and distant hillsides so 3D grass blends seamlessly
            if (uNightFactor > 0.005) {
              float moonSlope = clamp(dot(N, normalize(uMoonDirection)) * 0.5 + 0.5, 0.0, 1.0);
              float gShade = clamp(0.74 + (bladeGrain - 0.5) * 0.40 + (moonSlope - 0.5) * 0.42, 0.50, 1.24);
              vec3 nocturneGround = vec3(0.026, 0.060, 0.090) * gShade * (0.55 + 0.58 * uMoonIntensity);
              nocturneGround += vec3(0.028, 0.056, 0.095) * (0.14 + waveCrest * 0.58) * uMoonIntensity;
              float laneKeep = smoothstep(0.01, 0.07, gl_FragColor.r - gl_FragColor.g * 0.96) * 0.35;
              gl_FragColor.rgb = mix(gl_FragColor.rgb, nocturneGround, uNightFactor * (0.94 - laneKeep) * dryMask);
            }

            // 3. Painterly wildflower meadow flecks (buttercups, cream daisies, subtle poppy/cornflower dabs)
            float flowerFade = smoothstep(18.0, 48.0, camDist) * (1.0 - smoothstep(155.0, 310.0, camDist)) * meadowMask * smoothstep(0.35, 0.85, N.y);
            if (flowerFade > 0.01) {
              vec2 flCell = floor(wp * 1.15);
              vec2 flF = fract(wp * 1.15) - 0.5;
              float flRnd = impHash(flCell + 19.3);
              float patchMask = smoothstep(0.38, 0.72, tuftMacro);
              if (flRnd > 0.74) {
                vec2 flOff = vec2(impHash(flCell + 4.1) - 0.5, impHash(flCell + 9.7) - 0.5) * 0.62;
                float flDab = smoothstep(0.24, 0.04, length(flF - flOff)) * patchMask;
                float fKind = impHash(flCell + 31.7);
                vec3 flCol = fKind < 0.52 ? vec3(0.95, 0.84, 0.26)   // golden buttercup
                           : fKind < 0.80 ? vec3(0.97, 0.94, 0.84)   // cream daisy
                           : fKind < 0.91 ? vec3(0.88, 0.30, 0.20)   // poppy red
                           : vec3(0.50, 0.62, 0.92);                 // cornflower blue
                flCol = mix(flCol, flCol * vec3(0.52, 0.68, 0.92), uNightFactor);
                flCol *= (0.22 + 0.86 * uDaylight + 0.24 * uMoonIntensity);
                gl_FragColor.rgb = mix(gl_FragColor.rgb, flCol, flDab * flowerFade * 0.68);
              }
            }

            // 4. Wooded mountain ridge canopy impasto (gives distant high Normandy hills rich forested texture!)
            float highRidge = smoothstep(5.5, 22.0, vImpWorldPos.y) * smoothstep(95.0, 175.0, camDist);
            if (highRidge > 0.01) {
              float canopyPatch = impNoise(wp * 0.14 + vec2(tuftMid * 1.2, -tuftFine * 0.8));
              vec3 ridgeDark = gl_FragColor.rgb * mix(vec3(0.56, 0.74, 0.72), vec3(0.58, 0.68, 0.84), uNightFactor);
              vec3 ridgeLit = gl_FragColor.rgb * mix(vec3(1.06, 1.10, 0.84), vec3(0.96, 1.06, 1.22), uNightFactor);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, mix(ridgeDark, ridgeLit, smoothstep(0.30, 0.78, canopyPatch)), highRidge * 0.62);
            }
          }

          // 5. Delicate Monet Aerial Perspective on vast distant hills, forests & villages (260m -> 1280m)
          if (uAerialPerspective > 0.5) {
            float camDistA = length(vImpWorldPos - cameraPosition);
            float aerialMax = uMeadowTerrain > 0.5 ? 0.76 : 0.64;
            float aerialT = smoothstep(260.0, 1280.0, camDistA) * aerialMax;
            if (aerialT > 0.005) {
              vec3 aerialDay = mix(vec3(0.52, 0.69, 0.84), vec3(0.76, 0.72, 0.78), uSunWarmth * 0.45);
              vec3 aerialGold = vec3(0.68, 0.44, 0.58);
              vec3 aerialNight = mix(vec3(0.025, 0.052, 0.105), vec3(0.048, 0.088, 0.165), uMoonIntensity);
              vec3 aerialCol = mix(aerialDay, aerialGold, uGoldenFactor * 0.88);
              aerialCol = mix(aerialCol, aerialNight, uNightFactor);
              aerialCol = mix(aerialCol, vec3(0.42, 0.49, 0.56), smoothstep(0.35, 0.92, uCloudCover) * 0.65 * (1.0 - uNightFactor));
              gl_FragColor.rgb = mix(gl_FragColor.rgb, aerialCol, aerialT);
            }
          }
        }
        #include <tonemapping_fragment>
      `
    );

    if (meadowTerrain) {
      // The meadow brush texture tiles every 2.25m, which shows as a grid of identical squares from
      // any distance. Sample it twice with offsets picked per region by low-frequency noise and
      // cross-fade between them, so no two neighbouring patches of ground show the same strokes.
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        /* glsl */ `
        #ifdef USE_MAP
          {
            float tileIdx = impNoise(vImpWorldPos.xz * 0.06 + vec2(11.7, 4.3)) * 8.0;
            float tileA = floor(tileIdx);
            float tileF = tileIdx - tileA;
            vec4 layA = texture2D(map, vMapUv + sin(vec2(3.0, 7.0) * tileA));
            vec4 layB = texture2D(map, vMapUv + sin(vec2(3.0, 7.0) * (tileA + 1.0)));
            vec3 layDiff = layA.rgb - layB.rgb;
            diffuseColor *= mix(layA, layB, smoothstep(0.2, 0.8, tileF - 0.1 * (layDiff.r + layDiff.g + layDiff.b)));
          }
        #endif
        `
      );
    }

    shader.fragmentShader = replaceFogChunk(shader.fragmentShader, "vImpWorldPos");
  };
  return material;
}

function createPainterlyFoliageMaterial(shared, atlasTexture, isFlower = false, options = {}) {
  const fadeInStart = options.fadeInStart ?? 0;
  const fadeInEnd = options.fadeInEnd ?? 0;
  const fadeStart = options.fadeStart ?? 0;
  const fadeEnd = options.fadeEnd ?? 0;
  const mat = new THREE.MeshLambertMaterial({
    map: atlasTexture,
    alphaTest: isFlower ? 0.19 : 0.28,
    side: THREE.DoubleSide,
  });
  // Near/Mid/Far/Reed/Iris differ only in uniforms & textures; share the compiled GLSL program.
  mat.customProgramCacheKey = () => (isFlower ? "monet_flower_atlas_v6" : "monet_grass_atlas_v6");
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uWindPhase = shared.uWindPhase;
    shader.uniforms.uWindDir = shared.uWindDir;
    shader.uniforms.uWindSpeed = shared.uWindSpeed;
    shader.uniforms.uWindTravel = shared.uWindTravel;
    shader.uniforms.uGustIntensity = shared.uGustIntensity;
    shader.uniforms.uSunWarmth = shared.uSunWarmth;
    shader.uniforms.uSunDirection = shared.uSunDirection;
    shader.uniforms.uMoonDirection = shared.uMoonDirection;
    shader.uniforms.uMoonIntensity = shared.uMoonIntensity;
    shader.uniforms.uDaylight = shared.uDaylight;
    shader.uniforms.uGoldenFactor = shared.uGoldenFactor;
    shader.uniforms.uNightFactor = shared.uNightFactor;
    shader.uniforms.uCloudCover = shared.uCloudCover;
    shader.uniforms.uWetness = shared.uWetness;
    shader.uniforms.uPulsePos = shared.uPulsePos;
    shader.uniforms.uPlayerPos = shared.uPlayerPos;
    shader.uniforms.uLodFade = { value: new THREE.Vector4(fadeInStart, fadeInEnd, fadeStart, fadeEnd) };

    shader.vertexShader =
      /* glsl */ `
      uniform float uTime;
      uniform float uWindPhase;
      uniform vec2 uWindDir;
      uniform float uWindSpeed;
      uniform float uGustIntensity;
      uniform vec4 uPulsePos;
      uniform vec3 uPlayerPos;
      varying float vBladeTip;
      varying vec3 vGrassWorld;
      varying float vWaveCrest;
      varying float vPatchLight;

      float grassVHash(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }
      float grassVNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(grassVHash(i), grassVHash(i + vec2(1.0, 0.0)), u.x),
          mix(grassVHash(i + vec2(0.0, 1.0)), grassVHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
    ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      /* glsl */ `
        #include <begin_vertex>
        vBladeTip = clamp(uv.y, 0.0, 1.0);

        vec3 instOrigin = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float bendMask = vBladeTip * vBladeTip;

        float along = dot(instOrigin.xz, uWindDir);
        float across = instOrigin.x * (-uWindDir.y) + instOrigin.z * uWindDir.x;

        // Aperiodic per-clump terms (evaluated once per vertex from the clump origin):
        //  - waveWarp bends the wind-wave fronts so they roll through as uneven gust lines instead
        //    of evenly spaced parallel stripes
        //  - vPatchLight is the sunlit/shaded tuft mottling (noise patches + per-clump jitter)
        float waveWarp = grassVNoise(instOrigin.xz * 0.05 + vec2(3.1, 7.7)) * 8.0;
        vPatchLight = clamp(
          grassVNoise(instOrigin.xz * 0.62 + vec2(19.4, -6.2)) * 0.78 + grassVHash(instOrigin.xz * 7.31) * 0.34 - 0.06,
          0.0, 1.0);

        float phase = uTime * 1.2 + uWindPhase * 0.31;
        float wave1 = sin(along * 1.6 - phase + sin(across * 1.30) * 1.15 + waveWarp);
        float wave2 = sin(along * 3.2 - phase * 1.38 + across * 1.28 - waveWarp * 1.6);
        float microFlutter = sin(instOrigin.x * 4.8 + instOrigin.z * 4.1 - phase * 2.3);

        vWaveCrest = clamp(wave1 * 0.5 + 0.5, 0.0, 1.0);

        vec2 toPulse = instOrigin.xz - uPulsePos.xy;
        float distSq = dot(toPulse, toPulse);
        float rSq = max(uPulsePos.z * uPulsePos.z, 1.0);
        float pulseBoost = exp(-distSq / (rSq * 0.65)) * uPulsePos.w * 0.075;

        float speedScale = clamp(uWindSpeed / 10.0, 0.06, 1.95);
        float load = (0.31 + wave1 * 0.22 + wave2 * 0.12 + microFlutter * 0.11 + uGustIntensity * 0.24) * speedScale + pulseBoost;
        float angle = clamp(load * 1.8, -0.45, 1.46) * vBladeTip;
        float arc = abs(angle) < 0.001 ? 1.0 : sin(angle) / angle;
        float bend = position.y * arc * tan(angle * 0.5) * length(instanceMatrix[1].xyz);
        float sway = (wave2 * 0.025 + microFlutter * 0.013) * speedScale * bendMask;
        vec2 displacement = uWindDir * bend + vec2(-uWindDir.y, uWindDir.x) * sway;

        vec2 fromPlayer = instOrigin.xz - uPlayerPos.xz;
        float pDist = length(fromPlayer);
        float vertDiff = abs(instOrigin.y - uPlayerPos.y);
        if (pDist < 1.25 && vertDiff < 1.4) {
          float push = (1.0 - smoothstep(0.18, 1.25, pDist)) * (1.0 - smoothstep(0.35, 1.4, vertDiff));
          vec2 pushDir = pDist > 0.01 ? fromPlayer / pDist : vec2(1.0, 0.0);
          displacement += pushDir * push * 0.36 * vBladeTip;
          transformed.y *= (1.0 - push * 0.32 * vBladeTip);
        }

        vec3 axisX = instanceMatrix[0].xyz;
        vec3 axisZ = instanceMatrix[2].xyz;
        transformed.x += dot(displacement, axisX.xz) / max(dot(axisX, axisX), 0.001);
        transformed.z += dot(displacement, axisZ.xz) / max(dot(axisZ, axisZ), 0.001);
        transformed.y *= arc;
      `
    );

    shader.vertexShader = shader.vertexShader.replace(
      "#include <worldpos_vertex>",
      /* glsl */ `
        #include <worldpos_vertex>
        vGrassWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      `
    );

    shader.fragmentShader =
      /* glsl */ `
      uniform float uTime;
      uniform float uSunWarmth;
      uniform vec3 uSunDirection;
      uniform vec3 uMoonDirection;
      uniform float uMoonIntensity;
      uniform float uDaylight;
      uniform float uGoldenFactor;
      uniform float uNightFactor;
      uniform vec2 uWindTravel;
      uniform float uCloudCover;
      uniform float uWetness;
      uniform vec3 uPlayerPos;
      uniform vec4 uLodFade;
      varying float vBladeTip;
      varying vec3 vGrassWorld;
      varying float vWaveCrest;
      varying float vPatchLight;

      float grassHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float grassNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(grassHash(i), grassHash(i + vec2(1.0, 0.0)), u.x),
          mix(grassHash(i + vec2(0.0, 1.0)), grassHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
    ` + GROUND_MIST_GLSL + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <clipping_planes_fragment>",
      /* glsl */ `
        #include <clipping_planes_fragment>
        if (uLodFade.y > 0.0 || uLodFade.w > 0.0) {
          float dLod = length(vGrassWorld.xz - uPlayerPos.xz);
          float fadeIn = uLodFade.y > 0.0 ? smoothstep(uLodFade.x, uLodFade.y, dLod) : 1.0;
          float fadeOut = uLodFade.w > 0.0 ? 1.0 - smoothstep(uLodFade.z, uLodFade.w, dLod) : 1.0;
          float vis = fadeIn * fadeOut;
          if (vis < 0.002) discard;
          if (vis < 0.998) {
            float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
            bool inFadeInZone = (uLodFade.y > 0.0) && (uLodFade.w <= 0.0 || dLod < 0.5 * (uLodFade.y + uLodFade.z));
            if (inFadeInZone) {
              if (vis < 1.0 - ign) discard;
            } else {
              if (vis <= ign) discard;
            }
          }
        }
      `
    );

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <shadowmap_pars_fragment>",
      `#include <shadowmap_pars_fragment>
       #include <shadowmask_pars_fragment>`
    );

    if (isFlower) {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        `float petal = smoothstep(0.24, 0.68, diffuseColor.r);
         diffuseColor.rgb *= mix(vec3(1.0), vColor.rgb * 1.25, petal);`
      );
    }

    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      /* glsl */ `
        {
          vec2 p = vGrassWorld.xz;
          float patchLight = vPatchLight;
          float cloudVal = grassNoise(p * 0.024 - uWindTravel * 0.0085);
          float cloudDim = mix(1.0, 0.72, smoothstep(0.44 - uCloudCover * 0.22, 0.80, cloudVal) * (0.10 + uCloudCover * 0.58));
          float sunVis = (1.0 - uCloudCover * 0.68) * cloudDim * max(uDaylight, uGoldenFactor * 0.92);

          float shadow = 1.0 - getShadowMask();
          float light = (0.58 + vWaveCrest * 0.36 + patchLight * 0.58) * smoothstep(0.0, 0.78, vBladeTip);
          vec3 viewRay = normalize(vGrassWorld - cameraPosition);
          float backlit = max(0.0, dot(viewRay, normalize(uSunDirection)));
          vec3 bladePigment = diffuseColor.rgb / max(max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), 0.08);
          float bladeThin = smoothstep(0.25, 1.0, vBladeTip) * (0.6 + 0.4 * (1.0 - smoothstep(0.3, 0.95, diffuseColor.a)));

          // Daytime & Dusk Golden Hour sunlit meadow glow + subsurface scattering
          vec3 dayGrass = diffuseColor.rgb * (0.38 + light * 0.83 * cloudDim);
          vec3 goldTint = mix(vec3(1.0), vec3(1.24, 0.88, 0.62), uGoldenFactor * 0.75);
          dayGrass *= goldTint;
          vec3 bladeTrans = mix(vec3(0.62, 0.86, 0.22), vec3(1.0, 0.58, 0.18), uGoldenFactor) * mix(vec3(1.0), bladePigment, 0.45);
          float bladeLobe = pow(backlit, 3.0) * 0.85 + pow(backlit, 18.0) * 1.5 + 0.10;
          dayGrass += bladeTrans * bladeLobe * bladeThin * (0.55 + 0.45 * light) * sunVis * (1.0 - shadow * 0.75) * (1.0 + uGoldenFactor * 0.55);
          dayGrass += mix(vec3(0.17 + uSunWarmth * 0.14, 0.15, 0.034), vec3(0.34, 0.17, 0.06), uGoldenFactor) * light * patchLight * vBladeTip * sunVis;
          dayGrass += vec3(0.018, 0.029, 0.039);
          vec3 dayShadowMul = mix(vec3(0.10, 0.29, 0.62), vec3(0.22, 0.16, 0.52), uGoldenFactor);
          dayGrass = mix(dayGrass, dayGrass * dayShadowMul + vec3(0.012, 0.03, 0.065), shadow * sunVis);

          // Moonlit Nocturnal Meadow with directional lunar subsurface scattering when backlit!
          float moonBack = max(0.0, dot(viewRay, normalize(uMoonDirection)));
          float grassLum = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114));
          vec3 moonBody = mix(
            vec3(0.020, 0.048, 0.072) * (0.65 + grassLum * 1.15),
            diffuseColor.rgb * vec3(0.18, 0.28, 0.38),
            ${isFlower ? "0.62" : "0.28"}
          );
          vec3 nightGrass = moonBody * (0.55 + 0.55 * uMoonIntensity + light * 0.32 * uMoonIntensity);
          // Restrained silvery-cerulean moonlight shimmer matching distant meadow wave crests
          nightGrass += vec3(0.028, 0.056, 0.095) * (0.12 + vWaveCrest * 0.58) * vBladeTip * uMoonIntensity * (1.0 - shadow * 0.65);
          // Lunar subsurface scattering: moonlight bleeding cleanly through thin blade tips & flower petals
          float moonBladeLobe = pow(moonBack, 3.0) * 0.90 + pow(moonBack, 14.0) * 1.65 + 0.04;
          vec3 moonBladeTrans = mix(
            vec3(0.09, 0.24, 0.32),
            bladePigment * vec3(0.28, 0.44, 0.58),
            ${isFlower ? "0.78" : "0.42"}
          );
          nightGrass += moonBladeTrans * moonBladeLobe * bladeThin * (0.48 + 0.52 * light) * uMoonIntensity * (1.0 - shadow * 0.72);

          outgoingLight = mix(dayGrass, nightGrass, uNightFactor);
          outgoingLight *= mix(vec3(1.0), vec3(0.84, 0.92, 0.96), uWetness * 0.32);
        }
        #include <opaque_fragment>
      `
    );

    shader.fragmentShader = replaceFogChunk(shader.fragmentShader, "vGrassWorld");
  };
  return mat;
}

const ImpressionistCanvasShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1440, 900) },
    uBrushIntensity: { value: 0.78 },
    uSunWarmth: { value: 0.56 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uBrushIntensity;
    uniform float uSunWarmth;
    varying vec2 vUv;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 texel = 1.0 / max(uResolution, vec2(1.0));
      vec4 center = texture2D(tDiffuse, vUv);

      if (uBrushIntensity < 0.02) {
        gl_FragColor = center;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        return;
      }

      float radius = mix(0.7, 2.25, uBrushIntensity) * clamp(uResolution.y / 900.0, 0.55, 1.6);
      vec3 m0 = vec3(0.0), m1 = vec3(0.0), m2 = vec3(0.0), m3 = vec3(0.0);
      vec3 s0 = vec3(0.0), s1 = vec3(0.0), s2 = vec3(0.0), s3 = vec3(0.0);

      vec2 stretch = vec2(1.25, 0.88) * texel * radius;
      vec2 o0 = vec2(-1.0, -1.0) * stretch;
      vec2 o1 = vec2( 1.0, -1.0) * stretch;
      vec2 o2 = vec2(-1.0,  1.0) * stretch;
      vec2 o3 = vec2( 1.0,  1.0) * stretch;

      vec3 c;
      c = texture2D(tDiffuse, vUv + o0 * 0.5).rgb; m0 += c; s0 += c * c;
      c = texture2D(tDiffuse, vUv + o0).rgb;       m0 += c; s0 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(o0.x, 0.0)).rgb; m0 += c; s0 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(0.0, o0.y)).rgb; m0 += c; s0 += c * c;
      m0 *= 0.25; s0 = abs(s0 * 0.25 - m0 * m0);

      c = texture2D(tDiffuse, vUv + o1 * 0.5).rgb; m1 += c; s1 += c * c;
      c = texture2D(tDiffuse, vUv + o1).rgb;       m1 += c; s1 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(o1.x, 0.0)).rgb; m1 += c; s1 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(0.0, o1.y)).rgb; m1 += c; s1 += c * c;
      m1 *= 0.25; s1 = abs(s1 * 0.25 - m1 * m1);

      c = texture2D(tDiffuse, vUv + o2 * 0.5).rgb; m2 += c; s2 += c * c;
      c = texture2D(tDiffuse, vUv + o2).rgb;       m2 += c; s2 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(o2.x, 0.0)).rgb; m2 += c; s2 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(0.0, o2.y)).rgb; m2 += c; s2 += c * c;
      m2 *= 0.25; s2 = abs(s2 * 0.25 - m2 * m2);

      c = texture2D(tDiffuse, vUv + o3 * 0.5).rgb; m3 += c; s3 += c * c;
      c = texture2D(tDiffuse, vUv + o3).rgb;       m3 += c; s3 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(o3.x, 0.0)).rgb; m3 += c; s3 += c * c;
      c = texture2D(tDiffuse, vUv + vec2(0.0, o3.y)).rgb; m3 += c; s3 += c * c;
      m3 *= 0.25; s3 = abs(s3 * 0.25 - m3 * m3);

      float v0 = s0.r + s0.g + s0.b;
      float v1 = s1.r + s1.g + s1.b;
      float v2 = s2.r + s2.g + s2.b;
      float v3 = s3.r + s3.g + s3.b;

      vec3 painted = m0;
      float minV = v0;
      if (v1 < minV) { minV = v1; painted = m1; }
      if (v2 < minV) { minV = v2; painted = m2; }
      if (v3 < minV) { painted = m3; }

      vec3 col = mix(center.rgb, painted, uBrushIntensity * 0.53);

      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.0 + uBrushIntensity * 0.055);

      vec2 px = vUv * uResolution;
      float weave = (sin(px.x * 1.9) * 0.5 + 0.5) * (sin(px.y * 1.9) * 0.5 + 0.5);
      float grain = (hash21(floor(px * 0.5)) - 0.5) * 0.022;
      vec2 vigUv = vUv * 2.0 - 1.0;
      float vig = 1.0 - dot(vigUv, vigUv) * 0.08;
      col *= vig;

      gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      gl_FragColor.rgb += ((weave - 0.25) * 0.026 + grain) * uBrushIntensity;
    }
  `,
};

export {
  GROUND_MIST_GLSL,
  ImpressionistCanvasShader,
  applyImpressionistShading,
  createImpressionistSkyMaterial,
  createPainterlyFoliageMaterial,
  createSharedPainterlyUniforms,
  replaceFogChunk,
};
