<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/8d7d6707-7269-4505-9eb4-d312edbee262

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies with the bundled Bun lockfile (`bun install`) or use
   `npm install --legacy-peer-deps` for the current Vite/esbuild peer versions.
2. Run the app:
   `npm run dev`

The scene is rendered locally with WebGL 2. The sky, meadow, clothing and portraits
are generated in the browser; the scene does not need an API key.

Press **H** or select **Show Controls** to open the dock. Choose **Monet** for the
low-angle composition, **Meadow** for the flowers, **Parasol** for the portrait or
**Vista** for the rolling countryside. Drag to orbit freely, or choose **360° Tour**
to glide around the hill and see the distant villages. **Stop Tour** keeps the
current angle. Select **Monet** to return to the original framing.

Use **Wind Brush** to paint a gust, or press **Space** for a gust across the hillside.
The skirt, flowers and grass move with the wind. The sun casts live shadows from
the figures and parasol; distant trees and buildings have baked shadows.
In **Play Game**, steer
the parasol with the pointer, WASD or the arrow keys.
