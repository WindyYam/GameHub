import * as THREE from 'three';

export interface SharedPainterlyUniforms {
  uSunDirection: { value: THREE.Vector3 };
  uTime: { value: number };
  uWindDir: { value: THREE.Vector2 };
  uWindSpeed: { value: number };
  uWindTravel: { value: THREE.Vector2 };
  uWindPhase: { value: number };
  uGustIntensity: { value: number };
  uSunWarmth: { value: number };
  uBrushIntensity: { value: number };
  uPulsePos: { value: THREE.Vector4 };
}

export function createSharedPainterlyUniforms(): SharedPainterlyUniforms {
  return {
    uSunDirection: { value: new THREE.Vector3(0.29, 0.303, -1).normalize() },
    uTime: { value: 0 },
    uWindDir: { value: new THREE.Vector2(Math.cos(0.24), Math.sin(0.24)) },
    uWindSpeed: { value: 7.4 },
    uWindTravel: { value: new THREE.Vector2() },
    uWindPhase: { value: 0 },
    uGustIntensity: { value: 0.35 },
    uSunWarmth: { value: 0.56 },
    uBrushIntensity: { value: 0.78 },
    uPulsePos: { value: new THREE.Vector4(0, 0, 5, 0) },
  };
}

/**
 * High-fidelity Impressionist Oil-Painted Sky Dome Shader.
 * Samples the procedural sweeping brushstroke sky oil painting and animates
 * wind-drifted cumulus curl layers with warm sunlit horizon luminescence.
 */
