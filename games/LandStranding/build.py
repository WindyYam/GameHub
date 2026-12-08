"""
Zero-dependency single-file HTML bundler for LandStranding.
Bundles css/style.css and all modular js/*.js files directly into index.html
so the game runs cleanly BOTH via https://127.0.0.1:8443/?game=LandStranding
AND by opening games/LandStranding/index.html directly from file:// (zero CORS errors!).
"""
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

MODULE_ORDER = [
    'noise.js',
    'world.js',
    'textures.js',
    'atmosphere.js',
    'weather_fx.js',
    'terrain.js',
    'water.js',
    'landmarks.js',
    'character.js',
    'motorcycle.js',
    'audio.js',
    'enemies.js',
    'survival.js',
    'main.js',
]

IMPORT_RE = re.compile(
    r'^\s*import\s+[\s\S]*?\s+from\s+[\'"]([^\'"]+)[\'"];?\s*$',
    re.MULTILINE,
)

EXPORT_DECL_RE = re.compile(
    r'^export\s+(?=(?:const|let|var|function|class)\b)',
    re.MULTILINE,
)


def strip_local_imports_and_collect_exports(code: str, mod_name: str):
    """Wrap each non-entry module in a dedicated IIFE scope returning its exported symbols
    so internal helper names (like _tmpSample, smoothstep, etc.) never collide across modules."""
    external_imports = []
    local_imports = []  # list of (spec_text, target_mod_id)

    def handle_import(match):
        full = match.group(0).strip()
        src = match.group(1)
        if src.startswith('./'):
            target = os.path.basename(src)
            # Extract destructured or namespace bindings
            m_named = re.search(r'import\s*\{([\s\S]*?)\}\s*from', full)
            if m_named:
                bindings = m_named.group(1).strip()
                # Convert `a as b` -> `a: b` for object destructuring
                bindings = re.sub(r'\b(\w+)\s+as\s+(\w+)\b', r'\1: \2', bindings)
                mod_id = '__mod_' + target.replace('.js', '')
                local_imports.append(f'const {{{bindings}}} = {mod_id};')
            return ''
        else:
            external_imports.append(full)
            return ''

    body = IMPORT_RE.sub(handle_import, code)

    if mod_name == 'main.js':
        body = EXPORT_DECL_RE.sub('', body)
        return external_imports, '\n'.join(local_imports) + '\n' + body

    # Collect all exported names
    exported_names = []
    for m in re.finditer(r'^export\s+(?:const|let|var|function|class)\s+(\w+)', body, re.MULTILINE):
        exported_names.append(m.group(1))

    body = EXPORT_DECL_RE.sub('', body)
    mod_id = '__mod_' + mod_name.replace('.js', '')
    ret_obj = ', '.join(exported_names)
    wrapped = (
        f'// --- {mod_name} ---\n'
        f'const {mod_id} = (() => {{\n'
        + '\n'.join(local_imports)
        + '\n'
        + body
        + f'\nreturn {{ {ret_obj} }};\n}})();\n'
    )
    return external_imports, wrapped


def build():
    with open(os.path.join(ROOT, 'css', 'style.css'), 'r', encoding='utf-8') as f:
        css_text = f.read()

    ext_imports_seen = []
    bundled_parts = []

    for mod in MODULE_ORDER:
        with open(os.path.join(ROOT, 'js', mod), 'r', encoding='utf-8') as f:
            src = f.read()
        exts, chunk = strip_local_imports_and_collect_exports(src, mod)
        for e in exts:
            if e not in ext_imports_seen:
                ext_imports_seen.append(e)
        bundled_parts.append(chunk)

    bundled_js = '\n'.join(ext_imports_seen) + '\n\n' + '\n'.join(bundled_parts)
    # Prevent accidental closing script tags inside string literals
    bundled_js = bundled_js.replace('</script>', '<\\/script>')

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>LifeStranding — Icelandic Horizon</title>
  <link rel="icon" href="data:," />
  <style>
{css_text}
  </style>
  <script type="importmap">
    {{
      "imports": {{
        "three": "https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.186.1/examples/jsm/"
      }}
    }}
  </script>
