import { icon, escHtml } from './icons.js';

export function createPauseModal(callbacks) {
  const root = document.createElement('div');
  root.className = 'pause-overlay hidden';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Mission Paused');

  root.innerHTML = `
    <div class="pause-card">
      <div class="pause-system" data-role="system"></div>
      <h2 class="pause-title">Flight Paused</h2>

      <div class="pause-snapshot tabular-nums">
        <div class="pause-stat">
          <div class="dossier-stat-label">BODY</div>
          <div class="dossier-stat-val" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" data-role="body"></div>
        </div>
        <div class="pause-stat">
          <div class="dossier-stat-label">SPEED</div>
          <div class="dossier-stat-val" data-role="speed"></div>
        </div>
        <div class="pause-stat">
          <div class="dossier-stat-label">PROPELLANT</div>
          <div class="dossier-stat-val" data-role="fuel"></div>
        </div>
      </div>

      <div class="pause-actions">
        <button type="button" data-action="resume" class="pause-btn-resume">
          ${icon('play', 16)}
          Resume Flight
        </button>

        <div class="pause-grid-2">
          <button type="button" data-action="hangar" class="pause-btn-sub">
            ${icon('wrench', 16, 'color:#fbbf24;')}
            Hangar
          </button>
          <button type="button" data-action="map" class="pause-btn-sub">
            ${icon('globe', 16, 'color:#38bdf8;')}
            System Map
          </button>
        </div>

        <button type="button" data-action="new-system" class="pause-btn-outline">
          ${icon('refreshCw', 16, 'color:#94a3b8;')}
          Generate New Solar System
        </button>

        <button type="button" data-action="title" class="pause-btn-ghost">
          ${icon('home', 16)}
          Return to Title
        </button>
      </div>
    </div>
  `;

  const systemEl = root.querySelector('[data-role="system"]');
  const bodyEl = root.querySelector('[data-role="body"]');
  const speedEl = root.querySelector('[data-role="speed"]');
  const fuelEl = root.querySelector('[data-role="fuel"]');

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    btn.blur();
    const action = btn.dataset.action;
    if (action === 'resume') callbacks.onResume();
    else if (action === 'hangar') callbacks.onOpenHangar();
    else if (action === 'map') callbacks.onOpenMap();
    else if (action === 'new-system') callbacks.onNewSystem();
    else if (action === 'title') callbacks.onReturnTitle();
  });

  function update(telemetry, systemName) {
    systemEl.textContent = systemName;
    bodyEl.textContent = telemetry.dominantBodyName;
    speedEl.textContent = `${Math.round(telemetry.speedMs)} m/s`;
    fuelEl.textContent = '∞';
  }

  function setVisible(visible) {
    root.classList.toggle('hidden', !visible);
  }

  return { element: root, update, setVisible };
}
