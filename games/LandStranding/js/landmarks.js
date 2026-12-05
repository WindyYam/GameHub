/**
 * Photorealistic Procedural Icelandic Settlements & Landscape Objects System:
 * - Authentic Icelandic Villages matching real Westfjords / Búðir architecture:
 *   * Pitch-black tarred-timber Icelandic Church (Búðakirkja) with crisp white window muntins,
 *     dark-red recessed entry door, charcoal corrugated steep gable roof & slender bell spire
 *   * Low-slung traditional Icelandic Turf-Roof Farmhouses (Torfbæir) with dry-stacked mossy
 *     basalt rubble stone walls, dark tarred gables, overhanging lush mossy turf roofs,
 *     stone chimneys & drifting volumetric woodsmoke plumes
 *   * Weathered silver-grey driftwood vertical-plank timber barns with zinc/moss-green roofs
 *   * Rustic crooked wooden sheep-paddock fences, low mossy dry-stone walls, firewood stacks,
 *     and twilight-aware dark reflective glass windows (dark glass by day, warm hearth glow at dusk/night)
 * - Hexagonal Basalt Column Outcrops, Weathered Timber Footbridges, Stone Cairns (Vörður),
 *   Bridges Geothermal Research Domes, Trail Beacons & Rusted Hydro-Relay Towers
 */
import * as THREE from 'three';
import { hash2i } from './noise.js';
import { CELL_SIZE, getCellFeatures, getTerrainHeight, getTerrainNormal, getVolcanoSpec } from './world.js';
import { ATMO_UNIFORMS, ATMO_GLSL_PARS, enhanceMaterialWithAtmo } from './atmosphere.js';

/** Build a thick pitched gable roof shell (sloped eaves + ridge cap beam). */
function createThickPitchedRoof(width, length, height, mat, ridgeMat, overhang = 0.38, thickness = 0.22) {
  const grp = new THREE.Group();
  const slopeW = Math.hypot(width * 0.5 + overhang, height);
  const slopeAngle = Math.atan2(height, width * 0.5 + overhang);
  const slabGeo = new THREE.BoxGeometry(slopeW, thickness, length + overhang * 2);

  const left = new THREE.Mesh(slabGeo, mat);
  left.position.set(-(width * 0.5 + overhang) * 0.5, height * 0.5, 0);
  left.rotation.z = slopeAngle;
  left.castShadow = true;
  left.receiveShadow = true;
  grp.add(left);

  const right = new THREE.Mesh(slabGeo, mat);
  right.position.set((width * 0.5 + overhang) * 0.5, height * 0.5, 0);
  right.rotation.z = -slopeAngle;
  right.castShadow = true;
  right.receiveShadow = true;
  grp.add(right);

  if (ridgeMat) {
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, length + overhang * 2 + 0.08), ridgeMat);
    ridge.position.set(0, height + thickness * 0.35, 0);
    grp.add(ridge);
  }
  return grp;
}

/** Build an organic, subtly mounded thick mossy turf roof for authentic Icelandic turf farmhouses. */
function createOrganicTurfRoof(width, length, height, turfMat, fasciaMat) {
  const grp = new THREE.Group();
  const overhang = 0.44;
  const slopeW = Math.hypot(width * 0.5 + overhang, height);
  const slopeAngle = Math.atan2(height, width * 0.5 + overhang);

  // Subdivided turf slabs with subtle organic pillowy undulation so the roof never looks like a flat plastic plank!
  const makeTurfSlope = (seedSign) => {
    const geo = new THREE.BoxGeometry(slopeW, 0.48, length + overhang * 2, 6, 2, 10);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      if (y > 0) {
        const bump = 0.12 * Math.sin(z * 1.45 + seedSign * 1.2) + 0.08 * Math.cos(x * 2.1 - z * 0.85);
        pos.setY(i, y + bump);
      }
    }
    geo.computeVertexNormals();
    return geo;
  };

  const left = new THREE.Mesh(makeTurfSlope(-1), turfMat);
  left.position.set(-(width * 0.5 + overhang) * 0.5, height * 0.5 + 0.06, 0);
  left.rotation.z = slopeAngle;
  left.castShadow = true;
  left.receiveShadow = true;
  grp.add(left);

  const right = new THREE.Mesh(makeTurfSlope(1), turfMat);
  right.position.set((width * 0.5 + overhang) * 0.5, height * 0.5 + 0.06, 0);
  right.rotation.z = -slopeAngle;
  right.castShadow = true;
  right.receiveShadow = true;
  grp.add(right);

  // Rounded mossy turf crest along roof ridge (hides hard seam between left & right slopes!)
  const crest = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, length + overhang * 2, 7), turfMat);
  crest.rotation.x = Math.PI * 0.5;
  crest.scale.set(1.2, 1.0, 0.75);
  crest.position.set(0, height + 0.14, 0);
  crest.castShadow = true;
  grp.add(crest);

  // Weathered dark timber gable verge bargeboards along front & rear eaves
  for (const sz of [-(length * 0.5 + overhang * 0.85), length * 0.5 + overhang * 0.85]) {
    for (const side of [-1, 1]) {
      const barge = new THREE.Mesh(new THREE.BoxGeometry(slopeW, 0.24, 0.12), fasciaMat);
      barge.position.set(side * (width * 0.5 + overhang) * 0.5, height * 0.5 - 0.05, sz);
      barge.rotation.z = -side * slopeAngle;
      grp.add(barge);
    }
  }
  return grp;
}

/** Build triangular gable end-wall fill with clean UVs matching vertical siding. */
function createGableEndGeo(width, height) {
  const hw = width * 0.5;
  const positions = [-hw, 0, 0, hw, 0, 0, 0, height, 0];
  const uvs = [0, 0, 1, 0, 0.5, 1];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/** Build crisp multi-pane Nordic window (white outer frame + cross muntin bars + recessed glass pane). */
function createNordicWindow(w, h, trimMat, glassMat, panesY = 2) {
  const grp = new THREE.Group();
  const t = 0.065;
  const d = 0.09;

  // Outer white timber casing
  const topB = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2, t, d), trimMat);
  topB.position.y = h * 0.5;
  grp.add(topB);
  const botB = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2.5, t * 1.15, d * 1.25), trimMat);
  botB.position.y = -h * 0.5;
  grp.add(botB);
  for (const sx of [-w * 0.5, w * 0.5]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), trimMat);
    jamb.position.x = sx;
    grp.add(jamb);
  }
  // Delicate muntin mullions (gives unmistakable historic Icelandic cottage/church scale!)
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(t * 0.52, h, d * 0.65), trimMat);
  grp.add(vBar);
  for (let i = 1; i < panesY; i++) {
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(w, t * 0.52, d * 0.65), trimMat);
    hBar.position.y = -h * 0.5 + (i / panesY) * h;
    grp.add(hBar);
  }
  // Recessed glass pane (dark reflective glass by day -> subtle warm hearth glow at dusk/night)
  const glass = new THREE.Mesh(new THREE.BoxGeometry(w - t * 0.4, h - t * 0.4, 0.03), glassMat);
  glass.position.z = -0.02;
  grp.add(glass);

  return grp;
}

function scaleGeoUVs(geo, su, sv) {
  const uv = geo.attributes.uv;
  if (!uv) return geo;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
  }
  return geo;
}

function scaleBoxUVsWorld(geo, w, h, d, tileSize = 2.6) {
  const uv = geo.attributes.uv;
  const norm = geo.attributes.normal;
  if (!uv || !norm) return geo;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    if (nx > 0.5) {
      uv.setXY(i, uv.getX(i) * (d / tileSize), uv.getY(i) * (h / tileSize));
    } else if (ny > 0.5) {
      uv.setXY(i, uv.getX(i) * (w / tileSize), uv.getY(i) * (d / tileSize));
    } else {
      uv.setXY(i, uv.getX(i) * (w / tileSize), uv.getY(i) * (h / tileSize));
    }
  }
  return geo;
}

export function createLandmarkSystem(texLib, scene) {
  const root = new THREE.Group();
  scene.add(root);

  // Single pre-allocated interior PointLight so opening a door NEVER changes shader light count (zero freeze!)
  const interiorLight = new THREE.PointLight(0xffb45a, 0, 20, 1.5);
  interiorLight.castShadow = false;
  scene.add(interiorLight);

  // Tiny prewarm meshes so all interior-only materials compile during loading screen (zero first-open hitch!)
  const prewarmGeo = new THREE.BoxGeometry(0.01, 0.01, 0.01);
  const prewarmGroup = new THREE.Group();
  prewarmGroup.position.set(0, -500, 0);
  scene.add(prewarmGroup);

  const makeMat = (opts, key, wet = 0.65) => {
    const m = new THREE.MeshStandardMaterial(opts);
    enhanceMaterialWithAtmo(m, { cacheKey: key, wetnessBoost: wet });
    return m;
  };

  // Architectural & Landmark PBR Materials
  const tarredChurchMat = makeMat({
    color: 0xffffff,
    map: texLib.tarredWood.map,
    normalMap: texLib.tarredWood.normalMap,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughness: 0.68,
    metalness: 0.04
  }, 'ls_tarred_church_v2', 0.7);

  const weatheredBarnMat = makeMat({
    color: 0xd8dce0,
    map: texLib.weatheredWood.map,
    normalMap: texLib.weatheredWood.normalMap,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughness: 0.84,
    metalness: 0.02
  }, 'ls_weathered_barn_v2', 0.65);

  const darkWeatheredTimberMat = makeMat({
    color: 0x8e8478,
    map: texLib.weatheredWood.map,
    normalMap: texLib.weatheredWood.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughness: 0.86,
    metalness: 0.02
  }, 'ls_dark_weathered_wood_v2', 0.7);

  const dryStoneMat = makeMat({
    color: 0xd4dade,
    map: texLib.dryStone.map,
    normalMap: texLib.dryStone.normalMap,
    normalScale: new THREE.Vector2(1.6, 1.6),
    roughness: 0.88,
    metalness: 0.02
  }, 'ls_dry_stone_v2', 0.75);

  const ashlarStoneMat = makeMat({
    color: 0xb6bec4,
    map: texLib.ashlarStone.map,
    normalMap: texLib.ashlarStone.normalMap,
    normalScale: new THREE.Vector2(1.55, 1.55),
    roughnessMap: texLib.ashlarStone.roughnessMap,
    roughness: 1.0,
    metalness: 0.04
  }, 'ls_ashlar_stone_v2', 0.78);

  const turfRoofMat = makeMat({
    color: 0x849e34,
    map: texLib.moss.map,
    normalMap: texLib.moss.normalMap,
    normalScale: new THREE.Vector2(1.7, 1.7),
    roughness: 0.94,
    metalness: 0.0
  }, 'ls_turf_roof_v3', 0.15);

  const roofCharcoalMat = makeMat({
    color: 0x5e6872,
    map: texLib.corrugatedIron.map,
    normalMap: texLib.corrugatedIron.normalMap,
    normalScale: new THREE.Vector2(0.65, 0.65),
    roughness: 0.56,
    metalness: 0.30
  }, 'ls_roof_charcoal_v4', 0.65);

  const roofZincMat = makeMat({
    color: 0xaab4ba,
    map: texLib.corrugatedIron.map,
    normalMap: texLib.corrugatedIron.normalMap,
    normalScale: new THREE.Vector2(0.60, 0.60),
    roughness: 0.60,
    metalness: 0.32
  }, 'ls_roof_zinc_v4', 0.65);

  const roofMossTinMat = makeMat({
    color: 0x728a6a,
    map: texLib.corrugatedIron.map,
    normalMap: texLib.corrugatedIron.normalMap,
    normalScale: new THREE.Vector2(0.60, 0.60),
    roughness: 0.66,
    metalness: 0.24
  }, 'ls_roof_mosstin_v4', 0.62);

  const trimWhiteMat = makeMat({
    color: 0xd6cfc2,
    map: texLib.interiorPlaster.map,
    normalMap: texLib.interiorPlaster.normalMap,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.84,
    metalness: 0.02
  }, 'ls_trim_white_v4', 0.55);

  const nordicPaintMats = [
    makeMat({
      color: 0x7c2c24, // Weathered Falu red
      map: texLib.weatheredWood.map,
      normalMap: texLib.weatheredWood.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughness: 0.82,
      metalness: 0.02
    }, 'ls_nordic_red_v2', 0.65),
    makeMat({
      color: 0x9b7032, // Weathered Nordic ochre
      map: texLib.weatheredWood.map,
      normalMap: texLib.weatheredWood.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughness: 0.82,
      metalness: 0.02
    }, 'ls_nordic_ochre_v2', 0.65),
    makeMat({
      color: 0x364a5e, // Weathered slate fjord blue
      map: texLib.weatheredWood.map,
      normalMap: texLib.weatheredWood.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughness: 0.82,
      metalness: 0.02
    }, 'ls_nordic_blue_v2', 0.65),
    makeMat({
      color: 0x4c5e48, // Weathered sage lichen green
      map: texLib.weatheredWood.map,
      normalMap: texLib.weatheredWood.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughness: 0.82,
      metalness: 0.02
    }, 'ls_nordic_sage_v2', 0.65)
  ];

  const doorRedMat = makeMat({
    color: 0x7c2a22,
    map: texLib.weatheredWood.map,
    normalMap: texLib.weatheredWood.normalMap,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughness: 0.74,
    metalness: 0.04
  }, 'ls_door_red_v3', 0.65);

  const brassHardwareMat = makeMat({
    color: 0xa48242,
    roughness: 0.54,
    metalness: 0.64
  }, 'ls_brass_hw_v2', 0.35);

  // Aged Interior Materials (shared across on-demand building interiors)
  const floorTimberMat = makeMat({
    color: 0xbda384,
    map: texLib.interiorWood.map,
    normalMap: texLib.interiorWood.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: texLib.interiorWood.roughnessMap,
    roughness: 1.0,
    metalness: 0.02
  }, 'ls_floor_timber_v3', 0.05);

  const interiorTimberMat = makeMat({
    color: 0xa88a68,
    map: texLib.interiorWood.map,
    normalMap: texLib.interiorWood.normalMap,
    normalScale: new THREE.Vector2(1.05, 1.05),
    roughnessMap: texLib.interiorWood.roughnessMap,
    roughness: 1.0,
    metalness: 0.02
  }, 'ls_int_timber_v3', 0.05);

  const interiorDarkWoodMat = makeMat({
    color: 0x6c4e36,
    map: texLib.interiorWood.map,
    normalMap: texLib.interiorWood.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: texLib.interiorWood.roughnessMap,
    roughness: 1.0,
    metalness: 0.03
  }, 'ls_int_dark_wood_v3', 0.05);

  const interiorPlasterMat = makeMat({
    color: 0xdcd4c6,
    map: texLib.interiorPlaster.map,
    normalMap: texLib.interiorPlaster.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: texLib.interiorPlaster.roughnessMap,
    roughness: 1.0,
    metalness: 0.02
  }, 'ls_int_plaster_v3', 0.04);

  const aisleRunnerMat = makeMat({
    color: 0x7e2a22,
    map: texLib.wovenTextile.map,
    normalMap: texLib.wovenTextile.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: texLib.wovenTextile.roughnessMap,
    roughness: 1.0,
    metalness: 0.0
  }, 'ls_aisle_runner_v3', 0.02);

  const woolBlanketMat = makeMat({
    color: 0xd8cfc0,
    map: texLib.wovenTextile.map,
    normalMap: texLib.wovenTextile.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: texLib.wovenTextile.roughnessMap,
    roughness: 1.0,
    metalness: 0.0
  }, 'ls_wool_blanket_v2', 0.02);

  const nordicBlanketMat = makeMat({
    color: 0x4b6a82,
    map: texLib.wovenTextile.map,
    normalMap: texLib.wovenTextile.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: texLib.wovenTextile.roughnessMap,
    roughness: 1.0,
    metalness: 0.0
  }, 'ls_nordic_blanket_v2', 0.02);

  const hayStrawMat = makeMat({
    color: 0xebd492,
    map: texLib.strawThatch.map,
    normalMap: texLib.strawThatch.normalMap,
    normalScale: new THREE.Vector2(1.25, 1.25),
    roughness: 0.94,
    metalness: 0.0
  }, 'ls_hay_straw_v2', 0.02);

  const emberGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.92, 0.22) });
  const candleGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.65, 0.62) });

  // Tableware & Hot Meal Steam Materials (shared across indoor tables)
  const dishPlateMat = new THREE.MeshStandardMaterial({
    color: 0xf0ece2,
    roughness: 0.28,
    metalness: 0.06
  });
  const dishBowlMat = new THREE.MeshStandardMaterial({
    color: 0xb65e3b,
    roughness: 0.42,
    metalness: 0.05
  });
  const dishStewMat = new THREE.MeshStandardMaterial({
    color: 0x9c4d1e,
    roughness: 0.22,
    metalness: 0.08
  });
  const dishRoastMat = new THREE.MeshStandardMaterial({
    color: 0x6e3116,
    roughness: 0.65,
    metalness: 0.02
  });
  const dishBreadMat = new THREE.MeshStandardMaterial({
    color: 0xd99e52,
    roughness: 0.85,
    metalness: 0.0
  });
  const dishHerbMat = new THREE.MeshStandardMaterial({
    color: 0x4c7e34,
    roughness: 0.78,
    metalness: 0.0
  });
  const dishSteamMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: ATMO_UNIFORMS.uTime
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vSeed;
      void main() {
        vUv = uv;
        vec4 worldBase = modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vSeed = fract(sin(dot(worldBase.xz, vec2(12.9898, 78.233))) * 43758.5453) * 6.28318;
        vec3 pos = position;
        float sway = sin(uTime * 1.45 + vSeed + pos.y * 5.5) * 0.026 * uv.y;
        float swirl = cos(uTime * 1.05 + vSeed * 1.7 + pos.y * 4.2) * 0.018 * uv.y;
        pos.x += sway;
        pos.z += swirl;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vSeed;
      void main() {
        float rise = vUv.y * 2.2 - uTime * 0.85 + vSeed;
        float xCurl = vUv.x + 0.12 * sin(rise * 2.4 + vSeed) * vUv.y;
        float dx = (xCurl - 0.5) * 2.0;
        float horiz = exp(-dx * dx * 5.2) * smoothstep(1.0, 0.72, abs(dx));
        float wispA = 0.5 + 0.5 * sin(rise * 5.2 + xCurl * 11.0);
        float wispB = 0.5 + 0.5 * sin(rise * 8.4 - xCurl * 15.0 + vSeed);
        float wispy = mix(wispA, wispB, 0.45);
        float vertEnv = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.42, 1.0, vUv.y));
        float alpha = horiz * vertEnv * (0.24 + 0.44 * wispy);
        if (alpha < 0.015) discard;
        vec3 col = mix(vec3(0.90, 0.92, 0.96), vec3(0.99, 0.97, 0.93), wispy);
        gl_FragColor = vec4(col, alpha * 0.68);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  for (const pm of [
    floorTimberMat, interiorTimberMat, interiorDarkWoodMat, interiorPlasterMat,
    aisleRunnerMat, woolBlanketMat, nordicBlanketMat, hayStrawMat, ashlarStoneMat, emberGlowMat, candleGlowMat
  ]) {
    const m = new THREE.Mesh(prewarmGeo, pm);
    m.frustumCulled = false;
    prewarmGroup.add(m);
  }

  const outpostMat = makeMat({
    color: 0xe6edf2,
    map: texLib.outpostMetal.map,
    normalMap: texLib.outpostMetal.normalMap,
    normalScale: new THREE.Vector2(1.15, 1.15),
    roughnessMap: texLib.outpostMetal.roughnessMap,
    roughness: 1.0,
    metalness: 0.42
  }, 'ls_outpost_dome_v2', 0.72);

  const outpostInnerMat = makeMat({
    color: 0xaab8c4,
    map: texLib.outpostMetal.map,
    normalMap: texLib.outpostMetal.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughnessMap: texLib.outpostMetal.roughnessMap,
    roughness: 1.0,
    metalness: 0.22,
    side: THREE.BackSide
  }, 'ls_outpost_inner_v2', 0.05);

  const outpostConcreteMat = makeMat({
    color: 0xc4ccd2,
    map: texLib.outpostConcrete.map,
    normalMap: texLib.outpostConcrete.normalMap,
    normalScale: new THREE.Vector2(1.05, 1.05),
    roughnessMap: texLib.outpostConcrete.roughnessMap,
    roughness: 1.0,
    metalness: 0.04
  }, 'ls_outpost_conc_v2', 0.72);

  const outpostTrimMat = makeMat({
    color: 0x3b444e,
    normalMap: texLib.outpostMetal.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.40,
    metalness: 0.76
  }, 'ls_outpost_trim_v2', 0.65);

  const outpostAccentAmberMat = makeMat({
    color: 0xd97c2b,
    normalMap: texLib.outpostMetal.normalMap,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 0.48,
    metalness: 0.28
  }, 'ls_outpost_amber_v2', 0.55);

  const outpostAccentTealMat = makeMat({
    color: 0x3d7384,
    normalMap: texLib.outpostMetal.normalMap,
    normalScale: new THREE.Vector2(0.4, 0.4),
    roughness: 0.46,
    metalness: 0.34
  }, 'ls_outpost_teal_v2', 0.55);

  const outpostDoorMat = makeMat({
    color: 0xdde5ec,
    map: texLib.outpostDoor.map,
    normalMap: texLib.outpostDoor.normalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughnessMap: texLib.outpostDoor.roughnessMap,
    roughness: 1.0,
    metalness: 0.62
  }, 'ls_outpost_door_v2', 0.65);

  const concreteMat = makeMat({
    color: 0x52595f,
    map: texLib.scree.map,
    normalMap: texLib.scree.normalMap,
    roughness: 0.88,
    metalness: 0.05
  }, 'ls_outpost_conc', 0.7);

  const basaltColMat = makeMat({
    color: 0x565d65,
    map: texLib.basaltCliff.map,
    normalMap: texLib.basaltCliff.normalMap,
    roughness: 0.78,
    metalness: 0.04
  }, 'ls_basalt_col', 0.75);

  const rustMat = makeMat({
    color: 0x9b5535,
    map: texLib.rustedIron.map,
    normalMap: texLib.rustedIron.normalMap,
    roughness: 0.74,
    metalness: 0.35
  }, 'ls_rusted_relay', 0.6);

  const darkSteelMat = makeMat({
    color: 0x4a525a,
    roughness: 0.44,
    metalness: 0.72
  }, 'ls_dark_steel_v2', 0.6);

  const outpostFloorMat = makeMat({
    color: 0xbac4cc,
    map: texLib.outpostFloor.map,
    normalMap: texLib.outpostFloor.normalMap,
    normalScale: new THREE.Vector2(0.42, 0.42),
    roughnessMap: texLib.outpostFloor.roughnessMap,
    roughness: 1.0,
    metalness: 0.30
  }, 'ls_outpost_floor_v3', 0.0);

  const outpostScreenMat = makeMat({
    color: 0xffffff,
    map: texLib.outpostScreen,
    emissive: new THREE.Color(0x9beeff),
    emissiveMap: texLib.outpostScreen,
    emissiveIntensity: 1.15,
    roughness: 0.22,
    metalness: 0.08
  }, 'ls_outpost_screen_v2', 0.02);

  for (const pm of [outpostInnerMat, outpostAccentAmberMat, outpostAccentTealMat, outpostFloorMat, outpostScreenMat]) {
    const m = new THREE.Mesh(prewarmGeo, pm);
    m.frustumCulled = false;
    prewarmGroup.add(m);
  }

  function createHoloPlacardTexture(titleText, priceText, accentHex) {
    const cvs = document.createElement('canvas');
    cvs.width = 320;
    cvs.height = 148;
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);

    ctx.fillStyle = 'rgba(6, 26, 38, 0.84)';
    ctx.beginPath();
    ctx.roundRect(10, 10, 300, 128, 16);
    ctx.fill();

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#dff8ff';
    ctx.font = '700 34px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleText, 160, 50);

    ctx.fillStyle = accentHex;
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(priceText, 160, 100);

    const tex = new THREE.CanvasTexture(cvs);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  const holoSolidMat = new THREE.MeshBasicMaterial({
    color: 0x52e8ff,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const holoWireMat = new THREE.MeshBasicMaterial({
    color: 0xa6f6ff,
    wireframe: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const holoAmberMat = new THREE.MeshBasicMaterial({
    color: 0xffc656,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const holoConeMat = new THREE.MeshBasicMaterial({
    color: 0x3ce0ff,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const tentHoloPlacardMat = new THREE.SpriteMaterial({
    map: createHoloPlacardTexture('TENT', '5 CHIRAL', '#56f0ff'),
    transparent: true,
    opacity: 0.96,
    depthWrite: false
  });
  const bikeHoloPlacardMat = new THREE.SpriteMaterial({
    map: createHoloPlacardTexture('BIKE', '10 CHIRAL', '#ffca58'),
    transparent: true,
    opacity: 0.96,
    depthWrite: false
  });
  let activeConsoleHoloHighlight = null;

  // Icelandic grazing sheep wool (warm textured creamy-oatmeal fleece + charcoal face/legs)
  const sheepWoolMat = makeMat({
    color: 0xc2bdb0,
    normalMap: texLib.moss.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.96,
    metalness: 0.0
  }, 'ls_sheep_wool_v2', 0.12);

  const sheepDarkMat = makeMat({
    color: 0x201e1c,
    roughness: 0.88,
    metalness: 0.02
  }, 'ls_sheep_dark', 0.25);

  // Opaque reflective sky/hearth glass for solid architectural lanterns, attics, dormers & well water
  const opaqueWindowGlassMat = new THREE.ShaderMaterial({
    fog: false,
    uniforms: { ...ATMO_UNIFORMS },
    vertexShader: /* glsl */`
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vWNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec2 vUv;
      ${ATMO_GLSL_PARS}
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWPos);
        float fres = pow(1.0 - abs(dot(normalize(vWNorm), viewDir)), 3.0);
        vec3 dayGlass = mix(vec3(0.06, 0.075, 0.09), uFogColor * 0.68, clamp(fres * 0.78 + 0.16, 0.0, 0.75));
        float duskGlow = smoothstep(0.05, 0.55, uNightFactor) * 0.86 + 0.12;
        vec3 warmHearth = vec3(1.55, 0.96, 0.42) * mix(0.68, 1.18, 1.0 - vUv.y);
        vec3 col = mix(dayGlass, warmHearth, duskGlow);
        col = applyIcelandAtmo(col, vWPos);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  // See-through architectural window glass so the player can clearly view the outside world from indoors
  const windowGlassMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
    uniforms: { ...ATMO_UNIFORMS },
    vertexShader: /* glsl */`
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWPos = wp.xyz;
        vWNorm = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vWPos;
      varying vec3 vWNorm;
      varying vec2 vUv;
      ${ATMO_GLSL_PARS}
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWPos);
        float fres = pow(1.0 - abs(dot(normalize(vWNorm), viewDir)), 3.2);
        vec3 skyGlass = mix(vec3(0.18, 0.24, 0.30), uFogColor * 0.74, clamp(fres * 0.78 + 0.14, 0.0, 0.80));
        float duskGlow = (smoothstep(0.05, 0.55, uNightFactor) * 0.62 + 0.04) * (1.0 - uInsideBuilding * 0.92);
        vec3 warmHearth = vec3(1.45, 0.90, 0.40) * mix(0.68, 1.15, 1.0 - vUv.y);
        vec3 col = mix(skyGlass, warmHearth, duskGlow * (0.35 + 0.65 * fres));
        col = applyIcelandAtmo(col, vWPos);
        float alpha = mix(mix(0.14, 0.44, fres), mix(0.07, 0.28, fres), uInsideBuilding);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  // Drifting Translucent Woodsmoke Plume Shader (for authentic Icelandic turf-house chimneys!)
  const chimneySmokeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
    uniforms: {
      ...ATMO_UNIFORMS,
      uMistTex: { value: texLib.mistPuff }
    },
    vertexShader: /* glsl */`
      attribute vec4 aSmokeSeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLife;
      varying float vSeed;
      uniform float uTime;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      void main() {
        vUv = uv;
        vSeed = aSmokeSeed.x;
        // Continuous rising & wind-drifting chimney smoke cycle [0..1]
        float life = fract(uTime * 0.095 + aSmokeSeed.y);
        vLife = life;

        #ifdef USE_INSTANCING
          vec3 origin = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #else
          vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        #endif

        float rise = life * mix(16.5, 9.0, clamp(uWindStrength * 0.42, 0.0, 1.0));
        float driftDist = pow(life, 1.15) * (6.0 + uWindStrength * 22.0);
        vec3 center = origin + vec3(
          uWindDir.x * driftDist + sin(uTime * 0.6 + vSeed) * life * (1.0 + uWindStrength * 0.6),
          rise,
          uWindDir.y * driftDist + cos(uTime * 0.5 + vSeed) * life * (1.0 + uWindStrength * 0.6)
        );

        float sz = mix(1.4, 9.8, pow(life, 0.78)) * aSmokeSeed.z;
        vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 wp = center + camRight * position.x * sz * 1.3 + camUp * position.y * sz;
        vWorldPos = wp;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D uMistTex;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLife;
      varying float vSeed;
      ${ATMO_GLSL_PARS}
      void main() {
        vec2 c = (vUv - 0.5) * 2.0;
        float r2 = dot(c, c);
        if (r2 >= 0.94) discard;
        float radial = pow(max(1.0 - r2 / 0.94, 0.0), 2.3);
        float wisp = atmoFbm(vUv * 3.2 + vec2(vSeed - uWindTime * 0.08, -uTime * 0.22 - uWindTime * 0.10));
        float texA = texture2D(uMistTex, vUv).a;
        float fade = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.45, 1.0, vLife));
        float a = radial * mix(texA, wisp, 0.5) * fade * 0.34;
        if (a < 0.008) discard;
        vec3 col = mix(vec3(0.76, 0.80, 0.84) * uSunColor, vec3(0.06, 0.08, 0.11), uNightFactor * 0.88);
        col = applyIcelandAtmo(col, vWorldPos);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  const cyanGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.22, 1.15, 1.38) });
  const cyanSoftMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.14, 0.68, 0.86) });
  const amberGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.35, 0.38) });

  const haloCanvas = document.createElement('canvas');
  haloCanvas.width = haloCanvas.height = 64;
  const hctx = haloCanvas.getContext('2d');
  const grad = hctx.createRadialGradient(32, 32, 1, 32, 32, 28);
  grad.addColorStop(0, 'rgba(255,250,235,0.92)');
  grad.addColorStop(0.25, 'rgba(130,235,255,0.45)');
  grad.addColorStop(1, 'rgba(0,180,255,0.0)');
  hctx.fillStyle = grad;
  hctx.fillRect(0, 0, 64, 64);
  const haloTex = new THREE.CanvasTexture(haloCanvas);

  const cyanSpriteMat = new THREE.SpriteMaterial({
    map: haloTex, color: 0x38e8ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
  });
  const amberSpriteMat = new THREE.SpriteMaterial({
    map: haloTex, color: 0xffc455, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
  });

  function addBoxCollider(colliders, spec, lx, lz, hx, hz, sc = 1.0, extra = {}) {
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    const wx = spec.x + (lx * cosY + lz * sinY) * sc;
    const wz = spec.z + (-lx * sinY + lz * cosY) * sc;
    const col = {
      kind: 'box',
      x: wx,
      z: wz,
      r: Math.hypot(hx, hz) * sc,
      hx: hx * sc,
      hz: hz * sc,
      cosY,
      sinY,
      ...extra
    };
    colliders.push(col);
    return col;
  }

  /**
   * Partition a 2D wall rectangle (u in [uMin, uMax], y in [yMin, yMax]) around rectangular holes
   * [{ u, y, w, h }] and invoke emitRect(u0, u1, y0, y1) for each solid sub-panel.
   */
  function partitionWallRect(uMin, uMax, yMin, yMax, holes, emitRect) {
    const eps = 0.004;
    const uCoords = [uMin, uMax];
    const activeHoles = [];
    for (const hole of holes) {
      const hu0 = Math.max(uMin, hole.u - hole.w * 0.5);
      const hu1 = Math.min(uMax, hole.u + hole.w * 0.5);
      const hy0 = Math.max(yMin, hole.y - hole.h * 0.5);
      const hy1 = Math.min(yMax, hole.y + hole.h * 0.5);
      if (hu1 - hu0 > eps && hy1 - hy0 > eps) {
        uCoords.push(hu0, hu1);
        activeHoles.push({ u0: hu0, u1: hu1, y0: hy0, y1: hy1 });
      }
    }
    uCoords.sort((a, b) => a - b);
    const uniqueU = [uCoords[0]];
    for (let i = 1; i < uCoords.length; i++) {
      if (uCoords[i] - uniqueU[uniqueU.length - 1] > eps) uniqueU.push(uCoords[i]);
    }
    for (let ui = 0; ui < uniqueU.length - 1; ui++) {
      const u0 = uniqueU[ui];
      const u1 = uniqueU[ui + 1];
      if (u1 - u0 <= eps) continue;
      const uMid = (u0 + u1) * 0.5;
      const stripHoles = activeHoles
        .filter((h) => uMid > h.u0 && uMid < h.u1)
        .sort((a, b) => a.y0 - b.y0);
      let curY = yMin;
      for (const h of stripHoles) {
        if (h.y0 - curY > eps) emitRect(u0, u1, curY, h.y0);
        if (h.y1 > curY) curY = h.y1;
      }
      if (yMax - curY > eps) emitRect(u0, u1, curY, yMax);
    }
  }

  function addHollowWallShell(grp, colliders, spec, opts) {
    const {
      w, h, len, wt, baseY = 0.95,
      doorX = 0, doorW = 1.4, doorH = 2.2,
      sc = 1.0, sideMat, frontMat, backMat,
      doorState, sideColPad = 0,
      windows = [],
      windowRevealMat = trimWhiteMat
    } = opts;
    const fMat = frontMat || sideMat;
    const bMat = backMat || sideMat;

    const toWinHoles = (face) => windows
      .filter((win) => win.face === face && (win.y - win.h * 0.5) < baseY + h - 0.05)
      .map((win) => ({
        u: (face === 'left' || face === 'right') ? win.z : win.x,
        y: win.y,
        w: Math.max(0.1, win.w - 0.04),
        h: Math.max(0.1, win.h - 0.04)
      }));

    const emitWallAlongZ = (xPos, mat, holes) => {
      partitionWallRect(-len * 0.5, len * 0.5, baseY, baseY + h, holes, (z0, z1, y0, y1) => {
        const segL = z1 - z0;
        const segH = y1 - y0;
        const geo = scaleBoxUVsWorld(new THREE.BoxGeometry(wt, segH, segL), wt, segH, segL, 2.6);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(xPos, (y0 + y1) * 0.5, (z0 + z1) * 0.5);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        grp.add(mesh);
      });
    };

    const emitWallAlongX = (zPos, mat, holes) => {
      const innerLeft = -w * 0.5 + wt;
      const innerRight = w * 0.5 - wt;
      partitionWallRect(innerLeft, innerRight, baseY, baseY + h, holes, (x0, x1, y0, y1) => {
        const segW = x1 - x0;
        const segH = y1 - y0;
        const geo = scaleBoxUVsWorld(new THREE.BoxGeometry(segW, segH, wt), segW, segH, wt, 2.6);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, zPos);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        grp.add(mesh);
      });
    };

    // Left & right structural walls (with window cutouts)
    emitWallAlongZ(-(w * 0.5 - wt * 0.5), sideMat, toWinHoles('left'));
    addBoxCollider(colliders, spec, -(w * 0.5 - wt * 0.5), 0, wt * 0.5 + sideColPad, len * 0.5, sc);
    emitWallAlongZ(w * 0.5 - wt * 0.5, sideMat, toWinHoles('right'));
    addBoxCollider(colliders, spec, w * 0.5 - wt * 0.5, 0, wt * 0.5 + sideColPad, len * 0.5, sc);

    // Back wall (with window cutouts)
    emitWallAlongX(-(len * 0.5 - wt * 0.5), bMat, toWinHoles('back'));
    addBoxCollider(colliders, spec, 0, -(len * 0.5 - wt * 0.5), (w - wt * 2) * 0.5, wt * 0.5, sc);

    // Front wall split around doorway opening + front windows
    const frontZ = len * 0.5 - wt * 0.5;
    const innerLeft = -w * 0.5 + wt;
    const innerRight = w * 0.5 - wt;
    const doorLeft = doorX - doorW * 0.5;
    const doorRight = doorX + doorW * 0.5;
    const frontHoles = [
      { u: doorX, y: baseY + doorH * 0.5, w: doorW, h: doorH },
      ...toWinHoles('front')
    ];
    emitWallAlongX(frontZ, fMat, frontHoles);

    const lw = doorLeft - innerLeft;
    if (lw > 0.05) {
      addBoxCollider(colliders, spec, innerLeft + lw * 0.5, frontZ, lw * 0.5, wt * 0.5, sc);
    }
    const rw = innerRight - doorRight;
    if (rw > 0.05) {
      addBoxCollider(colliders, spec, doorRight + rw * 0.5, frontZ, rw * 0.5, wt * 0.5, sc);
    }

    if (doorState) {
      addBoxCollider(colliders, spec, doorX, frontZ, doorW * 0.5, wt * 0.5, sc, {
        doorRef: doorState,
        isDoor: true
      });
    }

    // Solid window reveal/jamb sleeves bridging outer & inner wall surfaces cleanly
    const jambT = 0.045;
    const sleeveD = wt + 0.02;
    for (const win of windows) {
      if ((win.y - win.h * 0.5) >= baseY + h - 0.05) continue;
      const hw = Math.max(0.1, win.w - 0.04);
      const hh = Math.max(0.1, win.h - 0.04);
      const rGrp = new THREE.Group();
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(hw, jambT, sleeveD), windowRevealMat);
      topBar.position.y = hh * 0.5 - jambT * 0.5;
      rGrp.add(topBar);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(hw, jambT, sleeveD), windowRevealMat);
      botBar.position.y = -hh * 0.5 + jambT * 0.5;
      rGrp.add(botBar);
      for (const sx of [-1, 1]) {
        const sideBar = new THREE.Mesh(new THREE.BoxGeometry(jambT, hh, sleeveD), windowRevealMat);
        sideBar.position.x = sx * (hw * 0.5 - jambT * 0.5);
        rGrp.add(sideBar);
      }
      if (win.face === 'left') {
        rGrp.position.set(-(w * 0.5 - wt * 0.5), win.y, win.z);
        rGrp.rotation.y = Math.PI * 0.5;
      } else if (win.face === 'right') {
        rGrp.position.set(w * 0.5 - wt * 0.5, win.y, win.z);
        rGrp.rotation.y = -Math.PI * 0.5;
      } else if (win.face === 'front') {
        rGrp.position.set(win.x, win.y, len * 0.5 - wt * 0.5);
      } else if (win.face === 'back') {
        rGrp.position.set(win.x, win.y, -(len * 0.5 - wt * 0.5));
      }
      grp.add(rGrp);
    }
  }

  /**
   * 1. Iconic Tarred Timber Icelandic Church (Búðakirkja style!) — Full Walkable Interior Scale
   */
  function buildIcelandicChurch(spec, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = 1.0;
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;

    const w = 7.4;
    const h = 4.2;
    const len = 13.4;
    const roofH = 3.6;
    const wt = 0.28;
    const baseY = 0.95;
    const doorW = 1.68;
    const doorH = 2.48;

    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    const doorWorldX = spec.x + (len * 0.5) * sinY;
    const doorWorldZ = spec.z + (len * 0.5) * cosY;

    const doorState = {
      id: `church_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Church',
      worldX: doorWorldX,
      worldY: gy - 0.35 + baseY,
      worldZ: doorWorldZ,
      isOpen: false,
      openProgress: 0,
      isDouble: true,
      leftPivot: null,
      rightPivot: null,
      swingAngle: 1.68
    };
    doorsList.push(doorState);

    // Deep dry-stone basalt plinth sunk into hillside (top sits cleanly at baseY = 0.95)
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.65, 2.70, len + 0.65), dryStoneMat);
    plinth.position.y = baseY - 1.35;
    plinth.receiveShadow = true;
    grp.add(plinth);

    // Hollow tarred-timber nave with openable doorway & real window openings
    const churchWinSpecs = [];
    for (const wz of [-3.8, 0.0, 3.8]) {
      churchWinSpecs.push({ face: 'left', z: wz, y: baseY + 2.25, w: 0.96, h: 1.72 });
      churchWinSpecs.push({ face: 'right', z: wz, y: baseY + 2.25, w: 0.96, h: 1.72 });
    }
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX: 0, doorW, doorH, sc,
      sideMat: tarredChurchMat,
      doorState,
      windows: churchWinSpecs
    });

    // Front & rear gable end triangles
    const gableGeo = createGableEndGeo(w, roofH);
    const gFront = new THREE.Mesh(gableGeo, tarredChurchMat);
    gFront.position.set(0, baseY + h, len * 0.5 + 0.01);
    gFront.castShadow = true;
    gFront.receiveShadow = true;
    grp.add(gFront);
    const gBack = new THREE.Mesh(gableGeo, tarredChurchMat);
    gBack.position.set(0, baseY + h, -len * 0.5 - 0.01);
    gBack.rotation.y = Math.PI;
    gBack.castShadow = true;
    gBack.receiveShadow = true;
    grp.add(gBack);

    // Crisp white eaves cornice strips along both flanks + vertical corner pilasters
    for (const sx of [-w * 0.5 - 0.04, w * 0.5 + 0.04]) {
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, len + 0.52), trimWhiteMat);
      cornice.position.set(sx, baseY + h - 0.04, 0);
      grp.add(cornice);
    }
    for (const sx of [-w * 0.5 + 0.04, w * 0.5 - 0.04]) {
      for (const sz of [-len * 0.5 + 0.04, len * 0.5 - 0.04]) {
        const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.16, h + 0.06, 0.16), trimWhiteMat);
        pilaster.position.set(sx, baseY + h * 0.5, sz);
        grp.add(pilaster);
      }
    }

    // Steep charcoal-slate corrugated gable roof + ridge cap + crisp white gable verge fascia boards
    const roofOverhang = 0.42;
    const roof = createThickPitchedRoof(w, len, roofH, roofCharcoalMat, darkSteelMat, roofOverhang, 0.20);
    roof.position.y = baseY + h;
    grp.add(roof);

    const slopeW = Math.hypot(w * 0.5 + roofOverhang, roofH);
    const slopeAngle = Math.atan2(roofH, w * 0.5 + roofOverhang);
    for (const sz of [-(len * 0.5 + roofOverhang * 0.94), len * 0.5 + roofOverhang * 0.94]) {
      for (const side of [-1, 1]) {
        const rake = new THREE.Mesh(new THREE.BoxGeometry(slopeW + 0.08, 0.20, 0.12), trimWhiteMat);
        rake.position.set(side * (w * 0.5 + roofOverhang) * 0.5, baseY + h + roofH * 0.5 - 0.03, sz);
        rake.rotation.z = -side * slopeAngle;
        grp.add(rake);
      }
    }

    // Slender tarred square bell tower steeple rising from front ridge
    const towerZ = len * 0.5 - 1.65;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(2.1, 3.6, 2.1), tarredChurchMat);
    tower.position.set(0, baseY + h + 2.65, towerZ);
    tower.castShadow = true;
    tower.receiveShadow = true;
    grp.add(tower);

    for (const sx of [-1.01, 1.01]) {
      for (const sz of [-1.01, 1.01]) {
        const tPil = new THREE.Mesh(new THREE.BoxGeometry(0.11, 3.55, 0.11), trimWhiteMat);
        tPil.position.set(sx, baseY + h + 2.65, towerZ + sz);
        grp.add(tPil);
      }
    }
    const towerTrim = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.15, 2.28), trimWhiteMat);
    towerTrim.position.set(0, baseY + h + 4.42, towerZ);
    grp.add(towerTrim);

    const belfryFront = createNordicWindow(0.66, 0.88, trimWhiteMat, opaqueWindowGlassMat, 2);
    belfryFront.position.set(0, baseY + h + 3.55, towerZ + 1.07);
    grp.add(belfryFront);
    for (const side of [-1, 1]) {
      const belfrySide = createNordicWindow(0.64, 0.88, trimWhiteMat, opaqueWindowGlassMat, 2);
      belfrySide.position.set(side * 1.07, baseY + h + 3.55, towerZ);
      belfrySide.rotation.y = side * Math.PI * 0.5;
      grp.add(belfrySide);
    }

    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.62, 3.8, 4), roofCharcoalMat);
    spire.position.set(0, baseY + h + 6.35, towerZ);
    spire.rotation.y = Math.PI * 0.25;
    spire.castShadow = true;
    spire.receiveShadow = true;
    grp.add(spire);

    const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), brassHardwareMat);
    finialOrb.position.set(0, baseY + h + 8.22, towerZ);
    grp.add(finialOrb);
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.25, 0.09), trimWhiteMat);
    crossV.position.set(0, baseY + h + 8.80, towerZ);
    grp.add(crossV);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.09, 0.09), trimWhiteMat);
    crossH.position.set(0, baseY + h + 9.02, towerZ);
    grp.add(crossH);

    // Crisp white-trimmed oxblood-red double doorway + pediment cap + flanking porch lanterns + stone steps
    const frontZ = len * 0.5;
    for (const sx of [-doorW * 0.5 - 0.07, doorW * 0.5 + 0.07]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.14, doorH + 0.10, 0.34), trimWhiteMat);
      jamb.position.set(sx, baseY + doorH * 0.5, frontZ - 0.08);
      grp.add(jamb);
    }
    const doorPediment = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.52, 0.18, 0.40), trimWhiteMat);
    doorPediment.position.set(0, baseY + doorH + 0.10, frontZ - 0.04);
    grp.add(doorPediment);

    // Dynamic pivoting double doors wrapped in a mount group (preserves world yaw/scale cleanly!)
    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(0, baseY, frontZ - 0.12);
    grp.add(doorMount);

    const leafW = doorW * 0.5 - 0.015;
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-doorW * 0.5, 0, 0);
    const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.09), doorRedMat);
    leftLeaf.position.set(leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    leftLeaf.castShadow = true;
    leftPivot.add(leftLeaf);
    const leftHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.14), brassHardwareMat);
    leftHandle.position.set(leafW - 0.12, 1.05, 0);
    leftPivot.add(leftHandle);
    doorMount.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(doorW * 0.5, 0, 0);
    const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.09), doorRedMat);
    rightLeaf.position.set(-leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    rightLeaf.castShadow = true;
    rightPivot.add(rightLeaf);
    const rightHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.14), brassHardwareMat);
    rightHandle.position.set(-(leafW - 0.12), 1.05, 0);
    rightPivot.add(rightHandle);
    doorMount.add(rightPivot);

    doorState.leftPivot = leftPivot;
    doorState.rightPivot = rightPivot;

    for (const sx of [-1.28, 1.28]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.24), darkSteelMat);
      bracket.position.set(sx, baseY + 2.15, frontZ + 0.10);
      grp.add(bracket);
      const lanternGlass = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.20), opaqueWindowGlassMat);
      lanternGlass.position.set(sx, baseY + 1.98, frontZ + 0.18);
      grp.add(lanternGlass);
      const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.12, 4), darkSteelMat);
      lanternCap.position.set(sx, baseY + 2.18, frontZ + 0.18);
      lanternCap.rotation.y = Math.PI * 0.25;
      grp.add(lanternCap);
    }

    const stepLower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.36, 1.35), dryStoneMat);
    stepLower.position.set(0, baseY - 0.32, frontZ + 0.65);
    stepLower.receiveShadow = true;
    grp.add(stepLower);
    const stepUpper = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.32, 0.72), dryStoneMat);
    stepUpper.position.set(0, baseY - 0.10, frontZ + 0.34);
    stepUpper.receiveShadow = true;
    grp.add(stepUpper);

    // Small gable window above front door
    const gableWin = createNordicWindow(0.82, 1.04, trimWhiteMat, opaqueWindowGlassMat, 2);
    gableWin.position.set(0, baseY + h + 1.25, frontZ + 0.05);
    grp.add(gableWin);

    // Three tall narrow crisp white-muntin church windows along each flank
    for (const side of [-1, 1]) {
      for (const wz of [-3.8, 0.0, 3.8]) {
        const win = createNordicWindow(0.96, 1.72, trimWhiteMat, windowGlassMat, 3);
        win.position.set(side * (w * 0.5 + 0.04), baseY + 2.25, wz);
        win.rotation.y = side * Math.PI * 0.5;
        grp.add(win);
      }
    }

    buildingsList.push({
      kind: 'church',
      spec, gy, w, h, len, roofH, wt, sc, cosY, sinY,
      floorWorldY: gy - 0.35 + baseY,
      door: doorState,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });

    return grp;
  }

  /**
   * 2. Traditional Low-Slung Icelandic Turf-Roof Farmhouse (Torfbær) — Larger Walkable Structure
   */
  function buildTurfCottage(spec, smokeOrigins, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const w = 7.2;
    const h = 2.65;
    const len = 11.2;
    const roofH = 2.75;
    const wt = 0.44;
    const baseY = 0.95;
    const doorX = -1.15;
    const doorW = 1.25;
    const doorH = 2.15;

    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    const doorWorldX = spec.x + (doorX * cosY + (len * 0.5) * sinY) * sc;
    const doorWorldZ = spec.z + (-doorX * sinY + (len * 0.5) * cosY) * sc;

    const doorState = {
      id: `cottage_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Turf Farmhouse',
      worldX: doorWorldX,
      worldY: gy - 0.35 + baseY * sc,
      worldZ: doorWorldZ,
      isOpen: false,
      openProgress: 0,
      isDouble: false,
      leftPivot: null,
      rightPivot: null,
      swingAngle: -1.65
    };
    doorsList.push(doorState);

    // Sunken dry-stacked mossy basalt foundation & subfloor (top at baseY)
    const stoneFloor = new THREE.Mesh(new THREE.BoxGeometry(w + 0.85, 2.70, len + 0.45), dryStoneMat);
    stoneFloor.position.y = baseY - 1.35;
    stoneFloor.receiveShadow = true;
    grp.add(stoneFloor);

    // Hollow dry-stone side & back walls + tarred-timber front wall with doorway & window openings
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: dryStoneMat,
      backMat: tarredChurchMat,
      frontMat: tarredChurchMat,
      doorState,
      sideColPad: 0.35,
      windows: [
        { face: 'front', x: 1.35, y: baseY + 1.35, w: 1.05, h: 1.08 },
        { face: 'back', x: 0.0, y: baseY + 1.32, w: 0.95, h: 1.02 }
      ]
    });

    const gGeo = createGableEndGeo(w - 0.24, roofH);
    const gf = new THREE.Mesh(gGeo, tarredChurchMat);
    gf.position.set(0, baseY + h, len * 0.5 + 0.02);
    gf.castShadow = true;
    grp.add(gf);
    const gb = new THREE.Mesh(gGeo, tarredChurchMat);
    gb.position.set(0, baseY + h, -len * 0.5 - 0.02);
    gb.rotation.y = Math.PI;
    gb.castShadow = true;
    grp.add(gb);

    // Thick sculpted mossy Icelandic turf roof
    const turfRoof = createOrganicTurfRoof(w + 0.55, len + 0.3, roofH, turfRoofMat, darkWeatheredTimberMat);
    turfRoof.position.y = baseY + h - 0.04;
    grp.add(turfRoof);

    // Traditional battered mossy turf-and-earth side buttress embankments
    for (const side of [-1, 1]) {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(1.25, h + 0.45, len - 0.55), turfRoofMat);
      bank.position.set(side * (w * 0.5 + 0.72), baseY + 0.35, 0);
      bank.rotation.z = side * 0.24;
      bank.castShadow = true;
      bank.receiveShadow = true;
      grp.add(bank);
    }

    // Weathered stone chimney
    const chX = -1.35;
    const chY = baseY + h + roofH + 0.55;
    const chZ = -1.6;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.82, 2.2, 0.82), dryStoneMat);
    chimney.position.set(chX, chY - 0.55, chZ);
    chimney.castShadow = true;
    grp.add(chimney);

    if (spec.hasSmoke) {
      const wx = spec.x + (chX * cosY + chZ * sinY) * sc;
      const wz = spec.z + (-chX * sinY + chZ * cosY) * sc;
      const wy = (gy - 0.35) + (chY + 0.55) * sc;
      smokeOrigins.push({ x: wx, y: wy, z: wz });
    }

    // Timber entry door frame, projecting porch hood, stone steps & dynamic pivoting door
    const frontZ = len * 0.5;
    for (const sx of [doorX - doorW * 0.5 - 0.06, doorX + doorW * 0.5 + 0.06]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.12, doorH + 0.08, 0.38), darkWeatheredTimberMat);
      jamb.position.set(sx, baseY + doorH * 0.5, frontZ - 0.08);
      grp.add(jamb);
    }
    const porchHood = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.55, 0.14, 0.72), darkWeatheredTimberMat);
    porchHood.position.set(doorX, baseY + doorH + 0.10, frontZ + 0.18);
    porchHood.castShadow = true;
    grp.add(porchHood);

    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(doorX - doorW * 0.5, baseY, frontZ - 0.18);
    grp.add(doorMount);

    const doorPivot = new THREE.Group();
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, doorH - 0.04, 0.09), darkWeatheredTimberMat);
    doorLeaf.position.set((doorW - 0.04) * 0.5, (doorH - 0.04) * 0.5, 0);
    doorLeaf.castShadow = true;
    doorPivot.add(doorLeaf);
    const doorLatch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.14), brassHardwareMat);
    doorLatch.position.set(doorW - 0.18, 1.0, 0);
    doorPivot.add(doorLatch);
    doorMount.add(doorPivot);
    doorState.leftPivot = doorPivot;

    const cStep = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.34, 0.95), dryStoneMat);
    cStep.position.set(doorX, baseY - 0.24, frontZ + 0.42);
    cStep.receiveShadow = true;
    grp.add(cStep);

    // Crisp white-framed multi-pane windows (front, attic & rear)
    const winF = createNordicWindow(1.05, 1.08, trimWhiteMat, windowGlassMat, 2);
    winF.position.set(1.35, baseY + 1.35, frontZ + 0.04);
    grp.add(winF);

    const winAttic = createNordicWindow(0.72, 0.78, trimWhiteMat, opaqueWindowGlassMat, 2);
    winAttic.position.set(0.0, baseY + h + 1.15, frontZ + 0.05);
    grp.add(winAttic);

    const winRear = createNordicWindow(0.95, 1.02, trimWhiteMat, windowGlassMat, 2);
    winRear.position.set(0.0, baseY + 1.32, -(frontZ + 0.04));
    winRear.rotation.y = Math.PI;
    grp.add(winRear);

    buildingsList.push({
      kind: 'turf_cottage',
      spec, gy, w, h, len, roofH, wt, sc, cosY, sinY,
      floorWorldY: gy - 0.35 + baseY * sc,
      door: doorState,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });

    return grp;
  }

  /**
   * 3. Weathered Silver-Grey Driftwood Vertical-Plank Barn / Boathouse — Larger Walkable Structure
   */
  function buildWeatheredBarn(spec, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const w = 7.0;
    const h = 3.1;
    const len = 10.4;
    const roofH = 2.45;
    const wt = 0.26;
    const baseY = 0.95;
    const doorW = 2.15;
    const doorH = 2.38;

    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    const doorWorldX = spec.x + (len * 0.5) * sinY * sc;
    const doorWorldZ = spec.z + (len * 0.5) * cosY * sc;

    const doorState = {
      id: `barn_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Barn',
      worldX: doorWorldX,
      worldY: gy - 0.35 + baseY * sc,
      worldZ: doorWorldZ,
      isOpen: false,
      openProgress: 0,
      isDouble: true,
      leftPivot: null,
      rightPivot: null,
      swingAngle: -1.75
    };
    doorsList.push(doorState);

    // Sunken dry-stone rubble footing/subfloor
    const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 2.70, len + 0.45), dryStoneMat);
    base.position.y = baseY - 1.35;
    base.receiveShadow = true;
    grp.add(base);

    // Hollow bleached silver-grey vertical board timber walls with window openings
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX: 0, doorW, doorH, sc,
      sideMat: weatheredBarnMat,
      doorState,
      windows: [
        { face: 'right', z: -2.2, y: baseY + 1.65, w: 0.84, h: 0.88 },
        { face: 'right', z: 2.2, y: baseY + 1.65, w: 0.84, h: 0.88 }
      ]
    });

    // Exposed dark-timber corner posts & mid-wall structural posts
    for (const sx of [-w * 0.5 + 0.02, w * 0.5 - 0.02]) {
      for (const sz of [-len * 0.5 + 0.02, 0, len * 0.5 - 0.02]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, h, 0.18), darkWeatheredTimberMat);
        post.position.set(sx, baseY + h * 0.5, sz);
        grp.add(post);
      }
    }

    const gGeo = createGableEndGeo(w, roofH);
    const gf = new THREE.Mesh(gGeo, weatheredBarnMat);
    gf.position.set(0, baseY + h, len * 0.5 + 0.01);
    gf.castShadow = true;
    grp.add(gf);
    const gb = new THREE.Mesh(gGeo, weatheredBarnMat);
    gb.position.set(0, baseY + h, -len * 0.5 - 0.01);
    gb.rotation.y = Math.PI;
    gb.castShadow = true;
    grp.add(gb);

    // Weathered zinc-silver or oxidized moss-green corrugated roof
    const roofMat = spec.roofStyle < 0.52 ? roofZincMat : spec.roofStyle < 0.84 ? roofMossTinMat : roofCharcoalMat;
    const roof = createThickPitchedRoof(w, len, roofH, roofMat, darkWeatheredTimberMat, 0.42, 0.18);
    roof.position.y = baseY + h;
    grp.add(roof);

    // Dynamic pivoting barn double doors wrapped in mount group
    const frontZ = len * 0.5;
    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(0, baseY, frontZ - 0.08);
    grp.add(doorMount);

    const leafW = doorW * 0.5 - 0.02;
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-doorW * 0.5, 0, 0);
    const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.10), darkWeatheredTimberMat);
    leftLeaf.position.set(leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    leftLeaf.castShadow = true;
    leftPivot.add(leftLeaf);
    doorMount.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(doorW * 0.5, 0, 0);
    const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.10), darkWeatheredTimberMat);
    rightLeaf.position.set(-leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    rightLeaf.castShadow = true;
    rightPivot.add(rightLeaf);
    doorMount.add(rightPivot);

    doorState.leftPivot = leftPivot;
    doorState.rightPivot = rightPivot;

    // Gable hayloft hatch above barn doors + stone entry ramp
    const loftHatch = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.05, 0.10), darkWeatheredTimberMat);
    loftHatch.position.set(0, baseY + h + 0.95, frontZ + 0.02);
    grp.add(loftHatch);

    const bStep = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.36, 1.15), dryStoneMat);
    bStep.position.set(0, baseY - 0.24, frontZ + 0.52);
    bStep.receiveShadow = true;
    grp.add(bStep);

    // Side windows
    for (const wz of [-2.2, 2.2]) {
      const sideWin = createNordicWindow(0.84, 0.88, trimWhiteMat, windowGlassMat, 2);
      sideWin.position.set(w * 0.5 + 0.04, baseY + 1.65, wz);
      sideWin.rotation.y = Math.PI * 0.5;
      grp.add(sideWin);
    }

    buildingsList.push({
      kind: 'weathered_barn',
      spec, gy, w, h, len, roofH, wt, sc, cosY, sinY,
      floorWorldY: gy - 0.35 + baseY * sc,
      door: doorState,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });

    return grp;
  }

  /** 3b. Two-Story Painted Nordic Timber House (walkable interior, pivoting door, corrugated-iron gable roof & porch) */
  function buildNordicHouse(spec, smokeOrigins, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const w = 6.6;
    const h = 4.2;
    const len = 8.4;
    const roofH = 2.6;
    const wt = 0.28;
    const baseY = 0.95;
    const doorX = 0;
    const doorW = 1.15;
    const doorH = 2.25;
    const wallMat = nordicPaintMats[(spec.paintIdx || 0) % nordicPaintMats.length];
    const roofMat = spec.roofStyle > 0.5 ? roofCharcoalMat : roofMossTinMat;

    const frontLocalZ = len * 0.5;
    const doorWorldX = spec.x + (doorX * cosY + frontLocalZ * sinY) * sc;
    const doorWorldZ = spec.z + (-doorX * sinY + frontLocalZ * cosY) * sc;
    const doorState = {
      id: `nordic_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Nordic House',
      worldX: doorWorldX,
      worldY: (gy - 0.35) + (baseY + 1.1) * sc,
      worldZ: doorWorldZ,
      isOpen: false,
      openProgress: 0,
      isDouble: false,
      leftPivot: null,
      rightPivot: null,
      swingAngle: -1.65
    };
    doorsList.push(doorState);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 1.90, len + 0.5), dryStoneMat);
    plinth.position.y = baseY - 0.95;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    grp.add(plinth);

    const nordicWinSpecs = [
      { face: 'front', x: -1.9, y: baseY + 1.35, w: 0.88, h: 1.05 },
      { face: 'front', x: 1.9, y: baseY + 1.35, w: 0.88, h: 1.05 }
    ];
    for (const wz of [-2.4, 0.0, 2.4]) {
      nordicWinSpecs.push({ face: 'left', z: wz, y: baseY + 1.35, w: 0.88, h: 1.05 });
      nordicWinSpecs.push({ face: 'right', z: wz, y: baseY + 1.35, w: 0.88, h: 1.05 });
      nordicWinSpecs.push({ face: 'left', z: wz, y: baseY + 3.15, w: 0.82, h: 0.92 });
      nordicWinSpecs.push({ face: 'right', z: wz, y: baseY + 3.15, w: 0.82, h: 0.92 });
    }
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: wallMat,
      backMat: wallMat,
      frontMat: wallMat,
      doorState,
      windows: nordicWinSpecs
    });

    const roofY = baseY + h;
    const gableGeo = createGableEndGeo(w, roofH);
    for (const gz of [len * 0.5, -len * 0.5]) {
      const g = new THREE.Mesh(gableGeo, wallMat);
      g.position.set(0, roofY, gz);
      if (gz < 0) g.rotation.y = Math.PI;
      g.castShadow = true;
      g.receiveShadow = true;
      grp.add(g);
    }

    const slopeLen = Math.hypot(w * 0.5 + 0.55, roofH + 0.18);
    const slopeAng = Math.atan2(roofH, w * 0.5);
    for (const side of [-1, 1]) {
      const slope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.14, len + 0.75), roofMat);
      slope.position.set(side * (w * 0.25 + 0.16), roofY + roofH * 0.5 - 0.02, 0);
      slope.rotation.z = -side * slopeAng;
      slope.castShadow = true;
      slope.receiveShadow = true;
      grp.add(slope);
    }

    // Crisp white corner trim boards
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.16, h + 0.1, 0.16), trimWhiteMat);
        trim.position.set(sx * (w * 0.5 + 0.02), baseY + h * 0.5, sz * (len * 0.5 + 0.02));
        grp.add(trim);
      }
    }

    // Front porch hood, stone steps, door jambs & dynamic pivoting door
    const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 1.5), roofMat);
    porchRoof.position.set(0, baseY + 2.48, len * 0.5 + 0.65);
    porchRoof.rotation.x = 0.22;
    porchRoof.castShadow = true;
    grp.add(porchRoof);
    for (const px of [-1.02, 1.02]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.38, 0.14), trimWhiteMat);
      post.position.set(px, baseY + 1.19, len * 0.5 + 1.28);
      post.castShadow = true;
      grp.add(post);
    }
    for (const sx of [doorX - doorW * 0.5 - 0.06, doorX + doorW * 0.5 + 0.06]) {
      const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.12, doorH + 0.08, 0.34), trimWhiteMat);
      jamb.position.set(sx, baseY + doorH * 0.5, len * 0.5 - 0.08);
      grp.add(jamb);
    }
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 1.3), dryStoneMat);
    step.position.set(0, baseY - 0.22, len * 0.5 + 0.72);
    step.receiveShadow = true;
    grp.add(step);

    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(doorX - doorW * 0.5, baseY, len * 0.5 - 0.14);
    grp.add(doorMount);
    const doorPivot = new THREE.Group();
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, doorH - 0.04, 0.09), tarredChurchMat);
    doorLeaf.position.set((doorW - 0.04) * 0.5, (doorH - 0.04) * 0.5, 0);
    doorLeaf.castShadow = true;
    doorPivot.add(doorLeaf);
    const doorLatch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.14), brassHardwareMat);
    doorLatch.position.set(doorW - 0.18, 1.0, 0);
    doorPivot.add(doorLatch);
    doorMount.add(doorPivot);
    doorState.leftPivot = doorPivot;

    // Two-story white-muntin windows
    for (const wz of [-2.4, 0.0, 2.4]) {
      for (const side of [-1, 1]) {
        const w1 = createNordicWindow(0.88, 1.05, trimWhiteMat, windowGlassMat, 2);
        w1.position.set(side * (w * 0.5 + 0.05), baseY + 1.35, wz);
        w1.rotation.y = side * Math.PI * 0.5;
        grp.add(w1);

        const w2 = createNordicWindow(0.82, 0.92, trimWhiteMat, windowGlassMat, 2);
        w2.position.set(side * (w * 0.5 + 0.05), baseY + 3.15, wz);
        w2.rotation.y = side * Math.PI * 0.5;
        grp.add(w2);
      }
    }
    for (const fx of [-1.9, 1.9]) {
      const fw = createNordicWindow(0.88, 1.05, trimWhiteMat, windowGlassMat, 2);
      fw.position.set(fx, baseY + 1.35, len * 0.5 + 0.05);
      grp.add(fw);
    }
    const gableWin = createNordicWindow(0.86, 0.95, trimWhiteMat, opaqueWindowGlassMat, 2);
    gableWin.position.set(0, roofY + 1.05, len * 0.5 + 0.05);
    grp.add(gableWin);

    // Stone chimney + optional hearth smoke
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.1, 0.75), dryStoneMat);
    chim.position.set(-1.3, roofY + roofH * 0.55, -1.6);
    chim.castShadow = true;
    grp.add(chim);
    if (spec.hasSmoke) {
      const lx = -1.3 * sc;
      const lz = -1.6 * sc;
      smokeOrigins.push({
        x: spec.x + lx * cosY + lz * sinY,
        y: gy - 0.35 + (roofY + roofH * 0.55 + 1.1) * sc,
        z: spec.z - lx * sinY + lz * cosY
      });
    }

    buildingsList.push({
      kind: 'nordic_house',
      spec, gy, w, h, len, roofH, wt, sc, cosY, sinY,
      floorWorldY: gy - 0.35 + baseY * sc,
      door: doorState,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });
    return grp;
  }

  /** 3c. Volcanic Stone Smithy & Forge Workshop (walkable interior, pivoting door, forge chimney & anvil) */
  function buildSmithyWorkshop(spec, smokeOrigins, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const w = 6.2;
    const h = 2.9;
    const len = 5.4;
    const roofH = 1.9;
    const wt = 0.34;
    const baseY = 0.95;
    const doorX = 0;
    const doorW = 1.25;
    const doorH = 2.15;

    const frontLocalZ = len * 0.5;
    const doorWorldX = spec.x + (doorX * cosY + frontLocalZ * sinY) * sc;
    const doorWorldZ = spec.z + (-doorX * sinY + frontLocalZ * cosY) * sc;
    const doorState = {
      id: `smithy_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Smithy',
      worldX: doorWorldX,
      worldY: (gy - 0.35) + (baseY + 1.1) * sc,
      worldZ: doorWorldZ,
      isOpen: false,
      openProgress: 0,
      isDouble: false,
      leftPivot: null,
      rightPivot: null,
      swingAngle: -1.65
    };
    doorsList.push(doorState);

    const stoneFloor = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 1.90, len + 0.5), dryStoneMat);
    stoneFloor.position.y = baseY - 0.95;
    stoneFloor.receiveShadow = true;
    grp.add(stoneFloor);

    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: dryStoneMat,
      backMat: dryStoneMat,
      frontMat: dryStoneMat,
      doorState
    });

    const roofY = baseY + h;
    const gableGeo = createGableEndGeo(w, roofH);
    for (const gz of [len * 0.5, -len * 0.5]) {
      const g = new THREE.Mesh(gableGeo, darkWeatheredTimberMat);
      g.position.set(0, roofY, gz);
      if (gz < 0) g.rotation.y = Math.PI;
      grp.add(g);
    }
    const slopeLen = Math.hypot(w * 0.5 + 0.5, roofH + 0.15);
    const slopeAng = Math.atan2(roofH, w * 0.5);
    for (const side of [-1, 1]) {
      const slope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.16, len + 0.7), roofCharcoalMat);
      slope.position.set(side * (w * 0.25 + 0.14), roofY + roofH * 0.5, 0);
      slope.rotation.z = -side * slopeAng;
      slope.castShadow = true;
      slope.receiveShadow = true;
      grp.add(slope);
    }

    // Tall stone forge chimney
    const forgeChim = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.8, 1.1), dryStoneMat);
    forgeChim.position.set(1.6, roofY + 0.9, -1.2);
    forgeChim.castShadow = true;
    grp.add(forgeChim);
    if (spec.hasSmoke) {
      const lx = 1.6 * sc;
      const lz = -1.2 * sc;
      smokeOrigins.push({
        x: spec.x + lx * cosY + lz * sinY,
        y: gy - 0.35 + (roofY + 2.35) * sc,
        z: spec.z - lx * sinY + lz * cosY
      });
    }

    // Open timber lean-to forge porch + anvil on stump + quench trough + pivoting door
    const awning = new THREE.Mesh(new THREE.BoxGeometry(w - 0.4, 0.12, 2.2), weatheredBarnMat);
    awning.position.set(0, baseY + 2.35, len * 0.5 + 1.05);
    awning.rotation.x = 0.24;
    awning.castShadow = true;
    grp.add(awning);
    for (const px of [-2.4, 2.4]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.2, 0.18), darkWeatheredTimberMat);
      post.position.set(px, baseY + 1.05, len * 0.5 + 1.95);
      post.castShadow = true;
      grp.add(post);
    }
    const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.65, 8), darkWeatheredTimberMat);
    stump.position.set(-1.35, baseY + 0.32, len * 0.5 + 1.15);
    grp.add(stump);
    const anvil = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.28), darkSteelMat);
    anvil.position.set(-1.35, baseY + 0.76, len * 0.5 + 1.15);
    grp.add(anvil);
    const trough = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.42, 0.55), darkWeatheredTimberMat);
    trough.position.set(1.45, baseY + 0.21, len * 0.5 + 1.05);
    grp.add(trough);

    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(doorX - doorW * 0.5, baseY, len * 0.5 - 0.18);
    grp.add(doorMount);
    const doorPivot = new THREE.Group();
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, doorH - 0.04, 0.09), tarredChurchMat);
    doorLeaf.position.set((doorW - 0.04) * 0.5, (doorH - 0.04) * 0.5, 0);
    doorLeaf.castShadow = true;
    doorPivot.add(doorLeaf);
    const doorLatch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.14), brassHardwareMat);
    doorLatch.position.set(doorW - 0.18, 1.0, 0);
    doorPivot.add(doorLatch);
    doorMount.add(doorPivot);
    doorState.leftPivot = doorPivot;

    buildingsList.push({
      kind: 'smithy',
      spec, gy, w, h, len, roofH, wt, sc, cosY, sinY,
      floorWorldY: gy - 0.35 + baseY * sc,
      door: doorState,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });
    return grp;
  }

  /** 3d. Compact Tarred-Wood & Turf Storehouse / Drying Shed (walkable interior, pivoting door & wooden crates) */
  function buildStorehouseShed(spec, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const w = 4.8;
    const h = 2.3;
    const len = 4.2;
    const roofH = 1.65;
    const wt = 0.24;
    const baseY = 0.95;
    const doorX = 0;
    const doorW = 1.25;
    const doorH = 1.95;

    const frontLocalZ = len * 0.5;
    const doorWorldX = spec.x + (doorX * cosY + frontLocalZ * sinY) * sc;
    const doorWorldZ = spec.z + (-doorX * sinY + frontLocalZ * cosY) * sc;
    const doorState = {
      id: `shed_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Storehouse',
      worldX: doorWorldX,
      worldY: (gy - 0.35) + (baseY + 1.0) * sc,
      worldZ: doorWorldZ,
      isOpen: false,
      openProgress: 0,
      isDouble: false,
      leftPivot: null,
      rightPivot: null,
      swingAngle: -1.65
    };
    doorsList.push(doorState);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 1.90, len + 0.3), dryStoneMat);
    plinth.position.y = baseY - 0.95;
    grp.add(plinth);

    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: tarredChurchMat,
      backMat: tarredChurchMat,
      frontMat: tarredChurchMat,
      doorState
    });

    const roofY = baseY + h;
    const gableGeo = createGableEndGeo(w, roofH);
    for (const gz of [len * 0.5, -len * 0.5]) {
      const g = new THREE.Mesh(gableGeo, tarredChurchMat);
      g.position.set(0, roofY, gz);
      if (gz < 0) g.rotation.y = Math.PI;
      grp.add(g);
    }
    const slopeLen = Math.hypot(w * 0.5 + 0.45, roofH + 0.15);
    const slopeAng = Math.atan2(roofH, w * 0.5);
    for (const side of [-1, 1]) {
      const slope = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.28, len + 0.6), turfRoofMat);
      slope.position.set(side * (w * 0.25 + 0.12), roofY + roofH * 0.5 + 0.04, 0);
      slope.rotation.z = -side * slopeAng;
      slope.castShadow = true;
      slope.receiveShadow = true;
      grp.add(slope);
    }

    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(doorX - doorW * 0.5, baseY, len * 0.5 - 0.14);
    grp.add(doorMount);
    const doorPivot = new THREE.Group();
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, doorH - 0.04, 0.09), weatheredBarnMat);
    doorLeaf.position.set((doorW - 0.04) * 0.5, (doorH - 0.04) * 0.5, 0);
    doorLeaf.castShadow = true;
    doorPivot.add(doorLeaf);
    const doorLatch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.14), brassHardwareMat);
    doorLatch.position.set(doorW - 0.18, 0.95, 0);
    doorPivot.add(doorLatch);
    doorMount.add(doorPivot);
    doorState.leftPivot = doorPivot;

    for (const [cxOff, czOff, sz] of [[-1.6, len * 0.5 + 0.55, 0.62], [-1.0, len * 0.5 + 0.52, 0.48], [1.5, len * 0.5 + 0.50, 0.55]]) {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), weatheredBarnMat);
      crate.position.set(cxOff, baseY + sz * 0.5 - 0.08, czOff);
      crate.castShadow = true;
      grp.add(crate);
    }

    buildingsList.push({
      kind: 'storehouse',
      spec, gy, w, h, len, roofH, wt, sc, cosY, sinY,
      floorWorldY: gy - 0.35 + baseY * sc,
      door: doorState,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });
    return grp;
  }

  /** Helper: compute slight base lift so large footprints clear any uphill slope without terrain poking into floor */
  function computePadBaseLift(spec, gy, hw, hl, cosY, sinY, sc, maxLift = 0.85) {
    let maxY = gy;
    for (const sx of [-hw, hw]) {
      for (const sz of [-hl, hl]) {
        const wx = spec.x + (sx * cosY + sz * sinY) * sc;
        const wz = spec.z + (-sx * sinY + sz * cosY) * sc;
        const ty = getTerrainHeight(wx, wz);
        if (ty > maxY) maxY = ty;
      }
    }
    return Math.min(maxLift, Math.max(0.0, maxY - gy));
  }

  /** 3g. Stately Two-Story Nordic Country Manor (walkable hall + upper mezzanine + conservatory wing) */
  function buildNordicManor(spec, smokeOrigins, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);

    const w = 11.4;
    const h = 5.4;
    const len = 13.8;
    const roofH = 3.4;
    const wt = 0.32;
    const baseY = 0.95;
    const doorX = 0;
    const doorW = 1.90;
    const doorH = 2.60;

    const baseLift = computePadBaseLift(spec, gy, w * 0.5, len * 0.5, cosY, sinY, sc);
    const baseWorldY = gy - 0.35 + baseLift;
    grp.position.set(spec.x, baseWorldY, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const wallMat = nordicPaintMats[(spec.paintIdx || 0) % nordicPaintMats.length];
    const roofMat = spec.roofStyle > 0.5 ? roofCharcoalMat : roofMossTinMat;

    const frontLocalZ = len * 0.5;
    const doorState = {
      id: `manor_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Manor',
      worldX: spec.x + (doorX * cosY + frontLocalZ * sinY) * sc,
      worldY: baseWorldY + (baseY + 1.2) * sc,
      worldZ: spec.z + (-doorX * sinY + frontLocalZ * cosY) * sc,
      isOpen: false,
      openProgress: 0,
      isDouble: true,
      leftPivot: null,
      rightPivot: null,
      swingAngle: 1.65
    };
    doorsList.push(doorState);

    // Dressed basalt-ashlar foundation plinth + wide stone entrance terrace
    const plinth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(w + 0.85, 2.8, len + 0.85), w + 0.85, 2.8, len + 0.85, 2.6), ashlarStoneMat);
    plinth.position.y = baseY - 1.40;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    grp.add(plinth);

    const manorWinSpecs = [
      { face: 'front', x: -3.4, y: baseY + 1.55, w: 1.05, h: 1.35 },
      { face: 'front', x: 3.4, y: baseY + 1.55, w: 1.05, h: 1.35 },
      { face: 'front', x: -3.4, y: baseY + 3.95, w: 0.98, h: 1.15 },
      { face: 'front', x: 0.0, y: baseY + 4.05, w: 1.05, h: 1.15 },
      { face: 'front', x: 3.4, y: baseY + 3.95, w: 0.98, h: 1.15 }
    ];
    for (const wz of [-4.2, -1.4, 1.4, 4.2]) {
      manorWinSpecs.push({ face: 'left', z: wz, y: baseY + 1.55, w: 0.95, h: 1.35 });
      manorWinSpecs.push({ face: 'left', z: wz, y: baseY + 3.95, w: 0.90, h: 1.15 });
      manorWinSpecs.push({ face: 'right', z: wz, y: baseY + 3.95, w: 0.90, h: 1.15 });
    }
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: wallMat,
      backMat: wallMat,
      frontMat: wallMat,
      doorState,
      windows: manorWinSpecs
    });

    // Main Gable Ends & Steep Roof + Dormers
    const gableGeo = createGableEndGeo(w, roofH);
    for (const gz of [len * 0.5 + 0.01, -len * 0.5 - 0.01]) {
      const g = new THREE.Mesh(gableGeo, wallMat);
      g.position.set(0, baseY + h, gz);
      if (gz < 0) g.rotation.y = Math.PI;
      g.castShadow = true;
      g.receiveShadow = true;
      grp.add(g);
    }

    const roof = createThickPitchedRoof(w, len, roofH, roofMat, trimWhiteMat, 0.48, 0.22);
    roof.position.y = baseY + h;
    grp.add(roof);

    // Crisp white gable fascia rakes on front & rear gables
    const mSlopeW = Math.hypot(w * 0.5 + 0.48, roofH);
    const mSlopeAng = Math.atan2(roofH, w * 0.5 + 0.48);
    for (const sz of [-(len * 0.5 + 0.45), len * 0.5 + 0.45]) {
      for (const side of [-1, 1]) {
        const rake = new THREE.Mesh(new THREE.BoxGeometry(mSlopeW + 0.10, 0.22, 0.14), trimWhiteMat);
        rake.position.set(side * (w * 0.5 + 0.48) * 0.5, baseY + h + roofH * 0.5 - 0.03, sz);
        rake.rotation.z = -side * mSlopeAng;
        grp.add(rake);
      }
    }

    // Two roof dormer windows on each side slope
    for (const side of [-1, 1]) {
      for (const dz of [-3.2, 3.2]) {
        const dormer = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.35, 1.65), wallMat);
        dormer.position.set(side * (w * 0.28), baseY + h + roofH * 0.45, dz);
        dormer.castShadow = true;
        grp.add(dormer);
        const dRoof = createThickPitchedRoof(1.75, 1.65, 0.72, roofMat, trimWhiteMat, 0.14, 0.12);
        dRoof.position.set(side * (w * 0.28), baseY + h + roofH * 0.45 + 0.67, dz);
        dRoof.rotation.y = side * Math.PI * 0.5;
        grp.add(dRoof);
        const dWin = createNordicWindow(0.82, 0.88, trimWhiteMat, opaqueWindowGlassMat, 2);
        dWin.position.set(side * (w * 0.28 + 0.90), baseY + h + roofH * 0.45, dz);
        dWin.rotation.y = side * Math.PI * 0.5;
        grp.add(dWin);
      }
    }

    // Crisp white corner pilasters & horizontal belt molding
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.22, h + 0.12, 0.22), trimWhiteMat);
        pil.position.set(sx * (w * 0.5 + 0.02), baseY + h * 0.5, sz * (len * 0.5 + 0.02));
        grp.add(pil);
      }
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, len + 0.16), trimWhiteMat);
      belt.position.set(sx * (w * 0.5 + 0.03), baseY + 2.85, 0);
      grp.add(belt);
    }

    // Side Conservatory / Bay Sunroom Wing on +X flank
    const wingW = 2.8;
    const wingLen = 5.6;
    const wingH = 3.2;
    const wingPlinth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(wingW, 2.4, wingLen), wingW, 2.4, wingLen, 2.2), ashlarStoneMat);
    wingPlinth.position.set(w * 0.5 + wingW * 0.5 - 0.1, baseY - 1.2, 0.2);
    grp.add(wingPlinth);
    const wingBody = new THREE.Mesh(new THREE.BoxGeometry(wingW, wingH, wingLen), wallMat);
    wingBody.position.set(w * 0.5 + wingW * 0.5 - 0.1, baseY + wingH * 0.5, 0.2);
    wingBody.castShadow = true;
    wingBody.receiveShadow = true;
    grp.add(wingBody);
    const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.45, 0.18, wingLen + 0.55), roofMat);
    wingRoof.position.set(w * 0.5 + wingW * 0.5, baseY + wingH + 0.35, 0.2);
    wingRoof.rotation.z = -0.28;
    wingRoof.castShadow = true;
    grp.add(wingRoof);
    for (const wz of [-1.4, 0.2, 1.8]) {
      const cw = createNordicWindow(1.15, 1.75, trimWhiteMat, opaqueWindowGlassMat, 3);
      cw.position.set(w * 0.5 + wingW - 0.08, baseY + 1.65, wz);
      cw.rotation.y = Math.PI * 0.5;
      grp.add(cw);
    }
    addBoxCollider(colliders, spec, w * 0.5 + wingW * 0.5 - 0.1, 0.2, wingW * 0.5, wingLen * 0.5, sc);

    // Grand Columned Front Portico, Pediment & Stone Steps
    const portZ = len * 0.5 + 1.05;
    const portRoof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 2.25), trimWhiteMat);
    portRoof.position.set(0, baseY + 3.35, portZ);
    portRoof.castShadow = true;
    grp.add(portRoof);
    const portCap = createThickPitchedRoof(4.4, 2.2, 1.05, roofMat, trimWhiteMat, 0.18, 0.14);
    portCap.position.set(0, baseY + 3.45, portZ);
    grp.add(portCap);
    for (const px of [-1.95, -1.15, 1.15, 1.95]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 3.25, 10), trimWhiteMat);
      col.position.set(px, baseY + 1.62, portZ + 0.78);
      col.castShadow = true;
      grp.add(col);
    }
    const terrace = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(4.8, 0.48, 2.5), 4.8, 0.48, 2.5, 2.0), ashlarStoneMat);
    terrace.position.set(0, baseY - 0.24, portZ);
    terrace.receiveShadow = true;
    grp.add(terrace);
    const steps = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(3.2, 0.36, 1.3), 3.2, 0.36, 1.3, 2.0), ashlarStoneMat);
    steps.position.set(0, baseY - 0.42, portZ + 1.55);
    steps.receiveShadow = true;
    grp.add(steps);

    // Double Carved Manor Front Doors
    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(0, baseY, len * 0.5 - 0.12);
    grp.add(doorMount);

    const leafW = doorW * 0.5 - 0.015;
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-doorW * 0.5, 0, 0);
    const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.10), doorRedMat);
    leftLeaf.position.set(leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    leftLeaf.castShadow = true;
    leftPivot.add(leftLeaf);
    const leftHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.20, 0.15), brassHardwareMat);
    leftHandle.position.set(leafW - 0.12, 1.10, 0);
    leftPivot.add(leftHandle);
    doorMount.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(doorW * 0.5, 0, 0);
    const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.10), doorRedMat);
    rightLeaf.position.set(-leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    rightLeaf.castShadow = true;
    rightPivot.add(rightLeaf);
    const rightHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.20, 0.15), brassHardwareMat);
    rightHandle.position.set(-(leafW - 0.12), 1.10, 0);
    rightPivot.add(rightHandle);
    doorMount.add(rightPivot);
    doorState.leftPivot = leftPivot;
    doorState.rightPivot = rightPivot;

    // Two-story multi-pane Manor windows
    for (const wz of [-4.2, -1.4, 1.4, 4.2]) {
      const wL1 = createNordicWindow(0.95, 1.35, trimWhiteMat, windowGlassMat, 2);
      wL1.position.set(-(w * 0.5 + 0.05), baseY + 1.55, wz);
      wL1.rotation.y = -Math.PI * 0.5;
      grp.add(wL1);
      const wL2 = createNordicWindow(0.90, 1.15, trimWhiteMat, windowGlassMat, 2);
      wL2.position.set(-(w * 0.5 + 0.05), baseY + 3.95, wz);
      wL2.rotation.y = -Math.PI * 0.5;
      grp.add(wL2);
      const wR2 = createNordicWindow(0.90, 1.15, trimWhiteMat, windowGlassMat, 2);
      wR2.position.set(w * 0.5 + 0.05, baseY + 3.95, wz);
      wR2.rotation.y = Math.PI * 0.5;
      grp.add(wR2);
    }
    for (const fx of [-3.4, 3.4]) {
      const fw1 = createNordicWindow(1.05, 1.35, trimWhiteMat, windowGlassMat, 2);
      fw1.position.set(fx, baseY + 1.55, len * 0.5 + 0.05);
      grp.add(fw1);
      const fw2 = createNordicWindow(0.98, 1.15, trimWhiteMat, windowGlassMat, 2);
      fw2.position.set(fx, baseY + 3.95, len * 0.5 + 0.05);
      grp.add(fw2);
    }
    const fCenterTop = createNordicWindow(1.05, 1.15, trimWhiteMat, windowGlassMat, 2);
    fCenterTop.position.set(0, baseY + 4.05, len * 0.5 + 0.05);
    grp.add(fCenterTop);

    // Tall Ashlar Stone Chimney + Woodsmoke
    const chX = -4.2;
    const chZ = -0.8;
    const chim = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.05, 3.2, 1.05), 1.05, 3.2, 1.05, 2.2), ashlarStoneMat);
    chim.position.set(chX, baseY + h + roofH * 0.55 + 0.85, chZ);
    chim.castShadow = true;
    grp.add(chim);
    if (spec.hasSmoke) {
      smokeOrigins.push({
        x: spec.x + (chX * cosY + chZ * sinY) * sc,
        y: baseWorldY + (baseY + h + roofH * 0.55 + 2.5) * sc,
        z: spec.z + (-chX * sinY + chZ * cosY) * sc
      });
    }

    buildingsList.push({
      kind: 'manor',
      spec, gy, baseWorldY, w, h, len, roofH, wt, sc, cosY, sinY,
      doorW,
      floorWorldY: baseWorldY + baseY * sc,
      door: doorState,
      walkableZones: [],
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });
    return grp;
  }

  /** 3h. Grand H-Plan Icelandic Stone-and-Timber Estate Mansion (walkable hall + U-shaped gallery + study) */
  function buildGrandMansion(spec, smokeOrigins, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);

    const w = 14.4;
    const h = 6.2;
    const len = 12.2;
    const roofH = 3.6;
    const wt = 0.36;
    const baseY = 0.95;
    const doorX = 0;
    const doorW = 2.15;
    const doorH = 2.75;

    const baseLift = computePadBaseLift(spec, gy, w * 0.5 + 1.5, len * 0.5 + 2.2, cosY, sinY, sc, 0.95);
    const baseWorldY = gy - 0.35 + baseLift;
    grp.position.set(spec.x, baseWorldY, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const wallMat = nordicPaintMats[(spec.paintIdx || 0) % nordicPaintMats.length];
    const roofMat = spec.roofStyle > 0.5 ? roofCharcoalMat : roofMossTinMat;

    const frontLocalZ = len * 0.5;
    const doorState = {
      id: `mansion_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Mansion',
      worldX: spec.x + (doorX * cosY + frontLocalZ * sinY) * sc,
      worldY: baseWorldY + (baseY + 1.3) * sc,
      worldZ: spec.z + (-doorX * sinY + frontLocalZ * cosY) * sc,
      isOpen: false,
      openProgress: 0,
      isDouble: true,
      leftPivot: null,
      rightPivot: null,
      swingAngle: 1.65
    };
    doorsList.push(doorState);

    // Wide Dressed Ashlar Estate Terrace Foundation + Front Balustrade Steps
    const terracePlinth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(w + 2.8, 3.0, len + 4.4), w + 2.8, 3.0, len + 4.4, 2.8), ashlarStoneMat);
    terracePlinth.position.set(0, baseY - 1.50, 0.6);
    terracePlinth.receiveShadow = true;
    grp.add(terracePlinth);

    const frontSteps = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(4.4, 0.46, 1.8), 4.4, 0.46, 1.8, 2.2), ashlarStoneMat);
    frontSteps.position.set(0, baseY - 0.40, len * 0.5 + 3.4);
    frontSteps.receiveShadow = true;
    grp.add(frontSteps);

    // Hollow Great Hall Shell with real window openings
    const mansionWinSpecs = [
      { face: 'front', x: 0, y: baseY + 4.55, w: 1.25, h: 1.25 }
    ];
    for (const wz of [-3.6, 0.0, 3.6]) {
      mansionWinSpecs.push({ face: 'left', z: wz, y: baseY + 1.55, w: 1.05, h: 1.38 });
      mansionWinSpecs.push({ face: 'left', z: wz, y: baseY + 4.35, w: 0.98, h: 1.20 });
      mansionWinSpecs.push({ face: 'right', z: wz, y: baseY + 1.55, w: 1.05, h: 1.38 });
      mansionWinSpecs.push({ face: 'right', z: wz, y: baseY + 4.35, w: 0.98, h: 1.20 });
    }
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: wallMat,
      backMat: wallMat,
      frontMat: wallMat,
      doorState,
      windows: mansionWinSpecs
    });

    // Ashlar stone lower-story exterior cladding bands (partitioned around lower windows!) + crisp white belt molding
    const lowerStoneHoles = [-3.6, 0.0, 3.6].map((wz) => ({ u: wz, y: baseY + 1.55, w: 1.01, h: 1.34 }));
    for (const side of [-1, 1]) {
      partitionWallRect(-(len + 0.10) * 0.5, (len + 0.10) * 0.5, baseY, baseY + 2.85, lowerStoneHoles, (z0, z1, y0, y1) => {
        const segL = z1 - z0;
        const segH = y1 - y0;
        const sideStone = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.10, segH, segL), 0.10, segH, segL, 2.4), ashlarStoneMat);
        sideStone.position.set(side * (w * 0.5 + 0.03), (y0 + y1) * 0.5, (z0 + z1) * 0.5);
        grp.add(sideStone);
      });
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, len + 0.24), trimWhiteMat);
      belt.position.set(side * (w * 0.5 + 0.04), baseY + 2.90, 0);
      grp.add(belt);
    }
    const backStone = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(w + 0.10, 2.85, 0.10), w + 0.10, 2.85, 0.10, 2.4), ashlarStoneMat);
    backStone.position.set(0, baseY + 1.42, -len * 0.5 - 0.03);
    grp.add(backStone);

    // Main Gable Ends & Roof
    const gableGeo = createGableEndGeo(w, roofH);
    for (const gz of [len * 0.5 + 0.01, -len * 0.5 - 0.01]) {
      const g = new THREE.Mesh(gableGeo, wallMat);
      g.position.set(0, baseY + h, gz);
      if (gz < 0) g.rotation.y = Math.PI;
      g.castShadow = true;
      grp.add(g);
    }
    const roof = createThickPitchedRoof(w, len, roofH, roofMat, trimWhiteMat, 0.52, 0.24);
    roof.position.y = baseY + h;
    grp.add(roof);

    // Symmetrical Projecting Flanking Pavilions (H-plan wings — outside main hall so interior stays wide open!)
    for (const side of [-1, 1]) {
      const px = side * (w * 0.5 - 1.80);
      const wingW = 3.6;
      const wingLen = len + 3.2;

      for (const [pz, pDepth] of [[len * 0.5 + 0.85, 1.80], [-len * 0.5 - 0.70, 1.50]]) {
        const wingBody = new THREE.Mesh(new THREE.BoxGeometry(wingW, h, pDepth), wallMat);
        wingBody.position.set(px, baseY + h * 0.5, pz);
        wingBody.castShadow = true;
        wingBody.receiveShadow = true;
        grp.add(wingBody);

        const wingStone = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(wingW + 0.12, 2.85, pDepth + 0.10), wingW + 0.12, 2.85, pDepth + 0.10, 2.4), ashlarStoneMat);
        wingStone.position.set(px, baseY + 1.42, pz);
        grp.add(wingStone);

        const wingBelt = new THREE.Mesh(new THREE.BoxGeometry(wingW + 0.18, 0.18, pDepth + 0.18), trimWhiteMat);
        wingBelt.position.set(px, baseY + 2.90, pz);
        grp.add(wingBelt);
      }

      const wingRoof = createThickPitchedRoof(wingW, wingLen, 1.95, roofMat, trimWhiteMat, 0.35, 0.18);
      wingRoof.position.set(px, baseY + h, 0.2);
      grp.add(wingRoof);

      const wgGeo = createGableEndGeo(wingW, 1.95);
      const wgF = new THREE.Mesh(wgGeo, wallMat);
      wgF.position.set(px, baseY + h, 0.2 + wingLen * 0.5 + 0.01);
      grp.add(wgF);
      const wgB = new THREE.Mesh(wgGeo, wallMat);
      wgB.position.set(px, baseY + h, 0.2 - wingLen * 0.5 - 0.01);
      wgB.rotation.y = Math.PI;
      grp.add(wgB);

      // White corner pilasters & fascia rakes on each wing pavilion
      for (const cxOff of [-wingW * 0.5, wingW * 0.5]) {
        const wPil = new THREE.Mesh(new THREE.BoxGeometry(0.18, h + 0.10, 0.18), trimWhiteMat);
        wPil.position.set(px + cxOff, baseY + h * 0.5, 0.2 + wingLen * 0.5);
        grp.add(wPil);
      }
      const wSlopeW = Math.hypot(wingW * 0.5 + 0.35, 1.95);
      const wSlopeAng = Math.atan2(1.95, wingW * 0.5 + 0.35);
      for (const rSide of [-1, 1]) {
        const wRake = new THREE.Mesh(new THREE.BoxGeometry(wSlopeW + 0.08, 0.18, 0.12), trimWhiteMat);
        wRake.position.set(px + rSide * (wingW * 0.5 + 0.35) * 0.5, baseY + h + 0.95, 0.2 + wingLen * 0.5 + 0.32);
        wRake.rotation.z = -rSide * wSlopeAng;
        grp.add(wRake);
      }

      // Front wing multi-pane windows + wing tip collider
      for (const wy of [1.55, 4.25]) {
        const fw = createNordicWindow(1.15, 1.35, trimWhiteMat, opaqueWindowGlassMat, 2);
        fw.position.set(px, baseY + wy, 0.2 + wingLen * 0.5 + 0.08);
        grp.add(fw);
      }
      addBoxCollider(colliders, spec, px, len * 0.5 + 0.85, wingW * 0.5, 0.9, sc);
      addBoxCollider(colliders, spec, px, -len * 0.5 - 0.70, wingW * 0.5, 0.75, sc);
    }

    // Central Grand Portico & Rooftop Belvedere Lantern Cupola
    const portZ = len * 0.5 + 0.95;
    const portEntablature = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.38, 2.1), trimWhiteMat);
    portEntablature.position.set(0, baseY + 3.45, portZ);
    portEntablature.castShadow = true;
    grp.add(portEntablature);
    for (const px of [-2.35, -1.35, 1.35, 2.35]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.19, 3.35, 12), trimWhiteMat);
      col.position.set(px, baseY + 1.68, portZ + 0.72);
      col.castShadow = true;
      grp.add(col);
    }

    const cupY = baseY + h + roofH - 0.35;
    const cupola = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.1, 2.5), trimWhiteMat);
    cupola.position.set(0, cupY + 0.95, 0);
    cupola.castShadow = true;
    grp.add(cupola);
    const cupSpire = new THREE.Mesh(new THREE.ConeGeometry(1.95, 2.35, 4), roofMat);
    cupSpire.position.set(0, cupY + 3.15, 0);
    cupSpire.rotation.y = Math.PI * 0.25;
    cupSpire.castShadow = true;
    grp.add(cupSpire);
    const cupFinial = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), brassHardwareMat);
    cupFinial.position.set(0, cupY + 4.35, 0);
    grp.add(cupFinial);
    for (const side of [-1, 1]) {
      const cw = createNordicWindow(0.86, 0.96, trimWhiteMat, opaqueWindowGlassMat, 2);
      cw.position.set(side * 1.27, cupY + 1.05, 0);
      cw.rotation.y = side * Math.PI * 0.5;
      grp.add(cw);
    }

    // Grand Double Entry Doors
    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(0, baseY, len * 0.5 - 0.14);
    grp.add(doorMount);

    const leafW = doorW * 0.5 - 0.015;
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-doorW * 0.5, 0, 0);
    const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.11), doorRedMat);
    leftLeaf.position.set(leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    leftLeaf.castShadow = true;
    leftPivot.add(leftLeaf);
    const leftHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.16), brassHardwareMat);
    leftHandle.position.set(leafW - 0.14, 1.15, 0);
    leftPivot.add(leftHandle);
    doorMount.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(doorW * 0.5, 0, 0);
    const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.11), doorRedMat);
    rightLeaf.position.set(-leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    rightLeaf.castShadow = true;
    rightPivot.add(rightLeaf);
    const rightHandle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.16), brassHardwareMat);
    rightHandle.position.set(-(leafW - 0.14), 1.15, 0);
    rightPivot.add(rightHandle);
    doorMount.add(rightPivot);
    doorState.leftPivot = leftPivot;
    doorState.rightPivot = rightPivot;

    // 2-story perimeter windows + twin stone chimneys
    for (const wz of [-3.6, 0.0, 3.6]) {
      for (const side of [-1, 1]) {
        const sx = side * (w * 0.5 + 0.09);
        const w1 = createNordicWindow(1.05, 1.38, trimWhiteMat, windowGlassMat, 2);
        w1.position.set(sx, baseY + 1.55, wz);
        w1.rotation.y = side * Math.PI * 0.5;
        grp.add(w1);
        const w2 = createNordicWindow(0.98, 1.20, trimWhiteMat, windowGlassMat, 2);
        w2.position.set(sx, baseY + 4.35, wz);
        w2.rotation.y = side * Math.PI * 0.5;
        grp.add(w2);
      }
    }
    const fTopWin = createNordicWindow(1.25, 1.25, trimWhiteMat, windowGlassMat, 2);
    fTopWin.position.set(0, baseY + 4.55, len * 0.5 + 0.06);
    grp.add(fTopWin);

    for (const chX of [-4.2, 4.2]) {
      const chim = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.0, 3.2, 1.0), 1.0, 3.2, 1.0, 2.2), ashlarStoneMat);
      chim.position.set(chX, baseY + h + roofH * 0.45 + 0.9, -1.5);
      chim.castShadow = true;
      grp.add(chim);
    }
    if (spec.hasSmoke) {
      smokeOrigins.push({
        x: spec.x + (-4.2 * cosY - 1.5 * sinY) * sc,
        y: baseWorldY + (baseY + h + roofH * 0.45 + 2.55) * sc,
        z: spec.z + (4.2 * sinY - 1.5 * cosY) * sc
      });
    }

    buildingsList.push({
      kind: 'mansion',
      spec, gy, baseWorldY, w, h, len, roofH, wt, sc, cosY, sinY,
      doorW,
      floorWorldY: baseWorldY + baseY * sc,
      door: doorState,
      walkableZones: [],
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });
    return grp;
  }

  /** 3i. Monumental Nordic Basalt Fortress Castle: 42m Outer Bailey Curtain Walls & Corner Bastions + 24m Great Keep (walkable Great Hall + U-Gallery) */
  function buildNordicCastle(spec, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const sc = spec.scale || 1.0;
    const cosY = Math.cos(spec.yaw);
    const sinY = Math.sin(spec.yaw);

    const w = 24.0;
    const h = 12.5;
    const len = 24.0;
    const roofH = 4.6;
    const wt = 0.80;
    const baseY = 1.15;
    const doorX = 0;
    const doorW = 3.40;
    const doorH = 4.40;

    const baseLift = computePadBaseLift(spec, gy, 20.5, 21.5, cosY, sinY, sc, 1.35);
    const baseWorldY = gy - 0.35 + baseLift;
    grp.position.set(spec.x, baseWorldY, spec.z);
    grp.rotation.y = spec.yaw;
    grp.scale.setScalar(sc);

    const frontLocalZ = len * 0.5;
    const doorState = {
      id: `castle_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Castle Gate',
      worldX: spec.x + (doorX * cosY + frontLocalZ * sinY) * sc,
      worldY: baseWorldY + (baseY + 1.8) * sc,
      worldZ: spec.z + (-doorX * sinY + frontLocalZ * cosY) * sc,
      isOpen: false,
      openProgress: 0,
      isDouble: true,
      leftPivot: null,
      rightPivot: null,
      swingAngle: 1.62
    };
    doorsList.push(doorState);

    // 1. Expansive 42m x 44m Outer Bailey Bastion Plinth + Wide Causeway Ramp
    const baileyW = 42.0;
    const baileyLen = 44.0;
    const courtyard = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(baileyW, 4.2, baileyLen), baileyW, 4.2, baileyLen, 3.6), ashlarStoneMat);
    courtyard.position.set(0, baseY - 2.10, 0);
    courtyard.receiveShadow = true;
    grp.add(courtyard);

    const approachRamp = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(6.8, 1.65, 9.4), 6.8, 1.65, 9.4, 3.0), ashlarStoneMat);
    approachRamp.position.set(0, baseY - 1.64, 26.5);
    approachRamp.rotation.x = 0.181;
    approachRamp.receiveShadow = true;
    grp.add(approachRamp);

    for (const sx of [-3.65, 3.65]) {
      const rWall = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.65, 1.05, 9.4), 0.65, 1.05, 9.4, 2.4), ashlarStoneMat);
      rWall.position.set(sx, baseY - 0.50, 26.5);
      rWall.rotation.x = 0.181;
      rWall.castShadow = true;
      grp.add(rWall);
    }

    // 1b. Outer Perimeter Curtain Walls, Battlements, Corner Bastion Towers & Barbican Outer Gatehouse
    const cwH = 7.4;
    const cwT = 1.15;
    const cwX = 20.2;
    const cwZ = 21.2;

    // Back curtain wall
    const backCurtain = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(cwX * 2, cwH, cwT), cwX * 2, cwH, cwT, 3.2), ashlarStoneMat);
    backCurtain.position.set(0, baseY + cwH * 0.5, -cwZ);
    backCurtain.castShadow = true;
    backCurtain.receiveShadow = true;
    grp.add(backCurtain);
    addBoxCollider(colliders, spec, 0, -cwZ, cwX, 0.62, sc);

    // Side curtain walls
    for (const sx of [-1, 1]) {
      const sideCurtain = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(cwT, cwH, cwZ * 2), cwT, cwH, cwZ * 2, 3.2), ashlarStoneMat);
      sideCurtain.position.set(sx * cwX, baseY + cwH * 0.5, 0);
      sideCurtain.castShadow = true;
      sideCurtain.receiveShadow = true;
      grp.add(sideCurtain);
      addBoxCollider(colliders, spec, sx * cwX, 0, 0.62, cwZ, sc);
    }

    // Front curtain wall wings leaving a 6.4m clear archway centered at x = 0
    for (const sx of [-1, 1]) {
      const fCurtain = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(17.0, cwH, cwT), 17.0, cwH, cwT, 3.2), ashlarStoneMat);
      fCurtain.position.set(sx * 11.7, baseY + cwH * 0.5, cwZ);
      fCurtain.castShadow = true;
      fCurtain.receiveShadow = true;
      grp.add(fCurtain);
      addBoxCollider(colliders, spec, sx * 11.7, cwZ, 8.5, 0.62, sc);
    }

    // Outer curtain battlements
    for (let cx = -16.8; cx <= 16.81; cx += 2.8) {
      const bmB = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.35, 1.15, 0.62), 1.35, 1.15, 0.62, 2.2), ashlarStoneMat);
      bmB.position.set(cx, baseY + cwH + 0.55, -cwZ);
      grp.add(bmB);
      if (Math.abs(cx) > 5.8) {
        const bmF = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.35, 1.15, 0.62), 1.35, 1.15, 0.62, 2.2), ashlarStoneMat);
        bmF.position.set(cx, baseY + cwH + 0.55, cwZ);
        grp.add(bmF);
      }
    }
    for (let cz = -16.8; cz <= 16.81; cz += 2.8) {
      for (const sx of [-cwX, cwX]) {
        const bmS = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.62, 1.15, 1.35), 0.62, 1.15, 1.35, 2.2), ashlarStoneMat);
        bmS.position.set(sx, baseY + cwH + 0.55, cz);
        grp.add(bmS);
      }
    }

    // Four Outer Corner Cylindrical Bastion Towers (13.5m masonry + spires)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bx = sx * cwX;
        const bz = sz * cwZ;
        const bShaft = new THREE.Mesh(scaleGeoUVs(new THREE.CylinderGeometry(3.0, 3.25, 13.5, 14), 6.0, 4.5), ashlarStoneMat);
        bShaft.position.set(bx, baseY + 6.75, bz);
        bShaft.castShadow = true;
        bShaft.receiveShadow = true;
        grp.add(bShaft);

        const bCorbel = new THREE.Mesh(scaleGeoUVs(new THREE.CylinderGeometry(3.32, 3.0, 0.65, 14), 6.0, 0.5), ashlarStoneMat);
        bCorbel.position.set(bx, baseY + 13.7, bz);
        grp.add(bCorbel);

        const bSpire = new THREE.Mesh(new THREE.ConeGeometry(3.52, 5.6, 14), roofMossTinMat);
        bSpire.position.set(bx, baseY + 16.6, bz);
        bSpire.castShadow = true;
        grp.add(bSpire);

        const bFinial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.5, 6), darkSteelMat);
        bFinial.position.set(bx, baseY + 19.9, bz);
        grp.add(bFinial);

        addBoxCollider(colliders, spec, bx, bz, 2.95, 2.95, sc);
      }
    }

    // Front Outer Barbican Twin Gatehouse Towers & Over-Gate Bridge (clear open arch |x| < 3.15)
    for (const sx of [-1, 1]) {
      const gx = sx * 4.45;
      const gTower = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.6, 10.6, 3.2), 2.6, 10.6, 3.2, 2.8), ashlarStoneMat);
      gTower.position.set(gx, baseY + 5.3, cwZ + 0.35);
      gTower.castShadow = true;
      gTower.receiveShadow = true;
      grp.add(gTower);

      const gCap = new THREE.Mesh(new THREE.ConeGeometry(2.25, 3.2, 4), roofMossTinMat);
      gCap.position.set(gx, baseY + 12.15, cwZ + 0.35);
      gCap.rotation.y = Math.PI * 0.25;
      grp.add(gCap);

      const gSconce = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.44, 8), darkSteelMat);
      gSconce.position.set(sx * 3.45, baseY + 3.05, cwZ + 2.08);
      grp.add(gSconce);
      const gFlame = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), emberGlowMat);
      gFlame.position.set(sx * 3.45, baseY + 3.38, cwZ + 2.08);
      grp.add(gFlame);

      addBoxCollider(colliders, spec, gx, cwZ + 0.35, 1.32, 1.65, sc);
    }
    const barbicanBridge = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(11.4, 3.1, 2.8), 11.4, 3.1, 2.8, 2.8), ashlarStoneMat);
    barbicanBridge.position.set(0, baseY + 7.25, cwZ + 0.35);
    barbicanBridge.castShadow = true;
    grp.add(barbicanBridge);

    // Bailey courtyard torch braziers flanking the road from barbican to Keep portal
    for (const bx of [-5.8, 5.8]) {
      const stand = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.95, 1.45, 0.95), 0.95, 1.45, 0.95, 1.6), ashlarStoneMat);
      stand.position.set(bx, baseY + 0.72, 16.8);
      stand.castShadow = true;
      grp.add(stand);
      const ember = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), emberGlowMat);
      ember.position.set(bx, baseY + 1.60, 16.8);
      grp.add(ember);
      addBoxCollider(colliders, spec, bx, 16.8, 0.52, 0.52, sc);
    }

    // 2. Massive Central Fortress Keep Shell (24m x 12.5m x 24m) with Gothic Lancet Window Openings + Pitched Slate Roof
    const castleWinSpecs = [];
    for (const fx of [-6.8, -3.6, 3.6, 6.8]) {
      castleWinSpecs.push({ face: 'front', x: fx, y: baseY + 7.6, w: 0.88, h: 2.15 });
    }
    for (const fx of [-6.8, 6.8]) {
      castleWinSpecs.push({ face: 'front', x: fx, y: baseY + 2.8, w: 0.88, h: 2.15 });
    }
    for (const bx of [-6.8, 0, 6.8]) {
      castleWinSpecs.push({ face: 'back', x: bx, y: baseY + 8.0, w: 0.88, h: 2.15 });
    }
    for (const wz of [-7.2, -2.4, 2.4, 7.2]) {
      castleWinSpecs.push({ face: 'left', z: wz, y: baseY + 2.8, w: 0.88, h: 2.15 });
      castleWinSpecs.push({ face: 'left', z: wz, y: baseY + 7.6, w: 0.84, h: 2.10 });
      castleWinSpecs.push({ face: 'right', z: wz, y: baseY + 2.8, w: 0.88, h: 2.15 });
      castleWinSpecs.push({ face: 'right', z: wz, y: baseY + 7.6, w: 0.84, h: 2.10 });
    }
    addHollowWallShell(grp, colliders, spec, {
      w, h, len, wt, baseY,
      doorX, doorW, doorH, sc,
      sideMat: ashlarStoneMat,
      backMat: ashlarStoneMat,
      frontMat: ashlarStoneMat,
      doorState,
      windows: castleWinSpecs,
      windowRevealMat: darkSteelMat
    });

    const keepRoof = createThickPitchedRoof(w - 1.6, len - 1.6, roofH, roofMossTinMat, darkSteelMat, 0.25, 0.28);
    keepRoof.position.y = baseY + h - 0.15;
    grp.add(keepRoof);

    // Solid dressed basalt gable tympanums sealing the front & rear ends of keepRoof
    const keepGableGeo = scaleGeoUVs(createGableEndGeo(w - 1.6, roofH), 7.5, 1.8);
    for (const gz of [len * 0.5 - 0.80, -len * 0.5 + 0.80]) {
      const keepGable = new THREE.Mesh(keepGableGeo, ashlarStoneMat);
      keepGable.position.set(0, baseY + h - 0.15, gz);
      if (gz < 0) keepGable.rotation.y = Math.PI;
      keepGable.castShadow = true;
      keepGable.receiveShadow = true;
      grp.add(keepGable);
    }

    // Creeping Icelandic moss cushions in bailey courtyard corners
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mossPad = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 4.4), turfRoofMat);
        mossPad.position.set(sx * 16.8, baseY + 0.06, sz * 17.8);
        grp.add(mossPad);
      }
    }

    // Crenellated Battlement Merlons along all 4 Great Keep walls
    for (let mi = -9; mi <= 9; mi += 2) {
      const mPos = mi * 1.12;
      for (const sz of [-len * 0.5 + 0.30, len * 0.5 - 0.30]) {
        const merlon = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.05, 1.18, 0.62), 1.05, 1.18, 0.62, 2.2), ashlarStoneMat);
        merlon.position.set(mPos, baseY + h + 0.58, sz);
        merlon.castShadow = true;
        grp.add(merlon);
      }
      for (const sx of [-w * 0.5 + 0.30, w * 0.5 - 0.30]) {
        const merlon = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.62, 1.18, 1.05), 0.62, 1.18, 1.05, 2.2), ashlarStoneMat);
        merlon.position.set(sx, baseY + h + 0.58, mPos);
        merlon.castShadow = true;
        grp.add(merlon);
      }
    }

    // 3. Four Monumental Keep Corner Cylindrical Turrets with Conical Slate Spires (~23.5m high)
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tx = sx * (w * 0.5 + 0.20);
        const tz = sz * (len * 0.5 + 0.20);
        const turretGeo = scaleGeoUVs(new THREE.CylinderGeometry(2.85, 3.15, 17.5, 16), 6.0, 5.0);
        const turret = new THREE.Mesh(turretGeo, ashlarStoneMat);
        turret.position.set(tx, baseY + 8.75, tz);
        turret.castShadow = true;
        turret.receiveShadow = true;
        grp.add(turret);

        const corbel = new THREE.Mesh(scaleGeoUVs(new THREE.CylinderGeometry(3.22, 2.85, 0.68, 16), 6.0, 0.5), ashlarStoneMat);
        corbel.position.set(tx, baseY + 17.65, tz);
        grp.add(corbel);

        const spire = new THREE.Mesh(new THREE.ConeGeometry(3.45, 5.8, 16), roofMossTinMat);
        spire.position.set(tx, baseY + 20.65, tz);
        spire.castShadow = true;
        grp.add(spire);

        const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.10, 1.75, 6), darkSteelMat);
        finial.position.set(tx, baseY + 24.25, tz);
        grp.add(finial);

        addBoxCollider(colliders, spec, tx, tz, 2.85, 2.85, sc);
      }
    }

    // 4. Towering Central Donjon Keep Tower (~30m high) & Heraldic Crimson Banner
    const donjonX = 0;
    const donjonZ = -4.8;
    const donjon = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(7.2, 12.2, 7.2), 7.2, 12.2, 7.2, 3.4), ashlarStoneMat);
    donjon.position.set(donjonX, baseY + h + 5.6, donjonZ);
    donjon.castShadow = true;
    grp.add(donjon);

    const donjonRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 6.2, 4), roofMossTinMat);
    donjonRoof.position.set(donjonX, baseY + h + 14.6, donjonZ);
    donjonRoof.rotation.y = Math.PI * 0.25;
    donjonRoof.castShadow = true;
    grp.add(donjonRoof);

    const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.10, 4.4, 6), darkSteelMat);
    flagPole.position.set(donjonX, baseY + h + 19.2, donjonZ);
    grp.add(flagPole);
    const banner = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.85, 3.6), aisleRunnerMat);
    banner.position.set(donjonX, baseY + h + 20.4, donjonZ + 1.8);
    grp.add(banner);

    // 5. Projecting Great Keep Portal Arch, Torch Braziers & Iron-Strapped Double Oak Fortress Gates
    for (const sx of [-2.45, 2.45]) {
      const buttress = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.45, 6.2, 1.90), 1.45, 6.2, 1.90, 2.4), ashlarStoneMat);
      buttress.position.set(sx, baseY + 3.1, frontLocalZ + 0.65);
      buttress.castShadow = true;
      grp.add(buttress);

      const sconce = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.44, 8), darkSteelMat);
      sconce.position.set(sx, baseY + 3.45, frontLocalZ + 1.72);
      grp.add(sconce);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), emberGlowMat);
      flame.position.set(sx, baseY + 3.78, frontLocalZ + 1.72);
      grp.add(flame);
    }
    const archLintel = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(6.35, 1.45, 1.90), 6.35, 1.45, 1.90, 2.4), ashlarStoneMat);
    archLintel.position.set(0, baseY + 5.55, frontLocalZ + 0.65);
    archLintel.castShadow = true;
    grp.add(archLintel);

    const doorMount = new THREE.Group();
    doorMount.userData.keepDynamic = true;
    doorMount.position.set(0, baseY, frontLocalZ - 0.15);
    grp.add(doorMount);

    const leafW = doorW * 0.5 - 0.02;
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-doorW * 0.5, 0, 0);
    const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.18), interiorDarkWoodMat);
    leftLeaf.position.set(leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    leftLeaf.castShadow = true;
    leftPivot.add(leftLeaf);
    for (const by of [0.75, 1.85, 2.95, 3.85]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.10, 0.14, 0.22), darkSteelMat);
      strap.position.set(leafW * 0.5, by, 0);
      leftPivot.add(strap);
    }
    const leftRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 6, 12), brassHardwareMat);
    leftRing.position.set(leafW - 0.26, 1.55, 0.12);
    leftPivot.add(leftRing);
    doorMount.add(leftPivot);

    const rightPivot = new THREE.Group();
    rightPivot.position.set(doorW * 0.5, 0, 0);
    const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, doorH - 0.04, 0.18), interiorDarkWoodMat);
    rightLeaf.position.set(-leafW * 0.5, (doorH - 0.04) * 0.5, 0);
    rightLeaf.castShadow = true;
    rightPivot.add(rightLeaf);
    for (const by of [0.75, 1.85, 2.95, 3.85]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.10, 0.14, 0.22), darkSteelMat);
      strap.position.set(-leafW * 0.5, by, 0);
      rightPivot.add(strap);
    }
    const rightRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.03, 6, 12), brassHardwareMat);
    rightRing.position.set(-(leafW - 0.26), 1.55, 0.12);
    rightPivot.add(rightRing);
    doorMount.add(rightPivot);
    doorState.leftPivot = leftPivot;
    doorState.rightPivot = rightPivot;

    // 6. Two Tiers of Tall Gothic Lancet Windows on Keep Walls
    for (const wz of [-7.2, -2.4, 2.4, 7.2]) {
      for (const side of [-1, 1]) {
        const w1 = createNordicWindow(0.88, 2.15, darkSteelMat, windowGlassMat, 3);
        w1.position.set(side * (w * 0.5 + 0.05), baseY + 2.8, wz);
        w1.rotation.y = side * Math.PI * 0.5;
        grp.add(w1);
        const w2 = createNordicWindow(0.84, 2.10, darkSteelMat, windowGlassMat, 3);
        w2.position.set(side * (w * 0.5 + 0.05), baseY + 7.6, wz);
        w2.rotation.y = side * Math.PI * 0.5;
        grp.add(w2);
      }
    }
    for (const fx of [-6.8, -3.6, 3.6, 6.8]) {
      const fwTop = createNordicWindow(0.88, 2.15, darkSteelMat, windowGlassMat, 3);
      fwTop.position.set(fx, baseY + 7.6, frontLocalZ + 0.05);
      grp.add(fwTop);
    }
    for (const fx of [-6.8, 6.8]) {
      const fwLow = createNordicWindow(0.88, 2.15, darkSteelMat, windowGlassMat, 3);
      fwLow.position.set(fx, baseY + 2.8, frontLocalZ + 0.05);
      grp.add(fwLow);
    }
    for (const bx of [-6.8, 0, 6.8]) {
      const bw = createNordicWindow(0.88, 2.15, darkSteelMat, windowGlassMat, 3);
      bw.position.set(bx, baseY + 8.0, -len * 0.5 - 0.05);
      bw.rotation.y = Math.PI;
      grp.add(bw);
    }

    buildingsList.push({
      kind: 'castle',
      spec, gy, baseWorldY, w, h, len, roofH, wt, sc, cosY, sinY,
      doorW,
      floorWorldY: baseWorldY + baseY * sc,
      door: doorState,
      walkableZones: [],
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorLights: [],
      interiorColliders: []
    });
    return grp;
  }

  /** 3e. Dry-Stacked Volcanic Stone Village Well with timber canopy & windlass bucket */
  function buildStoneWell(well, colliders) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(well.x, well.z);
    grp.position.set(well.x, gy - 0.12, well.z);
    grp.rotation.y = well.yaw || 0;

    // Circular stacked basalt stone wall + 12 coping stones
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.42, 0.95, 14), dryStoneMat);
    wall.position.y = 0.48;
    wall.castShadow = true;
    wall.receiveShadow = true;
    grp.add(wall);

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.44), dryStoneMat);
      cap.position.set(Math.cos(a) * 1.18, 0.98, Math.sin(a) * 1.18);
      cap.rotation.y = -a;
      cap.castShadow = true;
      grp.add(cap);
    }

    const waterDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.06, 12), opaqueWindowGlassMat);
    waterDisc.position.y = 0.58;
    grp.add(waterDisc);

    // Timber uprights, windlass axle, hanging bucket & pitched canopy
    for (const sx of [-1.18, 1.18]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.85, 0.16), darkWeatheredTimberMat);
      post.position.set(sx, 1.72, 0);
      post.castShadow = true;
      grp.add(post);
    }
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.25, 8), weatheredBarnMat);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.y = 1.78;
    grp.add(axle);

    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.65, 5), weatheredBarnMat);
    rope.position.set(0, 1.45, 0);
    grp.add(rope);
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.16, 0.34, 8), darkWeatheredTimberMat);
    bucket.position.set(0, 1.08, 0);
    grp.add(bucket);

    for (const side of [-1, 1]) {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 1.65), roofCharcoalMat);
      roof.position.set(0, 2.86, side * 0.56);
      roof.rotation.x = side * 0.58;
      roof.castShadow = true;
      grp.add(roof);
    }

    colliders.push({ x: well.x, z: well.z, r: 1.65 });
    return grp;
  }

  /** 3f. Hand-laid Weathered Basalt Flagstone Path along village lanes & well plaza */
  function buildStonePath(pts, grp, seedOff = 0) {
    if (!pts || pts.length < 2) return;
    const stoneGeo = new THREE.CylinderGeometry(0.62, 0.70, 0.12, 6);
    const up = new THREE.Vector3(0, 1, 0);
    const n = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const yq = new THREE.Quaternion();

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const segLen = Math.hypot(dx, dz);
      const tx = dx / (segLen || 1);
      const tz = dz / (segLen || 1);
      const nx = -tz;
      const nz = tx;
      const steps = Math.max(4, Math.floor(segLen / 1.55));
      for (let s = 0; s <= steps; s++) {
        const f = s / steps;
        const bx = a.x + dx * f;
        const bz = a.z + dz * f;
        // Two staggered flagstones across the lane width
        for (const laneSide of [-0.72, 0.72]) {
          const hA = hash2i(i * 37 + s, laneSide > 0 ? 1 : 2, 613 + seedOff);
          const hB = hash2i(s, i * 19 + (laneSide > 0 ? 3 : 4), 631 + seedOff);
          if (hA < 0.16) continue; // natural organic gaps
          const px = bx + nx * (laneSide + (hA - 0.5) * 0.55) + tx * (hB - 0.5) * 0.45;
          const pz = bz + nz * (laneSide + (hA - 0.5) * 0.55) + tz * (hB - 0.5) * 0.45;
          const py = getTerrainHeight(px, pz);
          getTerrainNormal(px, pz, n, 0.8);
          q.setFromUnitVectors(up, n);
          yq.setFromAxisAngle(up, hB * Math.PI * 2);
          q.multiply(yq);

          const stone = new THREE.Mesh(stoneGeo, dryStoneMat);
          stone.position.set(px, py + 0.01, pz);
          stone.quaternion.copy(q);
          stone.scale.set(0.78 + hA * 0.55, 1.0, 0.72 + hB * 0.55);
          stone.receiveShadow = true;
          grp.add(stone);
        }
      }
    }
  }

  /** Build complete photorealistic Icelandic village hamlet with crooked paddock fences, stone walls & hearth smoke. */
  // Molten Volcano Caldera Lava Shader + Towering Wind-Driven Volcanic Ash Plume
  const lavaMat = new THREE.ShaderMaterial({
    fog: false,
    uniforms: { ...ATMO_UNIFORMS },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      ${ATMO_GLSL_PARS}
      void main() {
        vec2 c = (vUv - 0.5) * 2.0;
        float r = length(c);
        vec2 p = vWorldPos.xz * 0.055;
        vec2 warp = vec2(
          atmoFbm(p * 0.8 + vec2(uTime * 0.04, -uTime * 0.03)) - 0.5,
          atmoFbm(p * 0.8 + vec2(5.1, -2.7) - vec2(uTime * 0.03, uTime * 0.04)) - 0.5
        ) * 1.4;
        float n = atmoFbm(p * 1.6 + warp);
        float fissure = 1.0 - abs(atmoFbm(p * 2.4 - warp * 0.8) * 2.0 - 1.0);
        float heat = clamp(pow(fissure, 2.2) * 0.95 + smoothstep(0.56, 0.82, n) * 0.65 - r * 0.25, 0.0, 1.0);
        vec3 crust = vec3(0.05, 0.04, 0.04);
        vec3 magma = mix(vec3(1.4, 0.22, 0.02), vec3(2.8, 1.05, 0.14), smoothstep(0.45, 0.95, heat));
        vec3 col = mix(crust, magma, smoothstep(0.18, 0.72, heat));
        col = applyIcelandAtmo(col, vWorldPos);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  const volcPlumeMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
    uniforms: {
      ...ATMO_UNIFORMS,
      uMistTex: { value: texLib.mistPuff }
    },
    vertexShader: /* glsl */`
      attribute vec4 aPlumeSeed;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLife;
      varying float vSeed;
      uniform float uTime;
      uniform vec2 uWindDir;
      uniform float uWindStrength;
      void main() {
        vUv = uv;
        vSeed = aPlumeSeed.x;
        float life = fract(uTime * 0.034 + aPlumeSeed.y);
        vLife = life;
        vec3 origin = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        float rise = life * mix(220.0, 145.0, clamp(uWindStrength * 0.35, 0.0, 1.0));
        float drift = pow(life, 1.25) * (24.0 + uWindStrength * 95.0);
        vec3 center = origin + vec3(
          uWindDir.x * drift + sin(uTime * 0.35 + vSeed) * life * 16.0,
          rise,
          uWindDir.y * drift + cos(uTime * 0.30 + vSeed) * life * 16.0
        );
        float sz = mix(28.0, 118.0, pow(life, 0.72)) * aPlumeSeed.z;
        vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 wp = center + camRight * position.x * sz * 1.2 + camUp * position.y * sz;
        vWorldPos = wp;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D uMistTex;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vLife;
      varying float vSeed;
      ${ATMO_GLSL_PARS}
      void main() {
        vec2 c = (vUv - 0.5) * 2.0;
        float r2 = dot(c, c);
        if (r2 >= 0.94) discard;
        float radial = pow(max(1.0 - r2 / 0.94, 0.0), 2.1);
        float wisp = atmoFbm(vUv * 2.6 + vec2(vSeed - uWindTime * 0.04, -uTime * 0.08));
        float texA = texture2D(uMistTex, vUv).a;
        float fade = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.45, 1.0, vLife));
        float a = radial * mix(texA, wisp, 0.52) * fade * 0.55;
        if (a < 0.008) discard;
        vec3 ashDay = mix(vec3(0.22, 0.21, 0.22), vec3(0.44, 0.43, 0.45), smoothstep(0.25, 0.85, vUv.y));
        vec3 ashNight = vec3(0.03, 0.03, 0.04);
        vec3 col = mix(ashDay, ashNight, uNightFactor);
        float magmaGlow = (1.0 - smoothstep(0.0, 0.42, vLife)) * (1.0 - smoothstep(0.0, 0.72, vUv.y));
        col += vec3(1.15, 0.34, 0.05) * magmaGlow * mix(0.45, 1.25, uNightFactor);
        col = applyIcelandAtmo(col, vWorldPos);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });

  const volcanoGroup = new THREE.Group();
  root.add(volcanoGroup);
  const lavaGeo = new THREE.CircleGeometry(42, 32);
  lavaGeo.rotateX(-Math.PI * 0.5);
  const lavaMesh = new THREE.Mesh(lavaGeo, lavaMat);
  volcanoGroup.add(lavaMesh);

  const PLUME_COUNT = 38;
  const plumeGeo = new THREE.PlaneGeometry(1, 1);
  const plumeSeeds = new Float32Array(PLUME_COUNT * 4);
  for (let i = 0; i < PLUME_COUNT; i++) {
    plumeSeeds[i * 4] = i * 2.13;
    plumeSeeds[i * 4 + 1] = i / PLUME_COUNT;
    plumeSeeds[i * 4 + 2] = 0.78 + ((i * 37) % 10) * 0.045;
    plumeSeeds[i * 4 + 3] = 1.0;
  }
  plumeGeo.setAttribute('aPlumeSeed', new THREE.InstancedBufferAttribute(plumeSeeds, 4));
  const plumeInst = new THREE.InstancedMesh(plumeGeo, volcPlumeMat, PLUME_COUNT);
  plumeInst.frustumCulled = false;
  plumeInst.renderOrder = 12;
  const _plumeMat4 = new THREE.Matrix4();
  for (let i = 0; i < PLUME_COUNT; i++) {
    _plumeMat4.makeTranslation(0, 0, 0);
    plumeInst.setMatrixAt(i, _plumeMat4);
  }
  plumeInst.instanceMatrix.needsUpdate = true;
  volcanoGroup.add(plumeInst);

  function syncVolcanoLandmark() {
    const v = getVolcanoSpec();
    volcanoGroup.position.set(v.x, v.lavaY, v.z);
    volcanoGroup.updateMatrixWorld(true);
  }
  syncVolcanoLandmark();

  function buildIcelandicVillage(village, colliders, disposables, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const smokeOrigins = [];

    for (const b of village.buildings) {
      if (b.kind === 'church') grp.add(buildIcelandicChurch(b, colliders, buildingsList, doorsList));
      else if (b.kind === 'manor') grp.add(buildNordicManor(b, smokeOrigins, colliders, buildingsList, doorsList));
      else if (b.kind === 'mansion') grp.add(buildGrandMansion(b, smokeOrigins, colliders, buildingsList, doorsList));
      else if (b.kind === 'turf_cottage') grp.add(buildTurfCottage(b, smokeOrigins, colliders, buildingsList, doorsList));
      else if (b.kind === 'nordic_house') grp.add(buildNordicHouse(b, smokeOrigins, colliders, buildingsList, doorsList));
      else if (b.kind === 'smithy') grp.add(buildSmithyWorkshop(b, smokeOrigins, colliders, buildingsList, doorsList));
      else if (b.kind === 'storehouse') grp.add(buildStorehouseShed(b, colliders, buildingsList, doorsList));
      else grp.add(buildWeatheredBarn(b, colliders, buildingsList, doorsList));
    }

    if (village.well) {
      grp.add(buildStoneWell(village.well, colliders));
    }
    buildStonePath(village.lanePts, grp, 0);
    if (village.crossLanePts) {
      buildStonePath(village.crossLanePts, grp, 97);
    }

    // Animated drifting translucent chimney woodsmoke plumes (iconic visual signature from reference!)
    if (smokeOrigins.length > 0) {
      const puffsPerChimney = 12;
      const totalPuffs = smokeOrigins.length * puffsPerChimney;
      const smokeGeo = new THREE.PlaneGeometry(1, 1);
      const smokeInst = new THREE.InstancedMesh(smokeGeo, chimneySmokeMat, totalPuffs);
      const dummy = new THREE.Object3D();
      const seeds = new Float32Array(totalPuffs * 4);
      let idx = 0;
      for (let s = 0; s < smokeOrigins.length; s++) {
        const orig = smokeOrigins[s];
        for (let k = 0; k < puffsPerChimney; k++) {
          dummy.position.set(orig.x, orig.y, orig.z);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          smokeInst.setMatrixAt(idx, dummy.matrix);
          seeds[idx * 4] = idx * 7.31 + s * 19.7;
          seeds[idx * 4 + 1] = k / puffsPerChimney; // staggered continuous rise phase
          seeds[idx * 4 + 2] = 0.85 + hash2i(k, s, 919) * 0.45;
          seeds[idx * 4 + 3] = 1.0;
          idx++;
        }
      }
      smokeInst.instanceMatrix.needsUpdate = true;
      smokeGeo.setAttribute('aSmokeSeed', new THREE.InstancedBufferAttribute(seeds, 4));
      smokeInst.frustumCulled = false;
      smokeInst.renderOrder = 10;
      grp.add(smokeInst);
      disposables.push(smokeGeo);
    }

    // Rustic crooked weathered sheep-paddock wooden fences (front yard enclosures, matching reference!)
    const tx = village.tx;
    const tz = village.tz;
    const nx = village.nx;
    const nz = village.nz;
    const paddockCorners = [
      { x: village.x - tx * 34 - nx * 24, z: village.z - tz * 34 - nz * 24 },
      { x: village.x - tx * 16 - nx * 26, z: village.z - tz * 16 - nz * 26 },
      { x: village.x - tx * 4  - nx * 22, z: village.z - tz * 4  - nz * 22 },
      { x: village.x - tx * 4  - nx * 10, z: village.z - tz * 4  - nz * 10 }
    ];

    for (let seg = 0; seg < paddockCorners.length - 1; seg++) {
      const a = paddockCorners[seg];
      const b = paddockCorners[seg + 1];
      const subSegs = 5;
      for (let i = 0; i < subSegs; i++) {
        // Leave rustic paddock gate gap in middle
        if (seg === 1 && i === 2) continue;
        const t0 = i / subSegs;
        const t1 = (i + 1) / subSegs;
        const x0 = a.x + (b.x - a.x) * t0;
        const z0 = a.z + (b.z - a.z) * t0;
        const x1 = a.x + (b.x - a.x) * t1;
        const z1 = a.z + (b.z - a.z) * t1;
        const y0 = getTerrainHeight(x0, z0);
        const y1 = getTerrainHeight(x1, z1);
        const mx = (x0 + x1) * 0.5;
        const mz = (z0 + z1) * 0.5;
        const my = (y0 + y1) * 0.5;
        const len = Math.hypot(x1 - x0, z1 - z0);
        const hJitter = 1.05 + hash2i(seg * 10 + i, 1, 773) * 0.35;

        const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, hJitter, 0.11), darkWeatheredTimberMat);
        post.position.set(x0, y0 + hJitter * 0.42, z0);
        // Subtle weathered lean on wooden fence posts
        post.rotation.set(
          (hash2i(i, seg, 787) - 0.5) * 0.14,
          hash2i(seg, i, 797) * 0.5,
          (hash2i(i + 3, seg, 809) - 0.5) * 0.14
        );
        post.castShadow = true;
        grp.add(post);

        const yaw = Math.atan2(x1 - x0, z1 - z0);
        const pitch = Math.atan2(y1 - y0, len);
        for (const railY of [0.36, 0.78]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.085, len + 0.08), weatheredBarnMat);
          rail.position.set(mx, my + railY, mz);
          rail.rotation.order = 'YXZ';
          rail.rotation.y = yaw;
          rail.rotation.x = -pitch;
          grp.add(rail);
        }
      }
    }

    // Continuous gently curving mossy dry-stacked volcanic stone yard wall beside church & lane
    const wallPts = [];
    for (let i = 0; i <= 6; i++) {
      const wx = village.x + tx * (7.0 + i * 3.6) - nx * (13.5 - Math.sin(i * 0.55) * 2.4);
      const wz = village.z + tz * (7.0 + i * 3.6) - nz * (13.5 - Math.sin(i * 0.55) * 2.4);
      wallPts.push({ x: wx, y: getTerrainHeight(wx, wz), z: wz });
    }
    for (let i = 0; i < wallPts.length - 1; i++) {
      const a = wallPts[i];
      const b = wallPts[i + 1];
      const len = Math.hypot(b.x - a.x, b.z - a.z);
      const wallSeg = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.05, len + 0.25), dryStoneMat);
      wallSeg.position.set((a.x + b.x) * 0.5, (a.y + b.y) * 0.5 + 0.22, (a.z + b.z) * 0.5);
      wallSeg.rotation.order = 'YXZ';
      wallSeg.rotation.y = Math.atan2(b.x - a.x, b.z - a.z);
      wallSeg.rotation.x = -Math.atan2(b.y - a.y, len);
      wallSeg.castShadow = true;
      wallSeg.receiveShadow = true;
      grp.add(wallSeg);
    }

    // Subtle dark-iron yard lanterns (small dark glass lantern housing, zero oversized daytime yellow orbs!)
    for (const l of village.lamps) {
      const ly = getTerrainHeight(l.x, l.z);
      const post = new THREE.Group();
      post.position.set(l.x, ly - 0.15, l.z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 3.1, 6), darkSteelMat);
      pole.position.y = 1.55;
      pole.castShadow = true;
      post.add(pole);
      const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.28, 0.20), opaqueWindowGlassMat);
      lantern.position.y = 3.18;
      post.add(lantern);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 4), darkSteelMat);
      cap.position.y = 3.40;
      cap.rotation.y = Math.PI * 0.25;
      post.add(cap);
      grp.add(post);
    }

    // Grazing Icelandic Sheep Flock scattered peacefully in the paddock & green valley meadow
    const sheepCount = 16;
    for (let s = 0; s < sheepCount; s++) {
      const inPaddock = s < 5;
      const along = inPaddock
        ? (-28 + hash2i(s, 11, 887) * 20)
        : (-46 + hash2i(s, 13, 887) * 92);
      const depth = inPaddock
        ? (-14 - hash2i(s, 17, 887) * 9)
        : (-28 - hash2i(s, 19, 887) * 34);
      const sx = village.x + tx * along + nx * depth;
      const sz = village.z + tz * along + nz * depth;
      const sy = getTerrainHeight(sx, sz);
      const yaw = hash2i(s, 23, 887) * Math.PI * 2;
      const sc = 0.85 + hash2i(s, 29, 887) * 0.28;
      const isGrazing = hash2i(s, 31, 887) > 0.30;
      const isDarkSheep = hash2i(s, 37, 887) > 0.82;

      const sheep = new THREE.Group();
      sheep.position.set(sx, sy, sz);
      sheep.rotation.y = yaw;
      sheep.scale.setScalar(sc);

      const fleeceMat = isDarkSheep ? sheepDarkMat : sheepWoolMat;
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), fleeceMat);
      body.scale.set(0.84, 0.78, 1.32);
      body.position.set(0, 0.72, 0);
      body.castShadow = true;
      body.receiveShadow = true;
      sheep.add(body);

      const rump = new THREE.Mesh(new THREE.SphereGeometry(0.28, 7, 5), fleeceMat);
      rump.position.set(0, 0.70, -0.40);
      sheep.add(rump);

      const head = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.21, 0.36), sheepDarkMat);
      if (isGrazing) {
        head.position.set(0, 0.42, 0.58);
        head.rotation.x = 0.65;
      } else {
        head.position.set(0, 0.90, 0.54);
        head.rotation.x = 0.14;
      }
      sheep.add(head);

      // Tiny horizontal Icelandic sheep ears
      for (const ex of [-0.14, 0.14]) {
        const ear = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.06), sheepDarkMat);
        ear.position.set(ex, head.position.y + 0.07, head.position.z - 0.06);
        sheep.add(ear);
      }

      for (const lx of [-0.15, 0.15]) {
        for (const lz of [-0.28, 0.28]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.58, 0.085), sheepDarkMat);
          leg.position.set(lx, 0.26, lz);
          sheep.add(leg);
        }
      }
      grp.add(sheep);
    }

    return grp;
  }

  /** 4. Grounded Low-Profile Hexagonal Basalt Column Outcrop (natural volcanic organ-pipe shelf, never a floating tower!) */
  function buildBasaltColumnCluster(spec, colliders) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    grp.position.set(spec.x, gy - 1.15, spec.z);
    const sc = (spec.scale || 1.0) * 0.72;

    const count = 18;
    for (let i = 0; i < count; i++) {
      const ring = i < 6 ? 1 : 2;
      const ang = (i / (ring === 1 ? 6 : 12)) * Math.PI * 2 + hash2i(i, spec.seed, 17) * 0.38;
      const dist = (ring === 1 ? 1.10 : 2.45) * sc * (0.80 + hash2i(i, spec.seed, 31) * 0.42);
      const colR = (0.52 + hash2i(i, spec.seed, 43) * 0.36) * sc;
      const colH = (ring === 1 ? 2.6 + hash2i(i, spec.seed, 59) * 2.4 : 1.3 + hash2i(i, spec.seed, 71) * 1.8) * sc;

      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(colR, colR * 1.08, colH, 6), basaltColMat);
      mesh.position.set(Math.cos(ang) * dist, colH * 0.5, Math.sin(ang) * dist);
      mesh.rotation.y = (i % 6) * (Math.PI / 6);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      grp.add(mesh);

      if (hash2i(i, spec.seed, 89) > 0.32) {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(colR * 0.96, colR * 1.04, 0.32, 6), turfRoofMat);
        cap.position.set(mesh.position.x, colH + 0.06, mesh.position.z);
        cap.rotation.y = mesh.rotation.y;
        grp.add(cap);
      }
    }
    colliders.push({ x: spec.x, z: spec.z, r: 2.8 * sc });
    return grp;
  }

  /** 5. Weathered Timber Footbridge spanning a procedural river crossing */
  function buildTimberFootbridge(spec) {
    const grp = new THREE.Group();
    const span = spec.span || 28.0;
    const dirX = Math.sin(spec.yaw);
    const dirZ = Math.cos(spec.yaw);
    const gy = getTerrainHeight(spec.x, spec.z);
    const bankA = getTerrainHeight(spec.x + dirX * span * 0.46, spec.z + dirZ * span * 0.46);
    const bankB = getTerrainHeight(spec.x - dirX * span * 0.46, spec.z - dirZ * span * 0.46);
    const deckY = Math.max(gy + 1.95, Math.max(bankA, bankB) + 0.35);
    grp.position.set(spec.x, deckY, spec.z);
    grp.rotation.y = spec.yaw;

    const width = 2.6;

    for (const sx of [-width * 0.42, width * 0.42]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, span), darkWeatheredTimberMat);
      beam.castShadow = true;
      beam.position.set(sx, -0.18, 0);
      grp.add(beam);
    }

    const plankCount = Math.floor(span / 0.48);
    for (let i = 0; i < plankCount; i++) {
      const pz = (i / (plankCount - 1) - 0.5) * span;
      const arch = Math.cos((pz / (span * 0.5)) * Math.PI * 0.5) * 0.55;
      const plank = new THREE.Mesh(new THREE.BoxGeometry(width, 0.10, 0.38), weatheredBarnMat);
      plank.position.set(0, arch, pz);
      plank.receiveShadow = true;
      grp.add(plank);
    }

    for (const sx of [-width * 0.48, width * 0.48]) {
      for (let i = 0; i <= 6; i++) {
        const pz = (i / 6 - 0.5) * (span - 1.2);
        const arch = Math.cos((pz / (span * 0.5)) * Math.PI * 0.5) * 0.55;
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.25, 0.14), darkWeatheredTimberMat);
        post.position.set(sx, arch + 0.55, pz);
        post.castShadow = true;
        grp.add(post);
      }
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, span - 1.0), weatheredBarnMat);
      rail.position.set(sx, 1.38, 0);
      grp.add(rail);
    }

    for (const sz of [-span * 0.48, span * 0.48]) {
      const abut = new THREE.Mesh(new THREE.BoxGeometry(width + 0.8, 2.6, 1.8), dryStoneMat);
      abut.position.set(0, -1.25, sz);
      grp.add(abut);
    }

    return grp;
  }

  /** 6. Bridges Geothermal Research Geodesic Dome Outpost (Enterable Base + Blast Gate + Interior) */
  function buildOutpostDome(spec, colliders, buildingsList, doorsList) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    const yaw = spec.yaw || 0;
    let maxRimY = gy;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      const ry = getTerrainHeight(spec.x + Math.cos(a) * 13.5, spec.z + Math.sin(a) * 10.5);
      if (ry > maxRimY) maxRimY = ry;
    }
    const baseLift = Math.min(0.70, Math.max(0.0, maxRimY - gy));
    const baseWorldY = gy - 0.35 + baseLift;
    grp.position.set(spec.x, baseWorldY, spec.z);
    grp.rotation.y = yaw;

    const floorLocalY = 0.90;
    const domeBaseY = 0.90;
    const domeRx = 14.5 * 1.18;
    const domeRy = 14.5 * 0.44;
    const domeRz = 14.5 * 0.85;

    // 1. Multi-layered Architectural Concrete Foundation Pad + Steel Curb Ring
    const padSkirtGeo = scaleGeoUVs(new THREE.CylinderGeometry(17.1, 18.8, 1.85, 32, 1, true), 26, 0.72);
    const padSkirt = new THREE.Mesh(padSkirtGeo, outpostConcreteMat);
    padSkirt.position.y = -0.025;
    padSkirt.receiveShadow = true;
    grp.add(padSkirt);

    const padTopGeo = scaleGeoUVs(new THREE.CircleGeometry(17.1, 32), 11, 11);
    const padTop = new THREE.Mesh(padTopGeo, outpostConcreteMat);
    padTop.rotation.x = -Math.PI * 0.5;
    padTop.position.y = floorLocalY;
    padTop.receiveShadow = true;
    grp.add(padTop);

    const padCurb = new THREE.Mesh(new THREE.CylinderGeometry(17.16, 17.24, 0.14, 32, 1, true), outpostTrimMat);
    padCurb.position.y = floorLocalY - 0.04;
    grp.add(padCurb);

    // 2. Concrete Entry Ramp with Steel Side Curbs, Amber Safety Trim & Guide Bollards
    const rampGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(5.0, 1.05, 4.0), 5.0, 1.05, 4.0, 2.4);
    const ramp = new THREE.Mesh(rampGeo, outpostConcreteMat);
    ramp.position.set(0, 0.12, 17.65);
    ramp.rotation.x = 0.21;
    ramp.receiveShadow = true;
    grp.add(ramp);

    for (const sx of [-2.62, 2.62]) {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 4.05), outpostTrimMat);
      curb.position.set(sx, 0.56, 17.65);
      curb.rotation.x = 0.21;
      curb.castShadow = true;
      grp.add(curb);

      const amberStrip = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 3.92), outpostAccentAmberMat);
      amberStrip.position.set(sx, 0.76, 17.65);
      amberStrip.rotation.x = 0.21;
      grp.add(amberStrip);

      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.96, 8), outpostTrimMat);
      bollard.position.set(sx * 1.02, floorLocalY + 0.48, 16.45);
      bollard.castShadow = true;
      grp.add(bollard);

      const bCap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.10, 8), cyanSoftMat);
      bCap.position.set(sx * 1.02, floorLocalY + 0.98, 16.45);
      grp.add(bCap);
    }

    // Precompute 4 Armored Viewport Louver Pod frames so dome triangles around each aperture are cleanly cut out
    const vpTheta = 1.28;
    const vpSin = Math.sin(vpTheta);
    const vpCos = Math.cos(vpTheta);
    // Delete only triangles with ALL 3 vertices inside delHalf so no deleted edge can ever stick outside the bezel (1.92 x 0.92),
    // and push any kept vertices inside rimHalf out to rimHalf so zero triangles encroach on the clear glass (1.16 x 0.52).
    const vpDelHalfW = 1.66;
    const vpDelHalfH = 0.78;
    const vpRimHalfW = 1.24;
    const vpRimHalfH = 0.56;
    const vpPods = [];
    for (const alpha of [-1.39, 1.39, -2.13, 2.13]) {
      const vx = domeRx * vpSin * Math.sin(alpha);
      const vy = domeBaseY + domeRy * vpCos;
      const vz = domeRz * vpSin * Math.cos(alpha);
      const normVec = new THREE.Vector3(vx / (domeRx * domeRx), (vy - domeBaseY) / (domeRy * domeRy), vz / (domeRz * domeRz)).normalize();
      const rightVec = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), normVec).normalize();
      const upVec = new THREE.Vector3().crossVectors(normVec, rightVec).normalize();
      vpPods.push({ vx, vy, vz, normVec, rightVec, upVec });
    }

    // 3. Elliptical Geodesic Composite Dome Shell (128x48 grid + watertight all-vertex delete & rim snap!)
    const thetaStart = 0.23;
    const shellGeo = new THREE.SphereGeometry(14.5, 128, 48, 0, Math.PI * 2, thetaStart, Math.PI * 0.52 - thetaStart);
    shellGeo.scale(1.18, 0.44, 0.85);
    scaleGeoUVs(shellGeo, 14.0, 4.0);
    if (shellGeo.index) {
      const sPos = shellGeo.attributes.position;
      const oldIdx = shellGeo.index.array;
      const newIdx = [];
      const vertexInBox = (viIdx, vp, hw, hh) => {
        const dx = sPos.getX(viIdx) - vp.vx;
        const dy = (sPos.getY(viIdx) + domeBaseY) - vp.vy;
        const dz = sPos.getZ(viIdx) - vp.vz;
        const nDot = dx * vp.normVec.x + dy * vp.normVec.y + dz * vp.normVec.z;
        if (nDot < -1.2) return false;
        const rDot = dx * vp.rightVec.x + dy * vp.rightVec.y + dz * vp.rightVec.z;
        const uDot = dx * vp.upVec.x + dy * vp.upVec.y + dz * vp.upVec.z;
        return Math.abs(rDot) < hw && Math.abs(uDot) < hh;
      };
      for (let t = 0; t < oldIdx.length; t += 3) {
        const a = oldIdx[t], b = oldIdx[t + 1], c = oldIdx[t + 2];
        const cx = (sPos.getX(a) + sPos.getX(b) + sPos.getX(c)) / 3;
        const cy = (sPos.getY(a) + sPos.getY(b) + sPos.getY(c)) / 3 + domeBaseY;
        const cz = (sPos.getZ(a) + sPos.getZ(b) + sPos.getZ(c)) / 3;
        if (cz > 7.8 && Math.abs(cx) < 2.85 && cy < floorLocalY + 3.75) continue;
        let inViewport = false;
        for (let vi = 0; vi < vpPods.length; vi++) {
          const vp = vpPods[vi];
          if (vertexInBox(a, vp, vpDelHalfW, vpDelHalfH)
            && vertexInBox(b, vp, vpDelHalfW, vpDelHalfH)
            && vertexInBox(c, vp, vpDelHalfW, vpDelHalfH)) {
            inViewport = true;
            break;
          }
        }
        if (inViewport) continue;
        newIdx.push(a, b, c);
      }
      shellGeo.setIndex(newIdx);

      // Push any kept triangle vertex inside the clear glass opening cleanly onto the covered bezel rim
      const touched = new Uint8Array(sPos.count);
      for (let i = 0; i < newIdx.length; i++) {
        const viIdx = newIdx[i];
        if (touched[viIdx]) continue;
        touched[viIdx] = 1;
        let px = sPos.getX(viIdx);
        let py = sPos.getY(viIdx);
        let pz = sPos.getZ(viIdx);
        for (let k = 0; k < vpPods.length; k++) {
          const vp = vpPods[k];
          const dx = px - vp.vx;
          const dy = (py + domeBaseY) - vp.vy;
          const dz = pz - vp.vz;
          const nDot = dx * vp.normVec.x + dy * vp.normVec.y + dz * vp.normVec.z;
          if (nDot < -1.2) continue;
          const rDot = dx * vp.rightVec.x + dy * vp.rightVec.y + dz * vp.rightVec.z;
          const uDot = dx * vp.upVec.x + dy * vp.upVec.y + dz * vp.upVec.z;
          if (Math.abs(rDot) < vpRimHalfW && Math.abs(uDot) < vpRimHalfH) {
            const rxRatio = Math.abs(rDot) / vpRimHalfW;
            const uyRatio = Math.abs(uDot) / vpRimHalfH;
            let dr = 0;
            let du = 0;
            if (rxRatio >= uyRatio) {
              dr = (rDot >= 0 ? vpRimHalfW : -vpRimHalfW) - rDot;
            } else {
              du = (uDot >= 0 ? vpRimHalfH : -vpRimHalfH) - uDot;
            }
            px += vp.rightVec.x * dr + vp.upVec.x * du;
            py += vp.rightVec.y * dr + vp.upVec.y * du;
            pz += vp.rightVec.z * dr + vp.upVec.z * du;
            const ellR = Math.hypot(px / domeRx, py / domeRy, pz / domeRz);
            if (ellR > 0.001) {
              px /= ellR;
              py /= ellR;
              pz /= ellR;
            }
            sPos.setXYZ(viIdx, px, py, pz);
            break;
          }
        }
      }
      sPos.needsUpdate = true;
    }
    const shell = new THREE.Mesh(shellGeo, outpostMat);
    shell.position.y = domeBaseY;
    shell.castShadow = true;
    shell.receiveShadow = true;
    grp.add(shell);

    const innerShell = new THREE.Mesh(shellGeo, outpostInnerMat);
    innerShell.position.y = domeBaseY;
    innerShell.scale.setScalar(0.985);
    grp.add(innerShell);

    // 4. Flush Conformal Elliptical Exo-Frame Ribs + Compression Collar Ring
    const addEllipseLoopTube = (rx, rz, yPos, tubeR, segs, mat) => {
      const pts = [];
      for (let s = 0; s < segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rx, yPos, Math.sin(a) * rz));
      }
      const curve = new THREE.CatmullRomCurve3(pts, true);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, tubeR, 8, true), mat);
      mesh.castShadow = true;
      grp.add(mesh);
    };

    for (const z0 of [-8.2, -4.1, 0.0, 4.1, 8.2]) {
      const s = Math.sqrt(Math.max(0.02, 1.0 - (z0 / domeRz) * (z0 / domeRz)));
      const ax = domeRx * s + 0.07;
      const ay = domeRy * s + 0.07;
      const pts = [];
      const steps = 26;
      // Start & end cleanly at domeBaseY (just above pad)
      for (let k = 0; k <= steps; k++) {
        const ang = 0.03 + (k / steps) * (Math.PI - 0.06);
        pts.push(new THREE.Vector3(Math.cos(ang) * ax, domeBaseY + Math.sin(ang) * ay, z0));
      }
      const curve = new THREE.CatmullRomCurve3(pts, false);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.14, 8, false), outpostTrimMat);
      rib.castShadow = true;
      grp.add(rib);

      // Anchor shoe brackets at left/right pad contact
      for (const side of [-1, 1]) {
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.42, 0.62), outpostTrimMat);
        shoe.position.set(side * (domeRx * s + 0.05), floorLocalY + 0.18, z0);
        shoe.castShadow = true;
        grp.add(shoe);
      }
    }

    // Mid-height horizontal structural compression collar (sits above airlock roof)
    const midSin = Math.sin(0.72);
    const midCos = Math.cos(0.72);
    addEllipseLoopTube(domeRx * midSin + 0.07, domeRz * midSin + 0.07, domeBaseY + domeRy * midCos, 0.12, 40, outpostTrimMat);

    // 5. Apex Geodesic Cupola / Skylight & Sensor Crown (caps thetaStart opening cleanly!)
    const cupSin = Math.sin(thetaStart);
    const cupCos = Math.cos(thetaStart);
    const cupY = domeBaseY + domeRy * cupCos;
    const cupRx = domeRx * cupSin;
    const cupRz = domeRz * cupSin;

    addEllipseLoopTube(cupRx + 0.08, cupRz + 0.08, cupY, 0.18, 32, outpostTrimMat);
    addEllipseLoopTube(cupRx * 0.92, cupRz * 0.92, cupY + 0.16, 0.055, 28, cyanSoftMat);

    const cupBaseGeo = scaleGeoUVs(new THREE.CylinderGeometry(2.6, 3.45, 0.56, 24), 6, 1);
    const cupBase = new THREE.Mesh(cupBaseGeo, outpostMat);
    cupBase.scale.set(1.18, 1.0, 0.85);
    cupBase.position.set(0, cupY + 0.24, 0);
    cupBase.castShadow = true;
    grp.add(cupBase);

    const cupCap = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.45, 0.42, 16), outpostTrimMat);
    cupCap.scale.set(1.18, 1.0, 0.85);
    cupCap.position.set(0, cupY + 0.66, 0);
    cupCap.castShadow = true;
    grp.add(cupCap);

    // Rooftop radial ventilator louvers & sensor spire
    for (let li = 0; li < 6; li++) {
      const la = (li / 6) * Math.PI * 2;
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.9), outpostAccentAmberMat);
      louver.position.set(Math.sin(la) * 2.1 * 1.18, cupY + 0.48, Math.cos(la) * 2.1 * 0.85);
      louver.rotation.y = la;
      grp.add(louver);
    }
    const cupSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.10, 1.4, 8), outpostTrimMat);
    cupSpire.position.set(0, cupY + 1.45, 0);
    grp.add(cupSpire);
    const cupBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), cyanGlowMat);
    cupBeacon.position.set(0, cupY + 2.2, 0);
    grp.add(cupBeacon);

    // 6. Exterior & Interior Hollow Armored Viewport Louver Pods (wide bezel covers all rim vertices + clean view!)
    for (const vp of vpPods) {
      const podGrp = new THREE.Group();
      podGrp.position.set(vp.vx, vp.vy, vp.vz);
      podGrp.lookAt(vp.vx + vp.normVec.x, vp.vy + vp.normVec.y, vp.vz + vp.normVec.z);

      // Wide outer+inner collar frame spanning +-1.92 x +-0.92 & -0.44..+0.12 depth to seal curved innerShell corners
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.40, 0.56), outpostTrimMat);
      topBar.position.set(0, 0.72, -0.16);
      topBar.castShadow = true;
      podGrp.add(topBar);

      const botBar = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.40, 0.56), outpostTrimMat);
      botBar.position.set(0, -0.72, -0.16);
      botBar.castShadow = true;
      podGrp.add(botBar);

      for (const sx of [-1.54, 1.54]) {
        const sideBar = new THREE.Mesh(new THREE.BoxGeometry(0.80, 1.06, 0.56), outpostTrimMat);
        sideBar.position.set(sx, 0.0, -0.16);
        sideBar.castShadow = true;
        podGrp.add(sideBar);
      }

      // Slim vertical architectural mullion divider
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.06, 0.08), outpostTrimMat);
      mullion.position.set(0, 0.0, -0.06);
      podGrp.add(mullion);

      // Exterior armored visor hood
      const hood = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.12, 0.30), outpostMat);
      hood.position.set(0, 0.90, 0.04);
      podGrp.add(hood);

      // Clear see-through window glass (no shadow casting)
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.36, 1.06, 0.03), windowGlassMat);
      glass.position.set(0, 0.0, -0.06);
      podGrp.add(glass);

      // Single clean interior cyan sill LED accent flush inside window frame
      const vpTrimInt = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.04, 0.05), cyanSoftMat);
      vpTrimInt.position.set(0, -0.52, -0.43);
      podGrp.add(vpTrimInt);

      grp.add(podGrp);
    }

    // 7. Layered Industrial Airlock Vestibule (world-scaled concrete + composite cheek panels + visor hood)
    for (const side of [-1, 1]) {
      const wallGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(1.2, 3.55, 5.6), 1.2, 3.55, 5.6, 2.4);
      const airWall = new THREE.Mesh(wallGeo, outpostConcreteMat);
      airWall.position.set(side * 2.88, floorLocalY + 1.77, 11.7);
      airWall.castShadow = true;
      airWall.receiveShadow = true;
      grp.add(airWall);

      const cheekGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(0.24, 3.15, 4.9), 0.24, 3.15, 4.9, 2.4);
      const cheek = new THREE.Mesh(cheekGeo, outpostMat);
      cheek.position.set(side * 3.56, floorLocalY + 1.62, 11.8);
      cheek.castShadow = true;
      cheek.receiveShadow = true;
      grp.add(cheek);

      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.46, 3.72, 0.44), outpostTrimMat);
      pilaster.position.set(side * 3.34, floorLocalY + 1.86, 14.52);
      pilaster.castShadow = true;
      grp.add(pilaster);

      const sideStripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 4.6), outpostAccentAmberMat);
      sideStripe.position.set(side * 3.68, floorLocalY + 2.85, 11.8);
      grp.add(sideStripe);

      const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.22), amberGlowMat);
      beacon.position.set(side * 3.30, floorLocalY + 3.84, 14.62);
      grp.add(beacon);
    }

    const airRoofGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(7.1, 0.56, 5.9), 7.1, 0.56, 5.9, 2.4);
    const airRoof = new THREE.Mesh(airRoofGeo, outpostConcreteMat);
    airRoof.position.set(0, floorLocalY + 3.68, 11.75);
    airRoof.castShadow = true;
    airRoof.receiveShadow = true;
    grp.add(airRoof);

    const airVisor = new THREE.Mesh(new THREE.BoxGeometry(7.35, 0.44, 0.65), outpostTrimMat);
    airVisor.position.set(0, floorLocalY + 3.68, 14.66);
    airVisor.castShadow = true;
    grp.add(airVisor);

    const doorLight = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 0.18), cyanSoftMat);
    doorLight.position.set(0, floorLocalY + 3.36, 14.66);
    grp.add(doorLight);

    // Right-side external airlock access keypad console
    const keypadBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.72, 0.22), outpostTrimMat);
    keypadBox.position.set(2.74, floorLocalY + 1.32, 14.60);
    grp.add(keypadBox);
    const keypadScr = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.24, 0.04), cyanSoftMat);
    keypadScr.position.set(2.74, floorLocalY + 1.44, 14.71);
    grp.add(keypadScr);

    // 8. Dual-Leaf Sliding Blast Gate with Bridges Hazard Chevron Texture & Steel Ribbing
    const gateZ = 14.2;
    const gateMount = new THREE.Group();
    gateMount.position.set(0, floorLocalY + 1.62, gateZ);
    gateMount.userData.keepDynamic = true;
    grp.add(gateMount);

    const leftLeafGeo = new THREE.BoxGeometry(2.15, 3.25, 0.22);
    const leftLeaf = new THREE.Mesh(leftLeafGeo, outpostDoorMat);
    leftLeaf.position.set(-1.08, 0, 0);
    leftLeaf.castShadow = true;
    gateMount.add(leftLeaf);

    const leftBar = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.16, 0.28), outpostTrimMat);
    leftBar.position.set(0, -0.15, 0);
    leftLeaf.add(leftBar);

    const leftStrip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.55, 0.27), cyanSoftMat);
    leftStrip.position.set(0.99, 0.08, 0);
    leftLeaf.add(leftStrip);

    const rightLeafGeo = new THREE.BoxGeometry(2.15, 3.25, 0.22);
    const rightLeaf = new THREE.Mesh(rightLeafGeo, outpostDoorMat);
    rightLeaf.position.set(1.08, 0, 0);
    rightLeaf.castShadow = true;
    gateMount.add(rightLeaf);

    const rightBar = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.16, 0.28), outpostTrimMat);
    rightBar.position.set(0, -0.15, 0);
    rightLeaf.add(rightBar);

    const rightStrip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.55, 0.27), cyanSoftMat);
    rightStrip.position.set(-0.99, 0.08, 0);
    rightLeaf.add(rightStrip);

    // Gate collider (blocks entry while closed; character/bike skip when doorRef.openProgress > 0.65)
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const gateWorldX = spec.x + gateZ * sinY;
    const gateWorldZ = spec.z + gateZ * cosY;
    const gateDoor = {
      id: `outpost_gate_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      label: 'Outpost Gate',
      isSliding: true,
      leftPivot: leftLeaf,
      rightPivot: rightLeaf,
      leftBaseX: -1.08,
      rightBaseX: 1.08,
      slideDist: 1.52,
      isOpen: false,
      openProgress: 0.0,
      worldX: gateWorldX,
      worldY: baseWorldY + floorLocalY + 1.2,
      worldZ: gateWorldZ,
      collider: null
    };
    gateDoor.collider = addBoxCollider(colliders, spec, 0, gateZ, 2.2, 0.45, 1.0, {
      doorRef: gateDoor,
      isDoor: true
    });
    doorsList.push(gateDoor);

    // 9. Exterior Geothermal Auxiliary Unit & Stepped Comms Mast (seated outside the dome so nothing pierces interior!)
    const auxX = -14.8;
    const auxZ = -8.4;
    const plinthGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(4.2, 1.2, 3.6), 4.2, 1.2, 3.6, 2.4);
    const auxPlinth = new THREE.Mesh(plinthGeo, outpostConcreteMat);
    auxPlinth.position.set(auxX, 0.35, auxZ);
    auxPlinth.receiveShadow = true;
    grp.add(auxPlinth);

    const condGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(2.1, 1.65, 2.2), 2.1, 1.65, 2.2, 2.0);
    const condUnit = new THREE.Mesh(condGeo, outpostMat);
    condUnit.position.set(auxX - 0.6, floorLocalY + 0.84, auxZ + 0.25);
    condUnit.castShadow = true;
    grp.add(condUnit);

    const condCap = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.22, 2.35), outpostAccentTealMat);
    condCap.position.set(auxX - 0.6, floorLocalY + 1.72, auxZ + 0.25);
    grp.add(condCap);

    // Heat-exchanger fins & insulated conduit pipes connecting into dome wall
    for (let fi = 0; fi < 4; fi++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.15, 1.55), outpostTrimMat);
      fin.position.set(auxX - 1.72, floorLocalY + 0.85, auxZ + 0.25);
      fin.position.z += (fi - 1.5) * 0.02;
      fin.position.x -= fi * 0.08;
      grp.add(fin);
    }
    for (const pzOff of [-0.35, 0.35]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 2.2, 8), outpostAccentAmberMat);
      pipe.rotation.z = Math.PI * 0.5;
      pipe.position.set(auxX + 1.1, floorLocalY + 0.72, auxZ + pzOff);
      pipe.castShadow = true;
      grp.add(pipe);
    }

    // Stepped Comms Mast on auxiliary plinth
    const mastBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.5, 8), outpostTrimMat);
    mastBase.position.set(auxX + 0.95, floorLocalY + 2.25, auxZ - 0.65);
    mastBase.castShadow = true;
    grp.add(mastBase);

    const mastUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, 9.6, 8), outpostTrimMat);
    mastUpper.position.set(auxX + 0.95, floorLocalY + 9.2, auxZ - 0.65);
    mastUpper.castShadow = true;
    grp.add(mastUpper);

    const dishArm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 0.14), outpostTrimMat);
    dishArm.position.set(auxX + 0.95, floorLocalY + 10.6, auxZ - 0.65);
    grp.add(dishArm);
    const dishPanel = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.25, 0.32, 12), outpostMat);
    dishPanel.rotation.x = Math.PI * 0.38;
    dishPanel.position.set(auxX + 1.65, floorLocalY + 10.7, auxZ - 0.35);
    grp.add(dishPanel);

    const mastLight = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), cyanGlowMat);
    mastLight.position.set(auxX + 0.95, floorLocalY + 14.15, auxZ - 0.65);
    grp.add(mastLight);
    const mastHalo = new THREE.Sprite(cyanSpriteMat);
    mastHalo.position.set(auxX + 0.95, floorLocalY + 14.15, auxZ - 0.65);
    mastHalo.scale.set(2.2, 2.2, 1);
    grp.add(mastHalo);

    addBoxCollider(colliders, spec, auxX, auxZ, 2.1, 1.8, 1.0);

    // 10. Exterior Supply Crates near pad apron right side
    for (let ci = 0; ci < 2; ci++) {
      const cGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(1.3, 0.85, 1.0), 1.3, 0.85, 1.0, 1.6);
      const extCrate = new THREE.Mesh(cGeo, ci === 0 ? outpostAccentTealMat : outpostMat);
      extCrate.position.set(5.4 + ci * 1.45, floorLocalY + 0.425, 12.6 - ci * 0.45);
      extCrate.rotation.y = ci === 0 ? -0.25 : 0.15;
      extCrate.castShadow = true;
      extCrate.receiveShadow = true;
      grp.add(extCrate);
      const band = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.12, 1.04), outpostAccentAmberMat);
      band.position.copy(extCrate.position);
      band.position.y += 0.22;
      band.rotation.y = extCrate.rotation.y;
      grp.add(band);
    }
    addBoxCollider(colliders, spec, 6.1, 12.4, 1.6, 0.8, 1.0);

    // Accurate elliptical dome perimeter wall colliders (tangent-aligned, zero gaps, leaving front airlock x=-2.8..2.8 clear!)
    const segCount = 24;
    const rx = 16.9;
    const rz = 12.1;
    for (let i = 0; i < segCount; i++) {
      const a0 = (i / segCount) * Math.PI * 2;
      const a1 = ((i + 1) / segCount) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      const mx = Math.sin(am) * rx;
      const mz = Math.cos(am) * rz;
      // Leave front doorway opening around +Z (am near 0)
      if (mz > 8.0 && Math.abs(mx) < 2.9) continue;
      // Align box local +X (hx) with ellipse tangent (cos(am)*rx, -sin(am)*rz)
      const segAng = Math.atan2(Math.sin(am) * rz, Math.cos(am) * rx);
      const wx = spec.x + (mx * cosY + mz * sinY);
      const wz = spec.z + (-mx * sinY + mz * cosY);
      addBoxCollider(colliders, { x: wx, z: wz, yaw: yaw + segAng }, 0, 0, 2.6, 0.85, 1.0);
    }
    // Airlock tunnel side walls
    addBoxCollider(colliders, spec, -2.88, 11.7, 0.72, 2.9, 1.0);
    addBoxCollider(colliders, spec, 2.88, 11.7, 0.72, 2.9, 1.0);

    buildingsList.push({
      id: `outpost_${Math.round(spec.x)}_${Math.round(spec.z)}`,
      kind: 'outpost',
      spec,
      gy,
      baseWorldY,
      sc: 1.0,
      cosY,
      sinY,
      w: 30.0,
      len: 25.0,
      h: 5.8,
      roofH: 1.4,
      wt: 0.9,
      floorWorldY: baseWorldY + floorLocalY,
      door: gateDoor,
      interiorBuilt: false,
      interiorGroup: null,
      interiorDisposables: [],
      interiorColliders: [],
      interiorLights: [],
      interiorLightLocal: new THREE.Vector3(0, floorLocalY + 4.8, 0.2),
      interiorLightColor: 0xa4e2f2,
      interiorLightBase: 14.5
    });

    return grp;
  }

  /** 7. Weathered Rusted Hydro-Relay / Weather Station Tower */
  function buildRustedRelayTower(spec, colliders) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    grp.position.set(spec.x, gy - 0.35, spec.z);
    grp.rotation.y = spec.yaw;

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.4, 2.6), concreteMat);
    base.position.y = 0.2;
    base.receiveShadow = true;
    grp.add(base);

    const legOffsets = [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]];
    for (const [lx, lz] of legOffsets) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.2, 0.18), rustMat);
      leg.position.set(lx, 2.5, lz);
      leg.castShadow = true;
      grp.add(leg);
    }

    const braceA = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.8, 0.1), rustMat);
    braceA.position.set(0, 2.2, 0.85);
    braceA.rotation.z = 0.65;
    grp.add(braceA);
    const braceB = braceA.clone();
    braceB.rotation.z = -0.65;
    grp.add(braceB);

    const midBox = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.35, 1.85), rustMat);
    midBox.position.y = 4.65;
    midBox.castShadow = true;
    grp.add(midBox);

    const upperTank = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.85, 2.35, 8), rustMat);
    upperTank.position.y = 6.5;
    upperTank.castShadow = true;
    grp.add(upperTank);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.28, 2.25), darkSteelMat);
    cap.position.y = 7.75;
    cap.castShadow = true;
    grp.add(cap);

    const sidePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 3.2, 6), rustMat);
    sidePipe.position.set(1.1, 5.2, 0);
    grp.add(sidePipe);

    colliders.push({ x: spec.x, z: spec.z, r: 1.8 });
    return grp;
  }

  /** 8. Trail Guide Beacon Post */
  function buildBeaconPost(b) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(b.x, b.z);
    grp.position.set(b.x, gy - 0.15, b.z);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 4.2, 6), darkSteelMat);
    pole.position.y = 2.1;
    pole.castShadow = true;
    grp.add(pole);

    const isAmber = b.kind === 'amber';
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), isAmber ? amberGlowMat : cyanGlowMat);
    bulb.position.y = 4.35;
    grp.add(bulb);

    const sprite = new THREE.Sprite(isAmber ? amberSpriteMat : cyanSpriteMat);
    sprite.position.y = 4.35;
    sprite.scale.set(1.85, 1.85, 1);
    grp.add(sprite);

    return grp;
  }

  /** 9. Traditional Stacked Basalt Stone Traveler Cairn (Varða) */
  function buildStoneCairn(spec) {
    const grp = new THREE.Group();
    const gy = getTerrainHeight(spec.x, spec.z);
    grp.position.set(spec.x, gy - 0.08, spec.z);
    let yOff = 0.18;
    for (let i = 0; i < 5; i++) {
      const r = 0.44 - i * 0.072;
      const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), basaltColMat);
      stone.scale.set(1.22, 0.54, 1.02);
      stone.position.set((hash2i(i, spec.seed, 91) - 0.5) * 0.08, yOff, (hash2i(spec.seed, i, 97) - 0.5) * 0.08);
      stone.rotation.y = hash2i(i, spec.seed, 103) * 3.14;
      stone.castShadow = true;
      grp.add(stone);
      yOff += r * 0.72;
    }
    return grp;
  }

  const activeCells = new Map();

  /**
   * Static geometry batcher: merges all static village/bridge/column/cairn meshes in a cell
   * sharing the same (material, castShadow, receiveShadow) into 1 BufferGeometry -> slashes draw calls by ~95%!
   */
  function batchStaticCellGroup(rawGroup, disposables) {
    rawGroup.updateMatrixWorld(true);
    const mergedGroup = new THREE.Group();
    const staticGroup = new THREE.Group();
    const buckets = new Map();
    const specialChildren = [];
    const seenSourceGeos = new Set();

    const collect = (obj) => {
      if (obj.isInstancedMesh || obj.isSprite || (obj.userData && obj.userData.keepDynamic)) {
        specialChildren.push(obj);
        return;
      }
      if (obj.isMesh && obj.geometry && obj.material) {
        seenSourceGeos.add(obj.geometry);
        const mat = obj.material;
        const key = `${mat.uuid}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}`;
        let bucket = buckets.get(key);
        if (!bucket) {
          bucket = { mat, castShadow: obj.castShadow, receiveShadow: obj.receiveShadow, geos: [] };
          buckets.set(key, bucket);
        }
        const g = obj.geometry.index ? obj.geometry.toNonIndexed() : obj.geometry.clone();
        g.applyMatrix4(obj.matrixWorld);
        bucket.geos.push(g);
      }
      for (let i = 0; i < obj.children.length; i++) {
        collect(obj.children[i]);
      }
    };
    collect(rawGroup);

    // Preserve dynamic InstancedMeshes, Sprites, and pivoting Doors with baked world transform
    for (const sp of specialChildren) {
      sp.updateMatrixWorld(true);
      const pos = new THREE.Vector3();
      const quat = new THREE.Quaternion();
      const scl = new THREE.Vector3();
      sp.matrixWorld.decompose(pos, quat, scl);
      sp.position.copy(pos);
      sp.quaternion.copy(quat);
      sp.scale.copy(scl);
      mergedGroup.add(sp);
    }

    for (const bucket of buckets.values()) {
      let totalVerts = 0;
      let anyUv = false;
      for (const g of bucket.geos) {
        const pa = g.attributes.position;
        if (!pa) continue;
        totalVerts += pa.count;
        if (g.attributes.uv) anyUv = true;
      }
      if (totalVerts === 0) continue;

      const posArr = new Float32Array(totalVerts * 3);
      const normArr = new Float32Array(totalVerts * 3);
      const uvArr = anyUv ? new Float32Array(totalVerts * 2) : null;

      let vOff = 0;
      for (const g of bucket.geos) {
        const pa = g.attributes.position;
        if (!pa) { g.dispose(); continue; }
        const na = g.attributes.normal;
        const ua = g.attributes.uv;
        posArr.set(pa.array, vOff * 3);
        if (na) {
          normArr.set(na.array, vOff * 3);
        } else {
          for (let i = 0; i < pa.count; i++) normArr[(vOff + i) * 3 + 1] = 1;
        }
        if (uvArr && ua) {
          uvArr.set(ua.array, vOff * 2);
        }
        vOff += pa.count;
        g.dispose();
      }

      const mergedGeo = new THREE.BufferGeometry();
      mergedGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      mergedGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
      if (uvArr) mergedGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
      mergedGeo.computeBoundingSphere();

      const mesh = new THREE.Mesh(mergedGeo, bucket.mat);
      mesh.castShadow = bucket.castShadow;
      mesh.receiveShadow = bucket.receiveShadow;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      staticGroup.add(mesh);
      disposables.push(mergedGeo);
    }

    staticGroup.updateMatrixWorld(true);
    staticGroup.matrixAutoUpdate = false;
    staticGroup.matrixWorldAutoUpdate = false;
    mergedGroup.add(staticGroup);

    for (const sg of seenSourceGeos) sg.dispose();
    return mergedGroup;
  }

  /**
   * Shared Interior Architecture & Prop Helpers
   */
  function addInteriorRoomShell(rawInt, b, opts) {
    const { w, h, len, roofH, wt } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;
    const {
      floorMat = floorTimberMat,
      lowerWallMat = interiorTimberMat,
      upperWallMat = interiorPlasterMat,
      gableMat = upperWallMat,
      ceilingMat = interiorTimberMat,
      beamMat = interiorDarkWoodMat,
      wainscotH = 1.15,
      doorX = 0,
      doorW = 1.25,
      doorH = 2.15,
      windows = []
    } = opts;

    // 1. World-scaled floorboards / flagstone floor
    const floorGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.06, innerLen), innerW, 0.06, innerLen, 2.0);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.set(0, baseY + 0.02, 0);
    floor.receiveShadow = true;
    rawInt.add(floor);

    // 2. Interior wall lining (wainscot + upper wall + dado rail, partitioned cleanly around doorway & windows!)
    const addWallBandPiece = (ww, wd, px, pz, y0, y1) => {
      if (ww <= 0.01 || wd <= 0.01 || y1 - y0 <= 0.005) return;
      const splitY = baseY + wainscotH;
      if (y0 < splitY - 0.005 && y1 > splitY + 0.005) {
        const lh = splitY - y0;
        const lGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(ww, lh, wd), ww, lh, wd, 2.0);
        const lMesh = new THREE.Mesh(lGeo, lowerWallMat);
        lMesh.position.set(px, y0 + lh * 0.5, pz);
        lMesh.receiveShadow = true;
        rawInt.add(lMesh);

        const uh = y1 - splitY;
        const uGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(ww, uh, wd), ww, uh, wd, 2.2);
        const uMesh = new THREE.Mesh(uGeo, upperWallMat);
        uMesh.position.set(px, splitY + uh * 0.5, pz);
        uMesh.receiveShadow = true;
        rawInt.add(uMesh);

        const railW = ww > wd ? ww : ww + 0.03;
        const railD = wd > ww ? wd : wd + 0.03;
        const rail = new THREE.Mesh(new THREE.BoxGeometry(railW, 0.07, railD), beamMat);
        rail.position.set(px, splitY, pz);
        rawInt.add(rail);
      } else {
        const mh = y1 - y0;
        const mat = y0 >= splitY - 0.005 ? upperWallMat : lowerWallMat;
        const mGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(ww, mh, wd), ww, mh, wd, 2.2);
        const mMesh = new THREE.Mesh(mGeo, mat);
        mMesh.position.set(px, y0 + mh * 0.5, pz);
        mMesh.receiveShadow = true;
        rawInt.add(mMesh);
      }
    };

    const toIntWinHoles = (face) => windows
      .filter((win) => win.face === face && (win.y - win.h * 0.5) < baseY + h - 0.05)
      .map((win) => ({
        u: (face === 'left' || face === 'right') ? win.z : win.x,
        y: win.y,
        w: Math.max(0.1, win.w - 0.04),
        h: Math.max(0.1, win.h - 0.04)
      }));

    // Left & right interior wall linings (with window cutouts)
    const sideUMin = -(innerLen - 0.04) * 0.5;
    const sideUMax = (innerLen - 0.04) * 0.5;
    partitionWallRect(sideUMin, sideUMax, baseY, baseY + h, toIntWinHoles('left'), (z0, z1, y0, y1) => {
      addWallBandPiece(0.04, z1 - z0, -innerW * 0.5 + 0.025, (z0 + z1) * 0.5, y0, y1);
    });
    partitionWallRect(sideUMin, sideUMax, baseY, baseY + h, toIntWinHoles('right'), (z0, z1, y0, y1) => {
      addWallBandPiece(0.04, z1 - z0, innerW * 0.5 - 0.025, (z0 + z1) * 0.5, y0, y1);
    });

    // Back interior wall lining (with window cutouts)
    const fbUMin = -(innerW - 0.08) * 0.5;
    const fbUMax = (innerW - 0.08) * 0.5;
    partitionWallRect(fbUMin, fbUMax, baseY, baseY + h, toIntWinHoles('back'), (x0, x1, y0, y1) => {
      addWallBandPiece(x1 - x0, 0.04, (x0 + x1) * 0.5, -innerLen * 0.5 + 0.025, y0, y1);
    });

    // Front interior wall lining (split around doorway + front windows)
    const frontZ = innerLen * 0.5 - 0.025;
    const frontIntHoles = [
      { u: doorX, y: baseY + doorH * 0.5, w: doorW + 0.04, h: doorH },
      ...toIntWinHoles('front')
    ];
    partitionWallRect(fbUMin, fbUMax, baseY, baseY + h, frontIntHoles, (x0, x1, y0, y1) => {
      addWallBandPiece(x1 - x0, 0.04, (x0 + x1) * 0.5, frontZ, y0, y1);
    });

    // 3. Interior gable end triangles (properly UV-scaled, tucked 4cm below eaves to seal seam)
    const igGeo = scaleGeoUVs(createGableEndGeo(innerW, roofH + 0.06), innerW / 2.2, (roofH + 0.06) / 2.2);
    const igBack = new THREE.Mesh(igGeo, gableMat);
    igBack.position.set(0, baseY + h - 0.04, -innerLen * 0.5 + 0.03);
    rawInt.add(igBack);
    const igFront = new THREE.Mesh(igGeo, gableMat);
    igFront.position.set(0, baseY + h - 0.04, innerLen * 0.5 - 0.03);
    igFront.rotation.y = Math.PI;
    rawInt.add(igFront);

    // 4. Pitched timber ceiling slopes & central ridge beam (seals roof underside cleanly!)
    const slopeW = Math.hypot(innerW * 0.5 + 0.06, roofH);
    const slopeAng = Math.atan2(roofH, innerW * 0.5);
    for (const side of [-1, 1]) {
      const cGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(slopeW, 0.05, innerLen - 0.04), slopeW, 0.05, innerLen - 0.04, 2.2);
      const ceil = new THREE.Mesh(cGeo, ceilingMat);
      ceil.position.set(side * (innerW * 0.25), baseY + h + roofH * 0.5 - 0.03, 0);
      ceil.rotation.z = -side * slopeAng;
      ceil.receiveShadow = true;
      rawInt.add(ceil);
    }
    const ridge = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.16, 0.20, innerLen - 0.04), 0.16, 0.20, innerLen - 0.04, 2.0), beamMat);
    ridge.position.set(0, baseY + h + roofH - 0.12, 0);
    rawInt.add(ridge);

    // 5. Interior multi-pane windows matching exterior openings
    const intWinTrim = b.kind === 'castle' ? darkSteelMat : trimWhiteMat;
    for (const win of windows) {
      if ((win.y - win.h * 0.5) >= baseY + h - 0.05) continue;
      const wGrp = createNordicWindow(win.w, win.h, intWinTrim, windowGlassMat, win.panesY || 2);
      if (win.face === 'left') {
        wGrp.position.set(-innerW * 0.5 + 0.07, win.y, win.z);
        wGrp.rotation.y = Math.PI * 0.5;
      } else if (win.face === 'right') {
        wGrp.position.set(innerW * 0.5 - 0.07, win.y, win.z);
        wGrp.rotation.y = -Math.PI * 0.5;
      } else if (win.face === 'front') {
        wGrp.position.set(win.x, win.y, innerLen * 0.5 - 0.07);
        wGrp.rotation.y = Math.PI;
      } else if (win.face === 'back') {
        wGrp.position.set(win.x, win.y, -innerLen * 0.5 + 0.07);
      }
      rawInt.add(wGrp);
    }
  }

  function addBrassLantern(rawInt, x, y, z, scale = 1.0, hanging = false) {
    if (hanging) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015 * scale, 0.015 * scale, 0.42 * scale, 6), darkSteelMat);
      cord.position.set(x, y + 0.28 * scale, z);
      rawInt.add(cord);
    }
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.11 * scale, 0.06 * scale, 8), brassHardwareMat);
    base.position.set(x, y + 0.03 * scale, z);
    rawInt.add(base);
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.065 * scale, 0.07 * scale, 0.16 * scale, 8), candleGlowMat);
    core.position.set(x, y + 0.14 * scale, z);
    rawInt.add(core);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.11 * scale, 0.08 * scale, 8), brassHardwareMat);
    cap.position.set(x, y + 0.25 * scale, z);
    rawInt.add(cap);
  }

  const dishCooldownById = new Map();
  let latestGameHours = 13.4;
  let _curBuildBuilding = null;

  const _dishStewGeo = new THREE.CylinderGeometry(0.095, 0.092, 0.012, 12);
  const _dishRoastGeo = new THREE.SphereGeometry(0.026, 7, 5);
  const _dishBreadGeo = new THREE.SphereGeometry(0.032, 8, 6);
  const _dishHerbGeo = new THREE.BoxGeometry(0.024, 0.012, 0.016);
  const _dishSteamGeo = new THREE.PlaneGeometry(0.24, 0.46, 4, 8);
  _dishSteamGeo.translate(0, 0.23, 0);

  function addSteamingDish(rawInt, x, y, z, scale = 1.0, yaw = 0.0) {
    const grp = new THREE.Group();
    grp.name = 'steamingDish';
    grp.position.set(x, y, z);
    grp.scale.setScalar(scale);
    grp.rotation.y = yaw;

    // Static dishware uses per-call geometries so batchStaticCellGroup merges & disposes them safely
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.115, 0.018, 12), dishPlateMat);
    plate.position.y = 0.009;
    plate.receiveShadow = true;
    grp.add(plate);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.068, 0.056, 12), dishBowlMat);
    bowl.position.y = 0.044;
    bowl.castShadow = true;
    grp.add(bowl);

    // Consumable food + steam live inside one dynamic subgroup toggled per-dish on a 4h regen timer
    const foodGroup = new THREE.Group();
    foodGroup.name = 'dishFood';
    foodGroup.userData.keepDynamic = true;

    const stew = new THREE.Mesh(_dishStewGeo, dishStewMat);
    stew.position.y = 0.068;
    foodGroup.add(stew);

    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + 0.4;
      const chunk = new THREE.Mesh(_dishRoastGeo, dishRoastMat);
      chunk.position.set(Math.cos(a) * 0.036, 0.074, Math.sin(a) * 0.036);
      chunk.scale.set(1.25, 0.72, 1.0);
      foodGroup.add(chunk);
    }

    const herb = new THREE.Mesh(_dishHerbGeo, dishHerbMat);
    herb.position.set(0.012, 0.078, -0.010);
    herb.rotation.y = 0.55;
    foodGroup.add(herb);

    const roll = new THREE.Mesh(_dishBreadGeo, dishBreadMat);
    roll.position.set(0.118, 0.028, 0.032);
    roll.scale.set(1.15, 0.72, 0.88);
    foodGroup.add(roll);

    for (let k = 0; k < 3; k++) {
      const steam = new THREE.Mesh(_dishSteamGeo, dishSteamMat);
      steam.name = 'dishSteam';
      steam.position.set(0, 0.066, 0);
      steam.rotation.y = k * (Math.PI / 3);
      steam.renderOrder = 2;
      foodGroup.add(steam);
    }

    grp.add(foodGroup);

    if (_curBuildBuilding) {
      const dishIdx = _curBuildBuilding.interiorDishes.length;
      const dishId = `${_curBuildBuilding.id}_dish_${dishIdx}`;
      const readyAt = dishCooldownById.get(dishId) || 0;
      foodGroup.visible = latestGameHours >= readyAt;
      const tw = localToWorldXZ(_curBuildBuilding, x, z);
      const baseY = _curBuildBuilding.baseWorldY !== undefined ? _curBuildBuilding.baseWorldY : (_curBuildBuilding.gy - 0.35);
      _curBuildBuilding.interiorDishes.push({
        id: dishId,
        worldX: tw.x,
        worldY: baseY + y * _curBuildBuilding.sc,
        worldZ: tw.z,
        foodGroup
      });
    }

    rawInt.add(grp);
    return grp;
  }

  function addRungLadder(rawInt, x, baseY, z, height = 2.65, width = 0.56, tiltX = -0.28) {
    const ladder = new THREE.Group();
    ladder.position.set(x, baseY + height * 0.48, z);
    ladder.rotation.x = tiltX;
    for (const lx of [-width * 0.5, width * 0.5]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, height, 0.07), interiorDarkWoodMat);
      rail.position.set(lx, 0, 0);
      ladder.add(rail);
    }
    const numRungs = 7;
    for (let r = 0; r < numRungs; r++) {
      const ry = -height * 0.40 + (r / (numRungs - 1)) * height * 0.80;
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, width - 0.04, 6), interiorTimberMat);
      rung.rotation.z = Math.PI * 0.5;
      rung.position.set(0, ry, 0);
      ladder.add(rung);
    }
    rawInt.add(ladder);
  }

  function addWoodenChair(rawInt, x, baseY, z, yaw = 0) {
    const ch = new THREE.Group();
    ch.position.set(x, baseY, z);
    ch.rotation.y = yaw;
    const seat = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.44, 0.05, 0.44), 0.44, 0.05, 0.44, 1.4), interiorTimberMat);
    seat.position.y = 0.45;
    ch.add(seat);
    for (const lx of [-0.18, 0.18]) {
      for (const lz of [-0.18, 0.18]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.45, 0.05), interiorDarkWoodMat);
        leg.position.set(lx, 0.225, lz);
        ch.add(leg);
      }
      const stile = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.48, 0.05), interiorDarkWoodMat);
      stile.position.set(lx, 0.70, -0.18);
      ch.add(stile);
    }
    const backSlat = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.42, 0.24, 0.04), 0.42, 0.24, 0.04, 1.4), interiorTimberMat);
    backSlat.position.set(0, 0.78, -0.18);
    ch.add(backSlat);
    rawInt.add(ch);
  }

  function addBedWithBedding(rawInt, x, baseY, z, bw = 1.25, blen = 2.0, blanketMat = nordicBlanketMat) {
    const frame = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(bw, 0.44, blen), bw, 0.44, blen, 1.8), interiorDarkWoodMat);
    frame.position.set(x, baseY + 0.22, z);
    frame.castShadow = true;
    rawInt.add(frame);

    const head = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(bw + 0.04, 0.85, 0.08), bw, 0.85, 0.08, 1.8), interiorTimberMat);
    head.position.set(x, baseY + 0.44, z - blen * 0.5 + 0.04);
    rawInt.add(head);

    const mattress = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(bw - 0.10, 0.16, blen - 0.12), bw, 0.16, blen, 1.6), woolBlanketMat);
    mattress.position.set(x, baseY + 0.50, z + 0.02);
    rawInt.add(mattress);

    const quilt = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(bw - 0.06, 0.09, blen * 0.64), bw, 0.09, blen * 0.64, 1.4), blanketMat);
    quilt.position.set(x, baseY + 0.59, z + blen * 0.15);
    rawInt.add(quilt);

    const pillow = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.64, 0.11, 0.42), trimWhiteMat);
    pillow.position.set(x, baseY + 0.61, z - blen * 0.30);
    rawInt.add(pillow);
  }

  /**
   * On-Demand Detailed Interior Builders (only generated when player opens a door or enters!)
   */
  function addSmallProvisionTable(rawInt, intCols, spec, sc, tx, tz, baseY, w = 0.94, d = 0.76, dishYaw = -0.35) {
    const tTop = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(w, 0.06, d), w, 0.06, d, 1.5), interiorTimberMat);
    tTop.position.set(tx, baseY + 0.75, tz);
    tTop.castShadow = true;
    rawInt.add(tTop);
    const lxOff = w * 0.5 - 0.08;
    const lzOff = d * 0.5 - 0.08;
    for (const lx of [-lxOff, lxOff]) {
      for (const lz of [-lzOff, lzOff]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), interiorDarkWoodMat);
        leg.position.set(tx + lx, baseY + 0.36, tz + lz);
        rawInt.add(leg);
      }
    }
    addSteamingDish(rawInt, tx, baseY + 0.78, tz, 1.0, dishYaw);
    intCols.push(addBoxCollider([], spec, tx, tz, w * 0.5 + 0.03, d * 0.5 + 0.04, sc, { isInterior: true }));
  }

  function buildChurchInterior(b, rawInt, intCols) {
    const { w, h, len, roofH, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: interiorTimberMat,
      upperWallMat: interiorPlasterMat,
      gableMat: interiorPlasterMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.25,
      doorX: 0,
      doorW: 1.68,
      doorH: 2.48,
      windows: [
        { face: 'left', z: -3.8, y: baseY + 2.25, w: 0.96, h: 1.72, panesY: 3 },
        { face: 'left', z: 0.0, y: baseY + 2.25, w: 0.96, h: 1.72, panesY: 3 },
        { face: 'left', z: 3.8, y: baseY + 2.25, w: 0.96, h: 1.72, panesY: 3 },
        { face: 'right', z: -3.8, y: baseY + 2.25, w: 0.96, h: 1.72, panesY: 3 },
        { face: 'right', z: 0.0, y: baseY + 2.25, w: 0.96, h: 1.72, panesY: 3 },
        { face: 'right', z: 3.8, y: baseY + 2.25, w: 0.96, h: 1.72, panesY: 3 },
        { face: 'front', x: 0, y: baseY + h + 1.25, w: 0.82, h: 1.04, panesY: 2 }
      ]
    });

    // Woven crimson & gold-bordered central nave carpet runner
    const runnerGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(1.45, 0.025, innerLen - 1.4), 1.45, 0.025, innerLen - 1.4, 1.45);
    const runner = new THREE.Mesh(runnerGeo, aisleRunnerMat);
    runner.position.set(0, baseY + 0.06, 0.2);
    runner.receiveShadow = true;
    rawInt.add(runner);

    // Exposed dark oak ceiling tie-beams & wall pilasters positioned cleanly between flank windows (-3.8, 0.0, 3.8)
    for (const z of [-5.5, -1.9, 1.9, 5.5]) {
      const tieBeam = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.16, 0.16), innerW, 0.16, 0.16, 1.8), interiorDarkWoodMat);
      tieBeam.position.set(0, baseY + h - 0.10, z);
      rawInt.add(tieBeam);
      for (const side of [-1, 1]) {
        const wallPost = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.14, h, 0.16), 0.14, h, 0.16, 1.8), interiorDarkWoodMat);
        wallPost.position.set(side * (innerW * 0.5 - 0.07), baseY + h * 0.5, z);
        rawInt.add(wallPost);
      }
    }

    // Two rows of 5 carved oak pews with sculpted end-stiles & kneelers
    for (let row = 0; row < 5; row++) {
      const pz = 3.2 - row * 1.45;
      for (const side of [-1, 1]) {
        const px = side * 1.95;
        const pewSeat = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.15, 0.08, 0.48), 2.15, 0.08, 0.48, 1.6), interiorTimberMat);
        pewSeat.position.set(px, baseY + 0.48, pz);
        pewSeat.castShadow = true;
        pewSeat.receiveShadow = true;
        rawInt.add(pewSeat);

        const pewBack = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.15, 0.62, 0.07), 2.15, 0.62, 0.07, 1.6), interiorTimberMat);
        pewBack.position.set(px, baseY + 0.78, pz + 0.20);
        pewBack.rotation.x = 0.08;
        rawInt.add(pewBack);

        const capRail = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.20, 0.06, 0.10), 2.20, 0.06, 0.10, 1.6), interiorDarkWoodMat);
        capRail.position.set(px, baseY + 1.10, pz + 0.22);
        rawInt.add(capRail);

        for (const lx of [-1.02, 1.02]) {
          const endStile = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.09, 1.02, 0.54), 0.09, 1.02, 0.54, 1.6), interiorDarkWoodMat);
          endStile.position.set(px + lx, baseY + 0.52, pz + 0.02);
          rawInt.add(endStile);
        }
        intCols.push(addBoxCollider([], spec, px, pz, 1.08, 0.28, sc, { isInterior: true }));
      }
    }

    // Stepped Chancel Dais & Paneled Altar
    const chancelZ = -innerLen * 0.5 + 1.75;
    const dais = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW - 0.3, 0.22, 2.85), innerW - 0.3, 0.22, 2.85, 2.0), interiorTimberMat);
    dais.position.set(0, baseY + 0.11, chancelZ);
    dais.receiveShadow = true;
    rawInt.add(dais);

    const stepEdge = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(3.2, 0.12, 0.42), 3.2, 0.12, 0.42, 1.8), interiorDarkWoodMat);
    stepEdge.position.set(0, baseY + 0.06, chancelZ + 1.58);
    rawInt.add(stepEdge);

    // Chancel Communion Rail
    for (const side of [-1, 1]) {
      const railBar = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.07, 0.10), interiorDarkWoodMat);
      railBar.position.set(side * 1.95, baseY + 0.86, chancelZ + 1.32);
      rawInt.add(railBar);
      for (const rx of [-0.75, 0, 0.75]) {
        const bal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.64, 0.06), interiorTimberMat);
        bal.position.set(side * 1.95 + rx, baseY + 0.52, chancelZ + 1.32);
        rawInt.add(bal);
      }
    }

    const altar = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.15, 1.02, 0.90), 2.15, 1.02, 0.90, 1.6), interiorDarkWoodMat);
    altar.position.set(0, baseY + 0.72, chancelZ - 0.35);
    rawInt.add(altar);

    const altarCloth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.22, 0.14, 0.96), 2.22, 0.14, 0.96, 1.4), trimWhiteMat);
    altarCloth.position.set(0, baseY + 1.20, chancelZ - 0.35);
    rawInt.add(altarCloth);

    const clothRunner = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.72, 0.76, 0.98), 0.72, 0.76, 0.98, 0.9), aisleRunnerMat);
    clothRunner.position.set(0, baseY + 0.86, chancelZ - 0.35);
    rawInt.add(clothRunner);
    intCols.push(addBoxCollider([], spec, 0, chancelZ - 0.35, 1.12, 0.50, sc, { isInterior: true }));

    // Brass altar cross & glowing candles
    const crossBase = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.14, 0.10, 8), brassHardwareMat);
    crossBase.position.set(0, baseY + 1.32, chancelZ - 0.42);
    rawInt.add(crossBase);
    const aCrossV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), brassHardwareMat);
    aCrossV.position.set(0, baseY + 1.68, chancelZ - 0.42);
    rawInt.add(aCrossV);
    const aCrossH = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.06, 0.06), brassHardwareMat);
    aCrossH.position.set(0, baseY + 1.82, chancelZ - 0.42);
    rawInt.add(aCrossH);

    for (const cx of [-0.74, -0.46, 0.46, 0.74]) {
      const hScale = Math.abs(cx) > 0.6 ? 0.22 : 0.16;
      const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, hScale, 6), brassHardwareMat);
      holder.position.set(cx, baseY + 1.27 + hScale * 0.5, chancelZ - 0.32);
      rawInt.add(holder);
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.18, 6), trimWhiteMat);
      candle.position.set(cx, baseY + 1.27 + hScale + 0.09, chancelZ - 0.32);
      rawInt.add(candle);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.038, 6, 4), candleGlowMat);
      flame.position.set(cx, baseY + 1.27 + hScale + 0.21, chancelZ - 0.32);
      rawInt.add(flame);
    }

    // Carved Wooden Pulpit with Lectern Desk on left of chancel
    const pulpitBase = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.95, 1.32, 0.95), 0.95, 1.32, 0.95, 1.5), interiorDarkWoodMat);
    pulpitBase.position.set(-2.35, baseY + 0.86, chancelZ + 0.55);
    rawInt.add(pulpitBase);
    const pulpitDesk = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.06, 0.10, 0.72), 1.06, 0.10, 0.72, 1.5), interiorTimberMat);
    pulpitDesk.position.set(-2.35, baseY + 1.54, chancelZ + 0.65);
    pulpitDesk.rotation.x = 0.22;
    rawInt.add(pulpitDesk);
    intCols.push(addBoxCollider([], spec, -2.35, chancelZ + 0.55, 0.52, 0.52, sc, { isInterior: true }));

    // Hanging wrought-iron & brass nave chandelier
    const chandY = baseY + h + roofH * 0.26;
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, roofH * 0.62, 6), darkSteelMat);
    chain.position.set(0, chandY + roofH * 0.31, 0.3);
    rawInt.add(chain);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.045, 6, 18), brassHardwareMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, chandY, 0.3);
    rawInt.add(ring);
    for (let k = 0; k < 6; k++) {
      const ang = (k / 6) * Math.PI * 2;
      const cx = Math.cos(ang) * 0.92;
      const cz = 0.3 + Math.sin(ang) * 0.92;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.08, 6), brassHardwareMat);
      cup.position.set(cx, chandY + 0.05, cz);
      rawInt.add(cup);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.052, 6, 4), candleGlowMat);
      fl.position.set(cx, chandY + 0.14, cz);
      rawInt.add(fl);
    }

    // Front-right Parish Hospitality Table + 1 Hot Steaming Dish
    addSmallProvisionTable(rawInt, intCols, spec, sc, 2.32, 5.05, baseY, 0.94, 0.76, -0.35);

    b.interiorLightLocal = new THREE.Vector3(0, chandY - 0.15, -0.4);
    b.interiorLightBase = 15.0;
    b.interiorLightColor = 0xffbe74;
  }

  function buildTurfCottageInterior(b, rawInt, intCols) {
    const { w, h, len, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: interiorTimberMat,
      upperWallMat: interiorPlasterMat,
      gableMat: interiorTimberMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.08,
      doorX: -1.15,
      doorW: 1.25,
      doorH: 2.15,
      windows: [
        { face: 'front', x: 1.35, y: baseY + 1.35, w: 1.05, h: 1.08, panesY: 2 },
        { face: 'front', x: 0.0, y: baseY + h + 1.15, w: 0.72, h: 0.78, panesY: 2 },
        { face: 'back', x: 0.0, y: baseY + 1.32, w: 0.95, h: 1.02, panesY: 2 }
      ]
    });

    // Woven Nordic geometric wool rug
    const rugGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(2.6, 0.025, 3.6), 2.6, 0.025, 3.6, 2.6);
    const rug = new THREE.Mesh(rugGeo, aisleRunnerMat);
    rug.position.set(0.4, baseY + 0.06, 0.6);
    rug.receiveShadow = true;
    rawInt.add(rug);

    // Exposed dark timber ceiling joists
    for (let z = -innerLen * 0.38; z <= innerLen * 0.38 + 0.01; z += 2.1) {
      const beam = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.15, 0.15), innerW, 0.15, 0.15, 1.8), interiorDarkWoodMat);
      beam.position.set(0, baseY + h - 0.08, z);
      rawInt.add(beam);
    }

    // World-scaled Dry-Stone Hearth / Fireplace with Timber Mantle & Glowing Logs (-1.35, -1.6)
    const hX = -1.35;
    const hZ = -1.6;
    const hearthBase = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.75, 0.28, 1.45), 1.75, 0.28, 1.45, 2.0), dryStoneMat);
    hearthBase.position.set(hX, baseY + 0.14, hZ);
    rawInt.add(hearthBase);
    const hearthHood = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.45, 1.75, 1.10), 1.45, 1.75, 1.10, 2.0), dryStoneMat);
    hearthHood.position.set(hX, baseY + 1.45, hZ);
    rawInt.add(hearthHood);
    const mantle = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.62, 0.10, 1.24), 1.62, 0.10, 1.24, 1.6), interiorDarkWoodMat);
    mantle.position.set(hX, baseY + 1.12, hZ);
    rawInt.add(mantle);
    const embers = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 0.65), emberGlowMat);
    embers.position.set(hX, baseY + 0.32, hZ);
    rawInt.add(embers);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.26, 8), darkSteelMat);
    pot.position.set(hX + 0.15, baseY + 0.52, hZ);
    rawInt.add(pot);
    intCols.push(addBoxCollider([], spec, hX, hZ, 0.88, 0.74, sc, { isInterior: true }));

    // Dining Table, Benches & Brass Lantern in center-right
    const tX = 0.85;
    const tZ = 0.85;
    const tableTop = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.18, 0.08, 2.05), 1.18, 0.08, 2.05, 1.8), interiorTimberMat);
    tableTop.position.set(tX, baseY + 0.78, tZ);
    rawInt.add(tableTop);
    for (const lx of [-0.45, 0.45]) {
      for (const lz of [-0.82, 0.82]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.76, 0.08), interiorDarkWoodMat);
        leg.position.set(tX + lx, baseY + 0.38, tZ + lz);
        rawInt.add(leg);
      }
    }
    addBrassLantern(rawInt, tX, baseY + 0.82, tZ, 1.0);
    addSteamingDish(rawInt, tX - 0.18, baseY + 0.82, tZ - 0.58, 1.0, 0.35);
    addSteamingDish(rawInt, tX + 0.18, baseY + 0.82, tZ + 0.58, 1.0, -2.4);
    for (const bx of [-0.88, 0.88]) {
      const bench = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.36, 0.07, 1.85), 0.36, 0.07, 1.85, 1.6), interiorTimberMat);
      bench.position.set(tX + bx, baseY + 0.42, tZ);
      rawInt.add(bench);
      for (const bzl of [-0.72, 0.72]) {
        const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.40, 0.07), interiorDarkWoodMat);
        bLeg.position.set(tX + bx, baseY + 0.20, tZ + bzl);
        rawInt.add(bLeg);
      }
    }
    intCols.push(addBoxCollider([], spec, tX, tZ, 1.05, 1.05, sc, { isInterior: true }));

    // Built-in Baðstofa timber beds with woven blankets & pillows
    for (const bz of [-3.4, -1.2]) {
      addBedWithBedding(rawInt, innerW * 0.5 - 0.72, baseY, bz, 1.22, 1.98, nordicBlanketMat);
      intCols.push(addBoxCollider([], spec, innerW * 0.5 - 0.72, bz, 0.65, 1.02, sc, { isInterior: true }));
    }

    b.interiorLightLocal = new THREE.Vector3(hX + 0.45, baseY + 1.55, hZ + 0.85);
    b.interiorLightBase = 13.5;
    b.interiorLightColor = 0xffa652;
  }

  function buildBarnInterior(b, rawInt, intCols) {
    const { w, h, len, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: interiorDarkWoodMat,
      upperWallMat: interiorTimberMat,
      gableMat: interiorTimberMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.0,
      doorX: 0,
      doorW: 2.15,
      doorH: 2.38,
      windows: [
        { face: 'right', z: -2.2, y: baseY + 1.65, w: 0.84, h: 0.88, panesY: 2 },
        { face: 'right', z: 2.2, y: baseY + 1.65, w: 0.84, h: 0.88, panesY: 2 }
      ]
    });

    // Timber tie-beams & rear hayloft platform with guardrail & runged ladder
    for (let z = -innerLen * 0.35; z <= innerLen * 0.35 + 0.01; z += 2.6) {
      const beam = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.16, 0.16), innerW, 0.16, 0.16, 1.8), interiorDarkWoodMat);
      beam.position.set(0, baseY + h - 0.10, z);
      rawInt.add(beam);
    }

    const loft = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.14, innerLen * 0.38), innerW, 0.14, innerLen * 0.38, 2.0), interiorTimberMat);
    loft.position.set(0, baseY + 2.35, -innerLen * 0.31);
    rawInt.add(loft);

    const loftRail = new THREE.Mesh(new THREE.BoxGeometry(innerW - 1.6, 0.07, 0.07), interiorDarkWoodMat);
    loftRail.position.set(0.65, baseY + 3.05, -innerLen * 0.12);
    rawInt.add(loftRail);

    addRungLadder(rawInt, -1.3, baseY, -innerLen * 0.12 + 0.38, 2.72, 0.56, -0.30);

    // Stacked golden textured hay bales (ground + loft) & wooden supply crates
    const balePositions = [
      [-1.9, -3.2, 0.45], [-1.9, -2.0, 0.45], [-1.9, -2.6, 1.30],
      [1.9, -3.0, 0.45], [1.9, -1.7, 0.45], [2.0, 1.2, 0.45],
      [1.4, -3.1, 2.84], [0.2, -3.3, 2.84]
    ];
    for (const [bx, bz, by] of balePositions) {
      const baleGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(1.15, 0.85, 1.05), 1.15, 0.85, 1.05, 1.15);
      const bale = new THREE.Mesh(baleGeo, hayStrawMat);
      bale.position.set(bx, baseY + by, bz);
      rawInt.add(bale);
      if (by < 1.0) {
        intCols.push(addBoxCollider([], spec, bx, bz, 0.60, 0.55, sc, { isInterior: true }));
      }
    }

    for (const [cx, cz] of [[-2.0, 1.5], [-2.1, 2.6]]) {
      const crate = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.92, 0.88, 0.92), 0.92, 0.88, 0.92, 1.4), interiorTimberMat);
      crate.position.set(cx, baseY + 0.44, cz);
      rawInt.add(crate);
      intCols.push(addBoxCollider([], spec, cx, cz, 0.48, 0.48, sc, { isInterior: true }));
    }

    // Front-right Barn Provision Table + 1 Hot Steaming Dish
    addSmallProvisionTable(rawInt, intCols, spec, sc, 2.05, 2.95, baseY, 0.94, 0.76, -0.35);

    // Hanging brass barn lantern
    addBrassLantern(rawInt, 0, baseY + h - 0.65, 0.5, 1.15, true);
    b.interiorLightLocal = new THREE.Vector3(0, baseY + h - 0.72, 0.5);
    b.interiorLightBase = 12.5;
    b.interiorLightColor = 0xffb866;
  }

  function buildNordicHouseInterior(b, rawInt, intCols) {
    const { w, h, len, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: interiorTimberMat,
      upperWallMat: interiorPlasterMat,
      gableMat: interiorPlasterMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.18,
      doorX: 0,
      doorW: 1.15,
      doorH: 2.25,
      windows: [
        { face: 'left', z: -2.4, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'left', z: 0.0, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'left', z: 2.4, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'right', z: -2.4, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'right', z: 0.0, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'right', z: 2.4, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'left', z: -2.4, y: baseY + 3.15, w: 0.82, h: 0.92, panesY: 2 },
        { face: 'left', z: 0.0, y: baseY + 3.15, w: 0.82, h: 0.92, panesY: 2 },
        { face: 'left', z: 2.4, y: baseY + 3.15, w: 0.82, h: 0.92, panesY: 2 },
        { face: 'right', z: -2.4, y: baseY + 3.15, w: 0.82, h: 0.92, panesY: 2 },
        { face: 'right', z: 0.0, y: baseY + 3.15, w: 0.82, h: 0.92, panesY: 2 },
        { face: 'right', z: 2.4, y: baseY + 3.15, w: 0.82, h: 0.92, panesY: 2 },
        { face: 'front', x: -1.9, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 },
        { face: 'front', x: 1.9, y: baseY + 1.35, w: 0.88, h: 1.05, panesY: 2 }
      ]
    });

    const rugGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(2.8, 0.025, 3.8), 2.8, 0.025, 3.8, 2.8);
    const rug = new THREE.Mesh(rugGeo, aisleRunnerMat);
    rug.position.set(0.2, baseY + 0.06, 0.8);
    rug.receiveShadow = true;
    rawInt.add(rug);

    // Upper sleeping loft floor, railing & runged ladder
    const loft = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.14, innerLen * 0.42), innerW, 0.14, innerLen * 0.42, 2.0), interiorTimberMat);
    loft.position.set(0, baseY + 2.45, -innerLen * 0.28);
    rawInt.add(loft);
    const loftRail = new THREE.Mesh(new THREE.BoxGeometry(innerW - 1.2, 0.07, 0.07), interiorDarkWoodMat);
    loftRail.position.set(0.45, baseY + 3.22, -innerLen * 0.07);
    rawInt.add(loftRail);
    addRungLadder(rawInt, -1.9, baseY, -innerLen * 0.06 + 0.36, 2.75, 0.52, -0.28);

    // Stone fireplace, mantle & embers
    const hX = -1.3;
    const hZ = -1.6;
    const hearth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.5, 1.75, 1.1), 1.5, 1.75, 1.1, 2.0), dryStoneMat);
    hearth.position.set(hX, baseY + 0.88, hZ);
    rawInt.add(hearth);
    const mantle = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.66, 0.10, 1.22), 1.66, 0.10, 1.22, 1.6), interiorDarkWoodMat);
    mantle.position.set(hX, baseY + 1.15, hZ);
    rawInt.add(mantle);
    const embers = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.16, 0.55), emberGlowMat);
    embers.position.set(hX, baseY + 0.28, hZ + 0.1);
    rawInt.add(embers);
    intCols.push(addBoxCollider([], spec, hX, hZ, 0.80, 0.60, sc, { isInterior: true }));

    // Dining table, wooden chairs & brass table lantern
    const tX = 1.1;
    const tZ = 0.9;
    const tableTop = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.2, 0.08, 2.1), 1.2, 0.08, 2.1, 1.8), interiorTimberMat);
    tableTop.position.set(tX, baseY + 0.78, tZ);
    rawInt.add(tableTop);
    for (const lx of [-0.45, 0.45]) {
      for (const lz of [-0.82, 0.82]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.76, 0.08), interiorDarkWoodMat);
        leg.position.set(tX + lx, baseY + 0.38, tZ + lz);
        rawInt.add(leg);
      }
    }
    addBrassLantern(rawInt, tX, baseY + 0.82, tZ, 1.0);
    addSteamingDish(rawInt, tX - 0.24, baseY + 0.82, tZ - 0.58, 1.0, 0.6);
    addSteamingDish(rawInt, tX + 0.26, baseY + 0.82, tZ + 0.14, 0.95, -1.2);
    addSteamingDish(rawInt, tX - 0.18, baseY + 0.82, tZ + 0.62, 1.0, 2.2);
    addWoodenChair(rawInt, tX - 0.78, baseY, tZ - 0.45, Math.PI * 0.5);
    addWoodenChair(rawInt, tX - 0.78, baseY, tZ + 0.45, Math.PI * 0.5);
    addWoodenChair(rawInt, tX + 0.78, baseY, tZ, -Math.PI * 0.5);
    intCols.push(addBoxCollider([], spec, tX, tZ, 1.05, 1.05, sc, { isInterior: true }));

    // Bed along rear right wall
    addBedWithBedding(rawInt, innerW * 0.5 - 0.75, baseY, -2.5, 1.28, 2.02, nordicBlanketMat);
    intCols.push(addBoxCollider([], spec, innerW * 0.5 - 0.75, -2.5, 0.68, 1.05, sc, { isInterior: true }));

    b.interiorLightLocal = new THREE.Vector3(0.2, baseY + 1.95, 0.4);
    b.interiorLightBase = 14.5;
    b.interiorLightColor = 0xffb25e;
  }

  function buildSmithyInterior(b, rawInt, intCols) {
    const { w, h, len, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;

    addInteriorRoomShell(rawInt, b, {
      floorMat: dryStoneMat,
      lowerWallMat: dryStoneMat,
      upperWallMat: interiorDarkWoodMat,
      gableMat: interiorTimberMat,
      ceilingMat: interiorDarkWoodMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.35,
      doorX: 0,
      doorW: 1.25,
      doorH: 2.15,
      windows: []
    });

    // Stepped Stone Forge Hearth, Hood, Glowing Coals & Bellows
    const fX = 1.45;
    const fZ = -1.1;
    const forge = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.55, 1.25, 1.35), 1.55, 1.25, 1.35, 1.8), dryStoneMat);
    forge.position.set(fX, baseY + 0.625, fZ);
    rawInt.add(forge);
    const forgeHood = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.35, 1.35, 1.15), 1.35, 1.35, 1.15, 1.8), darkSteelMat);
    forgeHood.position.set(fX, baseY + 2.45, fZ);
    rawInt.add(forgeHood);
    const coals = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.20, 0.82), emberGlowMat);
    coals.position.set(fX, baseY + 1.28, fZ);
    rawInt.add(coals);
    intCols.push(addBoxCollider([], spec, fX, fZ, 0.82, 0.72, sc, { isInterior: true }));

    // Interior Anvil on Stump + Quench Tub
    const iStump = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.62, 8), interiorDarkWoodMat);
    iStump.position.set(0.25, baseY + 0.31, -0.35);
    rawInt.add(iStump);
    const iAnvil = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.26), darkSteelMat);
    iAnvil.position.set(0.25, baseY + 0.72, -0.35);
    rawInt.add(iAnvil);
    intCols.push(addBoxCollider([], spec, 0.25, -0.35, 0.36, 0.36, sc, { isInterior: true }));

    // Timber Workbench, Iron Ingots & Crates along left wall
    const bench = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.95, 0.88, 2.4), 0.95, 0.88, 2.4, 1.6), interiorTimberMat);
    bench.position.set(-innerW * 0.5 + 0.55, baseY + 0.44, -0.4);
    rawInt.add(bench);
    for (let ii = 0; ii < 3; ii++) {
      const ingot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.10, 0.14), darkSteelMat);
      ingot.position.set(-innerW * 0.5 + 0.55, baseY + 0.93, -0.8 + ii * 0.26);
      rawInt.add(ingot);
    }
    addSteamingDish(rawInt, -innerW * 0.5 + 0.55, baseY + 0.88, 0.42, 1.0, 0.4);
    intCols.push(addBoxCollider([], spec, -innerW * 0.5 + 0.55, -0.4, 0.52, 1.25, sc, { isInterior: true }));

    addBrassLantern(rawInt, 0, baseY + h - 0.55, 0.3, 1.05, true);

    b.interiorLightLocal = new THREE.Vector3(0.9, baseY + 1.65, -0.6);
    b.interiorLightBase = 15.0;
    b.interiorLightColor = 0xff8438;
  }

  function buildStorehouseInterior(b, rawInt, intCols) {
    const { w, h, len, wt, spec, sc } = b;
    const baseY = 0.95;

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: interiorDarkWoodMat,
      upperWallMat: interiorTimberMat,
      gableMat: interiorTimberMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 0.95,
      doorX: 0,
      doorW: 1.25,
      doorH: 1.95,
      windows: []
    });

    // Stacked world-UV-scaled supply crates, iron-hooped barrel & golden hay bales
    for (const [cx, cz, sz] of [[-1.3, -1.1, 0.82], [-1.3, -0.1, 0.72], [1.2, -1.0, 0.88]]) {
      const crate = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(sz, sz, sz), sz, sz, sz, 1.2), interiorTimberMat);
      crate.position.set(cx, baseY + sz * 0.5, cz);
      rawInt.add(crate);
      intCols.push(addBoxCollider([], spec, cx, cz, sz * 0.52, sz * 0.52, sc, { isInterior: true }));
    }

    // Iron-banded storage barrel
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.30, 0.86, 10), interiorDarkWoodMat);
    barrel.position.set(-1.3, baseY + 0.43, 0.85);
    rawInt.add(barrel);
    for (const hy of [0.22, 0.64]) {
      const hoop = new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.05, 10), darkSteelMat);
      hoop.position.set(-1.3, baseY + hy, 0.85);
      rawInt.add(hoop);
    }

    const hay = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.1, 0.8, 1.0), 1.1, 0.8, 1.0, 1.1), hayStrawMat);
    hay.position.set(1.2, baseY + 0.4, 0.2);
    rawInt.add(hay);
    intCols.push(addBoxCollider([], spec, 1.2, 0.2, 0.58, 0.52, sc, { isInterior: true }));

    // Front-right Warehouse Provision Table + 1 Hot Steaming Dish
    const wtX = 1.28;
    const wtZ = 1.18;
    const wTop = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.88, 0.06, 0.72), 0.88, 0.06, 0.72, 1.5), interiorTimberMat);
    wTop.position.set(wtX, baseY + 0.75, wtZ);
    rawInt.add(wTop);
    for (const lx of [-0.36, 0.36]) {
      for (const lz of [-0.28, 0.28]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), interiorDarkWoodMat);
        leg.position.set(wtX + lx, baseY + 0.36, wtZ + lz);
        rawInt.add(leg);
      }
    }
    addSteamingDish(rawInt, wtX, baseY + 0.78, wtZ, 1.0, -0.4);
    intCols.push(addBoxCollider([], spec, wtX, wtZ, 0.48, 0.40, sc, { isInterior: true }));

    addBrassLantern(rawInt, 0, baseY + h - 0.55, 0.2, 1.0, true);

    b.interiorLightLocal = new THREE.Vector3(0, baseY + h - 0.65, 0.2);
    b.interiorLightBase = 11.5;
    b.interiorLightColor = 0xffba64;
  }

  function addBrassChandelier(rawInt, x, y, z, radius = 1.05, dropLen = 1.8, candles = 8) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, dropLen, 6), darkSteelMat);
    chain.position.set(x, y + dropLen * 0.5, z);
    rawInt.add(chain);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.05, 6, 20), brassHardwareMat);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(x, y, z);
    rawInt.add(ring);
    for (let k = 0; k < candles; k++) {
      const ang = (k / candles) * Math.PI * 2;
      const cx = x + Math.cos(ang) * radius;
      const cz = z + Math.sin(ang) * radius;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.035, 0.09, 6), brassHardwareMat);
      cup.position.set(cx, y + 0.05, cz);
      rawInt.add(cup);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 4), candleGlowMat);
      fl.position.set(cx, y + 0.15, cz);
      rawInt.add(fl);
    }
  }

  function addBookcase(rawInt, x, baseY, z, yaw, intCols, spec, sc) {
    const grp = new THREE.Group();
    grp.position.set(x, baseY, z);
    grp.rotation.y = yaw;
    const back = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.75, 2.25, 0.08), 1.75, 2.25, 0.08, 1.6), interiorDarkWoodMat);
    back.position.set(0, 1.125, -0.18);
    grp.add(back);
    for (const sx of [-0.84, 0.84]) {
      const side = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.08, 2.25, 0.42), 0.08, 2.25, 0.42, 1.6), interiorDarkWoodMat);
      side.position.set(sx, 1.125, 0);
      grp.add(side);
    }
    const bookMats = [aisleRunnerMat, nordicBlanketMat, outpostAccentTealMat, brassHardwareMat];
    for (let s = 0; s < 4; s++) {
      const sy = 0.22 + s * 0.55;
      const shelf = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.64, 0.06, 0.40), 1.64, 0.06, 0.40, 1.6), interiorTimberMat);
      shelf.position.set(0, sy, 0);
      grp.add(shelf);
      if (s < 3) {
        for (let bi = 0; bi < 4; bi++) {
          const bk = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28 + (bi % 2) * 0.06, 0.22), bookMats[(s + bi) % bookMats.length]);
          bk.position.set(-0.56 + bi * 0.37, sy + 0.18, -0.02);
          grp.add(bk);
        }
      }
    }
    rawInt.add(grp);
    if (intCols) {
      const c = Math.abs(Math.sin(yaw)) > 0.5 ? [0.28, 0.92] : [0.92, 0.28];
      intCols.push(addBoxCollider([], spec, x, z, c[0], c[1], sc, { isInterior: true }));
    }
  }

  function addInteriorStaircase(rawInt, b, baseY, x0, x1, z0, z1, yTop, stepMat, railMat, steps = 12) {
    const cx = (x0 + x1) * 0.5;
    const width = Math.abs(x1 - x0);
    const len = Math.abs(z1 - z0);
    const stepD = len / steps;
    const stepH = yTop / steps;
    // Stairs climb from z0 (y=0) to z1 (y=yTop)
    const dirSign = z1 < z0 ? -1 : 1;
    for (let i = 0; i < steps; i++) {
      const sy = stepH * (i + 0.5);
      const sz = z0 + dirSign * stepD * (i + 0.5);
      const tread = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(width, stepH + 0.02, stepD + 0.04), width, stepH, stepD, 1.6), stepMat);
      tread.position.set(cx, baseY + sy, sz);
      tread.receiveShadow = true;
      rawInt.add(tread);
    }
    // Sloped handrail on both edges
    const railLen = Math.hypot(len, yTop);
    const railPitch = Math.atan2(yTop, len) * (dirSign < 0 ? 1 : -1);
    for (const rx of [x0 + 0.05, x1 - 0.05]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, railLen), railMat);
      rail.position.set(rx, baseY + yTop * 0.5 + 0.85, (z0 + z1) * 0.5);
      rail.rotation.x = railPitch;
      rawInt.add(rail);
      for (const rz of [z0, (z0 + z1) * 0.5, z1]) {
        const t = (rz - z0) / (z1 - z0);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.88, 0.07), railMat);
        post.position.set(rx, baseY + t * yTop + 0.44, rz);
        rawInt.add(post);
      }
    }
    b.walkableZones.push({
      xMin: Math.min(x0, x1) - 0.15,
      xMax: Math.max(x0, x1) + 0.15,
      zMin: Math.min(z0, z1) - 0.15,
      zMax: Math.max(z0, z1) + 0.15,
      yStart: z1 < z0 ? yTop : 0,
      yEnd: z1 < z0 ? 0 : yTop,
      axis: 'z'
    });
  }

  function buildManorInterior(b, rawInt, intCols) {
    const { w, h, len, roofH, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;
    b.walkableZones = [];

    const winSpecs = [
      { face: 'front', x: -3.4, y: baseY + 1.55, w: 1.05, h: 1.35, panesY: 2 },
      { face: 'front', x: 3.4, y: baseY + 1.55, w: 1.05, h: 1.35, panesY: 2 },
      { face: 'front', x: -3.4, y: baseY + 3.95, w: 0.98, h: 1.15, panesY: 2 },
      { face: 'front', x: 0.0, y: baseY + 4.05, w: 1.05, h: 1.15, panesY: 2 },
      { face: 'front', x: 3.4, y: baseY + 3.95, w: 0.98, h: 1.15, panesY: 2 }
    ];
    for (const wz of [-4.2, -1.4, 1.4, 4.2]) {
      winSpecs.push({ face: 'left', z: wz, y: baseY + 1.55, w: 0.95, h: 1.35, panesY: 2 });
      winSpecs.push({ face: 'left', z: wz, y: baseY + 3.95, w: 0.90, h: 1.15, panesY: 2 });
      winSpecs.push({ face: 'right', z: wz, y: baseY + 3.95, w: 0.90, h: 1.15, panesY: 2 });
    }

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: interiorTimberMat,
      upperWallMat: interiorPlasterMat,
      gableMat: interiorPlasterMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.35,
      doorX: 0,
      doorW: 1.90,
      doorH: 2.60,
      windows: winSpecs
    });

    // Grand woven carpet runner down central hall
    const carpet = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(3.4, 0.025, 8.8), 3.4, 0.025, 8.8, 3.0), aisleRunnerMat);
    carpet.position.set(0.3, baseY + 0.06, 1.2);
    carpet.receiveShadow = true;
    rawInt.add(carpet);

    // Upper Mezzanine Balcony across rear (z = -6.58 .. -3.5) + balustrade + walkable floor zone
    const mezzY = 2.95;
    const mezzLen = 3.15;
    const mezzZ = -innerLen * 0.5 + mezzLen * 0.5;
    const mezz = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.16, mezzLen), innerW, 0.16, mezzLen, 2.2), interiorTimberMat);
    mezz.position.set(0, baseY + mezzY - 0.08, mezzZ);
    mezz.receiveShadow = true;
    rawInt.add(mezz);
    const mezzRail = new THREE.Mesh(new THREE.BoxGeometry(innerW - 1.95, 0.08, 0.08), interiorDarkWoodMat);
    mezzRail.position.set(0.92, baseY + mezzY + 0.92, mezzZ + mezzLen * 0.5 - 0.08);
    rawInt.add(mezzRail);
    for (let bx = -2.2; bx <= innerW * 0.5 - 0.3; bx += 0.55) {
      const bal = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.90, 0.06), interiorTimberMat);
      bal.position.set(bx, baseY + mezzY + 0.45, mezzZ + mezzLen * 0.5 - 0.08);
      rawInt.add(bal);
    }
    b.walkableZones.push({
      xMin: -innerW * 0.5,
      xMax: innerW * 0.5,
      zMin: -innerLen * 0.5,
      zMax: mezzZ + mezzLen * 0.5 + 0.15,
      yStart: mezzY,
      yEnd: mezzY,
      axis: 'z'
    });

    // Grand Carved Oak Staircase on left-rear rising to mezzanine
    addInteriorStaircase(rawInt, b, baseY, -4.85, -3.10, 1.25, mezzZ + mezzLen * 0.5, mezzY, interiorTimberMat, interiorDarkWoodMat, 12);

    // Monumental Ashlar Stone Fireplace on left wall (-innerW * 0.5 + 0.72, -1.0)
    const hX = -innerW * 0.5 + 0.78;
    const hZ = -1.2;
    const fBase = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.55, 1.45, 2.35), 1.55, 1.45, 2.35, 2.0), ashlarStoneMat);
    fBase.position.set(hX, baseY + 0.72, hZ);
    rawInt.add(fBase);
    const fChim = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.25, h - 1.4, 1.75), 1.25, h - 1.4, 1.75, 2.0), ashlarStoneMat);
    fChim.position.set(hX - 0.10, baseY + 1.4 + (h - 1.4) * 0.5, hZ);
    rawInt.add(fChim);
    const fMantle = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.68, 0.12, 2.55), 1.68, 0.12, 2.55, 1.8), interiorDarkWoodMat);
    fMantle.position.set(hX, baseY + 1.48, hZ);
    rawInt.add(fMantle);
    const fEmbers = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 1.15), emberGlowMat);
    fEmbers.position.set(hX + 0.45, baseY + 0.25, hZ);
    rawInt.add(fEmbers);
    intCols.push(addBoxCollider([], spec, hX, hZ, 0.85, 1.22, sc, { isInterior: true }));

    // Long Banquet Table + 6 Chairs + Dual Brass Lanterns
    const tX = 0.65;
    const tZ = 1.2;
    const table = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.55, 0.09, 4.2), 1.55, 0.09, 4.2, 2.0), interiorTimberMat);
    table.position.set(tX, baseY + 0.80, tZ);
    rawInt.add(table);
    for (const lx of [-0.58, 0.58]) {
      for (const lz of [-1.75, 0, 1.75]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.78, 0.09), interiorDarkWoodMat);
        leg.position.set(tX + lx, baseY + 0.39, tZ + lz);
        rawInt.add(leg);
      }
    }
    addBrassLantern(rawInt, tX, baseY + 0.84, tZ - 1.0, 1.05);
    addBrassLantern(rawInt, tX, baseY + 0.84, tZ + 1.0, 1.05);
    addSteamingDish(rawInt, tX - 0.36, baseY + 0.845, tZ - 1.38, 1.05, 0.4);
    addSteamingDish(rawInt, tX + 0.36, baseY + 0.845, tZ - 0.25, 1.05, -0.9);
    addSteamingDish(rawInt, tX - 0.36, baseY + 0.845, tZ + 0.32, 1.05, 1.7);
    addSteamingDish(rawInt, tX + 0.36, baseY + 0.845, tZ + 1.42, 1.05, -2.5);
    for (const cz of [-1.2, 0.0, 1.2]) {
      addWoodenChair(rawInt, tX - 1.05, baseY, tZ + cz, Math.PI * 0.5);
      addWoodenChair(rawInt, tX + 1.05, baseY, tZ + cz, -Math.PI * 0.5);
    }
    intCols.push(addBoxCollider([], spec, tX, tZ, 1.10, 2.25, sc, { isInterior: true }));

    // Bookcases along right wall + Bed on rear mezzanine
    addBookcase(rawInt, innerW * 0.5 - 0.32, baseY, -0.5, -Math.PI * 0.5, intCols, spec, sc);
    addBookcase(rawInt, innerW * 0.5 - 0.32, baseY, 1.5, -Math.PI * 0.5, intCols, spec, sc);
    addBedWithBedding(rawInt, 2.6, baseY + mezzY, mezzZ - 0.1, 1.45, 2.1, nordicBlanketMat);

    // Grand Manor Chandelier
    addBrassChandelier(rawInt, 0.3, baseY + h + roofH * 0.15, 0.8, 1.15, roofH * 0.72, 8);

    b.interiorLightLocal = new THREE.Vector3(0.3, baseY + h - 0.35, 0.8);
    b.interiorLightBase = 19.0;
    b.interiorLightColor = 0xffc074;
  }

  function buildMansionInterior(b, rawInt, intCols) {
    const { w, h, len, roofH, wt, spec, sc } = b;
    const baseY = 0.95;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;
    b.walkableZones = [];

    const winSpecs = [
      { face: 'front', x: 0, y: baseY + 4.55, w: 1.25, h: 1.25, panesY: 2 }
    ];
    for (const wz of [-3.6, 0.0, 3.6]) {
      winSpecs.push({ face: 'left', z: wz, y: baseY + 1.55, w: 1.05, h: 1.38, panesY: 2 });
      winSpecs.push({ face: 'left', z: wz, y: baseY + 4.35, w: 0.98, h: 1.20, panesY: 2 });
      winSpecs.push({ face: 'right', z: wz, y: baseY + 1.55, w: 1.05, h: 1.38, panesY: 2 });
      winSpecs.push({ face: 'right', z: wz, y: baseY + 4.35, w: 0.98, h: 1.20, panesY: 2 });
    }

    addInteriorRoomShell(rawInt, b, {
      floorMat: floorTimberMat,
      lowerWallMat: ashlarStoneMat,
      upperWallMat: interiorPlasterMat,
      gableMat: interiorPlasterMat,
      ceilingMat: interiorTimberMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 1.55,
      doorX: 0,
      doorW: 2.15,
      doorH: 2.75,
      windows: winSpecs
    });

    // Grand Foyer Carpet & U-Shaped Upper Gallery Balcony (y = 3.15m)
    const carpet = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(3.8, 0.025, 6.4), 3.8, 0.025, 6.4, 3.2), aisleRunnerMat);
    carpet.position.set(0, baseY + 0.06, 2.2);
    carpet.receiveShadow = true;
    rawInt.add(carpet);

    const galY = 3.15;
    const backGal = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.16, 2.6), innerW, 0.16, 2.6, 2.2), interiorTimberMat);
    backGal.position.set(0, baseY + galY - 0.08, -innerLen * 0.5 + 1.3);
    backGal.receiveShadow = true;
    rawInt.add(backGal);
    b.walkableZones.push({
      xMin: -innerW * 0.5, xMax: innerW * 0.5,
      zMin: -innerLen * 0.5, zMax: -innerLen * 0.5 + 2.75,
      yStart: galY, yEnd: galY, axis: 'z'
    });

    for (const side of [-1, 1]) {
      const sideGalW = 2.4;
      const sideGalLen = innerLen - 2.6;
      const sideGal = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(sideGalW, 0.16, sideGalLen), sideGalW, 0.16, sideGalLen, 2.2), interiorTimberMat);
      sideGal.position.set(side * (innerW * 0.5 - sideGalW * 0.5), baseY + galY - 0.08, 1.3);
      rawInt.add(sideGal);

      // Gallery support columns & balustrades
      for (const pz of [-2.4, 1.2, 4.4]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, galY, 10), interiorDarkWoodMat);
        col.position.set(side * (innerW * 0.5 - sideGalW + 0.16), baseY + galY * 0.5, pz);
        col.castShadow = true;
        rawInt.add(col);
        intCols.push(addBoxCollider([], spec, side * (innerW * 0.5 - sideGalW + 0.16), pz, 0.22, 0.22, sc, { isInterior: true }));
      }
      const sRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, sideGalLen), interiorDarkWoodMat);
      sRail.position.set(side * (innerW * 0.5 - sideGalW + 0.08), baseY + galY + 0.92, 1.3);
      rawInt.add(sRail);

      b.walkableZones.push({
        xMin: side < 0 ? -innerW * 0.5 : innerW * 0.5 - sideGalW - 0.15,
        xMax: side < 0 ? -innerW * 0.5 + sideGalW + 0.15 : innerW * 0.5,
        zMin: -innerLen * 0.5 + 2.5, zMax: innerLen * 0.5,
        yStart: galY, yEnd: galY, axis: 'z'
      });
    }

    // Grand Central Rear Staircase climbing to upper gallery
    addInteriorStaircase(rawInt, b, baseY, -1.35, 1.35, 0.85, -innerLen * 0.5 + 2.6, galY, interiorTimberMat, interiorDarkWoodMat, 14);

    // Left Wing: Hearth Lounge with Ashlar Fireplace & Lounge Settees
    const lhX = -innerW * 0.5 + 0.90;
    const lhZ = 0.4;
    const hearth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.6, 1.55, 2.5), 1.6, 1.55, 2.5, 2.0), ashlarStoneMat);
    hearth.position.set(lhX, baseY + 0.78, lhZ);
    rawInt.add(hearth);
    const fEmbers = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 1.25), emberGlowMat);
    fEmbers.position.set(lhX + 0.45, baseY + 0.28, lhZ);
    rawInt.add(fEmbers);
    intCols.push(addBoxCollider([], spec, lhX, lhZ, 0.9, 1.3, sc, { isInterior: true }));

    // Right Wing: Library Study with 3 Bookcases + Writing Desk
    for (const bz of [-1.4, 0.6, 2.6]) {
      addBookcase(rawInt, innerW * 0.5 - 0.34, baseY, bz, -Math.PI * 0.5, intCols, spec, sc);
    }
    const desk = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.1, 0.78, 2.0), 1.1, 0.78, 2.0, 1.6), interiorDarkWoodMat);
    desk.position.set(innerW * 0.5 - 2.35, baseY + 0.39, 1.4);
    rawInt.add(desk);
    addBrassLantern(rawInt, innerW * 0.5 - 2.35, baseY + 0.78, 1.4, 0.95);
    addWoodenChair(rawInt, innerW * 0.5 - 3.25, baseY, 1.4, Math.PI * 0.5);
    intCols.push(addBoxCollider([], spec, innerW * 0.5 - 2.35, 1.4, 0.65, 1.1, sc, { isInterior: true }));

    // Left-Center Dining Banquet Hall Table + 4 Chairs + Dual Lanterns + 4 Steaming Dishes
    const mtX = -2.85;
    const mtZ = 1.6;
    const mTable = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.45, 0.08, 3.40), 1.45, 0.08, 3.40, 2.0), interiorTimberMat);
    mTable.position.set(mtX, baseY + 0.80, mtZ);
    rawInt.add(mTable);
    for (const lx of [-0.54, 0.54]) {
      for (const lz of [-1.42, 0, 1.42]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.78, 0.09), interiorDarkWoodMat);
        leg.position.set(mtX + lx, baseY + 0.39, mtZ + lz);
        rawInt.add(leg);
      }
    }
    addBrassLantern(rawInt, mtX, baseY + 0.84, mtZ - 0.85, 1.05);
    addBrassLantern(rawInt, mtX, baseY + 0.84, mtZ + 0.85, 1.05);
    addSteamingDish(rawInt, mtX - 0.34, baseY + 0.84, mtZ - 1.15, 1.05, 0.4);
    addSteamingDish(rawInt, mtX + 0.34, baseY + 0.84, mtZ - 0.32, 1.05, -0.9);
    addSteamingDish(rawInt, mtX - 0.34, baseY + 0.84, mtZ + 0.32, 1.05, 1.7);
    addSteamingDish(rawInt, mtX + 0.34, baseY + 0.84, mtZ + 1.15, 1.05, -2.5);
    for (const cz of [-1.05, 1.05]) {
      addWoodenChair(rawInt, mtX - 0.95, baseY, mtZ + cz, Math.PI * 0.5);
      addWoodenChair(rawInt, mtX + 0.95, baseY, mtZ + cz, -Math.PI * 0.5);
    }
    intCols.push(addBoxCollider([], spec, mtX, mtZ, 1.00, 1.85, sc, { isInterior: true }));

    // Twin Grand Brass Chandeliers
    addBrassChandelier(rawInt, -2.4, baseY + h + 0.35, 1.2, 1.1, roofH * 0.7, 8);
    addBrassChandelier(rawInt, 2.4, baseY + h + 0.35, 1.2, 1.1, roofH * 0.7, 8);

    b.interiorLightLocal = new THREE.Vector3(0, baseY + h - 0.25, 1.0);
    b.interiorLightBase = 22.0;
    b.interiorLightColor = 0xffc478;
  }

  function buildCastleInterior(b, rawInt, intCols) {
    const { w, h, len, wt, spec, sc } = b;
    const baseY = 1.15;
    const innerW = w - wt * 2;
    const innerLen = len - wt * 2;
    b.walkableZones = [];

    const winSpecs = [];
    for (const fx of [-6.8, -3.6, 3.6, 6.8]) {
      winSpecs.push({ face: 'front', x: fx, y: baseY + 7.6, w: 0.88, h: 2.15, panesY: 3 });
    }
    for (const fx of [-6.8, 6.8]) {
      winSpecs.push({ face: 'front', x: fx, y: baseY + 2.8, w: 0.88, h: 2.15, panesY: 3 });
    }
    for (const bx of [-6.8, 0, 6.8]) {
      winSpecs.push({ face: 'back', x: bx, y: baseY + 8.0, w: 0.88, h: 2.15, panesY: 3 });
    }
    for (const wz of [-7.2, -2.4, 2.4, 7.2]) {
      winSpecs.push({ face: 'left', z: wz, y: baseY + 2.8, w: 0.88, h: 2.15, panesY: 3 });
      winSpecs.push({ face: 'left', z: wz, y: baseY + 7.6, w: 0.84, h: 2.10, panesY: 3 });
      winSpecs.push({ face: 'right', z: wz, y: baseY + 2.8, w: 0.88, h: 2.15, panesY: 3 });
      winSpecs.push({ face: 'right', z: wz, y: baseY + 7.6, w: 0.84, h: 2.10, panesY: 3 });
    }

    addInteriorRoomShell(rawInt, b, {
      floorMat: ashlarStoneMat,
      lowerWallMat: ashlarStoneMat,
      upperWallMat: ashlarStoneMat,
      gableMat: ashlarStoneMat,
      ceilingMat: interiorDarkWoodMat,
      beamMat: interiorDarkWoodMat,
      wainscotH: 5.0,
      doorX: 0,
      doorW: 3.40,
      doorH: 4.40,
      windows: winSpecs
    });

    // Heavy Overhead Oak Hammerbeam Roof Trusses across the 22.4m span
    for (let z = -8.4; z <= 8.41; z += 4.2) {
      const tie = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.36, 0.36), innerW, 0.36, 0.36, 2.4), interiorDarkWoodMat);
      tie.position.set(0, baseY + h - 0.45, z);
      rawInt.add(tie);
    }

    // Royal Crimson Carpet Runner down the Great Hall
    const royalCarpet = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(3.6, 0.03, 17.5), 3.6, 0.03, 17.5, 3.0), aisleRunnerMat);
    royalCarpet.position.set(0, baseY + 0.06, 0.8);
    royalCarpet.receiveShadow = true;
    rawInt.add(royalCarpet);

    // Grand Heraldic Tapestries flanking the upper lancet windows
    for (const tz of [-4.8, 4.8]) {
      for (const side of [-1, 1]) {
        const tapMat = tz < 0 ? aisleRunnerMat : nordicBlanketMat;
        const tap = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.05, 3.6, 2.1), 0.05, 3.6, 2.1, 1.5), tapMat);
        tap.position.set(side * (innerW * 0.5 - 0.09), baseY + 7.6, tz);
        rawInt.add(tap);
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.35, 6), brassHardwareMat);
        rod.rotation.x = Math.PI * 0.5;
        rod.position.set(side * (innerW * 0.5 - 0.09), baseY + 9.45, tz);
        rawInt.add(rod);
      }
    }

    // Upper U-Shaped Wall-Walk Gallery (galY = 5.0m) along Rear & Both Flanks
    const galY = 5.0;
    const rearDepth = 3.8;
    const sideWidth = 3.4;
    const backGal = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(innerW, 0.28, rearDepth), innerW, 0.28, rearDepth, 2.6), interiorDarkWoodMat);
    backGal.position.set(0, baseY + galY - 0.14, -innerLen * 0.5 + rearDepth * 0.5);
    rawInt.add(backGal);
    const backRail = new THREE.Mesh(new THREE.BoxGeometry(innerW - sideWidth * 2, 0.12, 0.12), interiorDarkWoodMat);
    backRail.position.set(0, baseY + galY + 1.0, -innerLen * 0.5 + rearDepth - 0.10);
    rawInt.add(backRail);
    b.walkableZones.push({
      xMin: -innerW * 0.5, xMax: innerW * 0.5,
      zMin: -innerLen * 0.5, zMax: -innerLen * 0.5 + rearDepth,
      yStart: galY, yEnd: galY, axis: 'z'
    });

    const wingLen = 8.0; // z = -7.6 .. 0.4
    const wingCtrZ = -3.6;
    for (const side of [-1, 1]) {
      const sideGal = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(sideWidth, 0.28, wingLen), sideWidth, 0.28, wingLen, 2.6), interiorDarkWoodMat);
      sideGal.position.set(side * (innerW * 0.5 - sideWidth * 0.5), baseY + galY - 0.14, wingCtrZ);
      rawInt.add(sideGal);
      const wingRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, wingLen), interiorDarkWoodMat);
      wingRail.position.set(side * (innerW * 0.5 - sideWidth + 0.10), baseY + galY + 1.0, wingCtrZ);
      rawInt.add(wingRail);
      b.walkableZones.push({
        xMin: side < 0 ? -innerW * 0.5 : innerW * 0.5 - sideWidth,
        xMax: side < 0 ? -innerW * 0.5 + sideWidth : innerW * 0.5,
        zMin: -7.6, zMax: 0.4,
        yStart: galY, yEnd: galY, axis: 'z'
      });
    }

    // 6 Massive Dressed Ashlar Supporting Pillars
    for (const px of [-5.4, 5.4]) {
      for (const pz of [-5.8, 0.4, 6.6]) {
        const pil = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.10, h - 0.4, 1.10), 1.10, h - 0.4, 1.10, 2.6), ashlarStoneMat);
        pil.position.set(px, baseY + (h - 0.4) * 0.5, pz);
        pil.castShadow = true;
        rawInt.add(pil);
        intCols.push(addBoxCollider([], spec, px, pz, 0.62, 0.62, sc, { isInterior: true }));
      }
    }

    // Dual Symmetric Grand Stone Staircases (left & right flanks climbing z = 7.8 -> 0.4 up to galY = 5.0m)
    addInteriorStaircase(rawInt, b, baseY, -innerW * 0.5 + 0.2, -innerW * 0.5 + 2.6, 7.8, 0.4, galY, ashlarStoneMat, darkSteelMat, 18);
    addInteriorStaircase(rawInt, b, baseY, innerW * 0.5 - 2.6, innerW * 0.5 - 0.2, 7.8, 0.4, galY, ashlarStoneMat, darkSteelMat, 18);

    // Grand Triple-Stepped Royal Throne Dais & High-Backed Carved Throne
    const daisZ = -8.4;
    const dais1 = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(6.8, 0.24, 3.8), 6.8, 0.24, 3.8, 2.4), ashlarStoneMat);
    dais1.position.set(0, baseY + 0.12, daisZ);
    rawInt.add(dais1);
    const dais2 = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(5.2, 0.24, 2.8), 5.2, 0.24, 2.8, 2.2), ashlarStoneMat);
    dais2.position.set(0, baseY + 0.36, daisZ - 0.35);
    rawInt.add(dais2);
    const dais3 = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(3.6, 0.24, 1.8), 3.6, 0.24, 1.8, 2.0), ashlarStoneMat);
    dais3.position.set(0, baseY + 0.60, daisZ - 0.70);
    rawInt.add(dais3);

    const throneSeat = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.65, 1.05), interiorDarkWoodMat);
    throneSeat.position.set(0, baseY + 1.05, daisZ - 0.82);
    rawInt.add(throneSeat);
    const throneBack = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.55, 0.18), interiorDarkWoodMat);
    throneBack.position.set(0, baseY + 2.30, daisZ - 1.28);
    rawInt.add(throneBack);
    const throneCush = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.86), aisleRunnerMat);
    throneCush.position.set(0, baseY + 1.44, daisZ - 0.80);
    rawInt.add(throneCush);
    intCols.push(addBoxCollider([], spec, 0, daisZ - 0.5, 2.2, 1.35, sc, { isInterior: true }));

    // Colossal Blazing Great Stone Hearth on left ground wall under the gallery (-innerW * 0.5 + 1.1, -3.6)
    const chX = -innerW * 0.5 + 1.1;
    const chZ = -3.6;
    const cHearth = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.1, 2.1, 3.8), 2.1, 2.1, 3.8, 2.4), ashlarStoneMat);
    cHearth.position.set(chX, baseY + 1.05, chZ);
    rawInt.add(cHearth);
    const cHood = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.75, 2.7, 3.0), 1.75, 2.7, 3.0, 2.4), ashlarStoneMat);
    cHood.position.set(chX - 0.12, baseY + 3.45, chZ);
    rawInt.add(cHood);
    const cEmbers = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.28, 2.1), emberGlowMat);
    cEmbers.position.set(chX + 0.58, baseY + 0.34, chZ);
    rawInt.add(cEmbers);
    intCols.push(addBoxCollider([], spec, chX, chZ, 1.15, 2.0, sc, { isInterior: true }));

    // Right Ground Wing Royal Library: 3 Bookcases + Scholar Desk & Chair
    for (const bz of [-5.4, -3.2, -1.0]) {
      addBookcase(rawInt, innerW * 0.5 - 0.36, baseY, bz, -Math.PI * 0.5, intCols, spec, sc);
    }
    const libDesk = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.2, 0.80, 2.4), 1.2, 0.80, 2.4, 1.8), interiorDarkWoodMat);
    libDesk.position.set(innerW * 0.5 - 2.35, baseY + 0.40, -3.2);
    rawInt.add(libDesk);
    addBrassLantern(rawInt, innerW * 0.5 - 2.35, baseY + 0.80, -3.2, 1.0);
    addWoodenChair(rawInt, innerW * 0.5 - 3.35, baseY, -3.2, Math.PI * 0.5);
    intCols.push(addBoxCollider([], spec, innerW * 0.5 - 2.35, -3.2, 0.72, 1.28, sc, { isInterior: true }));

    // Long Banquet / War Council Table + Benches + Brass Lanterns in right-center hall
    const ftX = 2.4;
    const ftZ = 1.4;
    const fTable = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.05, 0.12, 7.8), 2.05, 0.12, 7.8, 2.4), interiorDarkWoodMat);
    fTable.position.set(ftX, baseY + 0.84, ftZ);
    rawInt.add(fTable);
    for (const bx of [-1.25, 1.25]) {
      const bench = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.46, 0.46, 7.4), 0.46, 0.46, 7.4, 2.0), interiorTimberMat);
      bench.position.set(ftX + bx, baseY + 0.23, ftZ);
      rawInt.add(bench);
    }
    for (const lz of [-2.4, 0.0, 2.4]) {
      addBrassLantern(rawInt, ftX, baseY + 0.90, ftZ + lz, 1.15);
    }
    const castleDishes = [
      [-0.48, -3.10, 0.3],
      [0.48, -1.35, -1.1],
      [-0.48, -0.55, 2.1],
      [0.48, 0.85, -0.4],
      [-0.48, 1.55, 1.2],
      [0.48, 3.15, -2.6]
    ];
    for (const [dx, dz, dyaw] of castleDishes) {
      addSteamingDish(rawInt, ftX + dx, baseY + 0.90, ftZ + dz, 1.15, dyaw);
    }
    intCols.push(addBoxCollider([], spec, ftX, ftZ, 1.55, 4.05, sc, { isInterior: true }));

    // Twin Giant Iron & Brass Chandeliers suspended along Great Hall vault
    addBrassChandelier(rawInt, 0, baseY + 8.6, -2.6, 2.35, 3.4, 12);
    addBrassChandelier(rawInt, 0, baseY + 8.6, 4.4, 2.35, 3.4, 12);

    b.interiorLightLocal = new THREE.Vector3(0, baseY + 7.2, 0.6);
    b.interiorLightBase = 34.0;
    b.interiorLightColor = 0xffa852;
  }

  function buildOutpostInterior(b, rawInt, intCols) {
    const baseY = 0.90;

    // 1. Textured anti-slip diamond-tread steel walkway deck + perimeter curb + airlock guide strips
    const deckGeo = scaleGeoUVs(new THREE.CircleGeometry(13.3, 32), 5.4, 4.0);
    const deck = new THREE.Mesh(deckGeo, outpostFloorMat);
    deck.rotation.x = -Math.PI * 0.5;
    deck.scale.set(1.23, 0.87, 1.0);
    deck.position.set(0, baseY + 0.04, 0);
    deck.receiveShadow = true;
    rawInt.add(deck);

    for (const sx of [-1.45, 1.45]) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 7.6), cyanSoftMat);
      strip.position.set(sx, baseY + 0.06, 7.2);
      rawInt.add(strip);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 7.6), outpostTrimMat);
      rail.position.set(sx + (sx < 0 ? -0.07 : 0.07), baseY + 0.06, 7.2);
      rawInt.add(rail);
    }

    // 2. Central Bridges Chiral Holo-Map Table (multi-tier steel pedestal + glowing sector map + holo rings)
    const holoBase = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.98, 0.88, 12), outpostTrimMat);
    holoBase.position.set(0, baseY + 0.44, 0.2);
    holoBase.castShadow = true;
    holoBase.receiveShadow = true;
    rawInt.add(holoBase);

    const holoCollar = new THREE.Mesh(scaleGeoUVs(new THREE.CylinderGeometry(1.74, 1.78, 0.18, 16), 4, 1), outpostMat);
    holoCollar.position.set(0, baseY + 0.78, 0.2);
    rawInt.add(holoCollar);

    const holoTop = new THREE.Mesh(new THREE.CylinderGeometry(1.80, 1.80, 0.08, 16), outpostTrimMat);
    holoTop.position.set(0, baseY + 0.94, 0.2);
    rawInt.add(holoTop);

    const holoMapDisc = new THREE.Mesh(new THREE.CircleGeometry(1.52, 24), outpostScreenMat);
    holoMapDisc.rotation.x = -Math.PI * 0.5;
    holoMapDisc.position.set(0, baseY + 0.99, 0.2);
    rawInt.add(holoMapDisc);

    if (b.consoleHoloCast === undefined) b.consoleHoloCast = true;

    // 2b. Live Dynamic Hologram Rig (keepDynamic = true so batchStaticCellGroup preserves individual spinning/floating units!)
    const holoDynRoot = new THREE.Group();
    holoDynRoot.position.set(0, baseY + 1.02, 0.2);
    holoDynRoot.userData.keepDynamic = true;
    rawInt.add(holoDynRoot);

    const regHoloGeo = (g) => {
      if (b.interiorDisposables) b.interiorDisposables.push(g);
      return g;
    };

    const holoRing = new THREE.Mesh(regHoloGeo(new THREE.TorusGeometry(1.32, 0.04, 6, 28)), cyanSoftMat);
    holoRing.rotation.x = Math.PI * 0.5;
    holoRing.position.set(0, 0.18, 0);
    holoDynRoot.add(holoRing);

    const holoRingInner = new THREE.Mesh(regHoloGeo(new THREE.TorusGeometry(0.84, 0.025, 6, 24)), amberGlowMat);
    holoRingInner.rotation.x = Math.PI * 0.5;
    holoRingInner.position.set(0, 0.36, 0);
    holoDynRoot.add(holoRingInner);

    const holoPeak = new THREE.Mesh(regHoloGeo(new THREE.ConeGeometry(0.54, 0.52, 6)), cyanSoftMat);
    holoPeak.position.set(0, 0.34, 0);
    holoPeak.visible = !b.consoleHoloCast;
    holoDynRoot.add(holoPeak);

    const holoCastGroup = new THREE.Group();
    holoCastGroup.visible = !!b.consoleHoloCast;
    holoDynRoot.add(holoCastGroup);

    const holoCone = new THREE.Mesh(regHoloGeo(new THREE.CylinderGeometry(1.56, 0.94, 1.08, 24, 1, true)), holoConeMat);
    holoCone.position.set(0, 0.54, 0);
    holoCastGroup.add(holoCone);

    // Left Hologram Pod: Tent (5 Chiral Essence)
    const tentHoloPod = new THREE.Group();
    tentHoloPod.position.set(-0.72, 0.42, 0.0);
    holoCastGroup.add(tentHoloPod);

    const tentHoloRing = new THREE.Mesh(regHoloGeo(new THREE.TorusGeometry(0.42, 0.022, 6, 24)), holoSolidMat);
    tentHoloRing.rotation.x = Math.PI * 0.5;
    tentHoloPod.add(tentHoloRing);

    const tentScanRing = new THREE.Mesh(regHoloGeo(new THREE.TorusGeometry(0.34, 0.014, 6, 20)), holoAmberMat);
    tentScanRing.rotation.x = Math.PI * 0.5;
    tentHoloPod.add(tentScanRing);

    const tentHoloModel = new THREE.Group();
    const tentPrismGeo = regHoloGeo(new THREE.CylinderGeometry(0.32, 0.38, 0.52, 3, 1));
    tentPrismGeo.rotateZ(Math.PI * 0.5);
    tentPrismGeo.rotateY(Math.PI * 0.5);
    const tentHoloBody = new THREE.Mesh(tentPrismGeo, holoSolidMat);
    tentHoloBody.scale.set(1.05, 0.88, 1.0);
    tentHoloBody.position.y = 0.22;
    tentHoloModel.add(tentHoloBody);
    const tentHoloWire = new THREE.Mesh(tentPrismGeo, holoWireMat);
    tentHoloWire.scale.set(1.06, 0.89, 1.01);
    tentHoloWire.position.y = 0.22;
    tentHoloModel.add(tentHoloWire);
    tentHoloPod.add(tentHoloModel);

    const tentPlacard = new THREE.Sprite(tentHoloPlacardMat);
    tentPlacard.position.set(0, 0.86, 0);
    tentPlacard.scale.set(0.92, 0.42, 1);
    tentHoloPod.add(tentPlacard);

    // Right Hologram Pod: Reverse-Trike Bike (10 Chiral Essence)
    const bikeHoloPod = new THREE.Group();
    bikeHoloPod.position.set(0.72, 0.42, 0.0);
    holoCastGroup.add(bikeHoloPod);

    const bikeHoloRing = new THREE.Mesh(regHoloGeo(new THREE.TorusGeometry(0.46, 0.022, 6, 24)), holoAmberMat);
    bikeHoloRing.rotation.x = Math.PI * 0.5;
    bikeHoloPod.add(bikeHoloRing);

    const bikeScanRing = new THREE.Mesh(regHoloGeo(new THREE.TorusGeometry(0.36, 0.014, 6, 20)), holoSolidMat);
    bikeScanRing.rotation.x = Math.PI * 0.5;
    bikeHoloPod.add(bikeScanRing);

    const bikeHoloModel = new THREE.Group();
    const wheelGeo = regHoloGeo(new THREE.TorusGeometry(0.11, 0.032, 6, 16));
    for (const wz of [-0.26, 0.26]) {
      const wMesh = new THREE.Mesh(wheelGeo, holoWireMat);
      wMesh.rotation.y = Math.PI * 0.5;
      wMesh.position.set(0, 0.14, wz);
      bikeHoloModel.add(wMesh);
    }
    const chassisMesh = new THREE.Mesh(regHoloGeo(new THREE.BoxGeometry(0.14, 0.13, 0.52)), holoSolidMat);
    chassisMesh.position.set(0, 0.22, 0);
    bikeHoloModel.add(chassisMesh);
    const cowlMesh = new THREE.Mesh(regHoloGeo(new THREE.BoxGeometry(0.18, 0.14, 0.22)), holoWireMat);
    cowlMesh.position.set(0, 0.32, 0.10);
    cowlMesh.rotation.x = -0.35;
    bikeHoloModel.add(cowlMesh);
    const barMesh = new THREE.Mesh(regHoloGeo(new THREE.BoxGeometry(0.32, 0.03, 0.04)), holoAmberMat);
    barMesh.position.set(0, 0.40, 0.18);
    bikeHoloModel.add(barMesh);
    bikeHoloPod.add(bikeHoloModel);

    const bikePlacard = new THREE.Sprite(bikeHoloPlacardMat);
    bikePlacard.position.set(0, 0.86, 0);
    bikePlacard.scale.set(0.92, 0.42, 1);
    bikeHoloPod.add(bikePlacard);

    b.consoleHolo = {
      dynRoot: holoDynRoot,
      castGroup: holoCastGroup,
      peak: holoPeak,
      ringOuter: holoRing,
      ringInner: holoRingInner,
      tentPod: tentHoloPod,
      tentModel: tentHoloModel,
      tentRing: tentHoloRing,
      tentScanRing,
      tentPlacard,
      bikePod: bikeHoloPod,
      bikeModel: bikeHoloModel,
      bikeRing: bikeHoloRing,
      bikeScanRing,
      bikePlacard,
      tentSel: 0.0,
      bikeSel: 0.0,
      tentSpinAngle: 0.0,
      bikeSpinAngle: 0.4,
      castProg: b.consoleHoloCast ? 1.0 : 0.0
    };

    // Central overhead ceiling LED light hub & cupola collar
    const hubRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.09, 6, 28), cyanSoftMat);
    hubRing.rotation.x = Math.PI * 0.5;
    hubRing.position.set(0, baseY + 5.5, 0.2);
    rawInt.add(hubRing);

    // 4 perimeter wall light sconces mounted flush against solid dome panels between viewports
    for (const [lx, lz, lyaw] of [[-13.49, 5.57, 1.05], [13.49, 5.57, -1.05], [-9.05, -9.11, 2.52], [9.05, -9.11, -2.52]]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.18), outpostTrimMat);
      bracket.position.set(lx, baseY + 2.45, lz);
      bracket.rotation.y = lyaw;
      rawInt.add(bracket);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.07, 0.08), cyanSoftMat);
      bar.position.set(lx, baseY + 2.45, lz);
      bar.rotation.y = lyaw;
      rawInt.add(bar);
    }

    intCols.push(addBoxCollider([], b.spec, 0, 0.2, 1.9, 1.9, 1.0, { isInterior: true }));

    // 3. Back-wall Geothermal Telemetry Console Bank (3 angled stations with textured displays & stools)
    for (let i = -1; i <= 1; i++) {
      const cx = i * 3.6;
      const cz = -6.8 + Math.abs(i) * 0.65;
      const cyaw = i * -0.22;
      const station = new THREE.Group();
      station.position.set(cx, baseY, cz);
      station.rotation.y = cyaw;

      const deskBase = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.75, 0.86, 1.02), 2.75, 0.86, 1.02, 2.0), outpostTrimMat);
      deskBase.position.set(0, 0.43, 0);
      deskBase.castShadow = true;
      station.add(deskBase);

      const deskTop = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(2.85, 0.08, 1.12), 2.85, 0.08, 1.12, 2.0), outpostMat);
      deskTop.position.set(0, 0.90, 0.02);
      station.add(deskTop);

      const kbDeck = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 0.38), outpostAccentTealMat);
      kbDeck.position.set(0, 0.96, 0.26);
      kbDeck.rotation.x = 0.12;
      station.add(kbDeck);

      const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.94, 0.14), outpostTrimMat);
      bezel.position.set(0, 1.48, -0.34);
      bezel.castShadow = true;
      station.add(bezel);

      const scrPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 0.80), outpostScreenMat);
      scrPlane.position.set(0, 1.48, -0.26);
      station.add(scrPlane);

      // Operator stool in front of desk
      const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.24, 0.54, 8), outpostTrimMat);
      stoolLeg.position.set(0, 0.27, 0.95);
      station.add(stoolLeg);
      const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.08, 10), outpostAccentTealMat);
      stoolSeat.position.set(0, 0.56, 0.95);
      station.add(stoolSeat);

      rawInt.add(station);
      intCols.push(addBoxCollider([], b.spec, cx, cz, 1.5, 0.85, 1.0, { isInterior: true }));
    }

    // 4. Left Wing: Open Steel Bridges Expedition Supply & Cargo Shelving Rack
    const rackX = -9.6;
    const rackZ = -1.2;
    for (const px of [-0.72, 0.72]) {
      for (const pz of [-2.25, 2.25]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.35, 0.12), outpostTrimMat);
        post.position.set(rackX + px, baseY + 1.18, rackZ + pz);
        post.castShadow = true;
        rawInt.add(post);
      }
    }
    for (const sy of [0.18, 1.10, 2.02]) {
      const shelf = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.56, 0.08, 4.65), 1.56, 0.08, 4.65, 2.0), outpostMat);
      shelf.position.set(rackX, baseY + sy, rackZ);
      shelf.castShadow = true;
      rawInt.add(shelf);
    }
    for (let c = 0; c < 5; c++) {
      const shelfRow = c < 3 ? 0 : 1;
      const cz = rackZ - 1.5 + (c % 3) * 1.48;
      const cy = baseY + (shelfRow === 0 ? 0.54 : 1.46);
      const crateGeo = scaleBoxUVsWorld(new THREE.BoxGeometry(1.12, 0.64, 1.22), 1.12, 0.64, 1.22, 1.6);
      const crate = new THREE.Mesh(crateGeo, c % 2 === 0 ? outpostAccentTealMat : outpostMat);
      crate.position.set(rackX, cy, cz);
      crate.castShadow = true;
      rawInt.add(crate);

      const band = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.10, 1.26), outpostAccentAmberMat);
      band.position.set(rackX, cy + 0.18, cz);
      rawInt.add(band);
    }
    intCols.push(addBoxCollider([], b.spec, rackX, rackZ, 0.95, 2.5, 1.0, { isInterior: true }));

    // 5. Right Wing: Crew Recovery Bunk & Segmented Gear Lockers
    const bunkFrame = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.52, 3.55), outpostTrimMat);
    bunkFrame.position.set(9.5, baseY + 0.26, -1.2);
    bunkFrame.castShadow = true;
    rawInt.add(bunkFrame);
    const bunkMattress = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.20, 3.25), woolBlanketMat);
    bunkMattress.position.set(9.5, baseY + 0.62, -1.2);
    rawInt.add(bunkMattress);
    const bunkBlanket = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.10, 2.15), outpostAccentTealMat);
    bunkBlanket.position.set(9.5, baseY + 0.72, -1.72);
    rawInt.add(bunkBlanket);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.14, 0.55), outpostMat);
    pillow.position.set(9.5, baseY + 0.76, -0.05);
    rawInt.add(pillow);

    // Segmented Crew Gear Lockers
    const lockerBody = new THREE.Mesh(new THREE.BoxGeometry(1.25, 2.25, 2.1), outpostTrimMat);
    lockerBody.position.set(9.8, baseY + 1.12, 2.1);
    lockerBody.castShadow = true;
    rawInt.add(lockerBody);
    for (let li = -1; li <= 1; li++) {
      const lDoor = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(0.08, 1.98, 0.62), 0.08, 1.98, 0.62, 1.6), outpostMat);
      lDoor.position.set(9.15, baseY + 1.14, 2.1 + li * 0.66);
      rawInt.add(lDoor);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.05), outpostAccentAmberMat);
      handle.position.set(9.10, baseY + 1.16, 2.1 + li * 0.66 - 0.18);
      rawInt.add(handle);
    }
    intCols.push(addBoxCollider([], b.spec, 9.6, -0.4, 1.2, 3.2, 1.0, { isInterior: true }));

    // 6. Front-Left Crew Ration Dining Table & Stools (eat meal here to regain stamina)
    const rtX = -5.2;
    const rtZ = 2.6;
    const rtTop = new THREE.Mesh(scaleBoxUVsWorld(new THREE.BoxGeometry(1.28, 0.08, 1.95), 1.28, 0.08, 1.95, 1.8), outpostMat);
    rtTop.position.set(rtX, baseY + 0.80, rtZ);
    rtTop.castShadow = true;
    rawInt.add(rtTop);
    for (const lx of [-0.50, 0.50]) {
      for (const lz of [-0.78, 0.78]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.08), outpostTrimMat);
        leg.position.set(rtX + lx, baseY + 0.39, rtZ + lz);
        rawInt.add(leg);
      }
    }
    for (const sz of [-0.45, 0.45]) {
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.30), outpostAccentTealMat);
      tray.position.set(rtX + 0.22, baseY + 0.86, rtZ + sz);
      rawInt.add(tray);
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.14), outpostAccentAmberMat);
      pack.position.set(rtX + 0.20, baseY + 0.90, rtZ + sz);
      rawInt.add(pack);
      addSteamingDish(rawInt, rtX - 0.24, baseY + 0.84, rtZ + sz, 0.95, sz > 0 ? 0.8 : -0.6);
      const stoolStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.20, 0.48, 8), outpostTrimMat);
      stoolStem.position.set(rtX + 0.88, baseY + 0.24, rtZ + sz);
      rawInt.add(stoolStem);
      const stoolTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.06, 10), outpostAccentTealMat);
      stoolTop.position.set(rtX + 0.88, baseY + 0.50, rtZ + sz);
      rawInt.add(stoolTop);
    }
    intCols.push(addBoxCollider([], b.spec, rtX, rtZ, 0.78, 1.08, 1.0, { isInterior: true }));
  }

  function ensureBuildingInterior(b, cell) {
    if (b.interiorBuilt) return;
    b.interiorBuilt = true;
    if (!b.id) {
      b.id = (b.door && b.door.id) || `${b.kind}_${Math.round(b.spec.x)}_${Math.round(b.spec.z)}`;
    }
    const rawInt = new THREE.Group();
    const baseY = b.baseWorldY !== undefined ? b.baseWorldY : (b.gy - 0.35);
    rawInt.position.set(b.spec.x, baseY, b.spec.z);
    rawInt.rotation.y = b.spec.yaw;
    rawInt.scale.setScalar(b.sc);

    const intCols = [];
    b.interiorDishes = [];
    _curBuildBuilding = b;
    if (b.kind === 'church') buildChurchInterior(b, rawInt, intCols);
    else if (b.kind === 'manor') buildManorInterior(b, rawInt, intCols);
    else if (b.kind === 'mansion') buildMansionInterior(b, rawInt, intCols);
    else if (b.kind === 'castle') buildCastleInterior(b, rawInt, intCols);
    else if (b.kind === 'turf_cottage') buildTurfCottageInterior(b, rawInt, intCols);
    else if (b.kind === 'nordic_house') buildNordicHouseInterior(b, rawInt, intCols);
    else if (b.kind === 'smithy') buildSmithyInterior(b, rawInt, intCols);
    else if (b.kind === 'storehouse') buildStorehouseInterior(b, rawInt, intCols);
    else if (b.kind === 'outpost') buildOutpostInterior(b, rawInt, intCols);
    else buildBarnInterior(b, rawInt, intCols);
    _curBuildBuilding = null;

    const batched = batchStaticCellGroup(rawInt, b.interiorDisposables);
    b.interiorGroup = batched;
    b.interiorColliders = intCols;
    for (const c of intCols) cell.colliders.push(c);
    cell.group.add(batched);
  }

  function disposeBuildingInterior(b, cell) {
    if (!b.interiorBuilt) return;
    b.interiorBuilt = false;
    if (b.interiorGroup) {
      cell.group.remove(b.interiorGroup);
      b.interiorGroup = null;
    }
    for (const d of b.interiorDisposables) {
      if (d && d.dispose) d.dispose();
    }
    b.interiorDisposables = [];
    b.interiorLights = [];
    b.interiorDishes = [];
    if (b.interiorColliders.length > 0) {
      const colSet = new Set(b.interiorColliders);
      cell.colliders = cell.colliders.filter((c) => !colSet.has(c));
      b.interiorColliders = [];
    }
  }

  function isPlayerInsideBuilding(b, x, z, y) {
    const dx = x - b.spec.x;
    const dz = z - b.spec.z;
    const localX = (dx * b.cosY - dz * b.sinY) / b.sc;
    const localZ = (dx * b.sinY + dz * b.cosY) / b.sc;
    const floorY = b.floorWorldY - 0.5;
    const ceilingY = b.floorWorldY + (b.h - 0.35) * b.sc;
    if (Number.isFinite(y) && (y < floorY || y > ceilingY)) return false;

    if (b.kind === 'outpost') {
      return (localX * localX) / (15.4 * 15.4) + (localZ * localZ) / (11.0 * 11.0) <= 1.0
        || (Math.abs(localX) < 2.0 && localZ >= 8.5 && localZ <= 17.0);
    }

    return Math.abs(localX) < b.w * 0.5 - b.wt * 0.5
      && Math.abs(localZ) < b.len * 0.5 - b.wt * 0.5;
  }

  function buildCellLandmarks(cx, cz) {
    const f = getCellFeatures(cx, cz);
    const rawGroup = new THREE.Group();
    const colliders = [];
    const disposables = [];
    const buildingsList = [];
    const doorsList = [];

    if (f.village) rawGroup.add(buildIcelandicVillage(f.village, colliders, disposables, buildingsList, doorsList));
    for (const o of f.outposts) rawGroup.add(buildOutpostDome(o, colliders, buildingsList, doorsList));
    if (f.castles) for (const cs of f.castles) rawGroup.add(buildNordicCastle(cs, colliders, buildingsList, doorsList));
    for (const r of f.relays) rawGroup.add(buildRustedRelayTower(r, colliders));
    for (const b of f.beacons) rawGroup.add(buildBeaconPost(b));
    for (const bc of f.basaltColumns) rawGroup.add(buildBasaltColumnCluster(bc, colliders));
    for (const br of f.bridges) rawGroup.add(buildTimberFootbridge(br));
    for (const ca of f.cairns) rawGroup.add(buildStoneCairn(ca));

    const group = batchStaticCellGroup(rawGroup, disposables);
    root.add(group);
    return { key: `${cx},${cz}`, group, colliders, disposables, buildings: buildingsList, doors: doorsList };
  }

  let lastLmPcx = 1e9;
  let lastLmPcz = 1e9;
  let hasPendingLm = true;

  function rebuildAll(centerX, centerZ) {
    for (const c of activeCells.values()) {
      for (const b of c.buildings) disposeBuildingInterior(b, c);
      root.remove(c.group);
      if (c.disposables) c.disposables.forEach((d) => d.dispose && d.dispose());
    }
    activeCells.clear();
    syncVolcanoLandmark();
    lastLmPcx = 1e9;
    lastLmPcz = 1e9;
    hasPendingLm = true;
    update(centerX, centerZ, 0.016);
  }

  function update(centerX, centerZ, dt = 0.016, centerY = null, gameHours = null, allowBuild = true) {
    if (typeof gameHours === 'number' && Number.isFinite(gameHours)) {
      latestGameHours = gameHours;
    }
    const pcx = Math.round(centerX / CELL_SIZE);
    const pcz = Math.round(centerZ / CELL_SIZE);
    if (pcx !== lastLmPcx || pcz !== lastLmPcz || hasPendingLm) {
      const isSync = lastLmPcx > 1e8 || Math.abs(pcx - lastLmPcx) > 1 || Math.abs(pcz - lastLmPcz) > 1;
      if (!isSync && !allowBuild) {
        hasPendingLm = true;
      } else {
        lastLmPcx = pcx;
        lastLmPcz = pcz;
        const needed = new Set();
        const missing = [];

        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            const cx = pcx + dx;
            const cz = pcz + dz;
            const key = `${cx},${cz}`;
            needed.add(key);
            if (!activeCells.has(key)) {
              missing.push({ cx, cz, key, d2: dx * dx + dz * dz });
            }
          }
        }

        for (const [key, cell] of activeCells.entries()) {
          if (!needed.has(key)) {
            for (const b of cell.buildings) disposeBuildingInterior(b, cell);
            root.remove(cell.group);
            if (cell.disposables) cell.disposables.forEach((d) => d.dispose && d.dispose());
            activeCells.delete(key);
          }
        }

        missing.sort((a, b) => a.d2 - b.d2);
        const tStart = isSync ? 0 : performance.now();
        let built = 0;
        let deferred = false;
        for (let i = 0; i < missing.length; i++) {
          if (!isSync && built > 0 && (performance.now() - tStart) >= 2.8) {
            deferred = true;
            break;
          }
          const m = missing[i];
          activeCells.set(m.key, buildCellLandmarks(m.cx, m.cz));
          built++;
        }
        hasPendingLm = deferred;
      }
    }

    // Keep interiors for open doors or an occupant; reuse one light for the nearest eligible building.
    const safeDt = Math.min(dt || 0.016, 0.1);
    const nowT = ATMO_UNIFORMS.uTime.value;
    let activeB = null;
    let activeDist = Infinity;

    for (const cell of activeCells.values()) {
      for (const d of cell.doors) {
        const target = d.isOpen ? 1.0 : 0.0;
        if (Math.abs(d.openProgress - target) > 0.001) {
          const step = Math.min(1.0, safeDt * 4.5);
          d.openProgress += (target - d.openProgress) * step;
          if (Math.abs(d.openProgress - target) < 0.005) d.openProgress = target;
          const ease = d.openProgress * d.openProgress * (3.0 - 2.0 * d.openProgress);
          if (d.isSliding) {
            if (d.leftPivot) d.leftPivot.position.x = d.leftBaseX - ease * d.slideDist;
            if (d.rightPivot) d.rightPivot.position.x = d.rightBaseX + ease * d.slideDist;
            if (d.collider) d.collider.disabled = d.openProgress > 0.65;
          } else {
            if (d.leftPivot) d.leftPivot.rotation.y = ease * d.swingAngle;
            if (d.rightPivot) d.rightPivot.rotation.y = -ease * d.swingAngle;
          }
        }
      }

      for (const b of cell.buildings) {
        const occupied = isPlayerInsideBuilding(b, centerX, centerZ, centerY);
        const shouldKeepInterior = (b.door && b.door.isOpen) || occupied;
        if (!shouldKeepInterior) {
          if (b.interiorBuilt) disposeBuildingInterior(b, cell);
          continue;
        }

        ensureBuildingInterior(b, cell);
        if (b.interiorDishes && b.interiorDishes.length > 0) {
          for (let di = 0; di < b.interiorDishes.length; di++) {
            const dish = b.interiorDishes[di];
            const readyAt = dishCooldownById.get(dish.id) || 0;
            const ready = latestGameHours >= readyAt;
            if (dish.foodGroup && dish.foodGroup.visible !== ready) {
              dish.foodGroup.visible = ready;
            }
          }
        }
        if (b.consoleHolo) {
          const ch = b.consoleHolo;
          const targetCast = b.consoleHoloCast ? 1.0 : 0.0;
          ch.castProg += (targetCast - ch.castProg) * Math.min(1.0, safeDt * 7.5);
          if (Math.abs(ch.castProg - targetCast) < 0.005) ch.castProg = targetCast;
          const cp = ch.castProg;
          ch.castGroup.visible = cp > 0.01;
          if (ch.castGroup.visible) {
            const ease = cp * cp * (3.0 - 2.0 * cp);
            ch.castGroup.scale.set(0.55 + 0.45 * ease, Math.max(0.05, ease), 0.55 + 0.45 * ease);

            // Smooth selection zoom + accelerated spin on selected hologram unit
            const targetTentSel = activeConsoleHoloHighlight === 'tent' ? 1.0 : 0.0;
            const targetBikeSel = activeConsoleHoloHighlight === 'bike' ? 1.0 : 0.0;
            const selStep = Math.min(1.0, safeDt * 10.0);
            ch.tentSel += (targetTentSel - ch.tentSel) * selStep;
            ch.bikeSel += (targetBikeSel - ch.bikeSel) * selStep;

            ch.tentSpinAngle += safeDt * (1.85 + ch.tentSel * 4.35);
            ch.bikeSpinAngle -= safeDt * (1.75 + ch.bikeSel * 4.35);

            const tentZoom = (1.0 - ch.bikeSel * 0.12) + ch.tentSel * 0.48;
            const bikeZoom = (1.0 - ch.tentSel * 0.12) + ch.bikeSel * 0.48;
            ch.tentPod.scale.setScalar(tentZoom);
            ch.bikePod.scale.setScalar(bikeZoom);

            // Float & spin both projected units continuously
            const tentFloat = Math.sin(nowT * 2.4) * 0.13;
            const bikeFloat = Math.sin(nowT * 2.4 + 1.8) * 0.13;
            ch.tentPod.position.y = 0.42 + tentFloat + ch.tentSel * 0.18;
            ch.bikePod.position.y = 0.42 + bikeFloat + ch.bikeSel * 0.18;

            ch.tentModel.rotation.set(
              Math.sin(nowT * 1.7) * 0.06,
              ch.tentSpinAngle,
              Math.cos(nowT * 1.9) * 0.05
            );
            ch.bikeModel.rotation.set(
              Math.cos(nowT * 1.6) * 0.05,
              ch.bikeSpinAngle,
              Math.sin(nowT * 2.0) * 0.06
            );

            const tentHL = ch.tentSel > 0.05 ? 1.15 + Math.sin(nowT * 7.0) * 0.06 * ch.tentSel : 1.0;
            const bikeHL = ch.bikeSel > 0.05 ? 1.15 + Math.sin(nowT * 7.0) * 0.06 * ch.bikeSel : 1.0;
            ch.tentRing.scale.setScalar(tentHL);
            ch.bikeRing.scale.setScalar(bikeHL);
            ch.tentRing.rotation.set(
              Math.PI * 0.5 + Math.sin(nowT * 1.9) * 0.16,
              Math.cos(nowT * 1.5) * 0.16,
              ch.tentSpinAngle * 1.1
            );
            ch.bikeRing.rotation.set(
              Math.PI * 0.5 + Math.cos(nowT * 1.8) * 0.16,
              Math.sin(nowT * 1.4) * 0.16,
              ch.bikeSpinAngle * 1.1
            );

            // Sweeping scan rings up/down through each hologram unit
            const scanU = (nowT * (0.65 + ch.tentSel * 0.55)) % 1.0;
            const scanV = ((nowT * (0.65 + ch.bikeSel * 0.55)) + 0.5) % 1.0;
            ch.tentScanRing.position.y = 0.05 + scanU * 0.48;
            ch.tentScanRing.scale.setScalar(0.75 + Math.sin(scanU * Math.PI) * 0.38);
            ch.bikeScanRing.position.y = 0.05 + scanV * 0.48;
            ch.bikeScanRing.scale.setScalar(0.75 + Math.sin(scanV * Math.PI) * 0.38);
          }

          // Gyroscopic float + spin on the central console pedestal rings (coordinates local to holoDynRoot!)
          ch.ringOuter.position.y = 0.20 + Math.sin(nowT * 2.0) * 0.07;
          ch.ringOuter.rotation.set(
            Math.PI * 0.5 + Math.sin(nowT * 1.25) * 0.16,
            Math.cos(nowT * 1.05) * 0.16,
            nowT * 0.9
          );
          ch.ringInner.position.y = 0.40 + Math.cos(nowT * 2.3) * 0.08;
          ch.ringInner.rotation.set(
            Math.PI * 0.5 - Math.cos(nowT * 1.45) * 0.22,
            Math.sin(nowT * 1.2) * 0.22,
            -nowT * 1.4
          );
          ch.peak.visible = cp < 0.35;
          ch.peak.position.y = 0.42 + Math.sin(nowT * 2.6) * 0.13;
          ch.peak.rotation.set(
            Math.sin(nowT * 1.8) * 0.14,
            nowT * 1.85,
            Math.cos(nowT * 1.5) * 0.14
          );
          ch.peak.scale.setScalar(Math.max(0.05, 1.0 - cp * 2.5));
        }
        const dist = Math.hypot(b.spec.x - centerX, b.spec.z - centerZ);
        if (dist < activeDist) {
          activeDist = dist;
          activeB = b;
        }
      }
    }

    if (activeB && activeB.interiorLightLocal) {
      const lp = activeB.interiorLightLocal;
      const baseY = activeB.baseWorldY !== undefined ? activeB.baseWorldY : (activeB.gy - 0.35);
      interiorLight.position.set(
        activeB.spec.x + (lp.x * activeB.cosY + lp.z * activeB.sinY) * activeB.sc,
        baseY + lp.y * activeB.sc,
        activeB.spec.z + (-lp.x * activeB.sinY + lp.z * activeB.cosY) * activeB.sc
      );
      interiorLight.color.setHex(activeB.interiorLightColor);
      const isOutpost = activeB.kind === 'outpost';
      const isCastle = activeB.kind === 'castle';
      const isGrand = activeB.kind === 'mansion' || activeB.kind === 'manor';
      interiorLight.distance = isCastle ? 54 : (isOutpost ? 36 : (isGrand ? 36 : 26));
      interiorLight.decay = isCastle ? 0.70 : (isOutpost ? 0.95 : (isGrand ? 0.88 : 1.05));
      const flicker = isOutpost
        ? (0.98 + 0.02 * Math.sin(nowT * 4.0))
        : (1.0 + 0.08 * Math.sin(nowT * 7.3) + 0.04 * Math.sin(nowT * 13.7));
      interiorLight.intensity = activeB.interiorLightBase * flicker;
    } else {
      interiorLight.intensity = 0;
    }
  }

  function getNearbyDoors(x, y, z, outList, maxDist = 2.55) {
    outList.length = 0;
    for (const cell of activeCells.values()) {
      for (const d of cell.doors) {
        const dist = Math.hypot(d.worldX - x, d.worldZ - z);
        if (dist < maxDist && Math.abs(d.worldY - y) < 3.0) {
          outList.push(d);
        }
      }
    }
    return outList;
  }

  function getNearestDoor(x, y, z, maxDist = 2.55) {
    let best = null;
    let bestD = maxDist;
    for (const cell of activeCells.values()) {
      for (const d of cell.doors) {
        const dist = Math.hypot(d.worldX - x, d.worldZ - z);
        if (dist < bestD && Math.abs(d.worldY - y) < 3.0) {
          bestD = dist;
          best = d;
        }
      }
    }
    return best;
  }

  function toggleNearestDoor(x, y, z, maxDist = 2.55) {
    const door = getNearestDoor(x, y, z, maxDist);
    if (!door) return null;
    door.isOpen = !door.isOpen;
    return door;
  }

  function localToWorldXZ(b, lx, lz) {
    return {
      x: b.spec.x + (lx * b.cosY + lz * b.sinY) * b.sc,
      z: b.spec.z + (-lx * b.sinY + lz * b.cosY) * b.sc
    };
  }

  function getNearestOutpostConsole(x, y, z, maxDist = 3.85) {
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        if (b.kind !== 'outpost' || !b.interiorBuilt) continue;
        if (Math.abs(y - b.floorWorldY) > 2.6) continue;
        const dx = x - b.spec.x;
        const dz = z - b.spec.z;
        const lx = (dx * b.cosY - dz * b.sinY) / b.sc;
        const lz = (dx * b.sinY + dz * b.cosY) / b.sc;
        const d = Math.hypot(lx - 0.0, lz - 0.2);
        if (d <= maxDist) {
          const cw = localToWorldXZ(b, 0.0, 0.2);
          const bw = localToWorldXZ(b, 0.0, 4.5);
          const tw = localToWorldXZ(b, -0.72, 0.2);
          const bkw = localToWorldXZ(b, 0.72, 0.2);
          return {
            building: b,
            worldX: cw.x,
            worldY: b.floorWorldY,
            worldZ: cw.z,
            bayX: bw.x,
            bayY: b.floorWorldY,
            bayZ: bw.z,
            bayYaw: b.spec.yaw,
            holoCast: !!b.consoleHoloCast,
            holoCastProg: b.consoleHolo ? Number(b.consoleHolo.castProg.toFixed(3)) : 0.0,
            holoAnim: b.consoleHolo ? {
              tentRotY: Number(b.consoleHolo.tentModel.rotation.y.toFixed(3)),
              tentFloatY: Number(b.consoleHolo.tentPod.position.y.toFixed(3)),
              tentScale: Number(b.consoleHolo.tentPod.scale.x.toFixed(3)),
              bikeRotY: Number(b.consoleHolo.bikeModel.rotation.y.toFixed(3)),
              bikeFloatY: Number(b.consoleHolo.bikePod.position.y.toFixed(3)),
              bikeScale: Number(b.consoleHolo.bikePod.scale.x.toFixed(3)),
              selected: activeConsoleHoloHighlight
            } : null,
            tentHoloX: tw.x,
            tentHoloY: b.floorWorldY + 1.48,
            tentHoloZ: tw.z,
            bikeHoloX: bkw.x,
            bikeHoloY: b.floorWorldY + 1.48,
            bikeHoloZ: bkw.z,
            label: 'Center Console'
          };
        }
      }
    }
    return null;
  }

  function castNearestConsoleHologram(x, y, z, maxDist = 4.6) {
    const info = getNearestOutpostConsole(x, y, z, maxDist);
    if (!info || !info.building) return null;
    info.building.consoleHoloCast = true;
    info.holoCast = true;
    return info;
  }

  function setConsoleHoloHighlight(activeType) {
    activeConsoleHoloHighlight = activeType === 'tent' || activeType === 'bike' ? activeType : null;
  }

  const TABLE_SPECS_BY_KIND = {
    outpost: [{ x: -5.2, z: 2.6, hx: 0.68, hz: 1.0, label: 'Ration Table' }],
    church: [{ x: 2.32, z: 5.05, hx: 0.50, hz: 0.42, label: 'Parish Table' }],
    weathered_barn: [{ x: 2.05, z: 2.95, hx: 0.50, hz: 0.42, label: 'Barn Table' }],
    turf_cottage: [{ x: 0.85, z: 0.85, hx: 0.65, hz: 1.05, label: 'Dining Table' }],
    nordic_house: [{ x: 1.1, z: 0.9, hx: 0.65, hz: 1.1, label: 'Dining Table' }],
    manor: [{ x: 0.65, z: 1.2, hx: 0.85, hz: 2.15, label: 'Banquet Table' }],
    mansion: [{ x: -2.85, z: 1.6, hx: 0.80, hz: 1.80, label: 'Banquet Table' }],
    smithy: [{ x: -2.21, z: 0.42, hx: 0.52, hz: 0.55, label: 'Smithy Bench' }],
    storehouse: [{ x: 1.28, z: 1.18, hx: 0.48, hz: 0.40, label: 'Warehouse Table' }],
    castle: [{ x: 2.4, z: 1.4, hx: 1.1, hz: 3.95, label: 'Banquet Table' }]
  };

  function consumeDish(dishId, cooldownHours = 4.0) {
    if (!dishId) return false;
    const readyAt = latestGameHours + cooldownHours;
    dishCooldownById.set(dishId, readyAt);
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        if (!b.interiorBuilt || !b.interiorDishes) continue;
        for (const dish of b.interiorDishes) {
          if (dish.id === dishId) {
            if (dish.foodGroup) dish.foodGroup.visible = false;
            return true;
          }
        }
      }
    }
    return true;
  }

  function getNearbyTableActions(x, y, z, outList, maxEdgeDist = 1.65) {
    outList.length = 0;
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        if (!b.interiorBuilt) continue;
        const specs = TABLE_SPECS_BY_KIND[b.kind];
        if (!specs) continue;
        if (Math.abs(y - b.floorWorldY) > 2.6) continue;
        const dx = x - b.spec.x;
        const dz = z - b.spec.z;
        const lx = (dx * b.cosY - dz * b.sinY) / b.sc;
        const lz = (dx * b.sinY + dz * b.cosY) / b.sc;
        for (const t of specs) {
          const ex = Math.max(0, Math.abs(lx - t.x) - t.hx);
          const ez = Math.max(0, Math.abs(lz - t.z) - t.hz);
          if (Math.hypot(ex, ez) <= maxEdgeDist) {
            const tw = localToWorldXZ(b, t.x, t.z);
            const dishes = b.interiorDishes || [];
            let availableCount = 0;
            let minRemHours = Infinity;
            for (const dish of dishes) {
              const readyAt = dishCooldownById.get(dish.id) || 0;
              if (latestGameHours >= readyAt) {
                availableCount++;
              } else {
                minRemHours = Math.min(minRemHours, readyAt - latestGameHours);
              }
            }
            const totalDishes = dishes.length;
            if (availableCount > 0) {
              for (const dish of dishes) {
                const readyAt = dishCooldownById.get(dish.id) || 0;
                if (latestGameHours >= readyAt) {
                  outList.push({
                    worldX: dish.worldX,
                    worldY: dish.worldY !== undefined ? dish.worldY : b.floorWorldY,
                    worldZ: dish.worldZ,
                    kind: b.kind,
                    label: t.label,
                    dishId: dish.id,
                    availableDishes: availableCount,
                    totalDishes,
                    regenRemainingHours: 0
                  });
                }
              }
            } else {
              outList.push({
                worldX: tw.x,
                worldY: b.floorWorldY,
                worldZ: tw.z,
                kind: b.kind,
                label: t.label,
                dishId: null,
                availableDishes: 0,
                totalDishes,
                regenRemainingHours: Number.isFinite(minRemHours) ? Math.max(0, minRemHours) : 0
              });
            }
          }
        }
      }
    }
    return outList;
  }

  function getNearestTable(x, y, z, maxEdgeDist = 1.65) {
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        if (!b.interiorBuilt) continue;
        const specs = TABLE_SPECS_BY_KIND[b.kind];
        if (!specs) continue;
        if (Math.abs(y - b.floorWorldY) > 2.6) continue;
        const dx = x - b.spec.x;
        const dz = z - b.spec.z;
        const lx = (dx * b.cosY - dz * b.sinY) / b.sc;
        const lz = (dx * b.sinY + dz * b.cosY) / b.sc;
        for (const t of specs) {
          const ex = Math.max(0, Math.abs(lx - t.x) - t.hx);
          const ez = Math.max(0, Math.abs(lz - t.z) - t.hz);
          if (Math.hypot(ex, ez) <= maxEdgeDist) {
            const tw = localToWorldXZ(b, t.x, t.z);
            const dishes = b.interiorDishes || [];
            let bestDish = null;
            let bestDishDist = Infinity;
            let availableCount = 0;
            let minRemHours = Infinity;
            for (const dish of dishes) {
              const readyAt = dishCooldownById.get(dish.id) || 0;
              if (latestGameHours >= readyAt) {
                availableCount++;
                const dd = Math.hypot(dish.worldX - x, dish.worldZ - z);
                if (dd < bestDishDist) {
                  bestDishDist = dd;
                  bestDish = dish;
                }
              } else {
                minRemHours = Math.min(minRemHours, readyAt - latestGameHours);
              }
            }
            const totalDishes = dishes.length;
            return {
              worldX: bestDish ? bestDish.worldX : tw.x,
              worldY: b.floorWorldY,
              worldZ: bestDish ? bestDish.worldZ : tw.z,
              kind: b.kind,
              label: t.label,
              dishId: bestDish ? bestDish.id : null,
              availableDishes: availableCount,
              totalDishes,
              regenRemainingHours: availableCount > 0 ? 0 : (Number.isFinite(minRemHours) ? Math.max(0, minRemHours) : 0)
            };
          }
        }
      }
    }
    return null;
  }

  function getFloorHeightAt(x, z, y) {
    let bestY = -1e9;
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        const range = b.kind === 'castle' ? 38.0 * b.sc : Math.max(b.len, b.w) * 0.88 * b.sc;
        if (Math.hypot(b.spec.x - x, b.spec.z - z) > range) continue;
        const dx = x - b.spec.x;
        const dz = z - b.spec.z;
        const lx = (dx * b.cosY - dz * b.sinY) / b.sc;
        const lz = (dx * b.sinY + dz * b.cosY) / b.sc;

        if (b.kind === 'outpost') {
          const inPad = (lx * lx + lz * lz) <= 17.0 * 17.0;
          const inAirlock = Math.abs(lx) <= 2.6 && lz >= 9.0 && lz <= 17.0;
          if (inPad || inAirlock) {
            if (y >= b.floorWorldY - 1.2) {
              bestY = Math.max(bestY, b.floorWorldY);
            }
          } else if (lz > 17.0 && lz <= 19.7 && Math.abs(lx) <= 2.6) {
            const t = Math.max(0, Math.min(1, 1.0 - (lz - 17.0) / 2.7));
            const stepY = b.floorWorldY - 0.85 * (1.0 - t);
            if (y >= stepY - 1.0) {
              bestY = Math.max(bestY, stepY);
            }
          }
          continue;
        }

        if (b.kind === 'castle') {
          if (Math.abs(lx) <= 21.2 && Math.abs(lz) <= 22.2) {
            if (y >= b.floorWorldY - 2.4) bestY = Math.max(bestY, b.floorWorldY);
          } else if (lz > 22.2 && lz <= 31.2 && Math.abs(lx) <= 3.6) {
            const t = Math.max(0, Math.min(1, 1.0 - (lz - 22.2) / 9.0));
            const stepY = b.floorWorldY - 1.65 * (1.0 - t);
            if (y >= stepY - 1.6) bestY = Math.max(bestY, stepY);
          }
          if (b.walkableZones && b.walkableZones.length > 0) {
            for (const wz of b.walkableZones) {
              if (lx >= wz.xMin && lx <= wz.xMax && lz >= wz.zMin && lz <= wz.zMax) {
                const t = Math.max(0, Math.min(1, (lz - wz.zMin) / Math.max(0.01, wz.zMax - wz.zMin)));
                const zy = b.floorWorldY + (wz.yStart + (wz.yEnd - wz.yStart) * t) * b.sc;
                if (y >= zy - 0.65) bestY = Math.max(bestY, zy);
              }
            }
          }
          continue;
        }

        // Inside building footprint (including doorway threshold & terrace for manor/mansion)
        const padW = (b.kind === 'mansion' || b.kind === 'manor') ? b.w * 0.5 + 1.4 : b.w * 0.5 + 0.15;
        const padL = b.kind === 'mansion' ? b.len * 0.5 + 2.4 : (b.kind === 'manor' ? b.len * 0.5 + 1.8 : b.len * 0.5 + 0.25);
        if (Math.abs(lx) <= padW && Math.abs(lz) <= padL) {
          if (y >= b.floorWorldY - 2.0) {
            bestY = Math.max(bestY, b.floorWorldY);
          }
        } else if (lz > padL && lz <= padL + 1.65 * b.sc) {
          const doorCx = b.kind === 'turf_cottage' ? -1.15 : 0;
          if (Math.abs(lx - doorCx) <= 2.2) {
            const t = Math.max(0, Math.min(1, 1.0 - (lz - padL) / 1.65));
            const stepY = b.floorWorldY - 0.65 * (1.0 - t);
            if (y >= stepY - 1.0) {
              bestY = Math.max(bestY, stepY);
            }
          }
        }

        if (b.walkableZones && b.walkableZones.length > 0) {
          for (const wz of b.walkableZones) {
            if (lx >= wz.xMin && lx <= wz.xMax && lz >= wz.zMin && lz <= wz.zMax) {
              const t = Math.max(0, Math.min(1, (lz - wz.zMin) / Math.max(0.01, wz.zMax - wz.zMin)));
              const zy = b.floorWorldY + (wz.yStart + (wz.yEnd - wz.yStart) * t) * b.sc;
              if (y >= zy - 0.65) bestY = Math.max(bestY, zy);
            }
          }
        }
      }
    }
    return bestY > -1e8 ? bestY : null;
  }

  function rayEnterBoxLocal(ox, oy, oz, dx, dy, dz, minX, maxX, minY, maxY, minZ, maxZ) {
    // If origin is already strictly inside the box, do not trap camera at t=0
    if (ox > minX && ox < maxX && oy > minY && oy < maxY && oz > minZ && oz < maxZ) return 1.0;
    let tMin = 0.0;
    let tMax = 1.0;
    const axes = [
      [ox, dx, minX, maxX],
      [oy, dy, minY, maxY],
      [oz, dz, minZ, maxZ]
    ];
    for (let i = 0; i < 3; i++) {
      const o = axes[i][0], d = axes[i][1], lo = axes[i][2], hi = axes[i][3];
      if (Math.abs(d) < 1e-8) {
        if (o <= lo || o >= hi) return 1.0;
      } else {
        const inv = 1.0 / d;
        let t1 = (lo - o) * inv;
        let t2 = (hi - o) * inv;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        if (t1 > tMin) tMin = t1;
        if (t2 < tMax) tMax = t2;
        if (tMin > tMax) return 1.0;
      }
    }
    return (tMin > 0.0 && tMin <= 1.0) ? tMin : 1.0;
  }

  function rayEnterCylinderYLocal(ox, oy, oz, dx, dy, dz, cx, cz, r, yMin, yMax) {
    const rx0 = ox - cx;
    const rz0 = oz - cz;
    if (rx0 * rx0 + rz0 * rz0 < r * r && oy > yMin && oy < yMax) return 1.0;
    const a = dx * dx + dz * dz;
    if (a < 1e-8) return 1.0;
    const b = 2.0 * (rx0 * dx + rz0 * dz);
    const c = rx0 * rx0 + rz0 * rz0 - r * r;
    const disc = b * b - 4.0 * a * c;
    if (disc < 0) return 1.0;
    const sq = Math.sqrt(disc);
    const t0 = (-b - sq) / (2.0 * a);
    const t1 = (-b + sq) / (2.0 * a);
    if (t0 > 0.0 && t0 <= 1.0) {
      const hy = oy + dy * t0;
      if (hy >= yMin && hy <= yMax) return t0;
    }
    if (t1 > 0.0 && t1 <= 1.0 && Math.abs(dy) > 1e-6) {
      const tTop = (yMax - oy) / dy;
      const tBot = (yMin - oy) / dy;
      for (const ty of [tTop, tBot]) {
        if (ty > 0.0 && ty <= 1.0 && ty >= t0 && ty <= t1) return ty;
      }
    }
    return 1.0;
  }

  function rayEnterEllipsoidLocal(ox, oy, oz, dx, dy, dz, cy, rx, ry, rz, yMin) {
    const oyC = oy - cy;
    if ((ox * ox) / (rx * rx) + (oyC * oyC) / (ry * ry) + (oz * oz) / (rz * rz) < 1.0 && oy >= yMin) return 1.0;
    const a = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) + (dz * dz) / (rz * rz);
    if (a < 1e-8) return 1.0;
    const b = 2.0 * ((ox * dx) / (rx * rx) + (oyC * dy) / (ry * ry) + (oz * dz) / (rz * rz));
    const c = (ox * ox) / (rx * rx) + (oyC * oyC) / (ry * ry) + (oz * oz) / (rz * rz) - 1.0;
    const disc = b * b - 4.0 * a * c;
    if (disc < 0) return 1.0;
    const t0 = (-b - Math.sqrt(disc)) / (2.0 * a);
    if (t0 > 0.0 && t0 <= 1.0) {
      const hy = oy + dy * t0;
      if (hy >= yMin) return t0;
    }
    return 1.0;
  }

  function rayEnterPitchedRoofLocal(ox, oy, oz, dx, dy, dz, halfW, halfLen, roofBaseY, roofH) {
    if (roofH <= 0.05) return 1.0;
    const steps = 14;
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const px = ox + dx * t;
      const py = oy + dy * t;
      const pz = oz + dz * t;
      if (py >= roofBaseY - 0.05 && py <= roofBaseY + roofH && Math.abs(pz) <= halfLen) {
        const slopeW = halfW * Math.max(0.05, 1.0 - (py - roofBaseY) / roofH);
        if (Math.abs(px) <= slopeW) {
          return Math.max(0.06, (s - 0.5) / steps);
        }
      }
    }
    return 1.0;
  }

  function clampCameraPos(targetPos, desiredPos) {
    let bestExtT = 1.0;
    let clampedRoom = false;

    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        const maxRange = b.kind === 'castle' ? 48.0 * b.sc : (b.kind === 'outpost' ? 30.0 * b.sc : Math.max(b.len, b.w) * 1.15 * b.sc + 18.0);
        if (Math.hypot(b.spec.x - targetPos.x, b.spec.z - targetPos.z) > maxRange) continue;
        const dx = targetPos.x - b.spec.x;
        const dz = targetPos.z - b.spec.z;
        const tlx = (dx * b.cosY - dz * b.sinY) / b.sc;
        const tlz = (dx * b.sinY + dz * b.cosY) / b.sc;
        const tly = (targetPos.y - b.floorWorldY) / b.sc;

        let doorOpen = 0.0;
        if (cell.doors) {
          let bestDoorD = b.len * 0.85 + 6.0;
          for (const dr of cell.doors) {
            const dd = Math.hypot(dr.worldX - b.spec.x, dr.worldZ - b.spec.z);
            if (dd < bestDoorD) {
              bestDoorD = dd;
              doorOpen = dr.openProgress;
            }
          }
        }

        if (b.kind === 'outpost') {
          const inDome = (tlx * tlx) / (15.4 * 15.4) + (tlz * tlz) / (11.0 * 11.0) <= 1.0 && targetPos.y >= b.floorWorldY - 0.5;
          if (inDome) {
            const cdx = desiredPos.x - b.spec.x;
            const cdz = desiredPos.z - b.spec.z;
            let clx = (cdx * b.cosY - cdz * b.sinY) / b.sc;
            let clz = (cdx * b.sinY + cdz * b.cosY) / b.sc;
            const inOpenAirlock = doorOpen > 0.5 && Math.abs(clx) < 1.85 && clz > 8.5 && clz < 16.5 && desiredPos.y < b.floorWorldY + 3.0 * b.sc;
            if (inOpenAirlock) {
              clx = Math.max(-1.75, Math.min(1.75, clx));
              const airCeil = b.floorWorldY + 2.95 * b.sc;
              if (desiredPos.y > airCeil) desiredPos.y = airCeil;
              if (desiredPos.y < b.floorWorldY + 0.48) desiredPos.y = b.floorWorldY + 0.48;
            } else {
              const ell = Math.hypot(clx / 14.9, clz / 10.5);
              if (ell > 1.0) {
                clx /= ell;
                clz /= ell;
              }
              const rFrac = Math.min(0.95, Math.hypot(clx / 15.4, clz / 11.0));
              const domeCeil = b.floorWorldY + Math.max(2.0, (b.h - 0.45) * Math.sqrt(Math.max(0.08, 1.0 - rFrac * rFrac * 0.55))) * b.sc;
              if (desiredPos.y > domeCeil) desiredPos.y = domeCeil;
              if (desiredPos.y < b.floorWorldY + 0.48) desiredPos.y = b.floorWorldY + 0.48;
            }
            desiredPos.x = b.spec.x + (clx * b.cosY + clz * b.sinY) * b.sc;
            desiredPos.z = b.spec.z + (-clx * b.sinY + clz * b.cosY) * b.sc;
            return true;
          }
          // Exterior ray clip against Outpost elliptical shell & front airlock
          const cdx = desiredPos.x - b.spec.x;
          const cdz = desiredPos.z - b.spec.z;
          const dlx = (cdx * b.cosY - cdz * b.sinY) / b.sc;
          const dlz = (cdx * b.sinY + cdz * b.cosY) / b.sc;
          const dly = (desiredPos.y - b.floorWorldY) / b.sc;
          const rdx = dlx - tlx, rdy = dly - tly, rdz = dlz - tlz;
          const pad = 0.38 / b.sc;
          bestExtT = Math.min(bestExtT, rayEnterEllipsoidLocal(tlx, tly, tlz, rdx, rdy, rdz, 0.4, 15.5 + pad, 10.8 + pad, 11.1 + pad, -1.5));
          bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, -(2.05 + pad), 2.05 + pad, -1.5, 3.6 + pad, 8.5, 17.2 + pad));
          continue;
        }

        if (Math.abs(tlx) < b.w * 0.5 - b.wt * 0.5 && Math.abs(tlz) < b.len * 0.5 - b.wt * 0.5 && targetPos.y >= b.floorWorldY - 0.5) {
          // Player is inside this building: keep camera inside the interior room & below pitched ceiling!
          const cdx = desiredPos.x - b.spec.x;
          const cdz = desiredPos.z - b.spec.z;
          let clx = (cdx * b.cosY - cdz * b.sinY) / b.sc;
          let clz = (cdx * b.sinY + cdz * b.cosY) / b.sc;
          const maxLx = b.w * 0.5 - b.wt - 0.28;
          const maxLz = b.len * 0.5 - b.wt - 0.28;
          const doorCx = b.kind === 'turf_cottage' ? -1.15 : 0;
          const doorHalf = b.doorW ? b.doorW * 0.55 : 1.1;
          const doorTopY = b.floorWorldY + ((b.doorH || 2.3) - 0.35) * b.sc;
          const inOpenDoorway = doorOpen > 0.5 && Math.abs(clx - doorCx) < doorHalf && clz > maxLz && clz < maxLz + 2.6 && desiredPos.y < doorTopY;
          clx = Math.max(-maxLx, Math.min(maxLx, clx));
          if (!inOpenDoorway) {
            clz = Math.max(-maxLz, Math.min(maxLz, clz));
          }
          desiredPos.x = b.spec.x + (clx * b.cosY + clz * b.sinY) * b.sc;
          desiredPos.z = b.spec.z + (-clx * b.sinY + clz * b.cosY) * b.sc;
          const innerHalf = Math.max(0.5, b.w * 0.5 - b.wt);
          const roofExtra = b.roofH ? Math.max(0.0, b.roofH * (1.0 - Math.abs(clx) / innerHalf) - 0.15) : 0.0;
          const ceilY = b.floorWorldY + (b.h + roofExtra - 0.42) * b.sc;
          if (desiredPos.y > ceilY) desiredPos.y = ceilY;
          if (desiredPos.y < b.floorWorldY + 0.45) desiredPos.y = b.floorWorldY + 0.45;
          clampedRoom = true;
          break;
        }

        // Player is outside this building (or in Castle open bailey courtyard): ray-clip exterior walls, roofs & castle fortifications
        const cdx = desiredPos.x - b.spec.x;
        const cdz = desiredPos.z - b.spec.z;
        const dlx = (cdx * b.cosY - cdz * b.sinY) / b.sc;
        const dlz = (cdx * b.sinY + cdz * b.cosY) / b.sc;
        const dly = (desiredPos.y - b.floorWorldY) / b.sc;
        const rdx = dlx - tlx, rdy = dly - tly, rdz = dlz - tlz;
        const pad = 0.36 / b.sc;

        // Building main box & pitched roof (for rectangular buildings AND Castle central Keep)
        const checkSolidHull = (wPad) => {
          bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, -(b.w * 0.5 + wPad), b.w * 0.5 + wPad, -1.6, b.h + wPad, -(b.len * 0.5 + wPad), b.len * 0.5 + wPad));
          if (b.roofH > 0.05) {
            bestExtT = Math.min(bestExtT, rayEnterPitchedRoofLocal(tlx, tly, tlz, rdx, rdy, rdz, b.w * 0.5 + 0.35 + wPad, b.len * 0.5 + 0.35 + wPad, b.h - 0.1, b.roofH + 0.2 + wPad));
          }
        };
        checkSolidHull(pad);
        checkSolidHull(0.02);

        if (b.kind === 'castle') {
          // Central Donjon spire above Keep
          bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, -(3.65 + pad), 3.65 + pad, b.h - 0.2, b.h + 18.0, -(8.45 + pad), -1.15 + pad));
          // Four Keep Corner Turrets
          for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
              bestExtT = Math.min(bestExtT, rayEnterCylinderYLocal(tlx, tly, tlz, rdx, rdy, rdz, sx * 12.2, sz * 12.2, 3.15 + pad, -1.5, 24.5));
              bestExtT = Math.min(bestExtT, rayEnterCylinderYLocal(tlx, tly, tlz, rdx, rdy, rdz, sx * 20.2, sz * 21.2, 3.25 + pad, -1.5, 20.0));
            }
          }
          // Outer Bailey Curtain Walls (back, left, right, front wings keeping open arch |x| < 3.15, barbican bridge & towers)
          const cwH = 8.4 + pad;
          bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, -(20.4 + pad), 20.4 + pad, -1.5, cwH, -(21.8 + pad), -(20.6 - pad)));
          for (const sx of [-1, 1]) {
            bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, sx * 20.2 - (0.6 + pad), sx * 20.2 + (0.6 + pad), -1.5, cwH, -(21.4 + pad), 21.4 + pad));
            const wx0 = sx < 0 ? -(20.4 + pad) : (3.15 - pad);
            const wx1 = sx < 0 ? -(3.15 - pad) : (20.4 + pad);
            bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, wx0, wx1, -1.5, cwH, 20.6 - pad, 21.8 + pad));
            bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, sx * 4.45 - (1.35 + pad), sx * 4.45 + (1.35 + pad), -1.5, 13.5, 20.0 - pad, 23.2 + pad));
          }
          bestExtT = Math.min(bestExtT, rayEnterBoxLocal(tlx, tly, tlz, rdx, rdy, rdz, -(5.7 + pad), 5.7 + pad, 5.4 - pad, 9.2 + pad, 20.1 - pad, 22.9 + pad));
        }
      }
    }

    if (bestExtT < 0.999) {
      const clampedT = Math.max(0.08, bestExtT - 0.02);
      desiredPos.x = targetPos.x + (desiredPos.x - targetPos.x) * clampedT;
      desiredPos.y = targetPos.y + (desiredPos.y - targetPos.y) * clampedT;
      desiredPos.z = targetPos.z + (desiredPos.z - targetPos.z) * clampedT;
      return true;
    }
    return clampedRoom;
  }

  function getCollidersNear(x, z, radius = 8, outList = null) {
    const out = outList || [];
    if (outList) outList.length = 0;
    for (const cell of activeCells.values()) {
      for (const col of cell.colliders) {
        if (col.disabled) continue;
        const rSum = radius + col.r;
        const dx = col.x - x;
        const dz = col.z - z;
        if (dx * dx + dz * dz < rSum * rSum) {
          out.push(col);
        }
      }
    }
    return out;
  }

  const _shelterTmp = { cx: 0, cz: 0, roofY: 0, cosY: 1, sinY: 0, halfW: 0, halfL: 0, inside: false };
  function getNearestShelterBox(x, y, z, maxDist = 34) {
    let bestB = null;
    let bestCell = null;
    let bestD = maxDist;
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        const d = Math.hypot(b.spec.x - x, b.spec.z - z);
        if (d < bestD) {
          bestD = d;
          bestB = b;
          bestCell = cell;
        }
      }
    }
    if (!bestB) return null;
    let doorOpen = 0.0;
    if (bestCell && bestCell.doors) {
      let bestDoorD = bestB.len * 0.85 + 6.0;
      for (const dr of bestCell.doors) {
        const dd = Math.hypot(dr.worldX - bestB.spec.x, dr.worldZ - bestB.spec.z);
        if (dd < bestDoorD) {
          bestDoorD = dd;
          doorOpen = dr.openProgress;
        }
      }
    }
    const hw = bestB.w * 0.52 * bestB.sc;
    const hl = bestB.len * 0.52 * bestB.sc;
    const roofY = bestB.floorWorldY + (bestB.h + (bestB.roofH || 0) * 0.85) * bestB.sc;
    const dx = x - bestB.spec.x;
    const dz = z - bestB.spec.z;
    const lx = dx * bestB.cosY - dz * bestB.sinY;
    const lz = dx * bestB.sinY + dz * bestB.cosY;
    const isOutpost = bestB.kind === 'outpost';
    _shelterTmp.cx = bestB.spec.x;
    _shelterTmp.cz = bestB.spec.z;
    _shelterTmp.roofY = roofY;
    _shelterTmp.wallTopY = bestB.floorWorldY + bestB.h * bestB.sc;
    _shelterTmp.cosY = bestB.cosY;
    _shelterTmp.sinY = bestB.sinY;
    _shelterTmp.halfW = hw;
    _shelterTmp.halfL = hl;
    _shelterTmp.doorOpen = doorOpen;
    _shelterTmp.isElliptical = isOutpost;
    _shelterTmp.indoorMinY = bestB.floorWorldY - 0.25 * bestB.sc;
    if (isOutpost) {
      _shelterTmp.indoorHalfW = 16.95;
      _shelterTmp.indoorHalfL = 12.20;
      _shelterTmp.indoorWallTopY = bestB.floorWorldY;
      _shelterTmp.indoorRidgeY = bestB.floorWorldY + 6.32;
      _shelterTmp.inside = ((lx * lx) / (16.8 * 16.8) + (lz * lz) / (12.1 * 12.1) <= 1.0) && y < roofY;
    } else {
      const inset = (bestB.wt || 0.28) * 0.30;
      _shelterTmp.indoorHalfW = (bestB.w * 0.5 - inset) * bestB.sc;
      _shelterTmp.indoorHalfL = (bestB.len * 0.5 - inset) * bestB.sc;
      _shelterTmp.indoorWallTopY = bestB.floorWorldY + bestB.h * bestB.sc;
      _shelterTmp.indoorRidgeY = bestB.floorWorldY + (bestB.h + (bestB.roofH || 0)) * bestB.sc;
      _shelterTmp.inside = Math.abs(lx) < hw && Math.abs(lz) < hl && y < roofY;
    }
    return _shelterTmp;
  }

  /** Push world XZ point strictly outside every building footprint (houses, outpost, castle) so airborne entities cannot pass through open doors or walls. */
  function clampPointOutsideBuilding(b, px, pz, margin) {
    const dx = px - b.spec.x;
    const dz = pz - b.spec.z;
    const lx = dx * b.cosY - dz * b.sinY;
    const lz = dx * b.sinY + dz * b.cosY;

    if (b.kind === 'outpost') {
      const rPad = 17.4 * b.sc + margin;
      const dist = Math.hypot(lx, lz);
      if (dist < rPad) {
        const ang = dist > 1e-4 ? Math.atan2(lz, lx) : 0;
        const nx = Math.cos(ang) * rPad;
        const nz = Math.sin(ang) * rPad;
        return {
          pushed: true,
          x: b.spec.x + nx * b.cosY + nz * b.sinY,
          z: b.spec.z - nx * b.sinY + nz * b.cosY
        };
      }
      const aw = 2.75 * b.sc + margin;
      const alMin = 16.5 * b.sc;
      const alMax = 20.0 * b.sc + margin;
      if (Math.abs(lx) < aw && lz >= alMin && lz < alMax) {
        const pushX = (lx >= 0 ? 1 : -1) * aw;
        return {
          pushed: true,
          x: b.spec.x + pushX * b.cosY + lz * b.sinY,
          z: b.spec.z - pushX * b.sinY + lz * b.cosY
        };
      }
      return null;
    }

    const hw = b.kind === 'castle' ? 21.8 * b.sc + margin : (b.w * 0.5 + 0.35) * b.sc + margin;
    const hl = b.kind === 'castle' ? 22.6 * b.sc + margin : (b.len * 0.5 + 0.35) * b.sc + margin;
    if (Math.abs(lx) < hw && Math.abs(lz) < hl) {
      const penX = hw - Math.abs(lx);
      const penZ = hl - Math.abs(lz);
      let nlx = lx;
      let nlz = lz;
      if (penX < penZ) {
        nlx = (lx >= 0 ? 1 : -1) * hw;
      } else {
        nlz = (lz >= 0 ? 1 : -1) * hl;
      }
      return {
        pushed: true,
        x: b.spec.x + nlx * b.cosY + nlz * b.sinY,
        z: b.spec.z - nlx * b.sinY + nlz * b.cosY
      };
    }
    return null;
  }

  function pushOutsideBuildings(pos, margin = 1.05) {
    let anyPushed = false;
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        const range = (b.kind === 'castle' ? 32.0 : Math.max(b.w, b.len)) * b.sc + margin + 4.0;
        if (Math.hypot(b.spec.x - pos.x, b.spec.z - pos.z) > range) continue;
        const res = clampPointOutsideBuilding(b, pos.x, pos.z, margin);
        if (res && res.pushed) {
          pos.x = res.x;
          pos.z = res.z;
          anyPushed = true;
        }
      }
    }
    return anyPushed;
  }

  function isInsideOrNearBuilding(x, z, margin = 1.05) {
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        const range = (b.kind === 'castle' ? 32.0 : Math.max(b.w, b.len)) * b.sc + margin + 4.0;
        if (Math.hypot(b.spec.x - x, b.spec.z - z) > range) continue;
        if (clampPointOutsideBuilding(b, x, z, margin)) return true;
      }
    }
    return false;
  }

  function getDoorOpenForBuilding(b) {
    return b && b.door ? (b.door.openProgress || 0.0) : 0.0;
  }

  function isPointInBuildingFootprint(b, x, z, margin = 0.0) {
    const dx = x - b.spec.x;
    const dz = z - b.spec.z;
    const lx = (dx * b.cosY - dz * b.sinY) / b.sc;
    const lz = (dx * b.sinY + dz * b.cosY) / b.sc;
    if (b.kind === 'outpost') {
      const inDome = (lx * lx) / ((16.5 - margin) * (16.5 - margin)) + (lz * lz) / ((11.8 - margin) * (11.8 - margin)) <= 1.0;
      const inAirlock = Math.abs(lx) < (2.15 - margin * 0.5) && lz >= 8.2 && lz < 14.5;
      return inDome || inAirlock;
    }
    const wt = Math.max(0.28, b.wt || 0.32);
    const hw = Math.max(0.5, b.w * 0.5 - wt * 0.45 - margin);
    const hl = Math.max(0.5, b.len * 0.5 - wt * 0.45 - margin);
    return Math.abs(lx) < hw && Math.abs(lz) < hl;
  }

  function getBuildingEntryForPoint(x, y, z, maxDist = 36) {
    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        if (Math.hypot(b.spec.x - x, b.spec.z - z) > maxDist) continue;
        if (!isPlayerInsideBuilding(b, x, z, y)) continue;
        const doorOpen = getDoorOpenForBuilding(b) > 0.65;
        let dlx = 0.0;
        let dlz = b.len * 0.5;
        let alx = 0.0;
        let alz = b.len * 0.5 + 2.5;
        if (b.kind === 'outpost') {
          dlx = 0.0;
          dlz = 14.5;
          alx = 0.0;
          alz = 18.0;
        } else if (b.kind === 'castle') {
          dlx = 0.0;
          dlz = b.len * 0.5;
          alx = 0.0;
          alz = b.len * 0.5 + 3.0;
        } else if (b.kind === 'turf_cottage') {
          dlx = -1.15;
          dlz = b.len * 0.5;
          alx = -1.15;
          alz = b.len * 0.5 + 2.4;
        }
        const dw = localToWorldXZ(b, dlx, dlz);
        const aw = localToWorldXZ(b, alx, alz);
        return {
          building: b,
          doorOpen,
          doorX: dw.x,
          doorZ: dw.z,
          approachX: aw.x,
          approachZ: aw.z,
          floorY: b.floorWorldY,
          containsPoint: (qx, qz) => isPointInBuildingFootprint(b, qx, qz, 0.2)
        };
      }
    }
    return null;
  }

  /**
   * Push a ghost out of solid building walls and CLOSED doors, while allowing passage through OPEN doors.
   */
  const _ghostColTmp = [];
  function resolveGhostCollisions(pos, ghostR = 0.55) {
    const cols = getCollidersNear(pos.x, pos.z, 3.2, _ghostColTmp);
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (c.isInterior) continue;
      if (c.doorRef && c.doorRef.openProgress > 0.65) continue;
      if (c.kind === 'box') {
        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const lx = dx * c.cosY - dz * c.sinY;
        const lz = dx * c.sinY + dz * c.cosY;
        const cx = clamp(lx, -c.hx, c.hx);
        const cz = clamp(lz, -c.hz, c.hz);
        const dlx = lx - cx;
        const dlz = lz - cz;
        const dist = Math.hypot(dlx, dlz);
        let plx = 0;
        let plz = 0;
        if (dist > 0.0001 && dist < ghostR) {
          const push = (ghostR - dist) / dist;
          plx = dlx * push;
          plz = dlz * push;
        } else if (dist <= 0.0001) {
          const ox = c.hx - Math.abs(lx);
          const oz = c.hz - Math.abs(lz);
          if (ox < oz) plx = (lx >= 0 ? 1 : -1) * (ox + ghostR);
          else plz = (lz >= 0 ? 1 : -1) * (oz + ghostR);
        }
        if (plx !== 0 || plz !== 0) {
          pos.x += plx * c.cosY + plz * c.sinY;
          pos.z += -plx * c.sinY + plz * c.cosY;
        }
      } else {
        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const d = Math.hypot(dx, dz);
        const minR = c.r + ghostR;
        if (d > 0.001 && d < minR) {
          const push = (minR - d) / d;
          pos.x += dx * push;
          pos.z += dz * push;
        }
      }
    }
  }

  function raySegHitAABB(ox, oy, oz, rdx, rdy, rdz, xMin, xMax, yMin, yMax, zMin, zMax) {
    let tMin = -Infinity;
    let tMax = Infinity;
    const axes = [
      [ox, rdx, xMin, xMax],
      [oy, rdy, yMin, yMax],
      [oz, rdz, zMin, zMax]
    ];
    for (let i = 0; i < 3; i++) {
      const o = axes[i][0], d = axes[i][1], lo = axes[i][2], hi = axes[i][3];
      if (Math.abs(d) < 1e-8) {
        if (o < lo || o > hi) return 2.0;
      } else {
        const inv = 1.0 / d;
        let t1 = (lo - o) * inv;
        let t2 = (hi - o) * inv;
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        if (t1 > tMin) tMin = t1;
        if (t2 < tMax) tMax = t2;
        if (tMin > tMax) return 2.0;
      }
    }
    if (tMax <= 0.002 || tMin > 1.0) return 2.0;
    return Math.max(0.0, tMin);
  }

  function raySegHitPitchedRoof(ox, oy, oz, rdx, rdy, rdz, halfW, halfLen, roofBaseY, roofH) {
    if (roofH <= 0.05) return 2.0;
    let bestT = 2.0;
    for (const side of [-1, 1]) {
      const slope = roofH / halfW;
      const denom = rdy + side * slope * rdx;
      if (Math.abs(denom) < 1e-6) continue;
      const t = (roofBaseY + roofH - oy - side * slope * ox) / denom;
      if (t >= 0.0 && t <= 1.0 && t < bestT) {
        const hx = ox + rdx * t;
        const hz = oz + rdz * t;
        if (hx * side >= -0.05 && Math.abs(hx) <= halfW + 0.25 && Math.abs(hz) <= halfLen + 0.25) {
          bestT = t;
        }
      }
    }
    return bestT;
  }

  /**
   * Raycast building walls, roofs, and closed doors (open doorways remain passable for plasma shots).
   */
  function raycastBuildings(ox, oy, oz, dirX, dirY, dirZ, maxDist) {
    if (maxDist <= 0.001) return null;
    const x1 = ox + dirX * maxDist;
    const y1 = oy + dirY * maxDist;
    const z1 = oz + dirZ * maxDist;
    const midX = 0.5 * (ox + x1);
    const midZ = 0.5 * (oz + z1);
    const halfSpan = maxDist * 0.5;
    let bestT = 2.0;
    let hitBuilding = null;

    for (const cell of activeCells.values()) {
      for (const b of cell.buildings) {
        const bRange = (b.kind === 'castle' ? 32.0 : Math.max(b.w, b.len)) * b.sc + 6.0;
        if (Math.hypot(b.spec.x - midX, b.spec.z - midZ) > halfSpan + bRange) continue;

        const doorOpen = getDoorOpenForBuilding(b) > 0.65;
        const oDx = ox - b.spec.x;
        const oDz = oz - b.spec.z;
        const olx = (oDx * b.cosY - oDz * b.sinY) / b.sc;
        const olz = (oDx * b.sinY + oDz * b.cosY) / b.sc;
        const oly = (oy - b.floorWorldY) / b.sc;

        const eDx = x1 - b.spec.x;
        const eDz = z1 - b.spec.z;
        const elx = (eDx * b.cosY - eDz * b.sinY) / b.sc;
        const elz = (eDx * b.sinY + eDz * b.cosY) / b.sc;
        const ely = (y1 - b.floorWorldY) / b.sc;

        const rdx = elx - olx;
        const rdy = ely - oly;
        const rdz = elz - olz;
        let bBestT = 2.0;

        if (b.kind === 'outpost') {
          // Outpost elliptical dome shell (subtracting the open front airlock doorway cutout)
          const rx = 16.9, ry = 6.38, rz = 12.1;
          const cy = 0.0;
          const oyC = oly - cy;
          const a = (rdx * rdx) / (rx * rx) + (rdy * rdy) / (ry * ry) + (rdz * rdz) / (rz * rz);
          if (a > 1e-8) {
            const qb = 2.0 * ((olx * rdx) / (rx * rx) + (oyC * rdy) / (ry * ry) + (olz * rdz) / (rz * rz));
            const qc = (olx * olx) / (rx * rx) + (oyC * oyC) / (ry * ry) + (olz * olz) / (rz * rz) - 1.0;
            const disc = qb * qb - 4.0 * a * qc;
            if (disc >= 0) {
              const sq = Math.sqrt(disc);
              for (const t of [(-qb - sq) / (2.0 * a), (-qb + sq) / (2.0 * a)]) {
                if (t >= 0.001 && t <= 1.0 && t < bBestT) {
                  const hx = olx + rdx * t;
                  const hy = oly + rdy * t;
                  const hz = olz + rdz * t;
                  const inAirlockCutout = hz > 7.6 && Math.abs(hx) < 2.18 && hy >= -0.3 && hy < 3.05;
                  if (!inAirlockCutout && hy >= -0.3) bBestT = t;
                }
              }
            }
          }
          // Airlock side walls + airlock roof
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, -3.55, -2.16, -0.4, 3.85, 8.6, 14.8));
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, 2.16, 3.55, -0.4, 3.85, 8.6, 14.8));
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, -3.55, 3.55, 3.0, 3.9, 8.6, 14.8));
          // Sliding blast gate blocks when closed
          if (!doorOpen) {
            bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, -2.25, 2.25, -0.4, 3.15, 14.1, 14.85));
          }
        } else {
          const wt = Math.max(0.28, b.wt || 0.34);
          const hw = b.w * 0.5;
          const hl = b.len * 0.5;
          const h = b.h || 3.4;
          const roofH = b.roofH || 0.0;
          const doorX = b.kind === 'turf_cottage' ? -1.15 : 0.0;
          const doorW = b.doorW || 1.6;
          const doorH = b.doorH || 2.3;
          const doorL = doorX - doorW * 0.5;
          const doorR = doorX + doorW * 0.5;

          // Left, Right, Back walls
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, -hw, -hw + wt, -0.4, h, -hl, hl));
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, hw - wt, hw, -0.4, h, -hl, hl));
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, -hw, hw, -0.4, h + roofH, -hl, -hl + wt));

          // Front wall split around doorway (left pier, right pier, lintel/gable above door)
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, -hw, doorL, -0.4, h + roofH, hl - wt, hl));
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, doorR, hw, -0.4, h + roofH, hl - wt, hl));
          bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, doorL, doorR, doorH, h + roofH, hl - wt, hl));

          // Door panel itself blocks plasma when closed; open doorway lets plasma pass cleanly
          if (!doorOpen) {
            bBestT = Math.min(bBestT, raySegHitAABB(olx, oly, olz, rdx, rdy, rdz, doorL, doorR, -0.4, doorH, hl - wt, hl));
          }

          // Pitched roof slopes
          bBestT = Math.min(bBestT, raySegHitPitchedRoof(olx, oly, olz, rdx, rdy, rdz, hw, hl, h, roofH));
        }

        if (bBestT < bestT && bBestT <= 1.0) {
          bestT = bBestT;
          hitBuilding = b;
        }
      }
    }

    if (!hitBuilding || bestT > 1.0) return null;
    const dist = bestT * maxDist;
    return {
      dist,
      x: ox + dirX * dist,
      y: oy + dirY * dist,
      z: oz + dirZ * dist,
      building: hitBuilding
    };
  }

  function finishPrewarm() {
    if (prewarmGroup.parent) {
      scene.remove(prewarmGroup);
      prewarmGeo.dispose();
    }
  }

  return {
    update,
    rebuildAll,
    getCollidersNear,
    getNearestDoor,
    getNearbyDoors,
    toggleNearestDoor,
    getNearestOutpostConsole,
    castNearestConsoleHologram,
    setConsoleHoloHighlight,
    getNearestTable,
    getNearbyTableActions,
    consumeDish,
    getFloorHeightAt,
    getNearestShelterBox,
    getBuildingEntryForPoint,
    resolveGhostCollisions,
    raycastBuildings,
    pushOutsideBuildings,
    isInsideOrNearBuilding,
    clampCameraPos,
    finishPrewarm
  };
}
