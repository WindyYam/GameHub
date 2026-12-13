function smoothstep(edge0, edge1, x) {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}
function computeTerrainLodMorph(altitudeKm, planetRadiusKm) {
  const R = Math.max(20, planetRadiusKm);
  const alt = Math.max(0, altitudeKm);
  const mesoOuterAlt = Math.min(185, Math.max(36, R * 0.92));
  const mesoFullAlt = Math.min(48, mesoOuterAlt * 0.34);
  const microOuterAlt = Math.min(mesoFullAlt, 34, Math.max(10, R * 0.42));
  const microFullAlt = Math.min(8.5, microOuterAlt * 0.28);
  // The globe is ~24 km per vertex and the meso patch ~1.4 km; morphing straight between
  // them shifts terrain by kilometres, so a macro patch bridges the two.
  const macroOuterAlt = Math.min(700, mesoOuterAlt * 3.4);
  const macroActive = alt < macroOuterAlt;
  const macroWeight = 1 - smoothstep(mesoOuterAlt, macroOuterAlt, alt);
  const mesoActive = alt < mesoOuterAlt;
  const microActive = alt < microOuterAlt;
  const mesoWeight = 1 - smoothstep(mesoFullAlt, mesoOuterAlt, alt);
  const microWeight = 1 - smoothstep(microFullAlt, microOuterAlt, alt);
  const treeFade = 1 - smoothstep(2.6, 7.5, alt);
  const rockFade = 1 - smoothstep(2.2, 6.5, alt);
  const shadowFade = 1 - smoothstep(1, 3.2, alt);
  const grassFade = 1 - smoothstep(0.06, 0.18, alt);
  const farTreeFade = 1 - smoothstep(5.5, 14, alt);
  const farRockFade = 1 - smoothstep(4, 10.5, alt);
  const farGrassFade = 1 - smoothstep(0.08, 0.22, alt);
  return {
    macroActive,
    macroWeight,
    mesoActive,
    microActive,
    mesoWeight,
    microWeight,
    rockFade,
    treeFade,
    shadowFade,
    grassFade,
    farTreeFade,
    farRockFade,
    farGrassFade
  };
}
function computePatchEdgeMorph(fx, fz) {
  const edgeDist = Math.max(Math.abs(fx), Math.abs(fz));
  return 1 - smoothstep(0.29, 0.48, edgeDist);
}
function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}
function computeAtmosphereOpticalProfile(enabled, surfacePressureAtm, heightKm, planetRadiusKm, rayleighColor, mieColor) {
  if (!enabled || surfacePressureAtm <= 1e-3 || heightKm <= 0.1) {
    return {
      opticalDepth: 0,
      thicknessClass: "none",
      zenithColor: [0, 0, 0],
      midSkyColor: [0, 0, 0],
      horizonColor: [0, 0, 0],
      horizonPower: 8,
      zenithSkyOpacity: 0,
      dayStarVisibilityMax: 1,
      limbDensity: 0,
      aerialHazeScale: 0,
      sunsetStrength: 0
    };
  }
  const heightRatio = heightKm / Math.max(20, planetRadiusKm);
  const rawOptical = Math.pow(Math.max(0.02, surfacePressureAtm), 0.72) * (0.65 + heightRatio * 3.1);
  const opticalDepth = Math.max(0.06, Math.min(3.8, rawOptical));
  const thicknessClass = surfacePressureAtm < 0.12 ? "tenuous" : surfacePressureAtm < 0.58 ? "thin" : surfacePressureAtm < 1.48 ? "earthlike" : surfacePressureAtm < 2.6 ? "thick" : "superdense";
  const thinT = 1 - smoothstep(0.18, 0.92, opticalDepth);
  const thickT = smoothstep(1.15, 2.85, opticalDepth);
  const [rr, rg, rb] = rayleighColor;
  const [mr, mg, mb] = mieColor;
  const zenithMult = lerp(0.56, 0.14, thinT) * lerp(1, 1.24, thickT);
  const zenithColor = [
    clamp01(lerp(rr * 0.42, rr * 0.54 + mr * 0.18, thickT) * zenithMult),
    clamp01(lerp(rg * 0.58, rg * 0.76 + mg * 0.14, thickT) * zenithMult),
    clamp01(lerp(rb * 0.92, rb * 0.82 + mb * 0.16, thickT) * zenithMult)
  ];
  const midMult = lerp(0.86, 0.42, thinT) * lerp(1, 1.18, thickT);
  const midSkyColor = [
    clamp01(lerp(rr * 0.62, rr * 0.55 + mr * 0.34, thickT) * midMult),
    clamp01(lerp(rg * 0.82, rg * 0.78 + mg * 0.24, thickT) * midMult),
    clamp01(lerp(rb * 0.98, rb * 0.72 + mb * 0.22, thickT) * midMult)
  ];
  const horMieMix = lerp(0.16, 0.54, thickT) + thinT * 0.18;
  const horBright = lerp(0.95, 0.68, thinT) * lerp(1, 1.15, thickT);
  const horizonColor = [
    clamp01(lerp(rr * 0.86 + 0.12, mr * 1.05, horMieMix) * horBright),
    clamp01(lerp(rg * 0.92 + 0.14, mg * 0.98, horMieMix) * horBright),
    clamp01(lerp(rb * 0.98 + 0.16, mb * 0.86, horMieMix) * horBright)
  ];
  const horizonPower = lerp(lerp(4.6, 7.6, thinT), 2.1, thickT);
  const zenithSkyOpacity = clamp01(lerp(0.98, 0.44, thinT) + thickT * 0.02);
  const dayStarVisibilityMax = clamp01(thinT * 0.62);
  const limbDensity = Math.max(0.28, Math.min(2.6, 0.45 + opticalDepth * 0.72));
  const aerialHazeScale = Math.max(0.14, Math.min(2.4, 0.24 + opticalDepth * 0.68));
  const sunsetStrength = Math.max(0.25, Math.min(1.65, 0.52 + opticalDepth * 0.36));
  return {
    opticalDepth,
    thicknessClass,
    zenithColor,
    midSkyColor,
    horizonColor,
    horizonPower,
    zenithSkyOpacity,
    dayStarVisibilityMax,
    limbDensity,
    aerialHazeScale,
    sunsetStrength
  };
}
function computeStarVisibility(sunElevationSin, radialAltitude, radius, atmosphereHeight, dayVisibility) {
  if (atmosphereHeight <= 0 || radialAltitude >= atmosphereHeight) return 1;
  const altitude = Math.max(0, radialAltitude);
  // At altitude the sun remains visible below the local horizontal.
  const dipSin = Math.sqrt(1 - (radius / (radius + altitude)) ** 2);
  const twilight = smoothstep(-0.21, -0.025, sunElevationSin + dipSin * 0.68);
  const air = 1 - smoothstep(0.15, 1, altitude / atmosphereHeight);
  return 1 - air * twilight * (1 - dayVisibility);
}
const LOCAL_SKY_RENDER_ORDER = 500;
function assignCelestialRenderOrders(entries) {
  entries.sort((a, b) => b.distSq - a.distSq);
  const localSkyBase = Math.max(LOCAL_SKY_RENDER_ORDER, 20 + entries.length * 10);
  for (let i = 0; i < entries.length; i++) {
    entries[i].baseOrder = 10 + i * 10;
    entries[i].localSkyOrder = localSkyBase;
  }
  return entries;
}
function computeVolumetricCloudBand(cloudAltitudeKm, maxElevationKm, hasOcean, oceanLevel) {
  const seaAlt = hasOcean ? Math.max(0, oceanLevel * maxElevationKm) : 0;
  const minSafeBase = Math.max(seaAlt + 3.2, maxElevationKm * 0.48, 5.2);
  const topAlt = Math.max(minSafeBase + 3.4, cloudAltitudeKm * 0.86);
  const baseAlt = Math.max(minSafeBase, topAlt - Math.max(3.4, (topAlt - seaAlt) * 0.34));
  return { baseAlt, topAlt };
}
function computeCloudShellConfig(camRadialAltKm, planetRadiusKm, cloudAltitudeKm, isDominant, volBand) {
  const baseAlt = volBand ? volBand.baseAlt : 5.2;
  const topAlt = volBand ? volBand.topAlt : Math.max(8.6, cloudAltitudeKm * 0.86);
  if (!isDominant || camRadialAltKm >= topAlt + 0.15) {
    return {
      mode: "planet",
      radiusKm: planetRadiusKm + topAlt,
      frontSide: true
    };
  }
  if (camRadialAltKm < baseAlt) {
    return {
      mode: "planet",
      radiusKm: planetRadiusKm + topAlt,
      frontSide: false
    };
  }
  return {
    mode: "camera",
    radiusKm: 0.14,
    frontSide: false
  };
}
export {
  LOCAL_SKY_RENDER_ORDER,
  assignCelestialRenderOrders,
  computeAtmosphereOpticalProfile,
  computeCloudShellConfig,
  computePatchEdgeMorph,
  computeStarVisibility,
  computeTerrainLodMorph,
  computeVolumetricCloudBand,
  smoothstep
};
