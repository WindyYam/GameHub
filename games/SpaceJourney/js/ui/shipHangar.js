import {
  DEFAULT_SHIP_CONFIG,
  FINISH_PALETTES,
  computeShipSpecs,
} from '../space/orbitalMechanics.js';
import { icon, escHtml } from './icons.js';

const HULL_OPTIONS = [
  { id: 'interceptor', label: 'Sirocco Interceptor', note: 'Starfighter · Quad blasters' },
  { id: 'vanguard', label: 'Vanguard Recon', note: 'Lifting body · Low drag' },
  { id: 'meridian', label: 'Meridian Explorer', note: 'Deep space · High fuel' },
  { id: 'atlas', label: 'Atlas Heavy Lander', note: 'Wide frame · Max armor' },
];

const ENGINE_OPTIONS = [
  { id: 'methalox', label: 'Methalox Raptor-X', note: '2,600 kN · 380 s Isp' },
  { id: 'nerva', label: 'NERVA Nuclear', note: '1,750 kN · 860 s Isp' },
  { id: 'vasimr', label: 'VASIMR Ion Drive', note: '1,180 kN · 1,850 s Isp' },
];

const WING_OPTIONS = [
  { id: 'bent_foils', label: 'Bent Solar Foils', note: 'Interceptor · Twin plasma' },
  { id: 'delta', label: 'Delta Thermal Wings', note: 'High entry heat shield' },
  { id: 'shroud', label: 'Orbital Shroud', note: 'Minimal mass & drag' },
  { id: 'swept', label: 'Swept Aero Foils', note: 'Agile atmospheric roll' },
];

const GEAR_OPTIONS = [
  { id: 'quad_struts', label: 'Quad Struts', note: 'Balanced touchdown' },
  { id: 'hydraulic_skids', label: 'Hydraulic Skids', note: 'Low-profile rugged' },
  { id: 'crater_legs', label: 'Crater Legs', note: 'Wide stance for slopes' },
];

const UTILITY_OPTIONS = [
  { id: 'weapons_array', label: 'Heavy Plasma Core', note: '+40 s Isp · Overcharge' },
  { id: 'solar_wings', label: 'Solar Wings', note: '+40 s Isp efficiency' },
  { id: 'deep_dish', label: 'Deep-Space Dish', note: 'Long-range telemetry' },
  { id: 'radiators', label: 'Thermal Radiators', note: '+16 Heat tolerance' },
  { id: 'aux_tanks', label: 'Auxiliary Tanks', note: '+48 t Propellant' },
];

const FINISH_LIST = Object.entries(FINISH_PALETTES);

