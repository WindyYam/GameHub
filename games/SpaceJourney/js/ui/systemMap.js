import { distanceLightYears, generateUniverseSector, SECTOR_SIZE_LY } from '../space/universe.js';
import { icon, escHtml } from './icons.js';

const BIOME_LABEL = {
  terrestrial: 'Terrestrial Ocean World',
  ocean_archipelago: 'Tropical Archipelago World',
  emerald_jungle: 'Exotic Emerald Super-Earth',
  arid_canyon: 'Arid Canyon Desert',
  cryogenic: 'Cryogenic Glacier World',
  volcanic: 'Volcanic Magma World',
  barren_crater: 'Cratered Airless Moon',
  gas_giant: 'Ringed Gas Giant',
  ringed_ice_giant: 'Ringed Azure Ice Giant',
  dwarf_ice: 'Kuiper Tholin & Nitrogen-Ice Dwarf',
  comet_nucleus: 'Active Cryo-Volcanic Comet',
  metallic_asteroid: 'Iron-Nickel Monolith Asteroid',
};

const CATEGORY_LABEL = {
  planet: 'Planet',
  moon: 'Moon',
  dwarf_planet: 'Dwarf Planet',
  comet: 'Comet',
  asteroid: 'Asteroid',
};

const BIOME_DOT_COLOR = {
  terrestrial: '#3b82f6',
  ocean_archipelago: '#06b6d4',
  emerald_jungle: '#10b981',
  arid_canyon: '#d97742',
  cryogenic: '#93c5fd',
  volcanic: '#ef4444',
  barren_crater: '#94a3b8',
  gas_giant: '#d8b482',
  ringed_ice_giant: '#38bdf8',
  dwarf_ice: '#d8b4a0',
  comet_nucleus: '#67e8f9',
  metallic_asteroid: '#a8a29e',
};

