import { readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { build } from 'esbuild';

const globalThreePlugin = {
  name: 'global-three',
  setup(buildApi) {
    buildApi.onLoad({ filter: /\.js$/ }, async ({ path }) => {
      const source = await readFile(path, 'utf8');
      const bundledSource = source.replace(
        /^import \* as THREE from ["']three["'];/gm,
        'const THREE = globalThis.THREE;'
      );
      if (bundledSource === source) return null;
      return {
        contents: bundledSource,
        loader: 'js',
        resolveDir: dirname(path),
      };
    });
  },
};

await build({
  entryPoints: ['./js/main.js'],
  outfile: './js/file-open.bundle.js',
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  plugins: [globalThreePlugin],
});