export function createShipHangar(callbacks) {
  let currentConfig = { ...DEFAULT_SHIP_CONFIG };

  const root = document.createElement('div');
  root.className = 'hangar-overlay hidden';

  root.innerHTML = `
    <div class="hangar-caption">
      <div class="hangar-caption-title" data-role="caption-name"></div>
      <div class="hangar-caption-sub">
        <span class="desktop-only-hint">Drag viewport to inspect spacecraft · Scroll to zoom</span>
        <span class="touch-only-hint">Drag to rotate · Pinch to zoom</span>
      </div>
    </div>

    <aside aria-label="Ship Customization Hangar" class="hangar-drawer">
      <div class="hangar-header">
        <div>
          <h2 class="hangar-title">Spacecraft Hangar</h2>
          <p class="hangar-subtitle">Hardware changes update 3D airframe and flight physics live</p>
        </div>
        <div class="hangar-header-actions">
          <button type="button" data-action="reset" aria-label="Reset Ship to Default" title="Reset Default" class="icon-square-btn">
            ${icon('rotateCcw', 16)}
          </button>
          <button type="button" data-action="close" aria-label="Close Ship Hangar" class="icon-square-btn">
            ${icon('x', 16)}
          </button>
        </div>
      </div>

      <div class="hangar-specs" data-testid="ship-specs">
        <div>
          <div class="spec-label">DELTA-V</div>
          <div class="spec-val is-amber tabular-nums" data-spec="deltav"></div>
        </div>
        <div>
          <div class="spec-label">SURF TWR</div>
          <div class="spec-val tabular-nums" data-spec="twr"></div>
        </div>
        <div>
          <div class="spec-label">DRY MASS</div>
          <div class="spec-val tabular-nums" data-spec="mass"></div>
        </div>
        <div>
          <div class="spec-label">TPS HEAT</div>
          <div class="spec-val is-sky tabular-nums" data-spec="heat"></div>
        </div>
      </div>

      <div class="hangar-body">
        <div>
          <label for="ship-name-input" class="hangar-section-label">Vessel Designation</label>
          <input id="ship-name-input" type="text" maxlength="22" class="hangar-input" />
        </div>

        <div>
          <div class="hangar-section-label">Hull Surface Finish</div>
          <div class="hangar-swatches" data-group="finish"></div>
        </div>

        <div>
          <div class="hangar-section-label">Airframe Class</div>
          <div class="hangar-list" data-group="hull"></div>
        </div>

        <div>
          <div class="hangar-section-label">Main Propulsion</div>
          <div class="hangar-list" data-group="engine"></div>
        </div>

        <div>
          <div class="hangar-section-label">Aerodynamic Package</div>
          <div class="hangar-grid-2" data-group="wings"></div>
        </div>

        <div>
          <div class="hangar-section-label">Landing Gear</div>
          <div class="hangar-grid-3" data-group="gear"></div>
        </div>

        <div>
          <div class="hangar-section-label">Utility Payload</div>
          <div class="hangar-grid-2" data-group="utility"></div>
        </div>
      </div>

      <div class="hangar-footer">
        <button type="button" data-action="close" class="btn-primary-full">
          Confirm &amp; Return to Flight
        </button>
      </div>
    </aside>
  `;

  const captionNameEl = root.querySelector('[data-role="caption-name"]');
  const nameInput = root.querySelector('#ship-name-input');
  const specDeltav = root.querySelector('[data-spec="deltav"]');
  const specTwr = root.querySelector('[data-spec="twr"]');
  const specMass = root.querySelector('[data-spec="mass"]');
  const specHeat = root.querySelector('[data-spec="heat"]');

  const finishContainer = root.querySelector('[data-group="finish"]');
  const hullContainer = root.querySelector('[data-group="hull"]');
  const engineContainer = root.querySelector('[data-group="engine"]');
  const wingsContainer = root.querySelector('[data-group="wings"]');
  const gearContainer = root.querySelector('[data-group="gear"]');
  const utilityContainer = root.querySelector('[data-group="utility"]');

  // Build static option buttons once
  finishContainer.innerHTML = FINISH_LIST.map(([id, pal]) => `
    <button type="button" data-key="finish" data-val="${id}" aria-label="Select ${escHtml(pal.label)} Finish" title="${escHtml(pal.label)}" class="swatch-btn">
      <span class="swatch-circle" style="background-color:${pal.primaryHex};" data-swatch-check="${id}"></span>
      <span class="swatch-label">${escHtml(pal.label.split(' ')[0])}</span>
    </button>
  `).join('');

  const buildList = (container, key, options) => {
    container.innerHTML = options.map((opt) => `
      <button type="button" data-key="${key}" data-val="${opt.id}" class="hangar-list-btn">
        <span class="hangar-list-title">${escHtml(opt.label)}</span>
        <span class="hangar-list-note">${escHtml(opt.note)}</span>
      </button>
    `).join('');
  };

  const buildTiles = (container, key, options, monoNote = false) => {
    container.innerHTML = options.map((opt) => `
      <button type="button" data-key="${key}" data-val="${opt.id}" class="hangar-tile-btn">
        <div class="hangar-tile-title">${escHtml(opt.label)}</div>
        <div class="hangar-tile-note ${monoNote ? 'font-mono' : ''}">${escHtml(opt.note)}</div>
      </button>
    `).join('');
  };

  buildList(hullContainer, 'hull', HULL_OPTIONS);
  buildList(engineContainer, 'engine', ENGINE_OPTIONS);
  buildTiles(wingsContainer, 'wings', WING_OPTIONS);
  buildTiles(gearContainer, 'gear', GEAR_OPTIONS);
  buildTiles(utilityContainer, 'utility', UTILITY_OPTIONS, true);

  nameInput.addEventListener('input', () => {
    callbacks.onChange({ ...currentConfig, name: nameInput.value });
  });

  root.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('button[data-action]');
    if (actionBtn) {
      actionBtn.blur();
      if (actionBtn.dataset.action === 'reset') {
        callbacks.onChange({ ...DEFAULT_SHIP_CONFIG });
      } else if (actionBtn.dataset.action === 'close') {
        callbacks.onClose();
      }
      return;
    }

    const optBtn = e.target.closest('button[data-key][data-val]');
    if (optBtn) {
      const key = optBtn.dataset.key;
      const val = optBtn.dataset.val;
      callbacks.onChange({ ...currentConfig, [key]: val });
    }
  });

  function update(config) {
    currentConfig = { ...config };
    const specs = computeShipSpecs(config);

    captionNameEl.textContent = config.name;
    if (document.activeElement !== nameInput && nameInput.value !== config.name) {
      nameInput.value = config.name;
    }

    specDeltav.textContent = '∞';
    specTwr.textContent = specs.surfaceTWR.toFixed(2);
    specMass.textContent = `${specs.dryMassTons} t`;
    specHeat.textContent = `${specs.heatTolerance}%`;

    root.querySelectorAll('button[data-key][data-val]').forEach((btn) => {
      const active = config[btn.dataset.key] === btn.dataset.val;
      btn.classList.toggle('is-active', active);
    });

    root.querySelectorAll('[data-swatch-check]').forEach((el) => {
      const active = config.finish === el.dataset.swatchCheck;
      el.innerHTML = active ? icon('check', 14) : '';
    });
  }

  function setVisible(visible) {
    root.classList.toggle('hidden', !visible);
  }

  update(currentConfig);

  return { element: root, update, setVisible };
}
