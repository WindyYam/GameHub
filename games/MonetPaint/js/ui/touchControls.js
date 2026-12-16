// On-screen touch controls for phones/tablets: a virtual joystick (move; push to the rim to
// run), a Jump / Parasol-Glide button, a Run latch and a Gust button. Camera look is the
// normal one-finger drag on the canvas (pinch to zoom). The overlay is deliberately small,
// translucent and tucked into the lower corners so the centre of the view stays clear.

const STYLE = /* css */ `
  .tc-root { position: fixed; inset: 0; z-index: 15; pointer-events: none; touch-action: none;
    -webkit-user-select: none; user-select: none; -webkit-touch-callout: none;
    --tc-pad: 14px; }
  .tc-root[hidden] { display: none; }
  .tc-stick { position: absolute; left: calc(var(--tc-pad) + env(safe-area-inset-left, 0px));
    bottom: calc(34px + env(safe-area-inset-bottom, 0px)); width: 116px; height: 116px;
    border-radius: 50%; pointer-events: auto; touch-action: none;
    background: radial-gradient(circle, rgba(247,243,232,.20) 0%, rgba(247,243,232,.12) 100%);
    border: 2px solid rgba(247,243,232,.55); box-shadow: 0 1px 8px rgba(20,30,40,.18);
    opacity: .62; transition: opacity .2s; }
  .tc-stick.tc-active { opacity: .95; }
  .tc-knob { position: absolute; left: 50%; top: 50%; width: 52px; height: 52px; margin: -26px 0 0 -26px;
    border-radius: 50%; background: rgba(247,243,232,.82); border: 2px solid rgba(43,93,63,.55);
    box-shadow: 0 2px 6px rgba(20,30,40,.28); will-change: transform; }
  .tc-btn { position: absolute; pointer-events: auto; touch-action: none; display: flex;
    align-items: center; justify-content: center; flex-direction: column; border-radius: 50%;
    font: 600 11px/1.1 "Plus Jakarta Sans", system-ui, sans-serif; color: #1e4d35; text-align: center;
    background: rgba(247,243,232,.55); border: 2px solid rgba(247,243,232,.75);
    box-shadow: 0 1px 8px rgba(20,30,40,.2); opacity: .66; backdrop-filter: blur(2px);
    transition: opacity .15s, transform .1s, background .15s; }
  .tc-btn.tc-down { opacity: 1; transform: scale(.93); background: rgba(190,224,196,.85); }
  .tc-btn.tc-on { opacity: 1; background: rgba(43,93,63,.82); color: #f7f3e8; }
  .tc-btn svg { width: 22px; height: 22px; stroke: currentColor; fill: none; stroke-width: 2;
    stroke-linecap: round; stroke-linejoin: round; }
  .tc-jump { width: 78px; height: 78px; right: calc(var(--tc-pad) + env(safe-area-inset-right, 0px));
    bottom: calc(38px + env(safe-area-inset-bottom, 0px)); }
  .tc-run { width: 50px; height: 50px; right: calc(var(--tc-pad) + 92px + env(safe-area-inset-right, 0px));
    bottom: calc(38px + env(safe-area-inset-bottom, 0px)); }
  .tc-gust { width: 44px; height: 44px; right: calc(var(--tc-pad) + 17px + env(safe-area-inset-right, 0px));
    bottom: calc(132px + env(safe-area-inset-bottom, 0px)); }
  .tc-small .tc-stick { width: 100px; height: 100px; }
  .tc-small .tc-knob { width: 46px; height: 46px; margin: -23px 0 0 -23px; }
  .tc-small .tc-jump { width: 68px; height: 68px; }
  .tc-small .tc-run { right: calc(var(--tc-pad) + 80px + env(safe-area-inset-right, 0px)); }
  .tc-small .tc-gust { bottom: calc(116px + env(safe-area-inset-bottom, 0px)); }

  /* Touch layout: keep the HUD and hints out of the way of gameplay */
  body.touch-ui #header { max-width: calc(100vw - 9rem); }
  body.touch-ui #play-hud { top: 0.5rem; right: 0.5rem; padding: 0.15rem 0.6rem; }
  body.touch-ui #tel-speed, body.touch-ui #play-hud > span[aria-hidden] { display: none; }
  body.touch-ui #onboarding-hint { bottom: 7.5rem; white-space: normal; text-align: center; max-width: 60vw; }
  body.touch-ui #play-hint .kbd-only { display: none; }
  body.touch-ui #canvas-mount canvas { touch-action: none; }
  body.touch-ui #dock-toggle { padding: 0.35rem 0.8rem; }
  /* Landscape phones are short: tuck the stick/buttons closer to the corners */
  @media (max-height: 460px) {
    .tc-stick { width: 92px; height: 92px; bottom: calc(30px + env(safe-area-inset-bottom, 0px)); }
    .tc-knob { width: 42px; height: 42px; margin: -21px 0 0 -21px; }
    .tc-jump { width: 64px; height: 64px; bottom: calc(32px + env(safe-area-inset-bottom, 0px)); }
    .tc-run { width: 44px; height: 44px; right: calc(var(--tc-pad) + 76px + env(safe-area-inset-right, 0px));
      bottom: calc(32px + env(safe-area-inset-bottom, 0px)); }
    .tc-gust { width: 40px; height: 40px; right: calc(var(--tc-pad) + 12px + env(safe-area-inset-right, 0px));
      bottom: calc(104px + env(safe-area-inset-bottom, 0px)); }
    body.touch-ui #onboarding-hint { bottom: 1rem; }
  }
`;

