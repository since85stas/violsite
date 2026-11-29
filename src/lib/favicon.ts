// Иконки сайта для поисковиков (сниппеты Яндекса и Google): знак на тёплом фоне сайта.
// Фон непрозрачный — в тёмной теме поисковика тёмный смычок на прозрачном фоне потерялся бы;
// знак занимает ~70% высоты — Google обрезает иконку до круга.
import sharp from 'sharp';
import { logoMarkup, LOGO_VIEWBOX } from './logo';

export async function iconPng(size: number): Promise<Buffer> {
  const S = 512; // рисуем крупно и уменьшаем — так края мягче
  const h = Math.round(S * 0.7);
  const w = Math.round((h * 76) / 110);
  const simple = size <= 48; // в маленьком размере — без уса и струн, смычки толще
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}">` +
    `<rect width="${S}" height="${S}" fill="#f6ead6"/>` +
    `<svg x="${(S - w) / 2}" y="${(S - h) / 2}" width="${w}" height="${h}" viewBox="${LOGO_VIEWBOX}">` +
    logoMarkup(`ico${size}`, { accent: '#a0561b', ink: '#221f1b' }, simple) +
    `</svg></svg>`;
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

/** favicon.ico с PNG внутри (так умеют все современные браузеры и поисковики). */
export async function faviconIco(sizes: number[]): Promise<Buffer> {
  const pngs = await Promise.all(sizes.map(iconPng));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(sizes.length, 4);
  const entries: Buffer[] = [];
  let offset = 6 + 16 * sizes.length;
  sizes.forEach((s, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(s >= 256 ? 0 : s, 0); // width
    e.writeUInt8(s >= 256 ? 0 : s, 1); // height
    e.writeUInt8(0, 2); // palette
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // color planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(pngs[i].length, 8);
    e.writeUInt32LE(offset, 12);
    offset += pngs[i].length;
    entries.push(e);
  });
  return Buffer.concat([header, ...entries, ...pngs]);
}