</head>
<body>
  <div id="canvas-container"></div>

  <div id="title-screen">
    <div class="title-top">
      <div class="title-kicker"><span class="brand-dot"></span> BRIDGES // ICELANDIC EXPEDITION</div>
      <h1 class="title-logo">LIFESTRANDING</h1>
    </div>
    <div class="title-bottom">
      <div class="loading-wrap" id="loading-wrap">
        <div class="loading-status" id="loading-status">Initializing Sector...</div>
        <div class="loading-track"><div class="loading-fill" id="loading-fill"></div></div>
      </div>
      <button id="btn-start-game" class="start-btn hidden" type="button">Begin Expedition</button>
      <div class="title-hint hidden" id="title-hint">Click or Press Enter to Start</div>
    </div>
  </div>

  <div id="hud" class="hidden">
    <div class="hud-top-left">
      <div class="brand-pill">
        <span class="brand-dot"></span>
        <span>LIFESTRANDING // ICELANDIC SECTOR</span>
      </div>
      <div class="telemetry" id="telemetry">SEED: ICELAND-01 · 13:24 · OVERCAST MIST · 0m, 0m</div>
      <div class="survival-vitals" id="survival-vitals">
        <div class="stamina-row">
          <span class="vital-label">STAMINA</span>
          <div class="stamina-track"><div class="stamina-fill" id="stamina-fill"></div></div>
          <span class="vital-num" id="stamina-val">100%</span>
        </div>
        <div class="stamina-row">
          <span class="vital-label">PLASMA</span>
          <div class="stamina-track"><div class="plasma-fill" id="plasma-fill"></div></div>
          <span class="vital-num" id="plasma-val">100%</span>
        </div>
        <div class="stamina-row hidden" id="bike-vitals-row">
          <span class="vital-label">BIKE</span>
          <div class="stamina-track"><div class="plasma-fill" id="bike-energy-fill"></div></div>
          <span class="vital-num" id="bike-energy-val">100%</span>
        </div>
        <div class="vital-badges">
          <span class="vital-pill" id="env-temp-pill">8°C</span>
          <span class="vital-pill" id="wetness-pill">DRY</span>
          <span class="vital-pill" id="shelter-pill">EXPOSED</span>
          <span class="vital-pill hidden" id="fire-pill">FIRE</span>
        </div>
      </div>
    </div>

    <div class="hud-top-right">
      <div class="toolbar">
        <button id="btn-view" type="button" title="Switch First / Third Person View (P)">View: 1st</button>
        <button id="btn-env" type="button">Env Controls</button>
        <button id="btn-quality" type="button">Quality</button>
        <button id="btn-audio" type="button">Audio: Off</button>
      </div>
      <div class="hud-panel collapsed" id="quality-panel">
        <div class="row">
          <label>Quality Preset</label>
          <div class="btn-group" id="quality-preset-btns">
            <button type="button" data-qpreset="high">High</button>
            <button type="button" data-qpreset="balanced">Balanced</button>
            <button type="button" data-qpreset="performance">Performance</button>
          </div>
        </div>
        <div class="row">
          <label>Resolution</label>
          <div class="btn-group" id="res-btns">
            <button type="button" class="active" data-res="0">Auto</button>
            <button type="button" data-res="1">240p</button>
            <button type="button" data-res="2">360p</button>
            <button type="button" data-res="3">480p</button>
            <button type="button" data-res="4">720p</button>
            <button type="button" data-res="5">1080p</button>
            <button type="button" data-res="6">2K</button>
          </div>
        </div>
        <div class="row">
          <label>Effects & Detail</label>
          <div class="btn-group">
            <button id="btn-q-mobile" type="button">Mobile: Off</button>
            <button id="btn-q-bloom" type="button">Bloom: On</button>
            <button id="btn-q-msaa" type="button">MSAA: 2x</button>
            <button id="btn-q-ssao" type="button">SSAO: On</button>
            <button id="btn-q-refl" type="button">Refl: On</button>
            <button id="btn-q-shadow" type="button">Shadow: High</button>
            <button id="btn-q-terrain" type="button">Terrain: High</button>
            <button id="btn-q-clouds" type="button">Clouds: 4-Step</button>
            <button id="btn-q-detail" type="button">Detail: High</button>
          </div>
        </div>
        <div class="row">
          <label>Benchmark</label>
          <div class="btn-group">
            <button id="btn-q-bench" type="button">Run Benchmark</button>
            <button id="btn-q-bench-copy" type="button" class="hidden">Copy</button>
          </div>
          <pre id="bench-output" class="bench-output hidden"></pre>
        </div>
      </div>
      <div class="hud-panel collapsed" id="env-panel">
        <div class="row">
          <label>Time <span id="lbl-time">13:24</span></label>
          <input id="sl-time" type="range" min="0" max="24" step="0.05" value="13.4" />
        </div>
        <div class="btn-group">
          <button type="button" data-time="13.4" data-wx="overcast">Overcast</button>
          <button type="button" data-time="6.2" data-wx="clearing">Dawn</button>
          <button type="button" data-time="18.4" data-wx="clearing">Dusk</button>
          <button type="button" data-time="23.5" data-wx="clear" data-aurora="on">Aurora Night</button>
        </div>
        <div class="row">
          <label>Day Cycle</label>
          <div class="btn-group">
            <button id="btn-cycle" type="button">Paused</button>
            <button id="btn-aurora" type="button">Aurora: Auto</button>
          </div>
        </div>
        <div class="row">
          <label>Weather</label>
          <div class="btn-group" id="wx-btns">
            <button type="button" class="active" data-wx-set="overcast">Overcast</button>
            <button type="button" data-wx-set="rain">Rain</button>
            <button type="button" data-wx-set="storm">Storm</button>
            <button type="button" data-wx-set="snow">Snow</button>
            <button type="button" data-wx-set="blizzard">Snow Storm</button>
            <button type="button" data-wx-set="valleyfog">Valley Fog</button>
            <button type="button" data-wx-set="clearing">Clearing</button>
            <button type="button" data-wx-set="clear">Clear</button>
          </div>
        </div>
        <div class="row">
          <label>World Seed</label>
          <div class="btn-group">
            <button id="btn-seed-rand" type="button">New Random Sector</button>
          </div>
        </div>
        <div class="row">
          <label>Quick Travel</label>
          <div class="btn-group">
            <button id="btn-visit-village" type="button">Village</button>
            <button id="btn-visit-waterfall" type="button">Waterfall</button>
            <button id="btn-visit-cave" type="button">Cave</button>
            <button id="btn-visit-river-cave" type="button">River Cave</button>
            <button id="btn-visit-lake" type="button">Glacial Lake</button>
            <button id="btn-visit-grand-lake" type="button">Grand Lake</button>
            <button id="btn-visit-volcano" type="button">Volcano</button>
          </div>
        </div>
      </div>
    </div>

    <div id="bike-banner" class="hidden" role="status">
      <div class="bike-banner-title" id="bike-banner-title">RT-04 MOTORCYCLE</div>
      <div class="bike-progress-track hidden" id="bike-progress-track">
        <div class="bike-progress-fill" id="bike-progress-fill"></div>
      </div>
      <div class="bike-banner-sub" id="bike-banner-sub"></div>
    </div>

    <div id="crosshair" aria-hidden="true">
      <div class="ch-ring"></div>
      <div class="ch-dot"></div>
      <span class="ch-tick ch-t"></span>
      <span class="ch-tick ch-b"></span>
      <span class="ch-tick ch-l"></span>
      <span class="ch-tick ch-r"></span>
      <div class="ch-label hidden" id="ch-label">IGNITE</div>
    </div>

    <div id="cold-vignette" aria-hidden="true"></div>
    <div id="survival-toast" class="hidden" role="status"></div>
    <div id="bike-energy-tag" class="hidden" aria-hidden="true">100%</div>

    <div id="survival-bar">
      <div class="inv-cells" id="inv-cells" role="group" aria-label="Inventory Cells">
        <button id="slot-wood" class="inv-cell surv-slot" type="button" title="Hold Wood (1)">
          <span class="slot-key">1</span>
          <span class="cell-icon cell-icon-wood" aria-hidden="true"></span>
          <span class="cell-name">Wood</span>
          <b class="cell-count" id="count-wood">0</b>
        </button>
        <button id="slot-grass" class="inv-cell surv-slot" type="button" title="Hold Grass (2)">
          <span class="slot-key">2</span>
          <span class="cell-icon cell-icon-grass" aria-hidden="true"></span>
          <span class="cell-name">Grass</span>
          <b class="cell-count" id="count-grass">0</b>
        </button>
        <button id="slot-raw-meat" class="inv-cell surv-slot" type="button" title="Hold Raw Meat (3) · Max 2 · Press [F] near fire to cook">
          <span class="slot-key">3</span>
          <span class="cell-icon cell-icon-raw-meat" aria-hidden="true"></span>
          <span class="cell-name">Raw</span>
          <b class="cell-count" id="count-raw-meat">2/2</b>
        </button>
        <button id="slot-cooked-meat" class="inv-cell surv-slot" type="button" title="Select Cooked Meat (4) · Max 2 · Click or Press Again to Eat · [F] Place">
          <span class="slot-key">4</span>
          <span class="cell-icon cell-icon-cooked-meat" aria-hidden="true"></span>
          <span class="cell-name">Cooked</span>
          <b class="cell-count" id="count-cooked-meat">0/2</b>
        </button>
        <div class="inv-cell chiral-cell" id="slot-chiral" title="Chiral Essence Currency (Collected from Enemies)">
          <span class="cell-icon cell-icon-chiral" aria-hidden="true"></span>
          <span class="cell-name">Chiral</span>
          <b class="cell-count" id="count-chiral">0</b>
        </div>
        <div class="inv-cap" id="inv-capacity" title="Inventory Capacity (Max 64)">2/64</div>
      </div>
      <div class="surv-actions">
        <button id="btn-place" class="surv-btn hidden" type="button" title="Place Held Item on Ground (F)">[F] Place</button>
        <button id="btn-tent" class="surv-btn" type="button" title="Print Outdoor Expedition Tent (T)">[T] Tent <b id="count-tent">0</b></button>
        <button id="btn-sit" class="surv-btn" type="button" title="Sit on Ground for +50% Fire Warmth (X)">[X] Sit</button>
        <button id="btn-shoot" class="surv-btn surv-btn-plasma" type="button" title="Shoot Mechanic Arm Plasma (LMB / V)">[V] Plasma</button>
      </div>
    </div>

    <div id="death-overlay" class="hidden" role="alertdialog" aria-modal="true">
      <div class="death-card">
        <div class="death-kicker">BRIDGES VITAL TELEMETRY // SIGNAL LOST</div>
        <div class="death-title">EXPEDITION TERMINATED</div>
        <div class="death-reason" id="death-reason">Hypothermia &amp; Stamina Collapse</div>
        <button id="btn-respawn" class="start-btn" type="button">Respawn at Base (R)</button>
      </div>
    </div>

    <div id="console-holo-bar" class="hidden" role="group" aria-label="Console Fabricator Hologram">
      <button id="btn-holo-tent" class="holo-choice-btn" type="button"><b>TENT</b><span>5 Chiral</span></button>
      <button id="btn-holo-bike" class="holo-choice-btn holo-bike" type="button"><b>BIKE</b><span>10 Chiral</span></button>
    </div>
    <button id="door-prompt" class="hidden" type="button"></button>

    <div class="hud-bottom-left" id="hud-key-hints">
      <div class="key-chip"><b>WASD</b> Walk</div>
      <div class="key-chip"><b>Shift</b> Sprint</div>
      <div class="key-chip"><b>Space</b> Jump</div>
      <div class="key-chip"><b>E</b> Action (Gather/Door/Eat/Console/Bike)</div>
      <div class="key-chip"><b>T</b> Print Tent</div>
      <div class="key-chip"><b>X</b> Sit (Boost Fire)</div>
      <div class="key-chip"><b>Q</b> Odradek Scan</div>
      <div class="key-chip"><b>Click / Mouse</b> Look</div>
      <div class="key-chip"><b>P</b> 1st/3rd View</div>
      <div class="key-chip"><b>Scroll</b> Zoom</div>
    </div>

    <div class="hud-bottom-right">
      <div class="compass" title="North Heading">
        <div class="compass-needle" id="compass-needle"></div>
        <span>N</span>
      </div>
    </div>

  </div>

  <button id="btn-hide-hud" class="hidden" type="button" aria-controls="hud" aria-pressed="false">Hide HUD (H)</button>

  <div id="mobile-controls" aria-label="Touch Controls">
    <button id="btn-m-sprint" class="mobile-btn mobile-btn-sprint" type="button">Sprint</button>
    <div class="joy-base" id="joy-base">
      <div class="joy-ring"></div>
      <div class="joy-knob" id="joy-knob"></div>
    </div>
    <div class="mobile-actions">
      <button id="btn-m-scan" class="mobile-btn mobile-btn-sm" type="button">Scan</button>
      <button id="btn-m-tent" class="mobile-btn mobile-btn-sm" type="button">Tent</button>
      <button id="btn-m-shoot" class="mobile-btn mobile-btn-plasma" type="button">Plasma</button>
      <button id="btn-m-jump" class="mobile-btn mobile-btn-lg" type="button">Jump</button>
    </div>
  </div>

  <div id="landscape-prompt">
    <div class="landscape-card">
      <div class="landscape-icon">⟳</div>
      <div class="landscape-title">Landscape Recommended</div>
      <div class="landscape-sub">Rotate your device horizontally for the best Icelandic expedition view.</div>
      <div class="btn-group" style="justify-content: center; margin-top: 8px;">
        <button id="btn-lock-landscape" type="button" class="active">Enter Landscape</button>
        <button id="btn-dismiss-landscape" type="button">Continue</button>
      </div>
    </div>
  </div>

  <!-- BUNDLE_START -->
  <script type="module">
{bundled_js}
  </script>
  <!-- BUNDLE_END -->
</body>
</html>
"""

    out_path = os.path.join(ROOT, 'index.html')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(html)
    print(f"[LandStranding] Built self-contained index.html ({len(html):,} bytes)")


if __name__ == '__main__':
    build()
