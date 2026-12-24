import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import type { PlatformId } from './src/paths';
import { OLD_PAGES, PLATFORM_IDS, pagePaths } from './src/paths';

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

/**
 * Writes a copy of the app for every page (score.html, findings/<slug>.html and so on), so each
 * deep link is a real file and returns HTTP 200 on GitHub Pages. 404.html, also a copy, shows the
 * app's own "Page not found" for anything else, with HTTP 404.
 */
function staticPagesPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'demo-static-pages',
    apply: 'build',
    configResolved: (c) => { outDir = c.build.outDir; },
    closeBundle: () => {
      const index = resolve(outDir, 'index.html');
      const data = JSON.parse(readFileSync(resolve(import.meta.dirname, 'src/data/demo-data.json'), 'utf8')) as {
        samples: { platform: PlatformId; report: { findings: { id: string }[] } }[];
      };
      const ids = Object.fromEntries(data.samples.map((s) => [s.platform, s.report.findings.map((f) => f.id)])) as Record<PlatformId, string[]>;
      const write = (file: string) => {
        mkdirSync(dirname(file), { recursive: true });
        copyFileSync(index, file);
      };
      for (const path of pagePaths(ids)) write(resolve(outDir, `${path}.html`));
      // A platform address is also a folder, so it gets an index.html too.
      for (const platform of PLATFORM_IDS) write(resolve(outDir, platform, 'index.html'));
      // Old addresses, which redirect inside the app.
      for (const page of OLD_PAGES) write(resolve(outDir, `${page}.html`));
      copyFileSync(index, resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  // Set DEMO_BASE=/repo-name/ to serve from a subpath, as on GitHub Pages.
  base: process.env.DEMO_BASE ?? '/',
  plugins: [react(), tailwindcss(), cspPlugin(), staticPagesPlugin()],
  // One bundle with the four samples (about 150 kB gzipped); no code splitting needed for a static demo.
  build: { chunkSizeWarningLimit: 700 },
  server: { port: 5173, strictPort: false },
  preview: { port: 4173 },
});
