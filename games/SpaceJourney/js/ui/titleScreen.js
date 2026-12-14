import { icon, escHtml } from './icons.js';

export function createTitleScreen(callbacks) {
  const root = document.createElement('div');
  root.className = 'title-screen';

  root.innerHTML = `
    <div class="title-scrim"></div>
    <div class="title-meta" data-role="meta"></div>

    <div class="title-hero">
      <div class="title-emblem">
        <svg width="64" height="44" viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <ellipse cx="32" cy="22" rx="29" ry="10" transform="rotate(-14 32 22)" stroke="#e2e8f0" stroke-opacity="0.45" stroke-width="1.25" />
          <circle cx="24" cy="22" r="8.5" stroke="#f59e0b" stroke-width="1.75" />
          <circle cx="24" cy="22" r="3.5" fill="#f59e0b" />
          <path d="M48 12L56 15.5L49.5 18.5L48 12Z" fill="#f8fafc" />
          <line x1="6" y1="22" x2="13" y2="22" stroke="#94a3b8" stroke-width="1.2" />
        </svg>
      </div>

      <h1 class="title-heading">SpaceJourney</h1>

      <p class="title-desc">
        Chart an infinite procedural universe of stars, relativistic black holes, pulsars,
        planets, dwarf worlds, comets, and asteroid belts. Descend seamlessly and land anywhere.
      </p>

      <div class="title-actions">
        <button type="button" data-start="true" data-action="start" class="btn-launch">
          ${icon('rocket', 16)}
          Launch Mission
        </button>

        <button type="button" data-action="hangar" class="btn-title-secondary">
          ${icon('wrench', 16, 'color:#cbd5e1;')}
          Customize Ship
        </button>

        <button type="button" data-action="new-system" class="btn-title-tertiary">
          ${icon('refreshCw', 16, 'color:#94a3b8;')}
          New System
        </button>
      </div>
    </div>

    <div class="title-hints">
      <div class="title-hints-keys">
        <span>WASD Walk the ship</span>
        <span aria-hidden="true">·</span>
        <span>F Use / Take the helm</span>
        <span aria-hidden="true">·</span>
        <span>Mouse Look / Steer</span>
        <span aria-hidden="true">·</span>
        <span>Q/E Roll</span>
        <span aria-hidden="true">·</span>
        <span>Z/X/Scroll Max Speed</span>
        <span aria-hidden="true">·</span>
        <span>Space Hyperdrive</span>
        <span aria-hidden="true">·</span>
        <span>Click/J Laser</span>
        <span aria-hidden="true">·</span>
        <span>RMB/K Plasma</span>
        <span aria-hidden="true">·</span>
        <span>V Interior / Chase view</span>
        <span aria-hidden="true">·</span>
        <span>Esc Pause</span>
      </div>
      <div class="title-hints-touch">
        <span>Left Stick Move / Thrust</span>
        <span aria-hidden="true">·</span>
        <span>Drag Screen Look / Steer</span>
        <span aria-hidden="true">·</span>
        <span>Pinch Zoom</span>
        <span aria-hidden="true">·</span>
        <span>Tap Prompts &amp; Action Buttons</span>
      </div>
      <div class="title-hints-cta">
        ${icon('compass', 14, 'color:#fbbf24;')}
        <span>Enter or Space to Launch</span>
      </div>
    </div>
  `;

  const metaEl = root.querySelector('[data-role="meta"]');

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    btn.blur();
    const action = btn.dataset.action;
    if (action === 'start') callbacks.onStart();
    else if (action === 'hangar') callbacks.onOpenHangar();
    else if (action === 'new-system') callbacks.onNewSystem();
  });

  function update(system) {
    const landableCount = system.planets.filter((p) => p.landable).length;
    metaEl.innerHTML = `
      <span class="title-meta-name">${escHtml(system.name)}</span>
      <span aria-hidden="true" class="title-meta-sep">·</span>
      <span>${escHtml(system.star.classificationLabel)}</span>
      <span aria-hidden="true" class="title-meta-sep">·</span>
      <span class="tabular-nums">Sector (${system.sector.x}, ${system.sector.y}, ${system.sector.z})</span>
      <span aria-hidden="true" class="title-meta-sep">·</span>
      <span class="tabular-nums">${landableCount} Landable Bodies</span>
    `;
  }

  function setVisible(visible) {
    root.classList.toggle('hidden', !visible);
  }

  return { element: root, update, setVisible };
}
