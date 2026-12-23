import { copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';

/**
 * Content Security Policy for the built site: everything from this origin only,
 * so the demo cannot make a network call to anywhere else. Not used in dev,
 * where Vite injects inline scripts for hot reload.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

function cspPlugin(): Plugin {
  return {
    name: 'demo-csp',
    apply: 'build',
    transformIndexHtml: (html) =>
      html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
  };
}

/** GitHub Pages serves 404.html for unknown paths: a copy of the app makes deep links survive a refresh. */
function spaFallbackPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'demo-spa-fallback',
    apply: 'build',
    configResolved: (c) => { outDir = c.build.outDir; },
    closeBundle: () => copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html')),
  };
}

export default defineConfig({
  // Set DEMO_BASE=/repo-name/ to serve from a subpath, as on GitHub Pages.
  base: process.env.DEMO_BASE ?? '/',
  plugins: [react(), tailwindcss(), cspPlugin(), spaFallbackPlugin()],
  server: { port: 5173, strictPort: false },
  preview: { port: 4173 },
});
