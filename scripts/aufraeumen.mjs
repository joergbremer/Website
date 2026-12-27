// Läuft vor jedem Bau. Repariert typische kleine Fehler und erklärt den Rest auf Deutsch.
import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';
import { THEMEN } from '../src/themen.mjs';
import { adresse, leseDatum } from './eingang.mjs';

const fehler = [], hinweise = [], ART = 'inhalt/artikel', FOTO = 'public';
const kern = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/\bund\b|&|[^a-z0-9]/g, '');
const thema = (s) => { const k = kern(s); return THEMEN.find((t) => kern(t) === k) ?? (k.length > 2 && THEMEN.find((t) => kern(t).includes(k) || t.split(/ & /).some((w) => kern(w) === k))) ?? null; };
const ohneHaken = (s) => { s = s.trim(); if (/^".*"$/.test(s)) { try { return JSON.parse(s); } catch { return s.slice(1, -1); } } return s.replace(/^'(.*)'$/, (_, x) => x.replace(/''/g, "'")).replace(/^[„“”](.*)[“”"]$/, '$1'); };
const alleFotos = new Map();
const sammle = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) sammle(p); else alleFotos.set('/' + path.relative(FOTO, p).normalize('NFC').toLowerCase(), '/' + path.relative(FOTO, p)); } };
sammle(FOTO);
// Findet ein Foto auch bei falscher Groß- und Kleinschreibung oder ohne vollen Pfad.
const foto = (s) => { let k = decodeURI(s).replace(/^\.?\/?(public\/)?/, '/').normalize('NFC').toLowerCase(); if (alleFotos.has(k)) return alleFotos.get(k); const b = path.basename(k), t = [...alleFotos].filter(([n]) => path.basename(n) === b); return t.length === 1 ? t[0][1] : null; };

