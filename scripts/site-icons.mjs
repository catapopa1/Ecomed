/**
 * Site identity icons from one SVG mark: favicon.svg, favicon.ico (16+32+48), apple-touch-icon.png (180),
 * icon-192.png, icon-512.png, icon-maskable-512.png. Run: node scripts/site-icons.mjs
 * Mark: the stethoscope disc from Medicină de familie on a navy tile (Cata 30 Nov). Text logo stays until T6.
 */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const NAVY = '#233D63', NAVY_700 = '#2A4774', NAVY_900 = '#16243D';

/** the mark on a 64 grid (Cata 30 Nov: the Medicină de familie disc, a navy stethoscope on a sky circle, on a navy tile);
 *  `full` = square bleed (apple / maskable), `scale` shrinks the disc (maskable safe zone) */
const STETHO = '<path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>';
const mark = ({ full = false, scale = 1 } = {}) => {
  const r = 20 * scale, k = 1.2 * scale, o = 32 - 12 * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${NAVY_700}"/><stop offset="1" stop-color="${NAVY}"/></linearGradient>
    <radialGradient id="d" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#A9CBEE"/><stop offset="1" stop-color="#7FB0EC"/></radialGradient>
  </defs>
  <rect width="64" height="64" rx="${full ? 0 : 14}" fill="url(#g)"/>
  <circle cx="32" cy="32" r="${r + 2.2 * scale}" fill="#7FB0EC" opacity="0.28"/>
  <circle cx="32" cy="32" r="${r}" fill="url(#d)"/>
  <g transform="translate(${o} ${o}) scale(${k})" fill="none" stroke="${NAVY_900}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${STETHO}</g>
</svg>`;
};

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * size / 64 * 4 }).resize(size, size).png().toBuffer();

/** .ico with PNG entries (supported by every current browser) */
const ico = (bufs, sizes) => {
  const head = Buffer.alloc(6 + 16 * bufs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(bufs.length, 4);
  let off = head.length;
  bufs.forEach((b, i) => {
    const e = 6 + 16 * i, s = sizes[i];
    head.writeUInt8(s >= 256 ? 0 : s, e); head.writeUInt8(s >= 256 ? 0 : s, e + 1);
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(b.length, e + 8); head.writeUInt32LE(off, e + 12); off += b.length;
  });
  return Buffer.concat([head, ...bufs]);
};

const out = (f) => new URL(`../public/${f}`, import.meta.url);
const tile = mark(), bleed = mark({ full: true }), safe = mark({ full: true, scale: 0.78 });   // maskable: keep inside the 80% safe circle

writeFileSync(out('favicon.svg'), tile);
const icoSizes = [16, 32, 48];
writeFileSync(out('favicon.ico'), ico(await Promise.all(icoSizes.map((s) => png(tile, s))), icoSizes));
writeFileSync(out('apple-touch-icon.png'), await png(bleed, 180));
writeFileSync(out('icon-192.png'), await png(tile, 192));
writeFileSync(out('icon-512.png'), await png(tile, 512));
writeFileSync(out('icon-maskable-512.png'), await png(safe, 512));
console.log('icons written');
