/**
 * The service drawings as separate files (10 Dec 2026, Lighthouse: /servicii/ inlined every drawing twice, portrait +
 * landscape, 947 KB of HTML, perf 68). Each drawing is built here once and written to /art/<name>.<hash>.svg by
 * src/pages/art/[file].ts; ServiceArt leaves an empty <svg data-art> and its script fetches the file only where the
 * drawing is actually shown (phones never fetch the desktop-only hero face, desktop never the 4:3 versions), once per
 * device, cached for a month (the hash changes the name when a drawing changes).
 * The markup is exactly what ServiceArt used to inline; `__ID__` is the beauty mask's id, made unique per copy.
 */
import { createHash } from 'node:crypto';
import { getImage } from 'astro:assets';
import data from '../../data/serviceArt.json';
import hero from '../../data/heroStrokes.json';
import face from '../../assets/desene/desen-7.png';
import faceLand from '../../assets/desene/desen-7-land.png';

export type Art = 'familie' | 'kineto' | 'beauty' | 'hero';
export const ARTS: { art: Art; land: boolean }[] = [
  ...(['familie', 'kineto', 'beauty'] as const).flatMap((art) => [{ art, land: false }, { art, land: true }]),
  { art: 'hero', land: false },
];

type P = { d: string; w: number; delay: number; dur: number; rev?: number; col?: string };
const st = (p: P) => `--d:${p.delay}s;--t:${p.dur}s`;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const path = (p: P, stroke?: string) =>
  `<path class="a-d${p.rev ? ' rv' : ''}" pathLength="1" d="${p.d}"${stroke ? ` stroke="${stroke}"` : ''} stroke-width="${p.w}" style="${st(p)}"/>`;

export interface ArtFile { name: string; url: string; viewBox: string; svg: string }
const memo = new Map<string, Promise<ArtFile>>();

export function artFile(art: Art, land = false): Promise<ArtFile> {
  const key = `${art}-${land ? 'l' : 'p'}`;
  let p = memo.get(key);
  if (!p) memo.set(key, (p = build(art, land, key)));
  return p;
}

async function build(art: Art, land: boolean, key: string): Promise<ArtFile> {
  const set = land ? data.land : data;
  let viewBox: string;
  let inner: string;
  if (art === 'beauty') {
    const b = set.beauty;
    const img = await getImage({ src: land ? faceLand : face, width: land ? 1400 : 1000, format: 'webp' });
    viewBox = `0 0 ${b.w} ${b.h}`;
    inner = `<defs><mask id="__ID__" maskUnits="userSpaceOnUse" x="0" y="0" width="${b.w}" height="${b.h}">`
      + (b.paths as P[]).map((q) => path(q, '#fff')).join('')
      + `</mask></defs><image href="${esc(img.src)}" x="0" y="0" width="${b.w}" height="${b.h}" mask="url(#__ID__)" preserveAspectRatio="none"/>`;
  } else {
    viewBox = `0 0 ${set.w} ${set.h}`;
    const paths = (art === 'hero' ? hero.paths : set[art]) as P[];
    inner = paths.map((q) => path(q, q.col)).join('');
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${inner}</svg>`;
  const hash = createHash('sha256').update(svg).digest('hex').slice(0, 10);
  const name = `${key}.${hash}.svg`;
  return { name, url: `/art/${name}`, viewBox, svg };
}