export function createSystemMap(callbacks) {
  let activeTab = 'system';
  let selectedId = 'planet-1';
  let bodyFilter = 'all';
  let seedInput = '4219';
  let viewSector = { x: 0, y: 0, z: 0 };
  let galaxyFilter = 'all';
  let sectorNodes = generateUniverseSector(viewSector);
  let selectedStarId = (sectorNodes.find((n) => n.isBlackHole) || sectorNodes[0]).id;

  let currentSystem = null;
  let currentDominantBodyId = 'planet-1';
  let isVisible = false;

  const root = document.createElement('div');
  root.className = 'map-overlay hidden';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Universe & Solar System Navigation Map');

  const modal = document.createElement('div');
  modal.className = 'map-modal';
  root.appendChild(modal);

  function getFilteredSectorNodes() {
    if (galaxyFilter === 'exotic') {
      return sectorNodes.filter(
        (n) =>
          n.isBlackHole ||
          n.isPulsar ||
          n.spectralClass === 'WD' ||
          n.spectralClass === 'RG' ||
          n.spectralClass === 'O'
      );
    }
    if (galaxyFilter === 'habitable') {
      return sectorNodes.filter((n) => n.hasHabitableWorld);
    }
    return sectorNodes;
  }

  function shiftSector(dx, dy, dz) {
    viewSector = {
      x: viewSector.x + dx,
      y: viewSector.y + dy,
      z: viewSector.z + dz,
    };
    sectorNodes = generateUniverseSector(viewSector);
    const bh = sectorNodes.find((n) => n.isBlackHole);
    selectedStarId = (bh || sectorNodes[0]).id;
    render();
  }

  function render() {
    if (!currentSystem || !isVisible) return;
    const system = currentSystem;
    const dominantBodyId = currentDominantBodyId;

    const selectedStarNode =
      sectorNodes.find((n) => n.id === selectedStarId) || sectorNodes[0];
    const filteredSectorNodes = getFilteredSectorNodes();

    const isStarSelected = selectedId === 'star-prime';
    const selectedPlanet = isStarSelected
      ? null
      : system.planets.find((p) => p.id === selectedId) || system.planets[0];

    const primaryBodies = system.planets.filter((p) => p.parentId === null);
    const maxOrbit = Math.max(
      ...primaryBodies.map((p) => p.orbitRadius * (1 + p.orbitEccentricity * 0.45)),
      735000
    );

    const filteredBodies =
      bodyFilter === 'all'
        ? system.planets
        : bodyFilter === 'planet'
        ? system.planets.filter((p) => p.category === 'planet' || p.category === 'moon')
        : system.planets.filter((p) => p.category === bodyFilter);

    const topSub =
      activeTab === 'system'
        ? `${escHtml(system.star.classificationLabel)} · ${system.star.solarMasses} M☉ · ${system.planets.length} Bodies · ${system.asteroidBelts.length} Belts`
        : `Infinite Procedural Universe · ${sectorNodes.length} Star Systems in Sector · Current: ${escHtml(system.name)}`;

    const topRightHtml =
      activeTab === 'system'
        ? `
          <form class="map-seed-form" data-role="seed-form">
            <label for="system-seed-input" class="sr-only">System Seed</label>
            <input id="system-seed-input" type="text" value="${escHtml(seedInput)}" class="map-seed-input tabular-nums" />
            <button type="submit" class="map-top-btn">Seed</button>
          </form>
          <button type="button" data-action="random-seed" class="map-top-btn">
            ${icon('refreshCw', 14)}
            Random
          </button>
        `
        : `
          <button type="button" data-action="jump-bh" class="map-bh-btn">
            ${icon('disc', 14)}
            Jump to Black Hole
          </button>
        `;

    let bodyHtml = '';
    if (activeTab === 'system') {
      const beltsSvg = system.asteroidBelts
        .map((belt) => {
          const rInner = 34 + (belt.innerRadiusKm / maxOrbit) * 204;
          const rOuter = 34 + (belt.outerRadiusKm / maxOrbit) * 204;
          const rMid = (rInner + rOuter) * 0.5;
          const strokeW = Math.max(4, rOuter - rInner);
          return `<circle cx="270" cy="270" r="${rMid}" fill="none" stroke="${
            belt.composition === 'icy' ? '#7dd3fc' : '#94a3b8'
          }" stroke-opacity="${
            belt.composition === 'icy' ? 0.14 : 0.16
          }" stroke-width="${strokeW}" stroke-dasharray="2 5" />`;
        })
        .join('');

      let starVisualSvg = '';
      if (system.star.isBlackHole) {
        starVisualSvg = `
          <ellipse cx="270" cy="270" rx="22" ry="8" transform="rotate(-18 270 270)" fill="none" stroke="#ff7d26" stroke-width="3.2" stroke-opacity="0.88" />
          <circle cx="270" cy="270" r="11" fill="#000000" stroke="#ffd08a" stroke-width="1.8" />
        `;
      } else if (system.star.isPulsar) {
        starVisualSvg = `
          <line x1="252" y1="244" x2="288" y2="296" stroke="#38d9ff" stroke-width="2.4" stroke-opacity="0.8" />
          <circle cx="270" cy="270" r="16" fill="#38d9ff" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="8" fill="#e0f7ff" />
        `;
      } else {
        starVisualSvg = `
          <circle cx="270" cy="270" r="20" fill="${system.star.coronaColorHex}" fill-opacity="0.24" />
          <circle cx="270" cy="270" r="11.5" fill="${system.star.colorHex}" />
        `;
      }

      const bodiesSvg = primaryBodies
        .map((p, idx) => {
          const aPx = 34 + (p.orbitRadius / maxOrbit) * 204;
          const e = p.orbitEccentricity;
          const bPx = aPx * Math.sqrt(Math.max(0.15, 1 - e * e));
          const focalShift = aPx * e;
          const rotDeg = p.category === 'comet' ? (idx * 53) % 360 : 0;
          const rotRad = (rotDeg * Math.PI) / 180;

          const ang = p.orbitPhase0 + (p.category === 'comet' ? 0 : idx * 0.62);
          const ox = Math.cos(ang) * aPx - focalShift;
          const oy = Math.sin(ang) * bPx;
          const px = 270 + ox * Math.cos(rotRad) - oy * Math.sin(rotRad);
          const py = 270 + ox * Math.sin(rotRad) + oy * Math.cos(rotRad);

          const isSel = selectedId === p.id;
          const isHere = dominantBodyId === p.id;
          const moons = system.planets.filter((m) => m.parentId === p.id);

          const dx = px - 270;
          const dy = py - 270;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const tx = px + (dx / dist) * 22;
          const ty = py + (dy / dist) * 22;

          const dotR =
            p.biome === 'gas_giant' || p.biome === 'ringed_ice_giant'
              ? 8
              : p.category === 'planet'
              ? 5.6
              : p.category === 'dwarf_planet'
              ? 4.4
              : 3.8;

          const cxEll = 270 - focalShift * Math.cos(rotRad);
          const cyEll = 270 - focalShift * Math.sin(rotRad);

          const moonsSvg = moons
            .map((m, mi) => {
              const mx = px + Math.cos(m.orbitPhase0 + mi) * 16;
              const my = py + Math.sin(m.orbitPhase0 + mi) * 16;
              const mSel = selectedId === m.id;
              return `
                <g data-select-body="${m.id}" style="cursor:pointer;">
                  <circle cx="${px}" cy="${py}" r="16" fill="none" stroke="#334155" stroke-width="0.7" />
                  ${mSel ? `<circle cx="${mx}" cy="${my}" r="6.5" fill="none" stroke="#f59e0b" stroke-width="1.2" />` : ''}
                  <circle cx="${mx}" cy="${my}" r="3" fill="#cbd5e1" />
                </g>
              `;
            })
            .join('');

          return `
            <g>
              <ellipse cx="${cxEll}" cy="${cyEll}" rx="${aPx}" ry="${bPx}" ${
            rotDeg ? `transform="rotate(${rotDeg} ${cxEll} ${cyEll})"` : ''
          } fill="none" stroke="${
            isSel
              ? '#f59e0b'
              : p.category === 'comet'
              ? '#22d3ee'
              : p.category === 'dwarf_planet'
              ? '#818cf8'
              : '#334155'
          }" stroke-opacity="${
            isSel ? 0.95 : p.category === 'comet' ? 0.42 : 0.65
          }" stroke-width="${isSel ? 1.5 : 0.9}" ${
            isSel ? '' : `stroke-dasharray="${p.category === 'comet' ? '4 3' : '2 4'}"`
          } />

              <g data-select-body="${p.id}" style="cursor:pointer;">
                ${
                  p.category === 'comet'
                    ? `<line x1="${px}" y1="${py}" x2="${tx}" y2="${ty}" stroke="#67e8f9" stroke-width="3.2" stroke-linecap="round" stroke-opacity="0.65" />`
                    : ''
                }
                ${
                  p.rings.enabled
                    ? `<ellipse cx="${px}" cy="${py}" rx="12.5" ry="4.2" transform="rotate(-22 ${px} ${py})" fill="none" stroke="#cbd5e1" stroke-opacity="0.68" stroke-width="1.8" />`
                    : ''
                }
                ${isSel ? `<circle cx="${px}" cy="${py}" r="${dotR + 5.5}" fill="none" stroke="#f59e0b" stroke-width="1.4" />` : ''}
                ${
                  isHere
                    ? `<circle cx="${px}" cy="${py}" r="${dotR + 9}" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />`
                    : ''
                }
                <circle cx="${px}" cy="${py}" r="${dotR}" fill="${BIOME_DOT_COLOR[p.biome]}" />
                <text x="${px + dotR + 5}" y="${py + 3.5}" fill="${
            isSel ? '#f8fafc' : p.category === 'comet' ? '#a5f3fc' : '#94a3b8'
          }" font-size="9.5" font-family="var(--font-mono)">${escHtml(p.name)}</text>
              </g>
              ${moonsSvg}
            </g>
          `;
        })
        .join('');

      const filterButtons = [
        ['all', 'All'],
        ['planet', 'Planets'],
        ['dwarf_planet', 'Dwarfs'],
        ['comet', 'Comets'],
        ['asteroid', 'Asteroids'],
      ]
        .map(
          ([k, lbl]) => `
            <button type="button" data-body-filter="${k}" class="filter-pill-btn ${
            bodyFilter === k ? 'is-active' : ''
          }">${lbl}</button>
          `
        )
        .join('');

      const bodiesListHtml = filteredBodies
        .map((p) => {
          const active = selectedId === p.id;
          const here = dominantBodyId === p.id;
          const badge = here
            ? '<span style="color:#38bdf8;">HERE</span>'
            : p.category === 'comet'
            ? '<span style="color:#22d3ee;">COMET</span>'
            : p.category === 'dwarf_planet'
            ? 'DWARF'
            : p.category === 'asteroid'
            ? 'AST'
            : '';
          return `
            <button type="button" data-select-body="${p.id}" class="body-item-btn ${active ? 'is-active' : ''}">
              <span style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:flex;align-items:center;gap:6px;">
                <span class="legend-dot" style="flex-shrink:0;background-color:${BIOME_DOT_COLOR[p.biome]};"></span>
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${
                  p.parentId ? `↳ ${escHtml(p.name)}` : escHtml(p.name)
                }</span>
              </span>
              <span style="font-size:9px;font-family:var(--font-mono);color:#64748b;flex-shrink:0;">${badge}</span>
            </button>
          `;
        })
        .join('');

      let dossierHtml = '';
      if (isStarSelected) {
        dossierHtml = `
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${escHtml(system.star.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">${
                system.star.isBlackHole ? 'Singularity' : 'Stellar Core'
              }</span>
            </div>
            <div class="dossier-sub">${escHtml(system.star.classificationLabel)}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">${
                  system.star.isBlackHole ? 'EVENT HORIZON' : 'PHOTOSPHERE RADIUS'
                }</div>
                <div class="dossier-stat-val">${Math.round(system.star.radius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">STELLAR MASS</div>
                <div class="dossier-stat-val">${system.star.solarMasses} M☉</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SAFE ORBIT DISTANCE</div>
                <div class="dossier-stat-val">${Math.round(system.star.safeOrbitRadius).toLocaleString()} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">PHENOMENA</div>
                <div class="dossier-stat-val">${
                  system.star.isBlackHole
                    ? 'Lensing & Jets'
                    : system.star.isPulsar
                    ? 'Lighthouse Beams'
                    : `${system.star.temperatureK.toLocaleString()} K`
                }</div>
              </div>
            </div>
          </div>
        `;
      } else if (selectedPlanet) {
        dossierHtml = `
          <div class="dossier">
            <div class="dossier-head">
              <h3 class="dossier-title">${escHtml(selectedPlanet.name)}</h3>
              <span style="font-size:12px;font-family:var(--font-mono);color:#94a3b8;flex-shrink:0;">
                ${CATEGORY_LABEL[selectedPlanet.category]} · ${selectedPlanet.landable ? 'Landable' : 'Gas Giant'}
              </span>
            </div>
            <div class="dossier-sub is-amber">${BIOME_LABEL[selectedPlanet.biome]}</div>
            <div class="dossier-grid tabular-nums">
              <div class="dossier-stat">
                <div class="dossier-stat-label">MEAN RADIUS</div>
                <div class="dossier-stat-val">${Math.round(selectedPlanet.radius)} km</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">SURFACE GRAVITY</div>
                <div class="dossier-stat-val">${selectedPlanet.surfaceGravity.toFixed(2)} m/s²</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">${
                  selectedPlanet.cometTail?.enabled ? 'COMA & TAIL' : 'ATMOSPHERE'
                }</div>
                <div class="dossier-stat-val">${
                  selectedPlanet.cometTail?.enabled
                    ? `${Math.round(selectedPlanet.cometTail.tailLengthKm)} km Ion/Dust`
                    : selectedPlanet.atmosphere.enabled
                    ? `${selectedPlanet.atmosphere.surfacePressureAtm.toFixed(2)} bar`
                    : 'Vacuum'
                }</div>
              </div>
              <div class="dossier-stat">
                <div class="dossier-stat-label">ECCENTRICITY</div>
                <div class="dossier-stat-val">e = ${selectedPlanet.orbitEccentricity.toFixed(2)} · ${(
          selectedPlanet.orbitalSpeed * 1000
        ).toFixed(0)} m/s</div>
              </div>
            </div>
          </div>
        `;
      }

      const targetId = isStarSelected ? 'star-prime' : selectedPlanet.id;
      const targetName = isStarSelected ? system.star.name : selectedPlanet.name;

      bodyHtml = `
        <div class="map-grid">
          <div class="map-diagram-pane">
            <svg viewBox="0 0 540 540" class="map-svg-system">
              ${beltsSvg}
              <g data-select-body="star-prime" style="cursor:pointer;">
                ${isStarSelected ? '<circle cx="270" cy="270" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" />' : ''}
                ${
                  dominantBodyId === 'star-prime'
                    ? '<circle cx="270" cy="270" r="28" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="3 2" />'
                    : ''
                }
                ${starVisualSvg}
              </g>
              ${bodiesSvg}
            </svg>

            <div class="map-legend">
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#fbbf24;"></span>
                ${system.star.isBlackHole ? 'Black Hole' : system.star.isPulsar ? 'Pulsar' : 'Host Star'}
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#60a5fa;"></span>
                Planets
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#d8b4a0;"></span>
                Dwarf Planets
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#67e8f9;"></span>
                Comets
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#a8a29e;"></span>
                Asteroids &amp; Belts
              </span>
            </div>
          </div>

          <div class="map-sidebar">
            <div style="display:flex;flex-direction:column;">
              <div class="map-filter-bar">${filterButtons}</div>

              <button type="button" data-select-body="star-prime" class="star-row-btn ${
                isStarSelected ? 'is-active' : ''
              }">
                <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                  <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${
                    system.star.coronaColorHex
                  };background-color:${system.star.isBlackHole ? '#000000' : system.star.colorHex};"></span>
                  <span style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(
                    system.star.name
                  )}</span>
                </div>
                <span style="font-size:10px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;margin-left:8px;">
                  ${
                    system.star.isBlackHole
                      ? 'BLACK HOLE'
                      : system.star.isPulsar
                      ? 'PULSAR'
                      : `CLASS ${system.star.spectralClass}`
                  }
                </span>
              </button>

              <div class="body-grid">${bodiesListHtml}</div>

              ${dossierHtml}
            </div>

            <div class="map-actions">
              <button type="button" data-action="transfer" data-target="${escHtml(targetId)}" class="btn-primary-full">
                ${icon('orbit', 16)}
                Transfer to ${escHtml(targetName)} Orbit
              </button>

              ${
                !isStarSelected && selectedPlanet?.landable
                  ? `<button type="button" data-action="approach" data-target="${escHtml(
                      selectedPlanet.id
                    )}" class="btn-map-secondary">
                      ${icon('planeLanding', 16, 'color:#fbbf24;')}
                      Final Approach &amp; Land on Surface
                    </button>`
                  : ''
              }

              <button type="button" data-action="target-only" data-target="${escHtml(targetId)}" class="btn-map-ghost">
                ${icon('crosshair', 14)}
                Set Navigation Target Only
              </button>
            </div>
          </div>
        </div>
      `;
    } else {
      // GALAXY TAB
      const curInSector = sectorNodes.find((n) => n.id === system.id || n.seed === system.seed);
      let warpLineSvg = '';
      if (curInSector && selectedStarNode && curInSector.id !== selectedStarNode.id) {
        const scale = 3.55;
        const x1 = 270 + (curInSector.galacticPosLy[0] - viewSector.x * SECTOR_SIZE_LY) * scale;
        const y1 = 230 + (curInSector.galacticPosLy[2] - viewSector.z * SECTOR_SIZE_LY) * scale;
        const x2 = 270 + (selectedStarNode.galacticPosLy[0] - viewSector.x * SECTOR_SIZE_LY) * scale;
        const y2 = 230 + (selectedStarNode.galacticPosLy[2] - viewSector.z * SECTOR_SIZE_LY) * scale;
        warpLineSvg = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.85" />`;
      }

      const starsSvg = sectorNodes
        .map((node) => {
          const scale = 3.55;
          const localX = node.galacticPosLy[0] - viewSector.x * SECTOR_SIZE_LY;
          const localZ = node.galacticPosLy[2] - viewSector.z * SECTOR_SIZE_LY;
          const cx = 270 + localX * scale;
          const cy = 230 + localZ * scale;
          const isSel = selectedStarNode.id === node.id;
          const isCur = system.id === node.id || system.seed === node.seed;
          const dimmed = !filteredSectorNodes.some((f) => f.id === node.id);

          let nodeGlyph = '';
          if (node.isBlackHole) {
            nodeGlyph = `
              <ellipse cx="${cx}" cy="${cy}" rx="12" ry="4.2" transform="rotate(-20 ${cx} ${cy})" fill="none" stroke="#ff7d26" stroke-width="2.2" />
              <circle cx="${cx}" cy="${cy}" r="6.2" fill="#000000" stroke="#ffd08a" stroke-width="1.4" />
            `;
          } else if (node.isPulsar) {
            nodeGlyph = `
              <line x1="${cx - 8}" y1="${cy - 10}" x2="${cx + 8}" y2="${cy + 10}" stroke="#38d9ff" stroke-width="1.6" />
              <circle cx="${cx}" cy="${cy}" r="4.8" fill="#d8f4ff" />
            `;
          } else {
            const r = node.spectralClass === 'RG' || node.spectralClass === 'O' ? 6.2 : 4.6;
            nodeGlyph = `
              <circle cx="${cx}" cy="${cy}" r="9" fill="${node.coronaColorHex}" fill-opacity="0.24" />
              <circle cx="${cx}" cy="${cy}" r="${r}" fill="${node.colorHex}" />
            `;
          }

          return `
            <g data-select-star="${node.id}" style="cursor:pointer;" opacity="${dimmed ? 0.22 : 1}">
              ${isCur ? `<circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="3 2" />` : ''}
              ${isSel ? `<circle cx="${cx}" cy="${cy}" r="17" fill="none" stroke="#f59e0b" stroke-width="1.6" />` : ''}
              ${nodeGlyph}
              ${
                isSel || isCur || node.isBlackHole || node.isPulsar
                  ? `<text x="${cx + 12}" y="${cy + 3.5}" fill="${
                      isSel ? '#f8fafc' : node.isBlackHole ? '#fdba74' : '#cbd5e1'
                    }" font-size="10" font-family="var(--font-mono)">${escHtml(node.name)}</text>`
                  : ''
              }
            </g>
          `;
        })
        .join('');

      const galaxyFilters = [
        ['all', 'All (24)'],
        ['exotic', 'Black Holes / Exotic'],
        ['habitable', 'Habitable'],
      ]
        .map(
          ([k, lbl]) => `
            <button type="button" data-galaxy-filter="${k}" class="filter-pill-btn ${
            galaxyFilter === k ? 'is-active' : ''
          }" style="font-size:10px;padding:2px 8px;">${lbl}</button>
          `
        )
        .join('');

      const starListHtml = filteredSectorNodes
        .map((node) => {
          const active = selectedStarNode.id === node.id;
          const isCur = system.id === node.id || system.seed === node.seed;
          const distLy = distanceLightYears(system.galacticPosLy, node.galacticPosLy);

          return `
            <button type="button" data-select-star="${node.id}" class="star-list-btn ${active ? 'is-active' : ''}">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;">
                <span style="width:10px;height:10px;border-radius:9999px;flex-shrink:0;border:1px solid ${
                  node.coronaColorHex
                };background-color:${node.isBlackHole ? '#000000' : node.colorHex};"></span>
                <div style="min-width:0;">
                  <div style="font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(
                    node.name
                  )}</div>
                  <div style="font-size:10px;font-family:var(--font-mono);color:#94a3b8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(
                    node.classificationLabel
                  )}</div>
                </div>
              </div>
              <div style="text-align:right;flex-shrink:0;font-size:10px;font-family:var(--font-mono);" class="tabular-nums">
                ${
                  isCur
                    ? '<span style="color:#38bdf8;font-weight:600;">CURRENT</span>'
                    : `<span style="color:#94a3b8;">${distLy.toFixed(1)} ly</span>`
                }
              </div>
            </button>
          `;
        })
        .join('');

      const distSelectedLy = distanceLightYears(system.galacticPosLy, selectedStarNode.galacticPosLy);

      bodyHtml = `
        <div class="map-grid">
          <div class="map-diagram-pane is-galaxy">
            <div class="sector-controls">
              <div class="sector-axes">
                ${(['x', 'y', 'z'])
                  .map(
                    (axis) => `
                  <div class="sector-axis-pill">
                    <span style="color:#64748b;text-transform:uppercase;">${axis}</span>
                    <button type="button" data-sector-axis="${axis}" data-sector-delta="-1" aria-label="Decrease Sector ${axis.toUpperCase()}" class="sector-step-btn">
                      ${icon('chevronLeft', 14)}
                    </button>
                    <span style="width:20px;text-align:center;color:#f1f5f9;" class="tabular-nums">${viewSector[axis]}</span>
                    <button type="button" data-sector-axis="${axis}" data-sector-delta="1" aria-label="Increase Sector ${axis.toUpperCase()}" class="sector-step-btn">
                      ${icon('chevronRight', 14)}
                    </button>
                  </div>
                `
                  )
                  .join('')}
              </div>

              <button type="button" data-action="home-sector" class="map-top-btn" style="font-size:11px;font-family:var(--font-mono);">
                ${icon('compass', 12, 'color:#38bdf8;')}
                Home (0,0,0)
              </button>
            </div>

            <svg viewBox="0 0 540 460" class="map-svg-galaxy">
              <circle cx="270" cy="230" r="75" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="150" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <circle cx="270" cy="230" r="215" fill="none" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 5" />
              <line x1="30" y1="230" x2="510" y2="230" stroke="#0f172a" stroke-width="1" />
              <line x1="270" y1="15" x2="270" y2="445" stroke="#0f172a" stroke-width="1" />
              ${warpLineSvg}
              ${starsSvg}
            </svg>

            <div class="map-legend">
              <span class="legend-item">
                <span style="width:10px;height:10px;border-radius:9999px;background:#000;border:1px solid #fbbf24;"></span>
                Black Hole
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#67e8f9;"></span>
                Neutron Pulsar
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#93c5fd;"></span>
                O / B Giant
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#fde68a;"></span>
                F / G / K Main Seq
              </span>
              <span class="legend-item">
                <span class="legend-dot" style="background-color:#f97316;"></span>
                Red Supergiant
              </span>
            </div>
          </div>

          <div class="map-sidebar">
            <div style="display:flex;flex-direction:column;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                <div style="font-size:12px;font-weight:500;color:#94a3b8;">Sector Star Systems</div>
                <div style="display:flex;align-items:center;gap:4px;">${galaxyFilters}</div>
              </div>

              <div class="star-list">${starListHtml}</div>

              <div class="dossier">
                <div class="dossier-head">
                  <h3 class="dossier-title">${escHtml(selectedStarNode.name)}</h3>
                  <span style="font-size:12px;font-family:var(--font-mono);color:#fbbf24;flex-shrink:0;">
                    ${
                      selectedStarNode.isBlackHole
                        ? 'BLACK HOLE'
                        : selectedStarNode.isPulsar
                        ? 'PULSAR'
                        : `CLASS ${selectedStarNode.spectralClass}`
                    }
                  </span>
                </div>
                <div class="dossier-sub">
                  ${escHtml(selectedStarNode.classificationLabel)} · Sector (${selectedStarNode.sector.x}, ${selectedStarNode.sector.y}, ${selectedStarNode.sector.z})
                </div>

                <div class="dossier-grid tabular-nums">
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">DISTANCE</div>
                    <div class="dossier-stat-val">${distSelectedLy.toFixed(1)} ly</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">CENTRAL MASS</div>
                    <div class="dossier-stat-val">${selectedStarNode.solarMasses} M☉</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">WORLDS &amp; DWARFS</div>
                    <div class="dossier-stat-val">${selectedStarNode.planetCount} Planets · ${selectedStarNode.dwarfCount} Dwarfs</div>
                  </div>
                  <div class="dossier-stat">
                    <div class="dossier-stat-label">COMETS &amp; BELTS</div>
                    <div class="dossier-stat-val">${selectedStarNode.cometCount} Comets · ${selectedStarNode.asteroidBeltCount} Belts</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="map-actions">
              <button type="button" data-action="hyperjump-central" class="btn-hyperjump">
                ${icon('zap', 16)}
                Engage Interstellar Hyperjump to ${escHtml(selectedStarNode.name)}
              </button>

              ${
                selectedStarNode.isBlackHole || selectedStarNode.isPulsar
                  ? `<button type="button" data-action="hyperjump-exo" class="btn-map-secondary" style="font-size:12px;">
                      ${icon('globe', 14, 'color:#38bdf8;')}
                      Jump to Orbiting Exoplanet in System
                    </button>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    }

    modal.innerHTML = `
      <div class="map-topbar">
        <div class="map-topbar-left">
          <div class="map-tabs">
            <button type="button" data-tab="system" class="map-tab-btn ${activeTab === 'system' ? 'is-active' : ''}">
              ${icon('orbit', 14)}
              System Chart
            </button>
            <button type="button" data-tab="galaxy" class="map-tab-btn ${activeTab === 'galaxy' ? 'is-active' : ''}">
              ${icon('sparkles', 14)}
              Galaxy Map
            </button>
          </div>

          <div>
            <h2 class="map-heading">
              ${
                activeTab === 'system'
                  ? `${escHtml(system.name)} System`
                  : `Galactic Sector (${viewSector.x}, ${viewSector.y}, ${viewSector.z})`
              }
            </h2>
            <div class="map-subheading">${topSub}</div>
          </div>
        </div>

        <div class="map-topbar-right">
          ${topRightHtml}
          <button type="button" data-action="close" aria-label="Close Universe Map" class="map-close-btn">
            ${icon('x', 16)}
          </button>
        </div>
      </div>

      ${bodyHtml}
    `;
  }

  modal.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-role="seed-form"]');
    if (!form) return;
    e.preventDefault();
    const inputEl = form.querySelector('#system-seed-input');
    const parsed = parseInt(inputEl?.value || '', 10);
    const nextSeed =
      Number.isFinite(parsed) && parsed > 0
        ? parsed
        : Math.floor(1000 + Math.random() * 89999);
    seedInput = String(nextSeed);
    callbacks.onGenerateSeed(nextSeed);
  });

  modal.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'system-seed-input') {
      seedInput = e.target.value;
    }
  });

  modal.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('button[data-tab]');
    if (tabBtn) {
      activeTab = tabBtn.dataset.tab;
      render();
      return;
    }

    const bodyEl = e.target.closest('[data-select-body]');
    if (bodyEl) {
      selectedId = bodyEl.dataset.selectBody;
      callbacks.onSelectTarget(selectedId);
      render();
      return;
    }

    const bodyFilterBtn = e.target.closest('button[data-body-filter]');
    if (bodyFilterBtn) {
      bodyFilter = bodyFilterBtn.dataset.bodyFilter;
      if (bodyFilter !== 'all' && currentSystem) {
        const matches =
          bodyFilter === 'planet'
            ? currentSystem.planets.filter((p) => p.category === 'planet' || p.category === 'moon')
            : currentSystem.planets.filter((p) => p.category === bodyFilter);
        if (matches.length > 0 && !matches.some((m) => m.id === selectedId)) {
          selectedId = matches[0].id;
          callbacks.onSelectTarget(selectedId);
        }
      }
      render();
      return;
    }

    const starEl = e.target.closest('[data-select-star]');
    if (starEl) {
      selectedStarId = starEl.dataset.selectStar;
      render();
      return;
    }

    const galFilterBtn = e.target.closest('button[data-galaxy-filter]');
    if (galFilterBtn) {
      galaxyFilter = galFilterBtn.dataset.galaxyFilter;
      render();
      return;
    }

    const sectorStepBtn = e.target.closest('button[data-sector-axis]');
    if (sectorStepBtn) {
      const axis = sectorStepBtn.dataset.sectorAxis;
      const delta = Number(sectorStepBtn.dataset.sectorDelta);
      shiftSector(axis === 'x' ? delta : 0, axis === 'y' ? delta : 0, axis === 'z' ? delta : 0);
      return;
    }

    const actionBtn = e.target.closest('button[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;

    if (action === 'close') {
      callbacks.onClose();
    } else if (action === 'random-seed') {
      const nextSeed = Math.floor(1000 + Math.random() * 89999);
      seedInput = String(nextSeed);
      callbacks.onGenerateSeed(nextSeed);
    } else if (action === 'jump-bh') {
      const bh =
        sectorNodes.find((n) => n.isBlackHole) ||
        generateUniverseSector({ x: 0, y: 0, z: 0 }).find((n) => n.isBlackHole);
      callbacks.onJumpToStarSystem(bh, true);
      callbacks.onClose();
    } else if (action === 'home-sector') {
      viewSector = { x: 0, y: 0, z: 0 };
      sectorNodes = generateUniverseSector(viewSector);
      selectedStarId = (sectorNodes[1] || sectorNodes[0]).id;
      render();
    } else if (action === 'transfer') {
      callbacks.onTransferToOrbit(actionBtn.dataset.target);
      callbacks.onClose();
    } else if (action === 'approach') {
      callbacks.onApproachSurface(actionBtn.dataset.target);
      callbacks.onClose();
    } else if (action === 'target-only') {
      callbacks.onSelectTarget(actionBtn.dataset.target);
      callbacks.onClose();
    } else if (action === 'hyperjump-central') {
      const node = sectorNodes.find((n) => n.id === selectedStarId) || sectorNodes[0];
      callbacks.onJumpToStarSystem(node, node.isBlackHole || node.isPulsar);
      callbacks.onClose();
    } else if (action === 'hyperjump-exo') {
      const node = sectorNodes.find((n) => n.id === selectedStarId) || sectorNodes[0];
      callbacks.onJumpToStarSystem(node, false);
      callbacks.onClose();
    }
  });

  function setSystem(system) {
    currentSystem = system;
    seedInput = String(system.seed);
    if (selectedId !== 'star-prime' && !system.planets.some((p) => p.id === selectedId)) {
      selectedId = system.planets[0]?.id || 'star-prime';
    }
    if (isVisible) render();
  }

  function setDominantBody(dominantBodyId) {
    currentDominantBodyId = dominantBodyId;
  }

  function setVisible(visible, system, dominantBodyId, targetBodyId) {
    isVisible = visible;
    root.classList.toggle('hidden', !visible);
    if (visible) {
      if (system) {
        currentSystem = system;
        seedInput = String(system.seed);
      }
      if (dominantBodyId) currentDominantBodyId = dominantBodyId;
      selectedId = targetBodyId || currentDominantBodyId || 'planet-1';
      render();
    }
  }

  return { element: root, setSystem, setDominantBody, setVisible };
}
