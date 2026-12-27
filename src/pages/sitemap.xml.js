// Liste aller Seiten für Suchmaschinen. Entsteht bei jedem Bau von selbst neu.
import { alleArtikel } from '../inhalt.mjs';
export async function GET({ site }) {
  const fest = ['/', '/english/', '/autor/', '/artikel/', '/buch-werkstatt/', '/impressum/', '/datenschutz/'];
  const artikel = (await alleArtikel()).map((a) => [`/${a.id}/`, a.data.datum]);
  const zeile = (pfad, datum) => `<url><loc>${new URL(pfad, site)}</loc>${datum ? `<lastmod>${new Date(datum).toISOString().slice(0, 10)}</lastmod>` : ''}</url>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...fest.map((p) => zeile(p)), ...artikel.map(([p, d]) => zeile(p, d))].join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
