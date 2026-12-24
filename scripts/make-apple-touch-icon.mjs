// Regenerates public/apple-touch-icon.png (180x180) from the 1024px logo, using only Node.
import { readFileSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync, inflateSync } from 'node:zlib';

const src = new URL('../src/assets/pago-con-pix-logo.png', import.meta.url);
const out = new URL('../public/apple-touch-icon.png', import.meta.url);
const buf = readFileSync(src);
let off = 8, ihdr, plte, trns;
const idat = [];
while (off < buf.length) {
  const len = buf.readUInt32BE(off);
  const type = buf.toString('ascii', off + 4, off + 8);
  const data = buf.subarray(off + 8, off + 8 + len);
  if (type === 'IHDR') ihdr = data;
  if (type === 'PLTE') plte = data;
  if (type === 'tRNS') trns = data;
  if (type === 'IDAT') idat.push(data);
  off += 12 + len;
}
const W = ihdr.readUInt32BE(0), H = ihdr.readUInt32BE(4), depth = ihdr[8], ct = ihdr[9];
const ch = { 2: 3, 3: 1, 6: 4 }[ct];
if (depth !== 8 || !ch || ihdr[12] !== 0) throw new Error(`unsupported PNG depth=${depth} type=${ct}`);
const raw = inflateSync(Buffer.concat(idat)), stride = W * ch, px = Buffer.alloc(stride * H);
for (let y = 0; y < H; y++) {
  const filter = raw[y * (stride + 1)];
  for (let x = 0; x < stride; x++) {
    const a = x >= ch ? px[y * stride + x - ch] : 0;
    const b = y ? px[(y - 1) * stride + x] : 0;
    const c = y && x >= ch ? px[(y - 1) * stride + x - ch] : 0;
    const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
    const pred = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][filter];
    px[y * stride + x] = raw[y * (stride + 1) + 1 + x] + pred;
  }
}
const rgba = (i) =>
  ct === 6 ? [px[i * 4], px[i * 4 + 1], px[i * 4 + 2], px[i * 4 + 3]]
  : ct === 2 ? [px[i * 3], px[i * 3 + 1], px[i * 3 + 2], 255]
  : [plte[px[i] * 3], plte[px[i] * 3 + 1], plte[px[i] * 3 + 2], trns?.[px[i]] ?? 255];
// iOS paints transparency black, so flatten onto the logo navy.
const bg = [0x0c, 0x3b, 0x4a], N = 180, rows = Buffer.alloc((N * 3 + 1) * N);
for (let y = 0; y < N; y++) {
  for (let x = 0; x < N; x++) {
    const x0 = (x * W) / N, x1 = ((x + 1) * W) / N, y0 = (y * H) / N, y1 = ((y + 1) * H) / N;
    const sum = [0, 0, 0];
    let area = 0;
    for (let sy = Math.floor(y0); sy < y1; sy++) {
      for (let sx = Math.floor(x0); sx < x1; sx++) {
        const w = (Math.min(sx + 1, x1) - Math.max(sx, x0)) * (Math.min(sy + 1, y1) - Math.max(sy, y0));
        const [r, g, b, a] = rgba(sy * W + sx), k = a / 255;
        [r, g, b].forEach((v, i) => (sum[i] += w * (v * k + bg[i] * (1 - k))));
        area += w;
      }
    }
    sum.forEach((v, i) => (rows[y * (N * 3 + 1) + 1 + x * 3 + i] = Math.round(v / area)));
  }
}
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), head = Buffer.alloc(4), tail = Buffer.alloc(4);
  head.writeUInt32BE(data.length);
  tail.writeUInt32BE(crc32(body));
  return Buffer.concat([head, body, tail]);
};
const header = Buffer.alloc(13);
header.writeUInt32BE(N, 0);
header.writeUInt32BE(N, 4);
header[8] = 8;
header[9] = 2;
writeFileSync(out, Buffer.concat([
  buf.subarray(0, 8),
  chunk('IHDR', header),
  chunk('IDAT', deflateSync(rows, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]));