for (const f of fs.readdirSync(ART).filter((x) => !x.startsWith('.'))) {
  let datei = path.join(ART, f);
  if (!f.toLowerCase().endsWith('.md')) { fehler.push(`${datei}: Hier gehören nur Artikel hin, die auf .md enden. Word-Dateien bitte in den Ordner "eingang".`); continue; }
  const roh = fs.readFileSync(datei, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/^\s*```[a-z]*\n([\s\S]*?)\n```\s*$/, '$1');
  const m = roh.match(/^\s*---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/);
  let kopf = {}, text = m ? m[2] : roh;
  const zeilen = m ? m[1].split('\n') : [];
  if (!m) { const l = roh.split('\n'); while (l.length && (/^\s*(titel|datum|thema|bild|bildtext)\s*:/i.test(l[0]) || !l[0].trim())) zeilen.push(l.shift()); text = l.join('\n'); }
  for (const z of zeilen) { const t = z.match(/^\s*([a-zäöü]+)\s*:\s*(.*)$/i); if (t && t[2].trim()) kopf[t[1].toLowerCase()] = ohneHaken(t[2]); }
  if (!kopf.titel && kopf.title) kopf.titel = kopf.title;
  if (!kopf.titel) { const h = text.match(/^\s*#\s+(.+)\n?/); if (h) { kopf.titel = h[1].trim(); text = text.slice(h[0].length); } }
  if (!kopf.titel) { fehler.push(`${datei}: Es fehlt der Titel. Oben muss stehen: titel: "Mein Titel"`); continue; }
  const d = leseDatum(kopf.datum ?? '');
  if (!d || Number.isNaN(Date.parse(d)) || new Date(d).toISOString().slice(0, 10) !== d) { fehler.push(`${datei}: Das Datum fehlt oder stimmt nicht${kopf.datum ? ` („${kopf.datum}“)` : ''}. Richtig ist zum Beispiel: datum: 2027-01-15`); continue; }
  const th = thema(kopf.thema ?? '');
  if (!th) { fehler.push(`${datei}: Das Thema ${kopf.thema ? `„${kopf.thema}“ gibt es nicht` : 'fehlt'}. Möglich sind: ${THEMEN.join(', ')}`); continue; }
  const neu = { titel: kopf.titel, datum: d, thema: th };
  if (kopf.bild) { const b = foto(kopf.bild); if (b) neu.bild = b; else { fehler.push(`${datei}: Das Foto „${kopf.bild}“ gibt es nicht. Es muss in public/foto/artikel liegen.`); continue; } }
  if (kopf.bildtext) neu.bildtext = kopf.bildtext;
  text = text.replace(/!\[([^\]]*)\]\((?!https?:)([^)\s]+)\)/g, (g, a, u) => { const b = foto(u); if (!b) fehler.push(`${datei}: Das Foto „${u}“ im Text gibt es nicht.`); return b ? `![${a}](${encodeURI(b)})` : g; });
  if (text.replace(/\s/g, '').length < 20) { fehler.push(`${datei}: Der Artikel hat fast keinen Text.`); continue; }
  const aus = `---\n${Object.entries(neu).map(([k, v]) => `${k}: ${k === 'datum' ? v : JSON.stringify(v)}`).join('\n')}\n---\n\n${text.trim()}\n`;
  if (aus !== roh) { fs.writeFileSync(datei, aus); hinweise.push(`${datei}: kleine Schreibweisen verbessert`); }
  const name = adresse(f.replace(/\.md$/i, '')) || adresse(kopf.titel);
  // Alte Artikel behalten ihre Adresse, auch wenn sie sehr lang ist.
  if (!/^[a-z0-9-]+\.md$/.test(f)) { const ziel = path.join(ART, name + '.md'); if (fs.existsSync(ziel)) fehler.push(`${datei}: Es gibt schon einen Artikel mit dem Namen ${name}.`); else { fs.renameSync(datei, ziel); hinweise.push(`${datei}: heißt jetzt ${name}.md`); } }
}
for (const f of ['training', 'english', 'autor', 'buecher', 'kontakt']) {
  const p = `inhalt/${f}.yml`; let y;
  try { y = load(fs.readFileSync(p, 'utf8')); } catch (e) { fehler.push(`${p}, Zeile ${(e.mark?.line ?? 0) + 1}: Hier fehlt ein Anführungszeichen, oder die Einrückung stimmt nicht.`); continue; }
  const pruefe = (o) => { if (typeof o === 'string') { if (/^\/(foto|video)\//.test(o)) { const v = o.startsWith('/video/') ? o + '.mp4' : o; if (!alleFotos.has(v.toLowerCase())) fehler.push(`${p}: Die Datei „${o}“ gibt es nicht.`); else if (alleFotos.get(v.toLowerCase()) !== v) fehler.push(`${p}: Bitte genau so schreiben: ${alleFotos.get(v.toLowerCase())}`); } if (/@(hotmail|gmail|gmx|web|icloud|outlook|yahoo)\./i.test(o)) fehler.push(`${p}: Hier steht eine private E-Mail-Adresse. Die darf nicht auf die Website.`); } else if (o && typeof o === 'object') Object.values(o).forEach(pruefe); };
  pruefe(y);
}
for (const f of fs.readdirSync('inhalt/seiten')) if (/@(hotmail|gmail|gmx|web|icloud|outlook|yahoo)\./i.test(fs.readFileSync(`inhalt/seiten/${f}`, 'utf8'))) fehler.push(`inhalt/seiten/${f}: Hier steht eine private E-Mail-Adresse. Die darf nicht auf die Website.`);
for (const n of alleFotos.values()) if (/\.(heic|heif|tiff?|bmp)$/i.test(n)) fehler.push(`public${n}: Dieses Format zeigen viele Browser nicht. Bitte das Foto als JPG schicken.`);
if (hinweise.length) console.log('Aufgeräumt:\n- ' + hinweise.join('\n- '));
if (fehler.length) { console.error('\nDas muss noch verbessert werden:\n- ' + fehler.join('\n- ') + '\n'); process.exit(1); }
