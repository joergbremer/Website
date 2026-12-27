// Läuft nach jedem Bau. Macht große Fotos klein und dreht sie richtig, nur in der fertigen Website. Die Originale bleiben.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
let n = 0, vor = 0, nach = 0;
const geh = async (d) => { if (!fs.existsSync(d)) return; for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { await geh(p); continue; }
  if (!/\.(jpe?g|png|webp)$/i.test(e.name)) continue;
  const roh = fs.readFileSync(p), i = await sharp(roh).metadata();
  if (roh.length < 450000 && Math.max(i.width, i.height) <= 2400 && (i.orientation ?? 1) === 1) continue;
  let b = sharp(roh).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true });
  b = i.format === 'png' ? b.png({ compressionLevel: 9, palette: true }) : i.format === 'webp' ? b.webp({ quality: 80 }) : b.jpeg({ quality: 80, mozjpeg: true });
  const aus = await b.toBuffer(); if (aus.length < roh.length || (i.orientation ?? 1) !== 1) { fs.writeFileSync(p, aus); n++; vor += roh.length; nach += aus.length; } } };
await geh('dist/foto');
if (n) console.log(`${n} Fotos verkleinert: ${(vor / 1e6).toFixed(1)} MB auf ${(nach / 1e6).toFixed(1)} MB`);
