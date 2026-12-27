// Macht aus jeder Datei im Ordner "eingang" einen Artikel.
// Versteht Word (.docx, .doc), .odt, .rtf, .txt und .md.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import mammoth from 'mammoth';
import Turndown from 'turndown';
import { THEMEN } from '../src/themen.mjs';

const EIN = 'eingang', ART = 'inhalt/artikel', BILD = 'public/foto/artikel';
const WORTE = {
  'Potsdam 1945': ['kieckebusch', 'potsdam', '1945', 'tagebuch', 'rote armee'],
  'Training & Gesundheit': ['training', 'krafttraining', 'muskel', 'hantel', 'fitness', 'ernährung', 'kreatin', 'protein', 'gesundheit', 'bewegung'],
  'Vatikan & Ökumene': ['papst', 'vatikan', 'kardinal', 'ökumen', 'kirche', 'bischof', 'bischöfe', 'eucharistie', 'katholisch', 'evangelisch'],
  'Jerusalem & Nahost': ['jerusalem', 'israel', 'palästin', 'gaza', 'netanjahu', 'libanon', 'nahost', 'nahen osten', 'tempelberg', 'syrien'],
  'Rom & Italien': ['rom ', 'römisch', 'italien', 'trattoria', 'meloni', 'salvini', 'draghi'],
  'Zeitgeschichte & Europa': ['europa', 'ukraine', 'krieg', 'bundespräsident', 'polen', 'demokratie', 'geschichte', 'russland'],
  'Berlin & Alltag': ['berlin', 'café', 'kuchen', 'konditor', 'charlottenburg', 'alltag'],
};
export const adresse = (t) => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80).replace(/-+$/, '');
const zaehle = (text, w) => text.split(w).length - 1;
const rate = (titel, text) => { const k = text.toLowerCase(), t = titel.toLowerCase() + ' ';
  return Object.entries(WORTE).map(([n, ws]) => [n, ws.reduce((s, w) => s + Math.min(zaehle(k, w), 8) + 5 * zaehle(t, w), 0)]).sort((a, b) => b[1] - a[1]); };
const heute = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
const MON = ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'dezember'];
export const leseDatum = (s) => { let m;
  if ((m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))) return `${m[1]}-${m[2].padStart(2, 0)}-${m[3].padStart(2, 0)}`;
  if ((m = s.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/))) return `${m[3]}-${m[2].padStart(2, 0)}-${m[1].padStart(2, 0)}`;
  if ((m = s.toLowerCase().match(/(\d{1,2})\.?\s+([a-zä]+)\s+(\d{4})/)) && MON.includes(m[2])) return `${m[3]}-${String(MON.indexOf(m[2]) + 1).padStart(2, 0)}-${m[1].padStart(2, 0)}`;
  return null; };

