/**
 * Site identity icons from one SVG mark: favicon.svg, favicon.ico (16+32+48), apple-touch-icon.png (180),
 * icon-192.png, icon-512.png, icon-maskable-512.png. Run: node scripts/site-icons.mjs
 * Mark: the Medicină de familie stethoscope in navy on a light blue tile (Cata 2 Dec; was a navy tile, 30 Nov). Text logo stays until T6.
 */
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const NAVY_900 = '#16243D', SKY_200 = '#C4DCF4', SKY_400 = '#8DB9EC';

/** the mark on a 64 grid (Cata 2 Dec: full light blue): a navy stethoscope on a sky tile, no navy any more;
 *  `full` = square bleed (apple / maskable), `scale` shrinks the stethoscope (maskable safe zone) */
const STETHO = '<path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>';
const mark = ({ full = false, scale = 1 } = {}) => {
  const k = 1.75 * scale, o = 32 - 11 * k;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${SKY_200}"/><stop offset="1" stop-color="${SKY_400}"/></linearGradient>
  </defs>
  <rect width="64" height="64" rx="${full ? 0 : 14}" fill="url(#g)"/>
  <g transform="translate(${o} ${o + 0.5 * k}) scale(${k})" fill="none" stroke="${NAVY_900}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${STETHO}</g>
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
