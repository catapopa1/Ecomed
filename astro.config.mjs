// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * Start the motion code sooner (Cata 7 Dec 2026: on a first visit the scroll animations were not ready yet, so an early
 * scroll moved the page natively and phones showed the page, then replayed it). Astro puts the page scripts at the end
 * of <body> and they load each other in a chain (Base → motion → core / stage); this adds a modulepreload for every
 * module the page needs at the top of <head>, so they all download at once while the page is still arriving, preloads the
 * font, and gives the first eager image fetchpriority="high".
 */
/** @returns {import('astro').AstroIntegration} */
function preloadModules() {
  return {
    name: 'ecomed-preload-modules',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const root = fileURLToPath(dir);
        // the two Rubik files every page uses (ș ț are in latin-ext): fetched at once, not after the CSS is read
        const fonts = readdirSync(join(root, '_astro')).filter((f) => /^rubik-latin(-ext)?-wght-normal\..*\.woff2$/.test(f))
          .map((f) => `<link rel="preload" href="/_astro/${f}" as="font" type="font/woff2" crossorigin>`).join('');
        /** @param {string} src @param {Set<string>} seen */
        const deps = (src, seen) => {
          if (seen.has(src)) return;
          seen.add(src);
          let code = '';
          try { code = readFileSync(join(root, src), 'utf8'); } catch { return; }
          for (const m of code.matchAll(/(?:import|from)\s*["']([^"']+\.js)["']/g)) deps(posix.join(posix.dirname(src), m[1]), seen);
        };
        /** @param {string} d */
        const walk = (d) => readdirSync(d).forEach((f) => {
          const p = join(d, f);
          if (statSync(p).isDirectory()) { if (f !== '_astro') walk(p); return; }
          if (!f.endsWith('.html')) return;
          let html = readFileSync(p, 'utf8');
          /** @type {Set<string>} */
          const seen = new Set();
          for (const m of html.matchAll(/<script type="module" src="([^"]+)"/g)) deps(m[1], seen);
          // inline module scripts can import chunks too
          for (const m of html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g))
            for (const i of m[1].matchAll(/(?:import|from)\s*["'](\/_astro\/[^"']+\.js)["']/g)) deps(i[1], seen);
          html = html.replace('<meta charset="utf-8">', `<meta charset="utf-8">${fonts}${[...seen].map((s) => `<link rel="modulepreload" href="${s}">`).join('')}`);
          html = html.replace(/<img(?![^>]*fetchpriority)([^>]*loading="eager")/, '<img fetchpriority="high"$1');
          writeFileSync(p, html);
        });
        walk(root);
      },
    },
  };
}

export default defineConfig({
  site: 'https://medicinadefamilieoradea.ro',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap(), preloadModules()],
  vite: {
    plugins: [tailwindcss()],
  },
  // 4321 and 4400 are taken by other local projects
  server: { port: 4410 },
});