export function createImpressionistSkyMaterial(
  shared: SharedPainterlyUniforms,
  skyOilTexture: THREE.Texture
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: true,
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uSkyMap: { value: skyOilTexture },
      uSunDirection: shared.uSunDirection,
      uWindTravel: shared.uWindTravel,
      uSunWarmth: shared.uSunWarmth,
      uBrushIntensity: shared.uBrushIntensity,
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
      uniform vec3 uSunDirection;
      #include <fog_pars_fragment>
      uniform vec2 uWindTravel;
      uniform float uSunWarmth;
      uniform float uBrushIntensity;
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

      void main() {
        vec3 d = normalize(vWorldDir);
        float elev = asin(clamp(d.y, -1.0, 1.0));
        float azimuth = atan(d.x, -d.z) / 3.14159265 + 0.5;
        vec2 flow = uWindTravel * vec2(0.00034, 0.00019);
        vec2 uv = vec2(azimuth - flow.x, elev * 1.27 + 0.035);
        uv.y += sin(flow.y * 6.28 + d.x * 3.0) * 0.038;
        float bristle = vnoise(vec2(d.x * 245.0 + d.z * 140.0, d.y * 480.0 - d.x * 140.0));
        uv.y += (bristle - 0.5) * 0.006 * uBrushIntensity;
        // atan jumps by two texture widths due south. Keep the mip footprint local across that seam.
        vec2 dx = dFdx(uv), dy = dFdy(uv);
        dx.x -= round(dx.x);
        dy.x -= round(dy.x);
        vec3 col = textureGrad(uSkyMap, uv, dx, dy).rgb;
        vec3 highCloud = textureGrad(uSkyMap, vec2(azimuth - 0.46 * flow.x + 0.41, uv.y * 1.22),
          dx * vec2(1.0, 1.22), dy * vec2(1.0, 1.22)).rgb;
        col = mix(col, highCloud, 0.22 * smoothstep(0.42, 0.88, highCloud.r));
        col = mix(col, vec3(0.09, 0.24, 0.47), smoothstep(0.58, 0.85, elev));
        col *= mix(vec3(0.91, 0.98, 1.1), vec3(1.14, 1.02, 0.91), uSunWarmth);
        col += (bristle - 0.5) * 0.065 * uBrushIntensity;
        // A broken rim of paint around the disc, with light scattering through moving clouds.
        vec3 delta = d - uSunDirection;
        float radius = length(delta);
        float theta = atan(delta.y, delta.x);
        float ray = 0.5 + 0.3 * cos(theta * 14.0) + 0.2 * cos(theta * 29.0);
        float haze = exp(-radius * 6.0);
        float aureole = exp(-radius * 25.0) * (1.1 + ray * 0.55);
        float cloud = smoothstep(0.25, 0.87, col.r);
        float disc = 1.0 - smoothstep(0.014, 0.019, radius + (bristle - 0.5) * 0.003);
        vec3 gold = mix(vec3(1.0, 0.79, 0.46), vec3(1.0, 0.52, 0.12), uSunWarmth);
        col += gold * (0.40 * haze + aureole) * (1.1 - 0.38 * cloud);
        col += vec3(5.4, 4.98, 3.81) * disc * (1.0 - 0.42 * cloud);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #ifdef USE_FOG
          gl_FragColor.rgb = mix(fogColor, gl_FragColor.rgb, smoothstep(-0.01, 0.105, elev));
        #endif
      }
    `,
  });
}

export interface ImpressionistMaterialOptions {
  windCloth?: boolean;
  clothPinY?: number;
  clothAmplitude?: number;
  translucency?: number;
  translucencyColor?: THREE.Color;
  shadowChroma?: number;
  rimLight?: number;
  cacheKey: string;
}

/**
 * Enhances MeshStandardMaterial with Monet Impressionist chromatic shadows,
 * sunlit rim lighting, directional impasto brushwork contrast, backlit translucency,
 * and realistic GPU wind drapery ripples.
 */
export function applyImpressionistShading(
  material: THREE.MeshStandardMaterial,
  shared: SharedPainterlyUniforms,
  options: ImpressionistMaterialOptions
): THREE.MeshStandardMaterial {
  const windCloth = options.windCloth ?? false;
  const clothPinY = options.clothPinY ?? 1.4;
  const clothAmplitude = options.clothAmplitude ?? 0.16;
  const translucency = options.translucency ?? 0.0;
  const translucencyColor = options.translucencyColor ?? new THREE.Color('#8ac44b');
  const shadowChroma = options.shadowChroma ?? 0.55;
  const rimLight = options.rimLight ?? 0.22;

  material.customProgramCacheKey = () => `impressionist_v2_${options.cacheKey}`;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uWindPhase = shared.uWindPhase;
    shader.uniforms.uWindDir = shared.uWindDir;
    shader.uniforms.uWindSpeed = shared.uWindSpeed;
    shader.uniforms.uGustIntensity = shared.uGustIntensity;
    shader.uniforms.uBrushIntensity = shared.uBrushIntensity;
    shader.uniforms.uSunWarmth = shared.uSunWarmth;
    shader.uniforms.uSunDirection = shared.uSunDirection;
    shader.uniforms.uClothPinY = { value: clothPinY };
    shader.uniforms.uClothAmp = { value: clothAmplitude };
    shader.uniforms.uTranslucency = { value: translucency };
    shader.uniforms.uTransColor = { value: translucencyColor };
    shader.uniforms.uShadowChroma = { value: shadowChroma };
    shader.uniforms.uRimLight = { value: rimLight };

    shader.vertexShader =
      /* glsl */ `
      uniform float uTime;
      uniform float uWindPhase;
      uniform vec2 uWindDir;
      uniform float uWindSpeed;
      uniform float uGustIntensity;
      uniform float uClothPinY;
      uniform float uClothAmp;
      varying vec3 vImpWorldPos;
      varying vec3 vImpWorldNormal;
    ` + shader.vertexShader;

    const clothChunk = windCloth
      ? /* glsl */ `
        #include <begin_vertex>
        {
          float distFromPin = clamp((uClothPinY - position.y) / max(uClothPinY, 0.25), 0.0, 1.3);
          float flex = distFromPin * distFromPin;
          float speedNorm = clamp(uWindSpeed / 12.0, 0.0, 1.8);
          float phase = position.x * 3.6 + position.z * 3.0 - uTime * 2.0 - uWindPhase * 0.30;
          float ripple = sin(phase + position.y * 2.8) * 0.62 + sin(phase * 2.1 - position.y * 4.5) * 0.38;
          float flutter = cos(position.x * 8.2 + position.z * 7.2 - uTime * 4.2 - uWindPhase * 0.46) * 0.22;

          float billow = (0.35 + uGustIntensity * 0.72) * speedNorm * uClothAmp * flex;
          vec3 localWind = vec3(uWindDir.x, 0.0, uWindDir.y) * mat3(modelMatrix);
          transformed.xz += localWind.xz * billow * (0.82 + ripple * 0.45) + normal.xz * (ripple + flutter) * uClothAmp * 0.34 * flex * speedNorm;
          transformed.y += abs(ripple) * uClothAmp * 0.12 * flex * speedNorm;
        }
      `
      : `#include <begin_vertex>`;

    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', clothChunk);
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      /* glsl */ `
        #include <worldpos_vertex>
        vImpWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vImpWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
      `
    );

    shader.fragmentShader =
      /* glsl */ `
      uniform float uBrushIntensity;
      uniform float uSunWarmth;
      uniform vec3 uSunDirection;
      uniform float uTranslucency;
      uniform vec3 uTransColor;
      uniform float uShadowChroma;
      uniform float uRimLight;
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
    ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <tonemapping_fragment>',
      /* glsl */ `
        {
          vec2 brushCoord = vec2(vImpWorldPos.x * 6.5 + vImpWorldPos.z * 3.8, vImpWorldPos.y * 9.5 - vImpWorldPos.x * 2.6);
          float dabA = impNoise(brushCoord);
          float dabB = impNoise(brushCoord * 2.4 + vec2(dabA * 1.5, -dabA * 0.9));
          float strokeMod = (dabA * 0.6 + dabB * 0.4) - 0.5;

          float lum = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));

          // Monet chromatic shadow shift (cerulean-violet shadows, warm sunlit ivory-gold highlights)
          vec3 shadowTint = vec3(0.30, 0.46, 0.67);
          vec3 warmHighlight = mix(vec3(1.02, 0.99, 0.93), vec3(1.10, 1.02, 0.84), uSunWarmth);
          float shadowMask = 1.0 - smoothstep(0.08, 0.56, lum);
          float highMask = smoothstep(0.46, 0.88, lum);

          gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.62, 0.82, 1.08) + shadowTint * 0.07, shadowMask * uShadowChroma);
          gl_FragColor.rgb *= mix(vec3(1.0), warmHighlight, highMask * 0.44);

          // Sunlit Impressionist Fresnel rim light (recreates Monet's bright outline on Camille's back & skirt!)
          vec3 viewDirW = normalize(cameraPosition - vImpWorldPos);
          vec3 N = normalize(vImpWorldNormal);
          float fresnel = pow(1.0 - abs(dot(viewDirW, N)), 2.6);
          vec3 sunDirW = uSunDirection;
          float sunSide = clamp(dot(N, sunDirW) * 0.5 + 0.55, 0.0, 1.0);
          gl_FragColor.rgb += vec3(0.98, 0.93, 0.78) * fresnel * sunSide * uRimLight * (0.7 + uSunWarmth * 0.45);

          // Backlit translucent scatter (luminous emerald-chartreuse glow through the parasol!)
          if (uTranslucency > 0.01) {
            float backScatter = pow(clamp(dot(viewDirW, -sunDirW) * 0.5 + 0.5, 0.0, 1.0), 2.0);
            gl_FragColor.rgb += uTransColor * uTranslucency * (0.30 + backScatter * 0.65) * (0.85 + dabB * 0.30);
          }

          // Broken-color oil paint impasto contrast
          gl_FragColor.rgb += vec3(strokeMod * 0.085, strokeMod * 0.080, strokeMod * 0.068) * uBrushIntensity;
        }
        #include <tonemapping_fragment>
      `
    );
  };

  return material;
}

// Paint light across the meadow in world space, not on the flat faces of the cards.
export function createPainterlyFoliageMaterial(
  shared: SharedPainterlyUniforms,
  atlasTexture: THREE.Texture,
  isFlower = false
): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial({
    map: atlasTexture,
    alphaTest: isFlower ? 0.19 : 0.28,
    side: THREE.DoubleSide,
  });

  mat.customProgramCacheKey = () => (isFlower ? 'monet_flower_atlas_v2' : 'monet_grass_atlas_v2');

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = shared.uTime;
    shader.uniforms.uWindPhase = shared.uWindPhase;
    shader.uniforms.uWindDir = shared.uWindDir;
    shader.uniforms.uWindSpeed = shared.uWindSpeed;
    shader.uniforms.uGustIntensity = shared.uGustIntensity;
    shader.uniforms.uSunWarmth = shared.uSunWarmth;
    shader.uniforms.uSunDirection = shared.uSunDirection;
    shader.uniforms.uPulsePos = shared.uPulsePos;

    shader.vertexShader =
      /* glsl */ `
      uniform float uTime;
      uniform float uWindPhase;
      uniform vec2 uWindDir;
      uniform float uWindSpeed;
      uniform float uGustIntensity;
      uniform vec4 uPulsePos;
      varying float vBladeTip;
      varying vec3 vGrassWorld;
      varying float vWaveCrest;
    ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      /* glsl */ `
        #include <begin_vertex>
        vBladeTip = clamp(uv.y, 0.0, 1.0);

        vec3 instOrigin = instanceMatrix[3].xyz;
        float bendMask = vBladeTip * vBladeTip;
        float along = dot(instOrigin.xz, uWindDir);
        float across = instOrigin.x * (-uWindDir.y) + instOrigin.z * uWindDir.x;

        // Coherent meso-scale rolling wind waves sweeping across the meadow
        float phase = uTime * 1.2 + uWindPhase * 0.31;
        float wave1 = sin(along * 1.6 - phase + sin(across * 1.30) * 1.15);
        float wave2 = sin(along * 3.2 - phase * 1.38 + across * 1.28);
        float microFlutter = sin(instOrigin.x * 4.8 + instOrigin.z * 4.1 - phase * 2.3);

        vWaveCrest = clamp(wave1 * 0.5 + 0.5, 0.0, 1.0);

        // Player-painted gust pulse deflection
        vec2 toPulse = instOrigin.xz - uPulsePos.xy;
        float distSq = dot(toPulse, toPulse);
        float rSq = max(uPulsePos.z * uPulsePos.z, 1.0);
        float pulseBoost = exp(-distSq / (rSq * 0.65)) * uPulsePos.w * 0.075;

        float speedScale = clamp(uWindSpeed / 10.0, 0.06, 1.95);
        // Integrate a constant-curvature stem. Its arc length stays fixed even in a squall.
        float load = (0.31 + wave1 * 0.22 + wave2 * 0.12 + microFlutter * 0.11 + uGustIntensity * 0.24) * speedScale + pulseBoost;
        float angle = clamp(load * 1.8, -0.45, 1.46) * vBladeTip;
        float arc = abs(angle) < 0.001 ? 1.0 : sin(angle) / angle;
        float bend = position.y * arc * tan(angle * 0.5) * length(instanceMatrix[1].xyz);
        float sway = (wave2 * 0.025 + microFlutter * 0.013) * speedScale * bendMask;
        vec2 displacement = uWindDir * bend + vec2(-uWindDir.y, uWindDir.x) * sway;
        vec3 axisX = instanceMatrix[0].xyz;
        vec3 axisZ = instanceMatrix[2].xyz;
        transformed.x += dot(displacement, axisX.xz) / dot(axisX, axisX);
        transformed.z += dot(displacement, axisZ.xz) / dot(axisZ, axisZ);
        transformed.y *= arc;
      `
    );

    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      /* glsl */ `
        #include <worldpos_vertex>
        vGrassWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
      `
    );

    shader.fragmentShader =
      /* glsl */ `
      uniform float uSunWarmth;
      uniform vec3 uSunDirection;
      varying float vBladeTip;
      varying vec3 vGrassWorld;
      varying float vWaveCrest;
    ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <shadowmap_pars_fragment>',
      `#include <shadowmap_pars_fragment>
       #include <shadowmask_pars_fragment>`
    );
    if (isFlower) {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <color_fragment>',
        `float petal = smoothstep(0.24, 0.68, diffuseColor.r);
         diffuseColor.rgb *= mix(vec3(1.0), vColor.rgb * 1.25, petal);`
      );
    }
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      /* glsl */ `
        {
          vec2 p = vGrassWorld.xz;
          float patchLight = 0.5 + 0.24 * sin(p.x * 3.7 + p.y * 2.5) + 0.26 * sin(p.y * 6.5 - p.x * 2.3);
          float shadow = 1.0 - getShadowMask();
          float light = (0.58 + vWaveCrest * 0.36 + patchLight * 0.58) * smoothstep(0.0, 0.78, vBladeTip);
          float backlit = max(0.0, dot(normalize(vGrassWorld - cameraPosition), uSunDirection));
          outgoingLight = diffuseColor.rgb * (0.38 + light * 0.83);
          outgoingLight += vec3(0.23, 0.14, 0.03) * pow(backlit, 5.0) * light * vBladeTip;
          outgoingLight += vec3(0.17 + uSunWarmth * 0.14, 0.15, 0.034) * light * patchLight * vBladeTip;
          outgoingLight += vec3(0.018, 0.029, 0.039);
          outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.10, 0.29, 0.62) + vec3(0.012, 0.03, 0.065), shadow);
        }
        #include <opaque_fragment>
      `
    );
  };

  return mat;
}