const ICONS = {
  jump: '<svg viewBox="0 0 24 24"><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></svg>',
  run: '<svg viewBox="0 0 24 24"><path d="m5 6 6 6-6 6"/><path d="m12 6 6 6-6 6"/></svg>',
  gust: '<svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 15h15a3 3 0 1 1-3 3"/></svg>',
};

export function isTouchDevice() {
  return (
    (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches) ||
    (navigator.maxTouchPoints || 0) > 0 && !window.matchMedia?.("(pointer: fine)").matches
  );
}

/**
 * @param {object} api - { getController(): MonetSceneController|null, getMode(): "play"|"sandbox",
 *                         isDockOpen(): boolean }
 * @returns {{ update(): void, dispose(): void }|null} null when not a touch device
 */
export function createTouchControls(api, { force = false } = {}) {
  if (!force && !isTouchDevice()) return null;

  document.body.classList.add("touch-ui");
  const style = document.createElement("style");
  style.textContent = STYLE;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.className = "tc-root";
  root.innerHTML = `
    <div class="tc-stick" data-role="stick" aria-label="Move joystick"><div class="tc-knob"></div></div>
    <button type="button" class="tc-btn tc-gust" data-role="gust" aria-label="Gust">${ICONS.gust}<span>Gust</span></button>
    <button type="button" class="tc-btn tc-run" data-role="run" aria-label="Toggle run" aria-pressed="false">${ICONS.run}<span>Run</span></button>
    <button type="button" class="tc-btn tc-jump" data-role="jump" aria-label="Jump and parasol glide">${ICONS.jump}<span>Jump</span></button>
  `;
  document.body.appendChild(root);
  const stick = root.querySelector(".tc-stick");
  const knob = root.querySelector(".tc-knob");
  const runBtn = root.querySelector(".tc-run");
  const jumpBtn = root.querySelector(".tc-jump");
  const gustBtn = root.querySelector(".tc-gust");
  const jumpLabel = jumpBtn.querySelector("span");

  const ctl = () => api.getController();
  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };
  // Block long-press menus / selection / pinch-zoom of the page itself
  on(root, "contextmenu", (e) => e.preventDefault());
  on(document, "gesturestart", (e) => e.preventDefault());

  // ---- Joystick ----
  let stickPointer = null;
  const DEAD = 0.14;
  const setStick = (nx, ny) => {
    const c = ctl();
    c?.setTouchMove(nx, ny);
  };
  const moveStick = (e) => {
    const r = stick.getBoundingClientRect();
    const radius = r.width / 2;
    let dx = e.clientX - (r.left + radius);
    let dy = e.clientY - (r.top + radius);
    const maxTravel = radius - 4;
    const len = Math.hypot(dx, dy);
    if (len > maxTravel) {
      dx = (dx / len) * maxTravel;
      dy = (dy / len) * maxTravel;
    }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    let nx = dx / maxTravel;
    let ny = -dy / maxTravel; // up = forward
    const mag = Math.hypot(nx, ny);
    if (mag < DEAD) {
      nx = 0;
      ny = 0;
    } else {
      // Rescale so the dead zone doesn't cost range; keep rim = 1.0 (auto-run threshold)
      const s = (mag - DEAD) / (1 - DEAD) / mag;
      nx *= s;
      ny *= s;
    }
    setStick(nx, ny);
  };
  const endStick = () => {
    stickPointer = null;
    stick.classList.remove("tc-active");
    knob.style.transform = "";
    setStick(0, 0);
  };
  on(stick, "pointerdown", (e) => {
    if (stickPointer !== null) return;
    e.preventDefault();
    stickPointer = e.pointerId;
    stick.setPointerCapture(e.pointerId);
    stick.classList.add("tc-active");
    moveStick(e);
  });
  on(stick, "pointermove", (e) => {
    if (e.pointerId === stickPointer) moveStick(e);
  });
  on(stick, "pointerup", (e) => e.pointerId === stickPointer && endStick());
  on(stick, "pointercancel", (e) => e.pointerId === stickPointer && endStick());
  on(stick, "lostpointercapture", (e) => e.pointerId === stickPointer && endStick());

  // ---- Buttons ----
  let jumpPointer = null;
  on(jumpBtn, "pointerdown", (e) => {
    e.preventDefault();
    jumpPointer = e.pointerId;
    jumpBtn.setPointerCapture(e.pointerId);
    jumpBtn.classList.add("tc-down");
    ctl()?.setTouchJump(true);
  });
  const endJump = (e) => {
    if (e.pointerId !== jumpPointer) return;
    jumpPointer = null;
    jumpBtn.classList.remove("tc-down");
    ctl()?.setTouchJump(false);
  };
  on(jumpBtn, "pointerup", endJump);
  on(jumpBtn, "pointercancel", endJump);
  on(jumpBtn, "lostpointercapture", endJump);

  let runOn = false;
  on(runBtn, "pointerdown", (e) => {
    e.preventDefault();
    runOn = !runOn;
    runBtn.classList.toggle("tc-on", runOn);
    runBtn.setAttribute("aria-pressed", String(runOn));
    ctl()?.setTouchRun(runOn);
  });

  on(gustBtn, "pointerdown", (e) => {
    e.preventDefault();
    gustBtn.classList.add("tc-down");
    ctl()?.triggerManualGust();
  });
  const upGust = () => gustBtn.classList.remove("tc-down");
  on(gustBtn, "pointerup", upGust);
  on(gustBtn, "pointercancel", upGust);

  const applySize = () => root.classList.toggle("tc-small", Math.min(innerWidth, innerHeight) < 380);
  on(window, "resize", applySize);
  applySize();

  let lastMode = null;
  let lastHidden = null;
  return {
    /** Call after every UI render: hides while the settings dock is open, relabels per mode. */
    update() {
      const hidden = api.isDockOpen();
      if (hidden !== lastHidden) {
        lastHidden = hidden;
        root.hidden = hidden;
        if (hidden) {
          endStick();
          ctl()?.setTouchJump(false);
        }
      }
      const mode = api.getMode();
      if (mode !== lastMode) {
        lastMode = mode;
        const play = mode === "play";
        stick.style.display = play ? "" : "none";
        runBtn.style.display = play ? "" : "none";
        gustBtn.style.display = play ? "" : "none";
        jumpLabel.textContent = play ? "Jump" : "Gust";
        if (!play) {
          runOn = false;
          runBtn.classList.remove("tc-on");
          ctl()?.setTouchRun(false);
          ctl()?.setTouchMove(0, 0);
        }
      }
    },
    dispose() {
      cleanups.forEach((fn) => fn());
      root.remove();
      style.remove();
      document.body.classList.remove("touch-ui");
    },
  };
}
