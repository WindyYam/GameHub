import { createPRNG } from "./prng.js";
import { getHomeStarNode, HOME_SYSTEM_SEED, STAR_CLASS_META } from "./universe.js";
const SYSTEM_PREFIXES = [
  "Kepler",
  "Cygnus",
  "Vela",
  "Helios",
  "Aurelia",
  "Lyra",
  "Draconis",
  "Cetus",
  "Carina",
  "Hyperion",
  "Eridani",
  "Ophiuchus"
];
const PLANET_NAMES = [
  ["Aether", "Veridia", "Solis", "Thalassa", "Tierra", "Pelagia"],
  ["Khamsin", "Dune", "Ochre", "Cinder", "Sirocco", "Arakis"],
  ["Borealis", "Glacis", "Niflheim", "Cryos", "Vostok", "Rime"],
  ["Ignis", "Hephaestus", "Caldera", "Basalt", "Pyros", "Obsidia"],
  ["Caelum", "Aegis", "Kronos", "Zephyr", "Jovian", "Aureus"],
  ["Selene", "Charon", "Phobos", "Iapetus", "Vesta", "Tethys"],
  ["Coralis", "Oceana", "Nereid", "Atoll", "Pelagos", "Maris"],
  ["Sylva", "Verdant", "Eden", "Canopy", "Viridis", "Lumen"],
  ["Neptunia", "Cerulea", "Aurelia", "Saphira", "Zephyrus", "Boreas"]
];
const DWARF_NAMES = [
  "Pluto-V",
  "Eris-X",
  "Sedna-9",
  "Makemake",
  "Haumea",
  "Quaoar",
  "Orcus",
  "Gonggong"
];
const COMET_NAMES = [
  "Halley-K1",
  "Hale-Bopp IV",
  "Neowise-C7",
  "Hyakutake",
  "Churyumov-67P",
  "Encke-R3",
  "Shoemaker-9",
  "Tempel-1"
];
const ASTEROID_NAMES = [
  "Psyche-16",
  "Vesta-IX",
  "Ceres-Prime",
  "Pallas-4",
  "Hygiea-8",
  "Eros-7",
  "Juno-B",
  "Davida-3"
];
function makeBiomeConfig(biome, rng, radius, seed) {
  switch (biome) {
    case "terrestrial": {
      const pressure = 0.96 + rng() * 0.05;
      const heightRatio = 0.08 + rng() * 0.02;
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * heightRatio,
          surfacePressureAtm: Number(pressure.toFixed(2)),
          scaleHeight: radius * (0.015 + pressure * 3e-3),
          rayleighColor: [0.22, 0.54, 1],
          mieColor: [1, 0.72, 0.44],
          cloudCoverage: 0.44 + rng() * 0.14,
          cloudAltitude: radius * 0.02,
          cloudTint: [0.96, 0.98, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.018,
          oceanLevel: -0.02,
          hasOcean: true,
          oceanColor: [0.02, 0.12, 0.3],
          lowColor: [0.1, 0.24, 0.11],
          midColor: [0.24, 0.3, 0.16],
          highColor: [0.34, 0.32, 0.29],
          peakColor: [0.9, 0.92, 0.95],
          craterDensity: 0.05,
          ridgeSharpness: 0.78,
          roughnessBase: 0.84
        }
      };
    }
    case "ocean_archipelago": {
      const pressure = 1.82 + rng() * 0.72;
      const heightRatio = 0.115 + rng() * 0.025;
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * heightRatio,
          surfacePressureAtm: Number(pressure.toFixed(2)),
          scaleHeight: radius * (0.02 + pressure * 3e-3),
          rayleighColor: [0.14, 0.74, 0.94],
          mieColor: [1, 0.84, 0.56],
          cloudCoverage: 0.5 + rng() * 0.16,
          cloudAltitude: radius * 0.021,
          cloudTint: [0.95, 0.99, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.016,
          oceanLevel: 0.18 + rng() * 0.08,
          hasOcean: true,
          oceanColor: [0.01, 0.22, 0.38],
          lowColor: [0.68, 0.62, 0.44],
          midColor: [0.08, 0.34, 0.18],
          highColor: [0.22, 0.24, 0.22],
          peakColor: [0.76, 0.78, 0.82],
          craterDensity: 0.02,
          ridgeSharpness: 0.84,
          roughnessBase: 0.78
        }
      };
    }
    case "emerald_jungle": {
      const pressure = 2.55 + rng() * 1.05;
      const heightRatio = 0.135 + rng() * 0.028;
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * heightRatio,
          surfacePressureAtm: Number(pressure.toFixed(2)),
          scaleHeight: radius * (0.022 + pressure * 3e-3),
          rayleighColor: [0.2, 0.8, 0.68],
          mieColor: [0.98, 0.68, 0.82],
          cloudCoverage: 0.48 + rng() * 0.16,
          cloudAltitude: radius * 0.022,
          cloudTint: [0.92, 1, 0.96]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.02,
          oceanLevel: -0.06,
          hasOcean: true,
          oceanColor: [0.02, 0.24, 0.28],
          lowColor: [0.04, 0.24, 0.16],
          midColor: [0.12, 0.38, 0.22],
          highColor: [0.28, 0.32, 0.24],
          peakColor: [0.72, 0.86, 0.78],
          craterDensity: 0.04,
          ridgeSharpness: 0.82,
          roughnessBase: 0.82
        }
      };
    }
    case "arid_canyon": {
      const pressure = 0.18 + rng() * 0.2;
      const heightRatio = 0.052 + rng() * 0.014;
      const hasOasisSea = rng() < 0.48;
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * heightRatio,
          surfacePressureAtm: Number(pressure.toFixed(2)),
          scaleHeight: radius * 0.012,
          rayleighColor: [0.84, 0.48, 0.3],
          mieColor: [1, 0.68, 0.38],
          cloudCoverage: 0.12 + rng() * 0.1,
          cloudAltitude: radius * 0.016,
          cloudTint: [0.95, 0.82, 0.7]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.024,
          oceanLevel: hasOasisSea ? -0.28 : -1,
          hasOcean: hasOasisSea,
          oceanColor: [0.02, 0.18, 0.22],
          lowColor: [0.56, 0.31, 0.18],
          midColor: [0.68, 0.41, 0.24],
          highColor: [0.48, 0.26, 0.16],
          peakColor: [0.79, 0.65, 0.52],
          craterDensity: 0.42,
          ridgeSharpness: 0.86,
          roughnessBase: 0.9
        }
      };
    }
    case "cryogenic": {
      const pressure = 0.38 + rng() * 0.48;
      const heightRatio = 0.066 + rng() * 0.02;
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * heightRatio,
          surfacePressureAtm: Number(pressure.toFixed(2)),
          scaleHeight: radius * 0.014,
          rayleighColor: [0.44, 0.74, 1],
          mieColor: [0.78, 0.92, 1],
          cloudCoverage: 0.3 + rng() * 0.18,
          cloudAltitude: radius * 0.018,
          cloudTint: [0.88, 0.95, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.02,
          oceanLevel: -0.14,
          hasOcean: true,
          oceanColor: [0.04, 0.2, 0.34],
          lowColor: [0.58, 0.71, 0.82],
          midColor: [0.74, 0.83, 0.91],
          highColor: [0.42, 0.52, 0.64],
          peakColor: [0.93, 0.96, 0.99],
          craterDensity: 0.24,
          ridgeSharpness: 0.72,
          roughnessBase: 0.48
        }
      };
    }
    case "volcanic": {
      const pressure = 1.95 + rng() * 1.15;
      const heightRatio = 0.11 + rng() * 0.025;
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * heightRatio,
          surfacePressureAtm: Number(pressure.toFixed(2)),
          scaleHeight: radius * 0.018,
          rayleighColor: [0.92, 0.34, 0.14],
          mieColor: [1, 0.56, 0.2],
          cloudCoverage: 0.28,
          cloudAltitude: radius * 0.018,
          cloudTint: [0.68, 0.52, 0.46]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.026,
          oceanLevel: -0.26,
          hasOcean: true,
          oceanColor: [0.95, 0.26, 0.04],
          lowColor: [0.14, 0.12, 0.12],
          midColor: [0.22, 0.19, 0.18],
          highColor: [0.36, 0.28, 0.24],
          peakColor: [0.64, 0.38, 0.22],
          craterDensity: 0.35,
          ridgeSharpness: 0.94,
          roughnessBase: 0.86
        }
      };
    }
    case "barren_crater":
      return {
        landable: true,
        atmosphere: {
          enabled: false,
          height: 0,
          surfacePressureAtm: 0,
          scaleHeight: 1,
          rayleighColor: [0.4, 0.4, 0.45],
          mieColor: [0.5, 0.5, 0.5],
          cloudCoverage: 0,
          cloudAltitude: 0,
          cloudTint: [1, 1, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.042,
          oceanLevel: -1,
          hasOcean: false,
          oceanColor: [0, 0, 0],
          lowColor: [0.28, 0.28, 0.3],
          midColor: [0.44, 0.44, 0.46],
          highColor: [0.58, 0.57, 0.55],
          peakColor: [0.74, 0.74, 0.76],
          craterDensity: 0.82,
          ridgeSharpness: 0.65,
          roughnessBase: 0.94
        }
      };
    case "dwarf_ice":
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * 0.075,
          surfacePressureAtm: 0.035,
          scaleHeight: radius * 0.025,
          rayleighColor: [0.48, 0.68, 0.95],
          mieColor: [0.85, 0.72, 0.62],
          cloudCoverage: 0,
          cloudAltitude: 0,
          cloudTint: [0.9, 0.94, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.058,
          oceanLevel: -1,
          hasOcean: false,
          oceanColor: [0, 0, 0],
          lowColor: [0.44, 0.25, 0.21],
          // Pluto-like tholin plains
          midColor: [0.68, 0.57, 0.49],
          highColor: [0.82, 0.85, 0.89],
          // Nitrogen ice highlands
          peakColor: [0.94, 0.96, 1],
          craterDensity: 0.56,
          ridgeSharpness: 0.76,
          roughnessBase: 0.68
        }
      };
    case "comet_nucleus":
      return {
        landable: true,
        atmosphere: {
          enabled: false,
          height: 0,
          surfacePressureAtm: 0,
          scaleHeight: 1,
          rayleighColor: [0.4, 0.85, 1],
          mieColor: [0.7, 0.95, 1],
          cloudCoverage: 0,
          cloudAltitude: 0,
          cloudTint: [1, 1, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.135,
          oceanLevel: -1,
          hasOcean: false,
          oceanColor: [0, 0, 0],
          lowColor: [0.16, 0.19, 0.24],
          // Carbonaceous dust
          midColor: [0.28, 0.35, 0.44],
          highColor: [0.58, 0.75, 0.88],
          // Exposed water-ice jets
          peakColor: [0.88, 0.97, 1],
          craterDensity: 0.66,
          ridgeSharpness: 0.94,
          roughnessBase: 0.76
        }
      };
    case "metallic_asteroid":
      return {
        landable: true,
        atmosphere: {
          enabled: false,
          height: 0,
          surfacePressureAtm: 0,
          scaleHeight: 1,
          rayleighColor: [0.4, 0.4, 0.45],
          mieColor: [0.5, 0.5, 0.5],
          cloudCoverage: 0,
          cloudAltitude: 0,
          cloudTint: [1, 1, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 0.145,
          oceanLevel: -1,
          hasOcean: false,
          oceanColor: [0, 0, 0],
          lowColor: [0.22, 0.21, 0.2],
          midColor: [0.39, 0.37, 0.34],
          // Iron-nickel silicate
          highColor: [0.58, 0.55, 0.5],
          peakColor: [0.76, 0.73, 0.69],
          craterDensity: 0.88,
          ridgeSharpness: 0.9,
          roughnessBase: 0.62
        }
      };
    case "ringed_ice_giant":
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * 0.14,
          surfacePressureAtm: 18,
          scaleHeight: radius * 0.034,
          rayleighColor: [0.22, 0.62, 1],
          mieColor: [0.58, 0.88, 1],
          cloudCoverage: 0.76,
          cloudAltitude: radius * 0.016,
          cloudTint: [0.78, 0.92, 1]
        },
        terrain: {
          seed,
          maxElevation: radius * 4e-3,
          oceanLevel: -1,
          hasOcean: false,
          oceanColor: [0, 0, 0],
          lowColor: [0.08, 0.24, 0.58],
          midColor: [0.16, 0.44, 0.78],
          highColor: [0.34, 0.68, 0.92],
          peakColor: [0.78, 0.93, 1],
          craterDensity: 0,
          ridgeSharpness: 0.1,
          roughnessBase: 0.55,
          // Solid icy-rock core beneath the methane cloud deck
          coreColor: [0.4, 0.5, 0.6]
        }
      };
    case "gas_giant":
    default:
      return {
        landable: true,
        atmosphere: {
          enabled: true,
          height: radius * 0.13,
          surfacePressureAtm: 20,
          scaleHeight: radius * 0.032,
          rayleighColor: [0.76, 0.62, 0.44],
          mieColor: [0.96, 0.84, 0.65],
          cloudCoverage: 0.82,
          cloudAltitude: radius * 0.015,
          cloudTint: [0.94, 0.86, 0.72]
        },
        terrain: {
          seed,
          maxElevation: radius * 4e-3,
          oceanLevel: -1,
          hasOcean: false,
          oceanColor: [0, 0, 0],
          lowColor: [0.58, 0.44, 0.31],
          midColor: [0.76, 0.64, 0.49],
          highColor: [0.46, 0.36, 0.28],
          peakColor: [0.89, 0.82, 0.7],
          craterDensity: 0,
          ridgeSharpness: 0.1,
          roughnessBase: 0.65,
          // Solid rocky-metallic core beneath the ammonia cloud deck
          coreColor: [0.36, 0.3, 0.24]
        }
      };
  }
}
function getBiomeLineupForStar(spectralClass) {
  if (spectralClass === "BH") {
    return [
      "volcanic",
      "ocean_archipelago",
      // Gargantua Miller-style tidal ocean world
      "cryogenic",
      // Mann-style frozen frontier world
      "arid_canyon",
      "gas_giant",
      "ringed_ice_giant"
    ];
  }
  if (spectralClass === "NS" || spectralClass === "WD") {
    return [
      "volcanic",
      "arid_canyon",
      "cryogenic",
      "barren_crater",
      "ringed_ice_giant",
      "gas_giant"
    ];
  }
  if (spectralClass === "O" || spectralClass === "B" || spectralClass === "RG") {
    return [
      "volcanic",
      "arid_canyon",
      "ocean_archipelago",
      "emerald_jungle",
      "gas_giant",
      "ringed_ice_giant",
      "cryogenic"
    ];
  }
  return [
    "volcanic",
    "terrestrial",
    "ocean_archipelago",
    "arid_canyon",
    "gas_giant",
    "emerald_jungle",
    "ringed_ice_giant",
    "cryogenic"
  ];
}
// Spreads each body's ascending node around the star (golden-angle step) so the
// orbital planes don't all share one line of nodes. Deterministic; doesn't consume the PRNG.
function nodeAngleForIndex(idx) {
  return (idx * 2.399963229728653) % (Math.PI * 2);
}
function rotateAboutY(v, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}
function generateSolarSystem(seedOrNode) {
  let node = null;
  let seed;
  if (typeof seedOrNode === "number") {
    seed = seedOrNode;
    if (seed === HOME_SYSTEM_SEED) {
      node = getHomeStarNode();
    }
  } else {
    node = seedOrNode;
    seed = seedOrNode.seed;
  }
  const rng = createPRNG(seed);
  let spectralClass;
  let systemName;
  let sector;
  let galacticPosLy;
  let systemId;
  if (node) {
    spectralClass = node.spectralClass;
    systemName = node.name;
    sector = { ...node.sector };
    galacticPosLy = [...node.galacticPosLy];
    systemId = node.id;
  } else {
    const classes = ["G", "F", "K", "M", "A", "B", "O", "RG", "WD", "NS", "BH"];
    spectralClass = classes[Math.floor(rng() * classes.length)];
    const prefix = SYSTEM_PREFIXES[Math.floor(rng() * SYSTEM_PREFIXES.length)];
    const catalogNum = Math.floor(100 + rng() * 899);
    systemName = `${prefix}-${catalogNum}`;
    sector = { x: 0, y: 0, z: 0 };
    galacticPosLy = [0, 0, 0];
    systemId = `sys-seed-${seed}`;
  }
  const starSpec = STAR_CLASS_META[spectralClass];
  const isBlackHole = spectralClass === "BH";
  const isPulsar = spectralClass === "NS";
  const starRadius = starSpec.radiusRange[0] + rng() * (starSpec.radiusRange[1] - starSpec.radiusRange[0]);
  const starMu = 126e5 * starSpec.muMult;
  const solarMasses = node?.solarMasses ?? Number(
    (starSpec.massRange[0] + rng() * (starSpec.massRange[1] - starSpec.massRange[0])).toFixed(2)
  );
  const safeOrbitRadius = isBlackHole ? starRadius * 9.8 : isPulsar ? starRadius * 9.5 : starRadius * 3.6;
  const star = {
    name: isBlackHole ? `${systemName} Singularity` : isPulsar ? `${systemName} Core` : `${systemName} Prime`,
    spectralClass,
    classificationLabel: starSpec.label,
    isBlackHole,
    isPulsar,
    radius: starRadius,
    safeOrbitRadius,
    mu: starMu,
    colorHex: starSpec.colorHex,
    coronaColorHex: starSpec.coronaColorHex,
    accretionInnerHex: isBlackHole ? "#fff5dc" : isPulsar ? "#d4f6ff" : void 0,
    accretionOuterHex: isBlackHole ? "#ff5b14" : isPulsar ? "#2d8bff" : void 0,
    hasRelativisticJets: isBlackHole || isPulsar,
    temperatureK: Math.round(
      starSpec.tempRange[0] + rng() * (starSpec.tempRange[1] - starSpec.tempRange[0])
    ),
    solarMasses,
    luminosity: starSpec.luminosity
  };
  const biomeOrder = getBiomeLineupForStar(spectralClass);
  const baseOrbitDistances = [70500, 115500, 153e3, 199500, 276e3, 354e3, 444e3, 540e3];
  const curatedPhases = [0.22, 0.55, 0.69, 0.41, 0.64, 0.85, 0.34, 1.12];
  const planets = [];
  for (let i = 0; i < biomeOrder.length; i++) {
    const biome = biomeOrder[i];
    const namePool = PLANET_NAMES[i % PLANET_NAMES.length];
    const planetName = namePool[Math.floor(rng() * namePool.length)];
    const planetId = `planet-${i}`;
    let radius = 975 + rng() * 325;
    let surfaceGravity = 8.6 + rng() * 2.4;
    if (biome === "volcanic") {
      radius = 775 + rng() * 188;
      surfaceGravity = 7.4 + rng() * 1.8;
    } else if (biome === "terrestrial") {
      radius = 1350 + rng() * 275;
      surfaceGravity = 9.81;
    } else if (biome === "ocean_archipelago") {
      radius = 1200 + rng() * 238;
      surfaceGravity = 9.2;
    } else if (biome === "emerald_jungle") {
      radius = 1450 + rng() * 275;
      surfaceGravity = 10.6;
    } else if (biome === "arid_canyon") {
      radius = 1025 + rng() * 225;
      surfaceGravity = 6.4 + rng() * 1.4;
    } else if (biome === "gas_giant") {
      radius = 3200 + rng() * 600;
      surfaceGravity = 22.5;
    } else if (biome === "ringed_ice_giant") {
      radius = 2650 + rng() * 475;
      surfaceGravity = 16.4;
    } else if (biome === "cryogenic") {
      radius = 1050 + rng() * 262;
      surfaceGravity = 7.8 + rng() * 1.5;
    } else if (biome === "barren_crater") {
      radius = 850 + rng() * 200;
      surfaceGravity = 4.6 + rng() * 1.1;
    }
    const mu = surfaceGravity / 1e3 * radius * radius;
    const orbitRadius = baseOrbitDistances[i] * (0.96 + rng() * 0.08);
    const orbitEccentricity = i === 1 ? 0.012 : 0.018 + rng() * 0.045;
    const orbitInclination = (rng() - 0.5) * 0.5;
    const orbitNodeAngle = nodeAngleForIndex(planets.length);
    const orbitPhase0 = i === 1 ? 0.55 : curatedPhases[i] + (rng() - 0.5) * 0.08;
    const orbitalSpeed = Math.sqrt(star.mu / orbitRadius);
    const orbitalPeriod = 2 * Math.PI * orbitRadius / orbitalSpeed;
    const soiRadius = Math.max(radius * 9.5, orbitRadius * 0.068);
    const biomeCfg = makeBiomeConfig(biome, rng, radius, seed + (i + 1) * 7919);
    const hasRings = biome === "gas_giant" || biome === "ringed_ice_giant" || biome === "emerald_jungle" && rng() > 0.3 || biome === "cryogenic" && rng() > 0.4;
    const rings = {
      enabled: hasRings,
      innerRadius: biome === "ringed_ice_giant" ? 1.35 : 1.44,
      outerRadius: biome === "gas_giant" ? 2.65 : biome === "ringed_ice_giant" ? 2.45 : 2.05,
      tiltRad: biome === "gas_giant" ? 0.36 : biome === "ringed_ice_giant" ? 0.48 : 0.24,
      colorInner: biome === "gas_giant" ? "#e2caa3" : biome === "ringed_ice_giant" ? "#92dcff" : biome === "emerald_jungle" ? "#a6e3d0" : "#b4d8f2",
      colorOuter: biome === "gas_giant" ? "#8c7254" : biome === "ringed_ice_giant" ? "#3b74b8" : "#5f87a8",
      opacity: biome === "gas_giant" ? 0.82 : biome === "ringed_ice_giant" ? 0.76 : 0.48
    };
    planets.push({
      id: planetId,
      name: planetName,
      category: "planet",
      biome,
      landable: biomeCfg.landable,
      radius,
      mu,
      surfaceGravity,
      soiRadius,
      orbitRadius,
      orbitEccentricity,
      orbitInclination,
      orbitNodeAngle,
      orbitPhase0,
      orbitalSpeed,
      orbitalPeriod,
      rotationPeriod: 960 + rng() * 960,
      axialTilt: (rng() - 0.5) * 0.32,
      parentId: null,
      atmosphere: biomeCfg.atmosphere,
      rings,
      terrain: biomeCfg.terrain
    });
    if (i === 1 || biome === "gas_giant" || biome === "ringed_ice_giant") {
      const moonIdx = planets.length;
      const moonNames = PLANET_NAMES[5];
      const moonName = moonNames[moonIdx % moonNames.length];
      const moonBiome = i === 1 ? "barren_crater" : biome === "gas_giant" ? "volcanic" : "cryogenic";
      const moonRadius = i === 1 ? 385 + rng() * 80 : 525 + rng() * 120;
      const moonGravity = moonBiome === "barren_crater" ? 2.2 : 4.1;
      const moonMu = moonGravity / 1e3 * moonRadius * moonRadius;
      const moonOrbitRadius = i === 1 ? radius * 4.2 : radius * 3.9;
      const moonSpeed = Math.sqrt(mu / moonOrbitRadius);
      const moonPeriod = 2 * Math.PI * moonOrbitRadius / moonSpeed;
      const moonCfg = makeBiomeConfig(moonBiome, rng, moonRadius, seed + moonIdx * 13001);
      planets.push({
        id: `moon-${planetId}`,
        name: moonName,
        category: "moon",
        biome: moonBiome,
        landable: true,
        radius: moonRadius,
        mu: moonMu,
        surfaceGravity: moonGravity,
        soiRadius: moonRadius * 4.8,
        orbitRadius: moonOrbitRadius,
        orbitEccentricity: 0.015,
        orbitInclination: (moonIdx % 2 === 0 ? 1 : -1) * (0.12 + rng() * 0.08),
        orbitNodeAngle: nodeAngleForIndex(moonIdx),
        orbitPhase0: i === 1 ? 2.05 : 1.15,
        orbitalSpeed: moonSpeed,
        orbitalPeriod: moonPeriod,
        rotationPeriod: moonPeriod,
        axialTilt: 0.05,
        parentId: planetId,
        atmosphere: moonCfg.atmosphere,
        rings: {
          enabled: false,
          innerRadius: 1.5,
          outerRadius: 2,
          tiltRad: 0,
          colorInner: "#ffffff",
          colorOuter: "#888888",
          opacity: 0
        },
        terrain: moonCfg.terrain
      });
    }
  }
  const asteroidBelts = [
    {
      id: "belt-main",
      name: `${systemName} Main Belt`,
      innerRadiusKm: 217500,
      outerRadiusKm: 250500,
      thicknessKm: 6500,
      count: 340,
      composition: rng() > 0.42 ? "rocky" : "metallic",
      seed: seed + 5101
    }
  ];
  if (spectralClass !== "WD") {
    asteroidBelts.push({
      id: "belt-kuiper",
      name: `${systemName} Kuiper Belt`,
      innerRadiusKm: 588e3,
      outerRadiusKm: 732e3,
      thicknessKm: 16e3,
      count: 380,
      composition: "icy",
      seed: seed + 9203
    });
  }
  const majorAsteroidCount = 2;
  for (let a = 0; a < majorAsteroidCount; a++) {
    const astName = ASTEROID_NAMES[(Math.floor(rng() * ASTEROID_NAMES.length) + a * 3) % ASTEROID_NAMES.length];
    const astRadius = 70 + rng() * 55;
    const astGravity = 0.85 + rng() * 0.7;
    const astMu = astGravity / 1e3 * astRadius * astRadius;
    const orbitRadius = 226500 + a * 14400 + (rng() - 0.5) * 5400;
    const orbitalSpeed = Math.sqrt(star.mu / orbitRadius);
    const orbitalPeriod = 2 * Math.PI * orbitRadius / orbitalSpeed;
    const astCfg = makeBiomeConfig("metallic_asteroid", rng, astRadius, seed + (a + 1) * 31337);
    planets.push({
      id: `asteroid-${a}`,
      name: astName,
      category: "asteroid",
      biome: "metallic_asteroid",
      landable: true,
      radius: astRadius,
      mu: astMu,
      surfaceGravity: astGravity,
      soiRadius: Math.max(astRadius * 14, 1800),
      orbitRadius,
      orbitEccentricity: 0.04 + rng() * 0.06,
      orbitInclination: (rng() - 0.5) * 0.36,
      orbitNodeAngle: nodeAngleForIndex(planets.length),
      orbitPhase0: 0.45 + a * 2.4 + rng() * 0.4,
      orbitalSpeed,
      orbitalPeriod,
      rotationPeriod: 420 + rng() * 580,
      axialTilt: 0.35 + rng() * 0.5,
      parentId: null,
      atmosphere: astCfg.atmosphere,
      rings: {
        enabled: false,
        innerRadius: 1.5,
        outerRadius: 2,
        tiltRad: 0,
        colorInner: "#ffffff",
        colorOuter: "#888888",
        opacity: 0
      },
      terrain: astCfg.terrain
    });
  }
  const dwarfCount = node?.dwarfCount ?? 2;
  for (let d = 0; d < dwarfCount; d++) {
    const dwarfName = DWARF_NAMES[(Math.floor(rng() * DWARF_NAMES.length) + d * 2) % DWARF_NAMES.length];
    const dwarfRadius = 240 + rng() * 120;
    const dwarfGravity = 1.4 + rng() * 0.9;
    const dwarfMu = dwarfGravity / 1e3 * dwarfRadius * dwarfRadius;
    const orbitRadius = 624e3 + d * 72e3 + rng() * 24e3;
    const orbitalSpeed = Math.sqrt(star.mu / orbitRadius);
    const orbitalPeriod = 2 * Math.PI * orbitRadius / orbitalSpeed;
    const dwarfCfg = makeBiomeConfig("dwarf_ice", rng, dwarfRadius, seed + (d + 1) * 44221);
    planets.push({
      id: `dwarf-${d}`,
      name: dwarfName,
      category: "dwarf_planet",
      biome: "dwarf_ice",
      landable: true,
      radius: dwarfRadius,
      mu: dwarfMu,
      surfaceGravity: dwarfGravity,
      soiRadius: Math.max(dwarfRadius * 11, 3750),
      orbitRadius,
      orbitEccentricity: 0.13 + rng() * 0.12,
      orbitInclination: (d % 2 === 0 ? 1 : -1) * (0.2 + rng() * 0.14),
      orbitNodeAngle: nodeAngleForIndex(planets.length),
      orbitPhase0: 0.8 + d * 2.1 + rng() * 0.4,
      orbitalSpeed,
      orbitalPeriod,
      rotationPeriod: 2200 + rng() * 2600,
      axialTilt: 0.42 + rng() * 0.4,
      parentId: null,
      atmosphere: dwarfCfg.atmosphere,
      rings: {
        enabled: false,
        innerRadius: 1.5,
        outerRadius: 2,
        tiltRad: 0,
        colorInner: "#ffffff",
        colorOuter: "#888888",
        opacity: 0
      },
      terrain: dwarfCfg.terrain
    });
  }
  const cometCount = node?.cometCount ?? 2;
  for (let c = 0; c < cometCount; c++) {
    const cometName = COMET_NAMES[(Math.floor(rng() * COMET_NAMES.length) + c * 3) % COMET_NAMES.length];
    const cometRadius = 80 + rng() * 35;
    const cometGravity = 0.72 + rng() * 0.35;
    const cometMu = cometGravity / 1e3 * cometRadius * cometRadius;
    const orbitRadius = 312e3 + c * 126e3 + rng() * 36e3;
    const eccentricity = 0.52 + rng() * 0.14;
    const orbitalSpeed = Math.sqrt(star.mu / orbitRadius);
    const orbitalPeriod = 2 * Math.PI * orbitRadius / orbitalSpeed;
    const cometCfg = makeBiomeConfig("comet_nucleus", rng, cometRadius, seed + (c + 1) * 65537);
    planets.push({
      id: `comet-${c}`,
      name: cometName,
      category: "comet",
      biome: "comet_nucleus",
      landable: true,
      radius: cometRadius,
      mu: cometMu,
      surfaceGravity: cometGravity,
      soiRadius: Math.max(cometRadius * 16, 2200),
      orbitRadius,
      orbitEccentricity: eccentricity,
      orbitInclination: (c % 2 === 0 ? 1 : -1) * (0.18 + rng() * 0.14),
      orbitNodeAngle: nodeAngleForIndex(planets.length),
      // Place comet-0 near perihelion approach so its luminous tail is immediately dramatic!
      orbitPhase0: c === 0 ? 0.38 : 2.35 + rng() * 0.6,
      orbitalSpeed,
      orbitalPeriod,
      rotationPeriod: 520 + rng() * 440,
      axialTilt: 0.4 + rng() * 0.5,
      parentId: null,
      atmosphere: cometCfg.atmosphere,
      rings: {
        enabled: false,
        innerRadius: 1.5,
        outerRadius: 2,
        tiltRad: 0,
        colorInner: "#ffffff",
        colorOuter: "#888888",
        opacity: 0
      },
      terrain: cometCfg.terrain,
      cometTail: {
        enabled: true,
        comaRadius: 2.9,
        tailLengthKm: 4800 + rng() * 2000,
        ionColorHex: c === 0 ? "#4be0ff" : "#74c6ff",
        dustColorHex: c === 0 ? "#ffe1ad" : "#ffd29d"
      }
    });
  }
  return {
    seed,
    id: systemId,
    name: systemName,
    sector,
    galacticPosLy,
    star,
    planets,
    asteroidBelts
  };
}
function getBodyStateAtTime(planet, allPlanets, simTimeS) {
  const meanMotion = 2 * Math.PI / planet.orbitalPeriod;
  const rawM = planet.orbitPhase0 + meanMotion * simTimeS;
  const M = Math.atan2(Math.sin(rawM), Math.cos(rawM));
  const e = planet.orbitEccentricity;
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 8; i++) {
    const f = E - e * Math.sin(E) - M;
    const fp = 1 - e * Math.cos(E);
    E -= f / Math.max(1e-6, fp);
  }
  const cosE = Math.cos(E);
  const sinE = Math.sin(E);
  const a = planet.orbitRadius;
  const b = a * Math.sqrt(Math.max(1e-6, 1 - e * e));
  const xOrb = a * (cosE - e);
  const zOrb = b * sinE;
  const cosI = Math.cos(planet.orbitInclination);
  const sinI = Math.sin(planet.orbitInclination);
  // Tilt the orbit by its inclination about the X axis, then rotate the whole plane
  // around the star's Y axis by the ascending-node angle so each orbit has its own tilt direction.
  const node = planet.orbitNodeAngle ?? 0;
  const dEdt = meanMotion / Math.max(1e-6, 1 - e * cosE);
  const vxOrb = -a * sinE * dEdt;
  const vzOrb = b * cosE * dEdt;
  const position = rotateAboutY([xOrb, zOrb * sinI, zOrb * cosI], node);
  const velocity = rotateAboutY([vxOrb, vzOrb * sinI, vzOrb * cosI], node);
  if (planet.parentId) {
    const parent = allPlanets.find((p) => p.id === planet.parentId);
    if (parent) {
      const parentState = getBodyStateAtTime(parent, allPlanets, simTimeS);
      for (let k = 0; k < 3; k++) {
        position[k] += parentState.position[k];
        velocity[k] += parentState.velocity[k];
      }
    }
  }
  return { position, velocity };
}
function getBodyRotationQuat(planet, simTimeS) {
  const period = Math.max(1, planet.rotationPeriod || 1800);
  const spin = simTimeS / period * Math.PI * 2;
  const tilt = planet.axialTilt || 0;
  const tz = Math.sin(tilt * 0.5);
  const tw = Math.cos(tilt * 0.5);
  const sy = Math.sin(spin * 0.5);
  const sw = Math.cos(spin * 0.5);
  return [-tz * sy, tw * sy, tz * sw, tw * sw];
}
function rotateVecByQuat(q, v) {
  const qx = q[0];
  const qy = q[1];
  const qz = q[2];
  const qw = q[3];
  const vx = v[0];
  const vy = v[1];
  const vz = v[2];
  const tx = 2 * (qy * vz - qz * vy);
  const ty = 2 * (qz * vx - qx * vz);
  const tz = 2 * (qx * vy - qy * vx);
  return [
    vx + qw * tx + (qy * tz - qz * ty),
    vy + qw * ty + (qz * tx - qx * tz),
    vz + qw * tz + (qx * ty - qy * tx)
  ];
}
function rotateBodyLocalToWorld(planet, simTimeS, localVec) {
  return rotateVecByQuat(getBodyRotationQuat(planet, simTimeS), localVec);
}
function worldToBodyLocal(planet, simTimeS, worldVec) {
  const q = getBodyRotationQuat(planet, simTimeS);
  return rotateVecByQuat([-q[0], -q[1], -q[2], q[3]], worldVec);
}
export {
  generateSolarSystem,
  getBodyRotationQuat,
  getBodyStateAtTime,
  rotateBodyLocalToWorld,
  worldToBodyLocal
};
