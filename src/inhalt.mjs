import fs from 'node:fs';
import { load } from 'js-yaml';
import { getCollection } from 'astro:content';
/** Liest eine Textdatei aus dem Ordner inhalt, zum Beispiel texte('training'). */
export const texte = (name) => load(fs.readFileSync(`./inhalt/${name}.yml`, 'utf8'));
export const datum = (d) => d.toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const alleArtikel = async () => (await getCollection('artikel')).sort((a, b) => b.data.datum - a.data.datum || a.id.localeCompare(b.id));