/**
 * Refined Impressionist Oil-Painting Canvas Post-Processing Pass (Hardware GPUs).
 * Softly merges sub-pixel CG edges into cohesive painterly brushstrokes with subtle
 * woven linen texture while preserving crisp portrait & parasol readability.
 */
export const ImpressionistCanvasShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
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

      // 4-sector edge-preserving Kuwahara oil-dab filter with diagonal brush orientation
      float radius = mix(0.7, 2.25, uBrushIntensity) * clamp(uResolution.y / 900.0, 0.55, 1.6);
      vec3 m0 = vec3(0.0), m1 = vec3(0.0), m2 = vec3(0.0), m3 = vec3(0.0);
      vec3 s0 = vec3(0.0), s1 = vec3(0.0), s2 = vec3(0.0), s3 = vec3(0.0);

      // Slight diagonal stretch matching Monet's sweeping brushwork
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

      // Subtle Impressionist saturation & warm-cool gallery split tone
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, 1.0 + uBrushIntensity * 0.045);

      // Authentic woven linen canvas tooth
      vec2 px = vUv * uResolution;
      float weave = (sin(px.x * 1.9) * 0.5 + 0.5) * (sin(px.y * 1.9) * 0.5 + 0.5);
      float grain = (hash21(floor(px * 0.5)) - 0.5) * 0.022;
      // Delicate warm canvas edge vignette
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
