import { createPRNG } from "./prng.js";
const SECTOR_SIZE_LY = 120;
const HOME_SYSTEM_SEED = 4219;
const CONSTELLATION_NAMES = [
  "Cygnus",
  "Vela",
  "Carina",
  "Lyra",
  "Draconis",
  "Eridani",
  "Cetus",
  "Ophiuchus",
  "Perseus",
  "Sagitta",
  "Cassiopeia",
  "Aurelia",
  "Hyperion",
  "Kepler",
  "Centauri",
  "Orionis",
  "Andromeda",
  "Aquila",
  "Pegasus",
  "Scorpii",
  "Tauri",
  "Hydrae",
  "Fornax",
  "Nereid"
];
const BLACK_HOLE_NAMES = [
  "Gargantua",
  "Cygnus X-1",
  "Sagittarius A*",
  "V404 Cygni",
  "Abaddon",
  "Acheron",
  "Erebus",
  "Singularity",
  "Kerr Prime",
  "Nyx Horizon"
];
const PULSAR_NAMES = [
  "Vela Pulsar",
  "Crab PSR",
  "Geminga",
  "J0740 Magnetar",
  "Aether PSR",
  "Calvera"
];
const STAR_CLASS_META = {
  O: {
    label: "Class O Blue Hypergiant",
    colorHex: "#cfe6ff",
    coronaColorHex: "#4f9eff",
    tempRange: [31e3, 44e3],
    radiusRange: [13200, 16200],
    massRange: [18, 42],
    muMult: 2.35,
    luminosity: 1.65
  },
  B: {
    label: "Class B Blue-White Giant",
    colorHex: "#dceeff",
    coronaColorHex: "#6eb8ff",
    tempRange: [14e3, 26e3],
    radiusRange: [11100, 13200],
    massRange: [5.5, 14],
    muMult: 1.75,
    luminosity: 1.45
  },
  A: {
    label: "Class A White Star",
    colorHex: "#f5f8ff",
    coronaColorHex: "#a8d1ff",
    tempRange: [7600, 9800],
    radiusRange: [9750, 11400],
    massRange: [1.6, 2.8],
    muMult: 1.4,
    luminosity: 1.25
  },
  F: {
    label: "Class F Yellow-White Star",
    colorHex: "#fff9ed",
    coronaColorHex: "#ffd285",
    tempRange: [6100, 7300],
    radiusRange: [8850, 10200],
    massRange: [1.1, 1.5],
    muMult: 1.2,
    luminosity: 1.15
  },
  G: {
    label: "Class G Solar Star",
    colorHex: "#fff5e0",
    coronaColorHex: "#ffae42",
    tempRange: [5400, 5980],
    radiusRange: [7800, 9300],
    massRange: [0.88, 1.12],
    muMult: 1,
    luminosity: 1
  },
  K: {
    label: "Class K Orange Dwarf",
    colorHex: "#ffe0ba",
    coronaColorHex: "#ff7b29",
    tempRange: [4e3, 5100],
    radiusRange: [6450, 7800],
    massRange: [0.55, 0.85],
    muMult: 0.78,
    luminosity: 0.82
  },
  M: {
    label: "Class M Red Dwarf",
    colorHex: "#ffc09b",
    coronaColorHex: "#e64222",
    tempRange: [2800, 3750],
    radiusRange: [4800, 6150],
    massRange: [0.18, 0.52],
    muMult: 0.54,
    luminosity: 0.65
  },
  RG: {
    label: "Red Supergiant",
    colorHex: "#ffb082",
    coronaColorHex: "#df3816",
    tempRange: [3200, 3900],
    radiusRange: [14700, 18300],
    massRange: [8, 19],
    muMult: 1.9,
    luminosity: 1.35
  },
  WD: {
    label: "White Dwarf Remnant",
    colorHex: "#eaf4ff",
    coronaColorHex: "#7ad7ff",
    tempRange: [12e3, 28e3],
    radiusRange: [2175, 3150],
    massRange: [0.65, 1.35],
    muMult: 0.92,
    luminosity: 0.9
  },
  NS: {
    label: "Millisecond Neutron Pulsar",
    colorHex: "#d8f4ff",
    coronaColorHex: "#38d9ff",
    tempRange: [65e4, 98e4],
    radiusRange: [1425, 1950],
    massRange: [1.45, 2.15],
    muMult: 1.65,
    luminosity: 1.15
  },
  BH: {
    label: "Relativistic Black Hole",
    colorHex: "#ffd08a",
    coronaColorHex: "#ff7d26",
    tempRange: [0, 0],
    radiusRange: [4200, 6300],
    // Schwarzschild event horizon visual radius
    massRange: [14, 120],
    muMult: 3.4,
    luminosity: 1.05
  }
};
function hashSectorCoord(sx, sy, sz, salt = 0) {
  let h = Math.imul(sx + 4096, 374761393) ^ Math.imul(sy + 4096, 668265263) ^ Math.imul(sz + 4096, 2147483647) ^ Math.imul(salt + 17, 1597334677);
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) % 899999 + 1e4;
}
function distanceLightYears(a, b) {
  const dx = a[0] - b[0];
  const dy = a[1] - b[1];
  const dz = a[2] - b[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
function generateUniverseSector(sector) {
  const sectorSeed = hashSectorCoord(sector.x, sector.y, sector.z, 901);
  const rng = createPRNG(sectorSeed);
  const isHomeSector = sector.x === 0 && sector.y === 0 && sector.z === 0;
  const nodes = [];
  const count = 24;
  for (let i = 0; i < count; i++) {
    let spectralClass;
    let seed;
    let name;
    if (isHomeSector && i === 0) {
      seed = HOME_SYSTEM_SEED;
      spectralClass = "G";
      name = "Eridani-122";
    } else if (isHomeSector && i === 1) {
      seed = 88401;
      spectralClass = "BH";
      name = "Gargantua-X1";
    } else if (isHomeSector && i === 2) {
      seed = 77319;
      spectralClass = "NS";
      name = "Vela Pulsar-7";
    } else if (isHomeSector && i === 3) {
      seed = 55210;
      spectralClass = "O";
      name = "Rigel Hyperion";
    } else if (isHomeSector && i === 4) {
      seed = 66104;
      spectralClass = "WD";
      name = "Sirius-B Remnant";
    } else if (isHomeSector && i === 5) {
      seed = 33928;
      spectralClass = "RG";
      name = "Antares-904";
    } else {
      seed = hashSectorCoord(sector.x, sector.y, sector.z, i * 31 + 101);
      const roll = rng();
      if (roll < 0.08) spectralClass = "BH";
      else if (roll < 0.14) spectralClass = "NS";
      else if (roll < 0.21) spectralClass = "WD";
      else if (roll < 0.28) spectralClass = "RG";
      else if (roll < 0.36) spectralClass = "O";
      else if (roll < 0.45) spectralClass = "B";
      else if (roll < 0.55) spectralClass = "A";
      else if (roll < 0.67) spectralClass = "F";
      else if (roll < 0.8) spectralClass = "G";
      else if (roll < 0.91) spectralClass = "K";
      else spectralClass = "M";
      const num = Math.floor(100 + rng() * 899);
      if (spectralClass === "BH") {
        const bhBase = BLACK_HOLE_NAMES[Math.floor(rng() * BLACK_HOLE_NAMES.length)];
        name = `${bhBase}-${num % 99}`;
      } else if (spectralClass === "NS") {
        const psrBase = PULSAR_NAMES[Math.floor(rng() * PULSAR_NAMES.length)];
        name = `${psrBase}-${num % 99}`;
      } else {
        const cName = CONSTELLATION_NAMES[Math.floor(rng() * CONSTELLATION_NAMES.length)];
        name = `${cName}-${num}`;
      }
    }
    const armAngle = i / count * Math.PI * 2 + (rng() - 0.5) * 0.45;
    const armRadius = isHomeSector && i === 0 ? 0 : 12 + Math.pow(rng(), 0.72) * (SECTOR_SIZE_LY * 0.44);
    const localX = Math.cos(armAngle) * armRadius;
    const localZ = Math.sin(armAngle) * armRadius;
    const localY = isHomeSector && i === 0 ? 0 : (rng() - 0.5) * (SECTOR_SIZE_LY * 0.28);
    const galacticPosLy = [
      sector.x * SECTOR_SIZE_LY + localX,
      sector.y * SECTOR_SIZE_LY + localY,
      sector.z * SECTOR_SIZE_LY + localZ
    ];
    const meta = STAR_CLASS_META[spectralClass];
    const solarMasses = meta.massRange[0] + rng() * (meta.massRange[1] - meta.massRange[0]);
    const planetCount = spectralClass === "BH" ? 5 : spectralClass === "NS" ? 4 : 6 + i % 3;
    const dwarfCount = 2 + i % 2;
    const cometCount = 2;
    const asteroidBeltCount = spectralClass === "WD" ? 1 : 2;
    const hasHabitableWorld = spectralClass === "G" || spectralClass === "F" || spectralClass === "K" || spectralClass === "BH" && i % 2 === 1;
    nodes.push({
      id: `sys-${sector.x}_${sector.y}_${sector.z}-${i}`,
      seed,
      name,
      sector: { ...sector },
      galacticPosLy,
      spectralClass,
      classificationLabel: meta.label,
      colorHex: meta.colorHex,
      coronaColorHex: meta.coronaColorHex,
      isBlackHole: spectralClass === "BH",
      isPulsar: spectralClass === "NS",
      planetCount,
      dwarfCount,
      cometCount,
      asteroidBeltCount,
      hasHabitableWorld,
      solarMasses: Number(solarMasses.toFixed(2))
    });
  }
  return nodes;
}
function getHomeStarNode() {
  const sector = generateUniverseSector({ x: 0, y: 0, z: 0 });
  return sector[0];
}
export {
  HOME_SYSTEM_SEED,
  SECTOR_SIZE_LY,
  STAR_CLASS_META,
  distanceLightYears,
  generateUniverseSector,
  getHomeStarNode,
  hashSectorCoord
};
