import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        -> dist/  (normal build)
// `npm run build:pages`  -> docs/index.html, one self-contained file that
//                           GitHub Pages serves straight from the repository.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), ...(mode === 'pages' ? [viteSingleFile()] : [])],
  build: mode === 'pages' ? { outDir: 'docs', emptyOutDir: true, assetsInlineLimit: 100000000 } : {},
}));