async function lese(datei) {
  const art = path.extname(datei).toLowerCase();
  if (['.txt', '.md'].includes(art)) return { md: fs.readFileSync(datei, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'), bilder: [] };
  let docx = datei;
  if (art !== '.docx') { fs.mkdirSync('.tmp', { recursive: true }); execFileSync('soffice', ['--headless', '--convert-to', 'docx', '--outdir', '.tmp', datei], { stdio: 'ignore' }); docx = path.join('.tmp', path.basename(datei, path.extname(datei)) + '.docx'); }
  const bilder = [];
  const { value } = await mammoth.convertToHtml({ path: docx }, {
    styleMap: ["p[style-name='Title'] => h1:fresh", "p[style-name='Titel'] => h1:fresh", "p[style-name='Subtitle'] => p:fresh"],
    convertImage: mammoth.images.imgElement(async (b) => { const end = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' }[b.contentType]; if (!end) return { src: '' }; bilder.push({ end, daten: await b.readAsBuffer() }); return { src: `BILD-${bilder.length}` }; }),
  });
  const td = new Turndown({ headingStyle: 'atx', emDelimiter: '*', bulletListMarker: '-' });
  return { md: td.turndown(value), bilder };
}
const ohneZeichen = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/^#+\s*/, '').replace(/\*\*|__/g, '').replace(/^\*(.*)\*$/, '$1').replace(/\\([\\`*_{}\[\]()#+\-.!>])/g, '$1').trim();

export async function verarbeite(datei) {
  let { md, bilder } = await lese(datei);
  const kopf = {}; const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
  let zeilen = (fm ? fm[1] + '\n\n' + md.slice(fm[0].length) : md).split('\n');
  // Freiwillige Angaben ganz oben: Titel: / Datum: / Thema:
  while (zeilen.length) { const z = ohneZeichen(zeilen[0]), m = z.match(/^(titel|datum|thema)\s*:\s*(.+)$/i); if (m) { kopf[m[1].toLowerCase()] = m[2].trim().replace(/^["„“]+(.*?)["“”]+$/, '$1'); zeilen.shift(); } else if (!z && !/!\[/.test(zeilen[0])) zeilen.shift(); else break; }
  let titel = kopf.titel;
  if (!titel) { const i = zeilen.findIndex((z) => ohneZeichen(z)); const z = i < 0 ? '' : ohneZeichen(zeilen[i]);
    if (z && z.length <= 160 && !/[a-zäöüß]\.$/.test(z)) { titel = z; zeilen.splice(i, 1); } else titel = path.basename(datei, path.extname(datei)).replace(/[_-]+/g, ' ').trim(); }
  let text = zeilen.join('\n').replace(/\u00a0/g, ' ').replace(/!\[[^\]]*\]\(\)/g, '').replace(/\n{3,}/g, '\n\n').trim().replace(/^# /gm, '## ');
  if (text.replace(/!\[[^\]]*\]\([^)]*\)/g, '').trim().length < 40) throw new Error(`In "${path.basename(datei)}" steht fast kein Text.`);
  const stufen = rate(titel, text), wahl = THEMEN.find((t) => t.toLowerCase() === (kopf.thema ?? '').toLowerCase());
  const thema = wahl ?? (stufen[0][1] > 0 ? stufen[0][0] : 'Berlin & Alltag');
  let name = adresse(titel) || 'artikel', n = 2; const basis = name;
  while (fs.existsSync(`${ART}/${name}.md`) || fs.existsSync(`src/pages/${name}.astro`)) name = `${basis}-${n++}`;
  fs.mkdirSync(BILD, { recursive: true });
  bilder.forEach((b, i) => { const f = `${name}-${i + 1}.${b.end}`; fs.writeFileSync(`${BILD}/${f}`, b.daten); text = text.replaceAll(`(BILD-${i + 1})`, `(/foto/artikel/${f})`); });
  const datum = (kopf.datum && leseDatum(kopf.datum)) || heute();
  fs.writeFileSync(`${ART}/${name}.md`, `---\ntitel: ${JSON.stringify(titel)}\ndatum: ${datum}\nthema: ${JSON.stringify(thema)}\n---\n\n${text}\n`);
  fs.unlinkSync(datei);
  return { name, titel, datum, thema, themaGeraten: !wahl, woerter: text.split(/\s+/).length, bilder: bilder.length };
}

if (process.argv[1]?.endsWith('eingang.mjs')) {
  const dateien = fs.readdirSync(EIN).filter((f) => !f.startsWith('.') && !f.startsWith('~') && /\.(docx?|odt|rtf|txt|md)$/i.test(f) && f.toLowerCase() !== 'readme.md');
  const gut = [], schlecht = [];
  for (const f of dateien) { try { gut.push(await verarbeite(path.join(EIN, f))); } catch (e) { schlecht.push(`${f}: ${e.message}`); } }
  fs.rmSync('.tmp', { recursive: true, force: true });
  const bericht = [...gut.map((a) => `**${a.titel}**\n\n- Datum: ${a.datum}\n- Thema: ${a.thema}${a.themaGeraten ? ' (automatisch gewählt)' : ''}\n- ${a.woerter} Wörter, ${a.bilder} Bilder\n- Adresse: joergbremer.com/${a.name}/`), ...schlecht.map((s) => `**Hat nicht geklappt:** ${s}`)].join('\n\n') || 'Nichts zu tun.';
  console.log(bericht);
  if (process.env.GITHUB_OUTPUT) { fs.appendFileSync(process.env.GITHUB_OUTPUT, `anzahl=${gut.length}\nname=${gut[0]?.name ?? ''}\ntitel=${(gut[0]?.titel ?? '').replace(/[\r\n]/g, ' ')}\n`); fs.writeFileSync('bericht.md', bericht); }
  if (schlecht.length) process.exitCode = gut.length ? 0 : 1;
}
