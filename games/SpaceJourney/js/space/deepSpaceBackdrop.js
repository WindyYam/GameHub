import * as THREE from "three";
import { createPRNG } from "./prng.js";

// Galactic plane orientation used by both the star distribution and the sky shader.
// Band normal (world space) = (0, cos(0.49), sin(0.49)).
const GALACTIC_TILT = 0.49;
const GALACTIC_NORMAL = new THREE.Vector3(0, Math.cos(GALACTIC_TILT), Math.sin(GALACTIC_TILT));
const BACKDROP_RADIUS = 36e5;
const SKY_RADIUS = 42e5;
const GALAXY_COUNT = 2;

const SPECTRAL_COLORS = [
  [0.7, 0.82, 1.0], // O/B blue-white
  [0.9, 0.94, 1.0], // A/F white
  [1.0, 0.96, 0.88], // G yellow-white
  [1.0, 0.82, 0.62], // K orange
  [1.0, 0.66, 0.5] // M red
];

function randomUnitVectorOutsideBand(rng, minBandDot) {
  for (let attempt = 0; attempt < 500; attempt++) {
    const z = 2 * rng() - 1;
    const t = rng() * Math.PI * 2;
    const s = Math.sqrt(1 - z * z);
    const dir = new THREE.Vector3(s * Math.cos(t), z, s * Math.sin(t));
    if (Math.abs(dir.dot(GALACTIC_NORMAL)) >= minBandDot) return dir;
  }
  return new THREE.Vector3(0.6, 0.6, 0.5).normalize();
}

