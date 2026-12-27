// Nimmt Nachrichten aus dem Kontaktformular an und leitet sie an Jörg Bremer weiter.
// Seine private Adresse steht NICHT in diesem Projekt. Sie wird beim Hosting als Geheimnis EMPFAENGER hinterlegt.
const antwort = (req, ok, text, status) => {
  if ((req.headers.get('accept') || '').includes('application/json')) return Response.json({ ok, text }, { status, headers: { 'cache-control': 'no-store' } });
  return Response.redirect(new URL(ok ? '/danke/' : '/#kontakt', req.url), 303);
};
const sauber = (s, n) => String(s ?? '').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n);

export async function kontakt(req, env) {
  const url = new URL(req.url), her = req.headers.get('origin');
  if (req.method !== 'POST') return new Response('Nicht erlaubt', { status: 405 });
  if (her && her !== url.origin) return antwort(req, false, 'Nicht erlaubt.', 403);
  if (Number(req.headers.get('content-length') || 0) > 20000) return antwort(req, false, 'Die Nachricht ist zu lang.', 413);
  let f; try { f = await req.formData(); } catch { return antwort(req, false, 'Das hat nicht geklappt.', 400); }
  const name = sauber(f.get('name'), 100).replace(/\s+/g, ' '), mail = sauber(f.get('email'), 200), text = sauber(f.get('nachricht'), 5000);
  // Spam: verstecktes Feld ausgefüllt, in unter 3 Sekunden abgeschickt oder viele Links. Der Absender merkt nichts.
  const dauer = Number(f.get('dauer') || 99), links = (text.match(/https?:\/\/|www\./gi) || []).length;
  if (f.get('firma') || dauer < 3 || links > 2) return antwort(req, true, 'Danke!', 200);
  if (!name || !text) return antwort(req, false, 'Bitte füllen Sie alle Felder aus.', 400);
  if (!/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]{2,}$/.test(mail)) return antwort(req, false, 'Bitte prüfen Sie Ihre E-Mail-Adresse.', 400);
  if (env.LIMIT && !(await env.LIMIT.limit({ key: req.headers.get('cf-connecting-ip') || 'x' })).success) return antwort(req, false, 'Bitte warten Sie eine Minute und versuchen Sie es noch einmal.', 429);
  try {
    await env.EMAIL.send({ from: env.ABSENDER, to: env.EMPFAENGER, replyTo: mail, subject: `Website: Nachricht von ${name}`, text: `${name} hat über die Website geschrieben.\n\n${text}\n\nAntworten an: ${mail}` });
  } catch (e) { console.error('Senden fehlgeschlagen', e?.code || e?.message); return antwort(req, false, 'Das hat nicht geklappt. Bitte schreiben Sie auf Instagram.', 502); }
  return antwort(req, true, 'Danke!', 200);
}
export default { async fetch(req, env) { return new URL(req.url).pathname === '/api/kontakt' ? kontakt(req, env) : env.ASSETS.fetch(req); } };
