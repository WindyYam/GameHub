# Promenade à Argenteuil

An interactive 3D Impressionist wind simulation and parasol balance game, inspired by
Claude Monet's *Woman with a Parasol*.

This is a plain HTML + JavaScript game: there is no build step, no bundler and no
framework. Three.js is vendored under `vendor/three`.

## Run

The page loads ES modules, so it must be served over HTTP (opening `index.html`
directly from disk with `file://` is blocked by browsers). Any static server works, for
example from the repository root:

    python -m http.server 8000

then open `http://localhost:8000/games/MonetPaint/index.html`.

The repository's `serve.py` (HTTPS on port 8443) also works.

## Layout

- `index.html` — page markup, import map and script/style tags
- `js/app.js` — UI controls and readouts
- `js/scene/`, `js/engine/` — scene, terrain, figures, shaders, wind and audio
- `css/style.css` — slider and base styles
- `vendor/three/` — Three.js 0.187.0 (module build and the addons used by the scene)
- `assets/aistudio/` — reference painting

Tailwind utility classes and Google Fonts are loaded from a CDN, so the page needs an
internet connection for styling and fonts.

## Controls

Press **H** or select **Show Controls** to open the dock. Choose **Monet** for the
low-angle composition, **Meadow** for the flowers, **Parasol** for the portrait or
**Vista** for the rolling countryside. Drag to orbit freely, or choose **360° Tour** to
glide around the hill and see the distant villages. **Stop Tour** keeps the current
angle. Select **Monet** to return to the original framing.

Use **Wind Brush** to paint a gust, or press **Space** for a gust across the hillside.
The skirt, flowers and grass move with the wind. The sun casts live shadows from the
figures and parasol; distant trees and buildings have baked shadows.

In **Play Game**, steer the parasol with the pointer, WASD or the arrow keys.