function buildStarfield(seed) {
  const rng = createPRNG(seed + 4201);
  const faintCount = 13000;
  const midCount = 2400;
  const brightCount = 120;
  const total = faintCount + midCount + brightCount;
  const positions = new Float32Array(total * 3);
  const colors = new Float32Array(total * 3);
  const sizes = new Float32Array(total);
  const bright = new Float32Array(total);

  for (let i = 0; i < total; i++) {
    const isBright = i >= faintCount + midCount;
    const isMid = !isBright && i >= faintCount;
    // Stars concentrate along the galactic plane (Gaussian-ish spread around the band)
    const inBand = rng() < (isBright ? 0.5 : 0.62);
    const theta = rng() * Math.PI * 2;
    const phi = inBand
      ? Math.PI * 0.5 + (rng() + rng() + rng() - 1.5) * 0.42
      : Math.acos(2 * rng() - 1);
    const sp = Math.sin(phi);
    const x = sp * Math.cos(theta);
    let y = Math.cos(phi);
    let z = sp * Math.sin(theta);
    const ny = y * Math.cos(GALACTIC_TILT) - z * Math.sin(GALACTIC_TILT);
    const nz = y * Math.sin(GALACTIC_TILT) + z * Math.cos(GALACTIC_TILT);
    y = ny;
    z = nz;
    positions[i * 3] = x * BACKDROP_RADIUS;
    positions[i * 3 + 1] = y * BACKDROP_RADIUS;
    positions[i * 3 + 2] = z * BACKDROP_RADIUS;

    const palette = SPECTRAL_COLORS[Math.floor(rng() * SPECTRAL_COLORS.length)];
    let brightness;
    if (isBright) {
      brightness = 0.9 + rng() * 0.35;
    } else if (isMid) {
      brightness = 0.35 + Math.pow(rng(), 1.6) * 0.55;
    } else {
      brightness = Math.pow(rng(), 2.6) * 0.7 + 0.1;
    }
    colors[i * 3] = palette[0] * brightness;
    colors[i * 3 + 1] = palette[1] * brightness;
    colors[i * 3 + 2] = palette[2] * brightness;

    if (isBright) {
      sizes[i] = 2.2 + rng() * 1.2;
      bright[i] = 1;
    } else if (isMid) {
      sizes[i] = 1.4 + Math.pow(rng(), 3) * 1.2;
    } else {
      sizes[i] = 0.9 + Math.pow(rng(), 4) * 1.1;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geo.setAttribute("aBright", new THREE.BufferAttribute(bright, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uStarVisibility: { value: 1 }
    },
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aSize;
      attribute float aBright;
      varying vec3 vColor;
      varying float vBright;
      varying float vSize;
      void main() {
        vColor = color;
        vBright = aBright;
        vSize = aSize * (1.0 + aBright * 11.0);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = vSize;
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uStarVisibility;
      varying vec3 vColor;
      varying float vBright;
      varying float vSize;
      void main() {
        #include <logdepthbuf_fragment>
        if (uStarVisibility < 0.01) discard;
        // Pixel offset from the sprite centre
        vec2 px = (gl_PointCoord - 0.5) * vSize;
        float r = length(px);
        // Gaussian core for every star
        float core = exp(-r * r * 1.1);
        float intensity = core;
        // Bright stars get a soft halo and diffraction spikes
        if (vBright > 0.5) {
          float halo = exp(-r * 0.32) * 0.30;
          float spikeH = exp(-abs(px.y) * 2.4) * exp(-abs(px.x) * 0.20);
          float spikeV = exp(-abs(px.x) * 2.4) * exp(-abs(px.y) * 0.20);
          float spikes = (spikeH + spikeV) * 0.45;
          intensity = core * 1.2 + halo + spikes;
        }
        float alpha = clamp(intensity, 0.0, 1.0) * uStarVisibility * 0.72;
        gl_FragColor = vec4(vColor * (1.0 + intensity * 0.35), alpha);
      }
    `,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.renderOrder = -100;
  return { points, geo, mat };
}

function flattenVectors(list, size) {
  const out = new Float32Array(list.length * size);
  list.forEach((v, i) => {
    out[i * size] = v.x;
    out[i * size + 1] = v.y;
    out[i * size + 2] = v.z;
    if (size === 4) out[i * size + 3] = v.w;
  });
  return out;
}

function buildGalaxyUniforms(seed) {
  const rng = createPRNG(seed + 9173);
  const dirs = [];
  const us = [];
  const vs = [];
  const params = [];
  const colors = [];
  const palettes = [
    // Warm elliptical / bulge-dominated galaxy
    { color: [1.0, 0.86, 0.66], ratio: [0.45, 0.6], radius: [0.035, 0.05], bright: [0.5, 0.7] },
    // Bluish face-on spiral
    { color: [0.72, 0.84, 1.0], ratio: [0.7, 0.95], radius: [0.05, 0.075], bright: [0.35, 0.5] }
  ];
  for (let i = 0; i < GALAXY_COUNT; i++) {
    const dir = randomUnitVectorOutsideBand(rng, 0.45);
    const ref = Math.abs(dir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const u = new THREE.Vector3().crossVectors(ref, dir).normalize();
    const v = new THREE.Vector3().crossVectors(dir, u).normalize();
    const pal = palettes[i % palettes.length];
    const lerp = (r) => r[0] + (r[1] - r[0]) * rng();
    dirs.push(dir);
    us.push(u);
    vs.push(v);
    params.push(new THREE.Vector4(lerp(pal.radius), lerp(pal.ratio), rng() * Math.PI, lerp(pal.bright)));
    colors.push(new THREE.Vector3(...pal.color));
  }
  return { dirs, us, vs, params, colors };
}

function createDeepSpaceBackdrop(seed) {
  const group = new THREE.Group();
  const starfield = buildStarfield(seed);
  const galaxies = buildGalaxyUniforms(seed);
  group.add(starfield.points);

  const skyGeo = new THREE.SphereGeometry(SKY_RADIUS, 48, 32);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSeed: { value: ((seed % 1000) * 0.01) + 0.5 },
      uStarVisibility: { value: 1 },
      uGalDir: { value: flattenVectors(galaxies.dirs, 3) },
      uGalU: { value: flattenVectors(galaxies.us, 3) },
      uGalV: { value: flattenVectors(galaxies.vs, 3) },
      uGalP: { value: flattenVectors(galaxies.params, 4) },
      uGalCol: { value: flattenVectors(galaxies.colors, 3) }
    },
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 vDir;
      uniform float uSeed;
      uniform float uStarVisibility;
      uniform vec3 uGalDir[${GALAXY_COUNT}];
      uniform vec3 uGalU[${GALAXY_COUNT}];
      uniform vec3 uGalV[${GALAXY_COUNT}];
      uniform vec4 uGalP[${GALAXY_COUNT}];
      uniform vec3 uGalCol[${GALAXY_COUNT}];

      float hash(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
              mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
              mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }

      // Rotated octaves avoid axis-aligned grid patterns
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p = mat3(0.00, 0.80, 0.60, -0.80, 0.36, -0.48, -0.60, -0.48, 0.64) * p * 2.03 + 3.7;
          a *= 0.5;
        }
        // Replace the two faintest octaves with their mean to retain the dust thresholds.
        return v + 0.046875;
      }

      // Procedural spiral / elliptical galaxy seen at a great distance (gnomonic projection)
      vec3 galaxyGlow(vec3 d, vec3 c, vec3 U, vec3 V, vec4 P, vec3 col, float id) {
        float cd = dot(d, c);
        if (cd < 0.25) return vec3(0.0);
        vec2 q = vec2(dot(d, U), dot(d, V)) / cd;
        float ca = cos(P.z);
        float sa = sin(P.z);
        q = vec2(ca * q.x + sa * q.y, -sa * q.x + ca * q.y);
        q.y /= P.y;
        float r = length(q) / P.x;
        if (r > 2.0) return vec3(0.0);
        float th = atan(q.y, q.x);

        // Logarithmic spiral arms with clumpy star-forming knots
        float arms = 0.5 + 0.5 * cos(2.0 * th - 2.8 * log(r + 0.04) + id * 3.0);
        arms = pow(arms, 2.4);
        float knots = fbm(vec3(q / P.x * 4.5, id * 7.0)) ;
        float disk = exp(-r * 2.8);
        float bulge = exp(-r * r * 9.0);
        float spiral = disk * (0.18 + 0.82 * arms) * (0.55 + 0.9 * knots);
        float lum = spiral * 0.85 + bulge * 1.1;
        // Soft fade so the galaxy never shows a hard outer edge
        lum *= exp(-r * r * 0.9);
        return col * lum * P.w;
      }

      void main() {
        #include <logdepthbuf_fragment>
        vec3 d = normalize(vDir);
        float tilt = -0.49;
        vec3 gd = vec3(d.x, d.y * cos(tilt) - d.z * sin(tilt), d.y * sin(tilt) + d.z * cos(tilt));

        // Milky Way band with ragged edges
        float edgeWarp = fbm(gd * 1.7 + uSeed * 1.3) - 0.5;
        float h = gd.y + edgeWarp * 0.26;
        float band = exp(-abs(h) * 4.8);
        float bandWide = exp(-abs(h) * 1.7);

        // Domain-warped nebula field shared by all emission/dust layers
        vec3 q = gd * 2.1 + uSeed;
        vec3 w = vec3(fbm(q + 0.0), fbm(q + vec3(5.2, 1.3, 2.8)), fbm(q + vec3(9.1, 4.7, 1.1)));
        vec3 qq = q + 1.7 * w;
        float cloud = fbm(qq * 1.25 + 3.0);
        float dustN = fbm(qq * 2.7 - 7.0);

        // Dark dust lanes absorb the unresolved starlight behind them
        float lanes = smoothstep(0.47, 0.67, dustN);
        float starCloud = band * (0.22 + 0.78 * cloud);
        float absorb = 1.0 - lanes * 0.82 * band;
        vec3 milky = vec3(0.105, 0.098, 0.118) * starCloud * absorb;

        // Unresolved star grain inside the band
        float grain = noise(gd * 190.0) * noise(gd * 97.0 + 4.0);
        milky += vec3(0.085, 0.08, 0.095) * grain * band * band * absorb;

        // Emission nebulae: hydrogen-alpha red, oxygen-III teal, faint blue reflection
        float halpha = smoothstep(0.56, 0.80, fbm(qq * 1.7 + 11.0));
        float oiii = smoothstep(0.60, 0.86, fbm(qq * 2.4 - 5.0));
        float refl = smoothstep(0.52, 0.80, fbm(qq * 0.95 + 20.0));
        float off = 0.22 + 0.78 * bandWide;
        vec3 nebula = vec3(0.25, 0.06, 0.085) * halpha * off
          + vec3(0.03, 0.17, 0.165) * oiii * off
          + vec3(0.05, 0.085, 0.19) * refl * (0.30 + 0.70 * (1.0 - bandWide));

        // Deep space base with a faint cosmic gradient
        vec3 space = vec3(0.0015, 0.0025, 0.0050) + vec3(0.002, 0.0015, 0.0035) * (0.5 + 0.5 * gd.x);

        vec3 galaxies = vec3(0.0);
        for (int i = 0; i < ${GALAXY_COUNT}; i++) {
          galaxies += galaxyGlow(d, uGalDir[i], uGalU[i], uGalV[i], uGalP[i], uGalCol[i], float(i));
        }

        vec3 col = space + ((milky + nebula) * 0.42 + galaxies * 0.7) * uStarVisibility;
        gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
      }
    `
  });
  const skySphere = new THREE.Mesh(skyGeo, skyMat);
  skySphere.frustumCulled = false;
  skySphere.renderOrder = -110;
  group.add(skySphere);

  return {
    group,
    setDaytimeSkyVisibility: (vis) => {
      const clamped = Math.max(0, Math.min(1, vis));
      starfield.mat.uniforms.uStarVisibility.value = clamped;
      skyMat.uniforms.uStarVisibility.value = clamped;
      starfield.points.visible = clamped > 0.01;
    },
    dispose: () => {
      starfield.geo.dispose();
      starfield.mat.dispose();
      skyGeo.dispose();
      skyMat.dispose();
    }
  };
}

export { createDeepSpaceBackdrop };
